"""
build_blockout_v1 — BLOCKOUT v1 de NOVA (histórico; ver build_blockout_v2.py) (solo silueta y proporciones; sin detalle ni materiales finales).

Uso (desde studio/):
  npm run blender -- tools/blender/characters/nova/build_blockout_v1.py -- \
      --cuerpo concepto|ficha --out renders/blender/nova/blockout-v1 [--blend <ruta.blend>] [--glb]

Lee docs/personajes/nova/hoja-modelo/v1/proporciones.json (fuente única). Construye cada componente con el
nombre y la jerarquía del despiece (hoja-modelo/despiece.md), con vacíos `jnt_*` como pivotes, y renderiza
las vistas frontal, tres cuartos, lateral y posterior (ortográficas), sus siluetas y una vista «héroe» en
perspectiva para compararla con la imagen conceptual.

Los ojos son un MARCADOR TEMPORAL (el rostro definitivo es dinámico, por código).
"""
import argparse
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[2] / "lib"))

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Euler, Matrix, Vector  # noqa: E402

import egora_bpy as eb  # noqa: E402

REPO = HERE.parents[5]
PROPS = REPO / "docs/personajes/nova/hoja-modelo/v1/proporciones.json"

ap = argparse.ArgumentParser()
ap.add_argument("--cuerpo", choices=["concepto", "ficha"], default="concepto")
ap.add_argument("--out", default="renders/blender/nova/blockout-v1")
ap.add_argument("--blend", default=None)
ap.add_argument("--glb", action="store_true")
ap.add_argument("--solo-vistas", default=None, help="lista separada por comas (frontal,tres-cuartos,lateral,posterior)")
args = ap.parse_args(eb.script_args())

import json  # noqa: E402

P = json.loads(PROPS.read_text(encoding="utf-8"))
C = P["colores"]
HOVER = P["hover"]

eb.reset_scene()

# ---------------------------------------------------------------- materiales (blockout, no finales)
M = {
    "plata": eb.pbr_material("shell_metal", C["plata"], metallic=0.75, roughness=0.32),
    "lavanda": eb.pbr_material("accent_lavender", C["lavanda"], metallic=0.45, roughness=0.36),
    "visor": eb.pbr_material("face_glass", C["carbon"], metallic=0.0, roughness=0.08),
    "oscuro": eb.pbr_material("joint_dark", C["carbon"], metallic=0.2, roughness=0.55),
    "gema": eb.pbr_material("body_gem", C["gema_oscura"], metallic=0.3, roughness=0.35),
    "nucleo": eb.pbr_material("core_emissive", C["lavanda"], roughness=0.3, emission=C["lavanda"], emission_strength=2.5),
    "brillo": eb.pbr_material("glow_lavender", C["lavanda"], roughness=0.3, emission=C["lavanda"], emission_strength=4.0),
    "ojos": eb.pbr_material("PLACEHOLDER_face_eyes", "#D9D2FF", roughness=0.4, emission="#C9BFFF", emission_strength=6.0),
}


def active():
    return bpy.context.view_layer.objects.active


def finish(obj, name, mat, parent=None, flat=False, smooth=False):
    obj.name = name
    obj.data.name = name
    eb.assign(obj, mat)
    if smooth:
        for p in obj.data.polygons:
            p.use_smooth = True
    if flat:
        for p in obj.data.polygons:
            p.use_smooth = False
    if parent:
        eb.parent_keep(obj, parent)
    return obj


def apply_scale(obj):
    for o in bpy.context.selected_objects:
        o.select_set(False)
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)


def mesh_from(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    obj = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def hull_mesh(name, points):
    """Sólido facetado cerrado: envolvente convexa de los puntos (facetas planas, estilo origami)."""
    bm = bmesh.new()
    for pt in points:
        bm.verts.new(pt)
    res = bmesh.ops.convex_hull(bm, input=bm.verts)
    loose = {g for g in res["geom_interior"] + res["geom_unused"] if isinstance(g, bmesh.types.BMVert)}
    bmesh.ops.delete(bm, geom=list(loose), context="VERTS")
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(1.0), verts=bm.verts, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def solidify(obj, thickness, offset=1.0):
    mod = obj.modifiers.new("solidify", "SOLIDIFY")
    mod.thickness = thickness
    mod.offset = offset
    return mod


def bevel(obj, width, segments=3):
    mod = obj.modifiers.new("bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    return mod


def lift(z):
    return z + HOVER


# ---------------------------------------------------------------- jerarquía y pivotes
root = eb.empty("nova_root", (0, 0, 0), kind="ARROWS", size=0.15)
body_root = eb.empty("body_root", (0, 0, HOVER), parent=root)
H = P["cabeza"]
neck = eb.empty("jnt_neck", (0, 0, lift(H["cuello"]["z"][1])), parent=body_root)

# ---------------------------------------------------------------- cabeza
sh = H["carcasa"]
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=(0, 0, lift(sh["centro_z"])))
head = active()
head.scale = sh["radios"]
apply_scale(head)
finish(head, "head_shell", M["plata"], neck, smooth=True)

# visor: casquete frontal del elipsoide, ligeramente abombado
v = H["visor"]
rx, ry, rz = sh["radios"]
dz = v["centro_z"] - sh["centro_z"]
VR = (rx + 0.004, ry + v["abombado"], rz + 0.004)


def on_surface(x, z, radii=VR, push=0.0):
    """Punto del elipsoide frontal (y<0) para (x, z) relativos al centro de la carcasa."""
    k = max(0.0, 1 - (x / radii[0]) ** 2 - (z / radii[2]) ** 2)
    return Vector((x, -radii[1] * math.sqrt(k) - push, lift(sh["centro_z"]) + z))


def elliptic_patch(name, r0, r1, rings, segs, push=0.0, radii=VR):
    """Malla sobre la superficie: anillo elíptico entre r0 y r1 (r0=0 → disco). Borde liso."""
    verts, faces = [], []
    for i in range(rings + 1):
        r = r0 + (r1 - r0) * i / rings
        for j in range(segs):
            ph = 2 * math.pi * j / segs
            x = v["semiancho"] * r * math.cos(ph)
            z = dz + v["semialto"] * r * math.sin(ph)
            verts.append(on_surface(x, z, radii, push))
    for i in range(rings):
        for j in range(segs):
            a = i * segs + j
            b = i * segs + (j + 1) % segs
            faces.append((a, b, b + segs, a + segs))
    if r0 == 0:  # cerrar el centro con un abanico
        c = len(verts)
        verts.append(on_surface(0.0, dz, radii, push))
        faces = [f for f in faces if f[0] >= segs] + [(c, (j + 1) % segs + segs, j + segs) for j in range(segs)]
    return mesh_from(name, verts, faces)


visor = elliptic_patch("face_glass", 0.0, 1.0, 16, 96)
solidify(visor, 0.012, offset=-1)
finish(visor, "face_glass", M["visor"], neck, smooth=True)
frame_k = 1 + v["marco"] / v["semiancho"]
frame = elliptic_patch("face_frame", 0.985, frame_k, 3, 96, push=0.008)
solidify(frame, 0.02, offset=-1)
bevel(frame, 0.006, 2)
finish(frame, "face_frame", M["plata"], neck, smooth=True)

# ojos (MARCADOR TEMPORAL: expresión «alegría» de las referencias)
for side in (1, -1):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.05, minor_radius=0.0105, major_segments=48, minor_segments=12)
    eye = active()
    bm = bmesh.new()
    bm.from_mesh(eye.data)
    bmesh.ops.delete(bm, geom=[vv for vv in bm.verts if vv.co.y < -0.004], context="VERTS")
    bm.to_mesh(eye.data)
    bm.free()
    eye.rotation_euler = (math.radians(90), 0, 0)
    x = side * 0.105
    z = v["centro_z"] - 0.005
    y = -(ry + v["abombado"]) * math.sqrt(max(0.0, 1 - (x / rx) ** 2 - ((z - sh["centro_z"]) / rz) ** 2)) - 0.004
    eye.location = (x, y, lift(z))
    finish(eye, f"PLACEHOLDER_eye_{'L' if side > 0 else 'R'}", M["ojos"], neck, smooth=True)

# cubierta superior facetada (origami): pirámide de facetas planas a partir de los puntos medidos
cu = H["cubierta"]


def mirror(p, s):
    return (p[0] * s, p[1], p[2])


pts = {
    "pico": cu["pico"],
    "F": cu["punta_frontal"],
    "FL": cu["hombro_frontal"], "FR": mirror(cu["hombro_frontal"], -1),
    "SL": cu["lateral"], "SR": mirror(cu["lateral"], -1),
    "BL": cu["trasera_lateral"], "BR": mirror(cu["trasera_lateral"], -1),
    "B": cu["trasera"],
}
am = cu["anillo_medio"]
pts.update({
    "mF": am["frontal"], "mFL": am["hombro_frontal"], "mFR": mirror(am["hombro_frontal"], -1),
    "mSL": am["lateral"], "mSR": mirror(am["lateral"], -1), "mBL": am["trasera_lateral"], "mBR": mirror(am["trasera_lateral"], -1),
    "mB": am["trasera"],
})
ring = ["F", "FL", "SL", "BL", "B", "BR", "SR", "FR"]
mid = ["m" + k for k in ring]
order = ["pico"] + ring + mid
idx = {k: i for i, k in enumerate(order)}
verts = [Vector((pts[k][0], pts[k][1], lift(pts[k][2]))) for k in order]
n = len(ring)
faces = [(idx["pico"], idx[mid[i]], idx[mid[(i + 1) % n]]) for i in range(n)]
# cada cuadrilátero se parte en dos triángulos: facetas planas tipo origami
for i in range(n):
    a, b = idx[mid[i]], idx[mid[(i + 1) % n]]
    c, d = idx[ring[(i + 1) % n]], idx[ring[i]]
    faces += [(a, d, c), (a, c, b)]
# sólido cerrado: envolvente convexa de las facetas + el borde inferior desplazado hacia dentro (espesor del ala).
# Una lámina con «solidify» cortaba la carcasa y dejaba ver su cara interior (defecto de la v1 inicial).
center = Vector((0, 0, lift(sh["centro_z"])))
inner = [verts[idx[k]].lerp(center, 0.0) + (center - verts[idx[k]]).normalized() * cu["espesor"] * 2.2 for k in ring]
cap = hull_mesh("origami_top", verts + inner)
bevel(cap, 0.004, 1)
finish(cap, "origami_top", M["lavanda"], neck, flat=True)

# aleta trasera (lado derecho del personaje)
al = H["aleta"]
fin = mesh_from("origami_fin_R", [Vector((p[0], p[1], lift(p[2]))) for p in al["vertices"]], [(0, 1, 2)])
solidify(fin, al["espesor"], offset=0)
bevel(fin, 0.005, 2)
finish(fin, "origami_fin_R", M["lavanda"], neck, flat=True)

# módulos laterales circulares
ml = H["modulos_laterales"]
for side in (1, -1):
    tag = "L" if side > 0 else "R"
    pivot = eb.empty(f"jnt_side_module_{tag}", (side * (rx - 0.01), 0, lift(ml["centro_z"])), parent=neck)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=ml["radio"], depth=ml["espesor"],
                                        location=(side * ml["centro_x"], 0, lift(ml["centro_z"])), rotation=(0, math.radians(90), 0))
    disc = active()
    bevel(disc, 0.03, 4)
    finish(disc, f"side_module_{tag}", M["plata"], pivot, smooth=True)
    face_x = side * (ml["centro_x"] + ml["espesor"] / 2)
    bpy.ops.mesh.primitive_torus_add(major_radius=ml["anillo_radio"], minor_radius=ml["anillo_grosor"], major_segments=64, minor_segments=12,
                                     location=(face_x, 0, lift(ml["centro_z"])), rotation=(0, math.radians(90), 0))
    finish(active(), f"side_module_{tag}_ring", M["lavanda"], pivot, smooth=True)
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=ml["lente_radio"], depth=0.01,
                                        location=(face_x - side * 0.004, 0, lift(ml["centro_z"])), rotation=(0, math.radians(90), 0))
    finish(active(), f"side_module_{tag}_lens", M["visor"], pivot, smooth=True)

# cuello
ck = H["cuello"]
bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=ck["radio"], depth=ck["z"][1] - ck["z"][0] + 0.03,
                                    location=(0, 0, lift((ck["z"][0] + ck["z"][1]) / 2)))
finish(active(), "neck", M["oscuro"], body_root, smooth=True)

# ---------------------------------------------------------------- cuerpo
if args.cuerpo == "concepto":
    B = P["cuerpo_concepto"]
    g = B["gema"]
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=(0, 0, lift(g["centro_z"])))
    gem = active()
    gem.scale = g["radios"]
    apply_scale(gem)
    # afilar la mitad inferior (silueta de gota invertida)
    for vv in gem.data.vertices:
        t = max(0.0, -vv.co.z / g["radios"][2])
        k = 1 - g["afilado_inferior"] * t
        vv.co.x *= k
        vv.co.y *= k
    finish(gem, "body_gem", M["gema"], body_root, flat=True)

    # placas plateadas: caras de una envolvente agrupadas por orientación (frontal-izq. diagonal,
    # lateral derecha, collar superior); se deja abierto el frente central donde se ve el núcleo
    pl = B["placas"]
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=(0, 0, lift(g["centro_z"])))
    shell = active()
    shell.scale = [r + pl["desfase"] for r in g["radios"]]
    apply_scale(shell)
    for vv in shell.data.vertices:
        t = max(0.0, -vv.co.z / g["radios"][2])
        k = 1 - g["afilado_inferior"] * t
        vv.co.x *= k
        vv.co.y *= k
    bm = bmesh.new()
    bm.from_mesh(shell.data)
    bm.normal_update()

    def keep(n, c):
        collar = n.z > 0.55
        diag_izq = n.x > 0.15 and n.y < 0.2 and n.z > -0.75 and not (abs(c.x) < 0.07 and c.y < 0)
        lado_der = n.x < -0.45 and n.z > -0.7
        trasera = n.y > 0.55 and n.z > -0.4
        hueco_nucleo = abs(c.x) < 0.085 and c.y < -0.08 and -0.06 < c.z < 0.08
        return (collar or diag_izq or lado_der or trasera) and not hueco_nucleo

    gone = [f for f in bm.faces if not keep(f.normal, f.calc_center_median())]
    bmesh.ops.delete(bm, geom=gone, context="FACES")
    bm.to_mesh(shell.data)
    bm.free()
    solidify(shell, pl["espesor"], offset=1)
    bevel(shell, 0.004, 1)
    finish(shell, "body_plates", M["plata"], body_root, flat=True)

    nc = B["nucleo_cubo"]
    core_root = eb.empty("jnt_core", (nc["centro"][0], nc["centro"][1], lift(nc["centro"][2])), parent=body_root)
    bpy.ops.mesh.primitive_cube_add(size=nc["lado"], location=(nc["centro"][0], nc["centro"][1], lift(nc["centro"][2])),
                                    rotation=(math.radians(35), math.radians(45), 0))
    finish(active(), "core", M["nucleo"], core_root, flat=True)

    pr = B["propulsor"]
    thr = eb.empty("jnt_hover_emitter", (0, 0, lift(pr["z"])), parent=body_root)
    bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=pr["radio"] * 0.45, radius2=pr["radio"], depth=pr["alto"], location=(0, 0, lift(pr["z"])))
    finish(active(), "hover_emitter", M["plata"], thr, flat=True)
    bpy.ops.mesh.primitive_torus_add(major_radius=pr["radio"] * 0.92, minor_radius=0.008, location=(0, 0, lift(pr["z"] + pr["alto"] / 2)))
    finish(active(), "hover_emitter_glow", M["brillo"], thr, smooth=True)
else:
    B = P["cuerpo_ficha"]
    co = B["collar"]

    def octagon(radii, z):
        return [Vector((radii[0] * math.cos(math.radians(22.5 + 45 * i)), radii[1] * math.sin(math.radians(22.5 + 45 * i)), lift(z))) for i in range(8)]

    pf = co["punta_frontal"]
    collar = hull_mesh("body_collar", octagon(co["radios_sup"], co["z"][1]) + octagon(co["radios_inf"], co["z"][0]) + [Vector((pf[0], pf[1], lift(pf[2])))])
    bevel(collar, 0.004, 1)
    finish(collar, "body_collar", M["plata"], body_root, flat=True)

    ns = B["nucleo_esfera"]
    core_root = eb.empty("jnt_core", (0, 0, lift(ns["centro_z"])), parent=body_root)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=ns["radio"], location=(0, 0, lift(ns["centro_z"])))
    finish(active(), "core", M["nucleo"], core_root, smooth=True)

    cb = B["cuenco"]
    # media esfera facetada (cuenco), abierta arriba: deja ver el núcleo desde atrás y desde arriba
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=1, location=(0, 0, lift(cb["borde_z"])))
    bowl = active()
    bowl.scale = cb["radios"]
    apply_scale(bowl)
    bm = bmesh.new()
    bm.from_mesh(bowl.data)
    bmesh.ops.delete(bm, geom=[vv for vv in bm.verts if vv.co.z > 1e-4], context="VERTS")
    bm.to_mesh(bowl.data)
    bm.free()
    solidify(bowl, 0.012, offset=-1)
    finish(bowl, "body_bowl", M["plata"], body_root, flat=True)

    pu = B["punta"]
    thr = eb.empty("jnt_hover_emitter", (0, 0, lift(pu["z"][1])), parent=body_root)
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.004, radius2=pu["radio"], depth=pu["z"][1] - pu["z"][0],
                                    location=(0, 0, lift((pu["z"][0] + pu["z"][1]) / 2)), rotation=(0, 0, math.radians(22.5)))
    finish(active(), "hover_emitter", M["lavanda"], thr, flat=True)
    bpy.ops.mesh.primitive_torus_add(major_radius=pu["radio"] * 0.7, minor_radius=0.007, location=(0, 0, lift(pu["z"][0] + 0.01)))
    finish(active(), "hover_emitter_glow", M["brillo"], thr, smooth=True)

# ---------------------------------------------------------------- brazos y manos
A = P["brazos"]
theta = math.radians(A["manga"]["inclinacion_grados"])
for side in (1, -1):
    tag = "L" if side > 0 else "R"
    sh_pos = Vector((side * A["hombro"]["x"], 0, lift(A["hombro"]["z"])))
    shoulder = eb.empty(f"jnt_shoulder_{tag}", sh_pos, parent=body_root)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=A["hombro"]["radio"], location=sh_pos)
    finish(active(), f"shoulder_ball_{tag}", M["oscuro"], shoulder, smooth=True)

    axis_down = Vector((side * math.sin(theta), 0, -math.cos(theta)))  # de la parte superior a la inferior
    cuff_center = Vector((side * A["manga"]["centro_x"], 0, lift(A["manga"]["centro_z"])))
    rot = Euler((0, -side * theta, 0))
    # brazo superior corto (oscuro) entre hombro y manga
    top_of_cuff = cuff_center - axis_down * (A["manga"]["largo"] / 2)
    mid = (sh_pos + top_of_cuff) / 2
    seg = top_of_cuff - sh_pos
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=A["brazo_superior"]["radio"], depth=seg.length + 0.02, location=mid)
    upper = active()
    upper.rotation_euler = seg.to_track_quat("Z", "Y").to_euler()
    finish(upper, f"upper_arm_{tag}", M["oscuro"], shoulder, smooth=True)

    elbow = eb.empty(f"jnt_elbow_{tag}", top_of_cuff, parent=shoulder)
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=A["manga"]["radio"], depth=A["manga"]["largo"], location=cuff_center, rotation=rot)
    cuff = active()
    bevel(cuff, 0.025, 4)
    finish(cuff, f"forearm_{tag}", M["plata"], elbow, smooth=True)
    rim_c = cuff_center + axis_down * (A["manga"]["largo"] / 2)
    bpy.ops.mesh.primitive_torus_add(major_radius=A["manga"]["radio"] * 0.82, minor_radius=0.009, location=rim_c, rotation=rot)
    finish(active(), f"forearm_{tag}_rim", M["lavanda"], elbow, smooth=True)

    # mano: palma + 3 dedos + pulgar (oscuros), orientada con la manga
    mano = A["mano"]
    wrist_pos = rim_c + axis_down * 0.015
    wrist = eb.empty(f"jnt_wrist_{tag}", wrist_pos, parent=elbow)
    palm_c = wrist_pos + axis_down * (mano["palma"][2] / 2)
    bpy.ops.mesh.primitive_cube_add(size=1, location=palm_c, rotation=rot)
    palm = active()
    palm.scale = mano["palma"]
    apply_scale(palm)
    bevel(palm, 0.018, 3)
    finish(palm, f"hand_{tag}", M["oscuro"], wrist, smooth=True)
    tip_base = palm_c + axis_down * (mano["palma"][2] / 2)
    across = Vector((math.cos(theta), 0, side * math.sin(theta))) * side  # eje transversal de la palma (X local girado)
    for i in range(mano["dedos"]):
        u = i - (mano["dedos"] - 1) / 2
        base = tip_base + Vector((0, u * mano["radio_dedo"] * 2.05, 0)) - axis_down * 0.012
        fc = base + axis_down * (mano["largo_dedo"] / 2)
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=mano["radio_dedo"], depth=mano["largo_dedo"], location=fc,
                                            rotation=(math.radians(u * 10), -side * theta, 0))
        f = active()
        bevel(f, mano["radio_dedo"] * 0.9, 3)
        finish(f, f"finger_{i + 1}_{tag}", M["oscuro"], wrist, smooth=True)
    if mano["pulgar"]:
        tc = palm_c + Vector((-side * 0.02, -mano["palma"][1] / 2 - 0.012, 0)) + axis_down * 0.005
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=mano["radio_dedo"], depth=mano["largo_dedo"] * 0.8, location=tc,
                                            rotation=(math.radians(-35), -side * theta, 0))
        t = active()
        bevel(t, mano["radio_dedo"] * 0.9, 3)
        finish(t, f"thumb_{tag}", M["oscuro"], wrist, smooth=True)

# sockets
eb.empty("socket_face_center", (0, -(ry + v["abombado"]), lift(v["centro_z"])), parent=neck)
eb.empty("socket_top", (0, 0.04, lift(1.0)), parent=neck)

# ---------------------------------------------------------------- render
out = Path(args.out).resolve()
out.mkdir(parents=True, exist_ok=True)
eb.setup_render(resolution=(1000, 1100), samples=48, world_color="#D9D6EA")
eb.studio_lights(target=(0, 0, lift(0.55)))
# suelo con sombra de contacto (referencia visual de la levitación)
bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, 0))
floor = active()
floor.name = "REF_floor"
eb.assign(floor, eb.pbr_material("REF_floor", "#D9D6EA", roughness=0.9))

views = dict(eb.VIEWS)
views["tres-cuartos"] = -35  # el personaje gira hacia su izquierda, como en la ficha
if args.solo_vistas:
    views = {k: views[k] for k in args.solo_vistas.split(",")}
center_z = (1.0 + HOVER) / 2 + 0.03
floor.hide_render = True
eb.turnaround(out, target_height=1.0 + HOVER, center_z=center_z, prefix=f"{args.cuerpo}-", views=views, margin=1.18)
floor.hide_render = False

# vista «héroe» en perspectiva (para comparar con la imagen conceptual)
cam = eb.camera("hero_cam", lens=55)
a = math.radians(-32)
cam.location = Vector((math.sin(a) * 3.4, -math.cos(a) * 3.4, lift(0.72)))
eb.look_at(cam, (0, 0, lift(0.55)))
bpy.context.scene.render.filepath = str(out / f"{args.cuerpo}-heroe.png")
bpy.ops.render.render(write_still=True)

# siluetas: todo negro sobre blanco (comparar contornos con la referencia)
floor.hide_render = True
black = eb.pbr_material("SILHOUETTE", "#000000", roughness=1.0)
bpy.context.view_layer.material_override = black
scene = bpy.context.scene
scene.view_settings.view_transform = "Standard"
scene.world.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0
for o in bpy.data.objects:
    if o.type == "LIGHT":
        o.hide_render = True
eb.turnaround(out, target_height=1.0 + HOVER, center_z=center_z, prefix=f"{args.cuerpo}-silueta-", views={k: views[k] for k in views if k in ("frontal", "lateral")}, margin=1.18)
bpy.context.view_layer.material_override = None
floor.hide_render = False
for o in bpy.data.objects:
    if o.type == "LIGHT":
        o.hide_render = False

# remove cámaras auxiliares de la escena guardada
if args.blend:
    blend = Path(args.blend).resolve()
    blend.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(blend))
    print("BLEND", blend)
if args.glb:
    floor.hide_set(True)
    bpy.data.objects.remove(floor)
    glb = eb.export_glb(out / f"nova_blockout_{args.cuerpo}.glb", apply_modifiers=True)
    print("GLB", glb)

n = sum(1 for o in bpy.data.objects if o.type == "MESH")
print(f"BLOCKOUT_OK cuerpo={args.cuerpo} mallas={n} salida={out}")
