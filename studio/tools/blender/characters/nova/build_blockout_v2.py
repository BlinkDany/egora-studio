"""
build_blockout_v2 — BLOCKOUT v2 de NOVA (fidelidad artística; sin detalle final, sin rig, sin animación).

Uso (desde studio/):
  npm run blender -- tools/blender/characters/nova/build_blockout_v2.py -- \
      --out renders/blender/nova/blockout-v2 [--blend ../assets-src/nova/nova_blockout_v2.blend] [--glb]

Lee docs/personajes/nova/hoja-modelo/v2/proporciones.json (fuente única).

Técnica (ver hoja-modelo/v2/desviaciones.md):
- Cabeza, cubierta y torso = PLACAS: superficies curvas sobre una superelipsoide, generadas en coordenadas
  angulares (θ, φ), con pliegues en cresta, espesor real (solidify) y juntas entre placas que dejan ver un
  núcleo oscuro. Nada de primitivas sueltas para las formas complejas.
- Módulos laterales, mangas y propulsor = perfiles revolucionados (volumen y anillos concéntricos).
- Aros y ojos = tubos a lo largo de curvas.
- Jerarquía local: cada pieza vive en el espacio de su articulación `jnt_*` (pivotes listos para el rig).
- Escala real en `nova_root` (45 cm sin la levitación, D43).
Los ojos son un MARCADOR TEMPORAL (el rostro final es dinámico, por código).
"""
import argparse
import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[2] / "lib"))

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import egora_bpy as eb  # noqa: E402

REPO = HERE.parents[5]
PROPS = REPO / "docs/personajes/nova/hoja-modelo/v2/proporciones.json"

ap = argparse.ArgumentParser()
ap.add_argument("--out", default="renders/blender/nova/blockout-v2")
ap.add_argument("--prefix", default="hibrido-")
ap.add_argument("--blend", default=None)
ap.add_argument("--glb", action="store_true")
ap.add_argument("--rapido", action="store_true", help="solo frontal y principal, menos muestras")
args = ap.parse_args(eb.script_args())

P = json.loads(PROPS.read_text(encoding="utf-8"))
C = P["colores"]
S = P["escala_m"]
HOVER = P["hover"]

eb.reset_scene()

# ------------------------------------------------------------------ materiales (blockout: provisionales)
M = {
    "plata": eb.pbr_material("shell_metal", C["plata"], metallic=0.55, roughness=0.36),
    "lavanda": eb.pbr_material("accent_lavender", C["lavanda"], metallic=0.3, roughness=0.4),
    "visor": eb.pbr_material("face_glass", C["carbon"], metallic=0.0, roughness=0.22),
    "oscuro": eb.pbr_material("joint_dark", C["carbon"], metallic=0.15, roughness=0.55),
    "nucleo_oscuro": eb.pbr_material("under_shell", C["carbon"], metallic=0.0, roughness=0.7),
    "gema": eb.pbr_material("body_gem", C["carbon"], metallic=0.35, roughness=0.3),
    "energia": eb.pbr_material("energy_violet", C["violeta_luminoso"], roughness=0.3, emission=C["violeta_luminoso"], emission_strength=1.4),
    "ojos": eb.pbr_material("PLACEHOLDER_face_eyes", C["violeta_luminoso"], roughness=0.4, emission=C["violeta_luminoso"], emission_strength=2.0),
}


# ------------------------------------------------------------------ utilidades geométricas
def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def mesh_obj(name, verts, faces, merge=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    obj = link(bpy.data.objects.new(name, me))
    if merge:
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
        bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-7)
        bm.to_mesh(me)
        bm.free()
    return obj


def orient_out(obj, center):
    """Normales hacia fuera respecto a un centro (superficies abiertas)."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.normal_update()
    flip = [f for f in bm.faces if (f.calc_center_median() - Vector(center)).dot(f.normal) < 0]
    if flip:
        bmesh.ops.reverse_faces(bm, faces=flip)
    bm.to_mesh(obj.data)
    bm.free()


def recalc(obj):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()


def shade(obj, angle=32):
    obj.data.shade_smooth()
    obj.data.set_sharp_from_angle(angle=math.radians(angle))


def solidify(obj, thickness, offset=-1.0):
    m = obj.modifiers.new("solidify", "SOLIDIFY")
    m.thickness = thickness
    m.offset = offset
    m.use_even_offset = True
    return m


def bevel(obj, width, segments=2, angle=30):
    m = obj.modifiers.new("bevel", "BEVEL")
    m.width = width
    m.segments = segments
    m.limit_method = "ANGLE"
    m.angle_limit = math.radians(angle)
    m.harden_normals = False
    return m


def node(name, parent, loc=(0, 0, 0), rot=(0, 0, 0), size=0.04):
    e = link(bpy.data.objects.new(name, None))
    e.empty_display_type = "PLAIN_AXES"
    e.empty_display_size = size
    e.parent = parent
    e.location = loc
    e.rotation_euler = [math.radians(a) for a in rot]
    return e


def put(obj, parent, mat, loc=(0, 0, 0), rot=(0, 0, 0)):
    obj.parent = parent
    obj.location = loc
    obj.rotation_euler = [math.radians(a) for a in rot]
    eb.assign(obj, mat)
    return obj


def sdir(th, ph):
    t, p = math.radians(th), math.radians(ph)
    return Vector((math.sin(t) * math.cos(p), -math.cos(t) * math.cos(p), math.sin(p)))


class Shape:
    """Superelipsoide con radios distintos arriba/abajo y afinado inferior."""

    def __init__(self, center, radii, c_top, c_bot, p, taper=0.0):
        self.center = Vector(center)
        self.a, self.b = radii
        self.c_top, self.c_bot, self.p, self.taper = c_top, c_bot, p, taper

    def radius(self, d):
        k = 1.0 - self.taper * max(0.0, -d.z)
        a, b = self.a * k, self.b * k
        c = self.c_top if d.z >= 0 else self.c_bot
        val = (abs(d.x) / a) ** self.p + (abs(d.y) / b) ** self.p + (abs(d.z) / c) ** self.p
        return val ** (-1.0 / self.p)

    def point(self, th, ph, off=0.0):
        d = sdir(th, ph)
        return self.center + d * (self.radius(d) + off)


def tent(x):
    return 1.0 - abs(2.0 * x - 1.0)


def polyline(points):
    """s∈[0,1] → (θ, φ) interpolando linealmente una polilínea."""
    n = len(points) - 1

    def f(s):
        u = min(max(s, 0.0), 1.0) * n
        i = min(int(u), n - 1)
        k = u - i
        (t0, p0), (t1, p1) = points[i], points[i + 1]
        return (t0 + (t1 - t0) * k, p0 + (p1 - p0) * k)

    return f


def loft(name, shape, A, B, off, ns=24, nt=14, origin=(0, 0, 0), uv=None, flat=0.0, clear=0.0):
    """Superficie entre las curvas angulares A(s) y B(s) proyectada sobre `shape` con desplazamiento off(s,t).

    flat ∈ [0, 1] mezcla la superficie curva con la superficie reglada (rectas entre A(s) y B(s)): facetas
    planas tipo origami. `clear` es la holgura mínima sobre la forma base (evita atravesar la carcasa).
    """
    o = Vector(origin)
    verts, faces = [], []
    for j in range(nt + 1):
        t = j / nt
        for i in range(ns + 1):
            s = i / ns
            if uv:
                th, ph = uv(s, t)
            else:
                a, b = A(s), B(s)
                th, ph = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
            p = shape.point(th, ph, off(s, t, th, ph))
            if flat > 0.0:
                a, b = A(s), B(s)
                pa = shape.point(a[0], a[1], off(s, 0.0, a[0], a[1]))
                pb = shape.point(b[0], b[1], off(s, 1.0, b[0], b[1]))
                p = pa.lerp(pb, t).lerp(p, 1.0 - flat)
            if clear > 0.0:
                d = p - shape.center
                rmin = shape.radius(d.normalized()) + clear
                if d.length < rmin:
                    p = shape.center + d.normalized() * rmin
            verts.append(p - o)
    for j in range(nt):
        for i in range(ns):
            v0 = j * (ns + 1) + i
            faces.append((v0, v0 + 1, v0 + ns + 2, v0 + ns + 1))
    obj = mesh_obj(name, verts, faces)
    orient_out(obj, shape.center - o)
    return obj


def plate(name, shape, A, B, off, mat, parent, origin, thick, bev, ns=24, nt=14, angle=32, uv=None, flat=0.0, clear=0.0):
    obj = loft(name, shape, A, B, off, ns, nt, origin, uv, flat, clear)
    shade(obj, angle)
    solidify(obj, thick)
    bevel(obj, bev)
    return put(obj, parent, mat)


def tube(name, pts, radius, closed=True, segs=12):
    """Tubo de sección circular a lo largo de puntos (transporte paralelo del marco)."""
    n = len(pts)
    verts, faces = [], []
    nrm = None
    for i, p in enumerate(pts):
        if closed:
            tng = (pts[(i + 1) % n] - pts[i - 1]).normalized()
        else:
            tng = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        if nrm is None:
            ref = Vector((0, 0, 1)) if abs(tng.z) < 0.9 else Vector((1, 0, 0))
            nrm = tng.cross(ref).normalized()
        else:
            nrm = (nrm - tng * nrm.dot(tng)).normalized()
        bi = tng.cross(nrm)
        for k in range(segs):
            a = 2 * math.pi * k / segs
            verts.append(p + (nrm * math.cos(a) + bi * math.sin(a)) * radius)
    rng = n if closed else n - 1
    for i in range(rng):
        i2 = (i + 1) % n
        for k in range(segs):
            k2 = (k + 1) % segs
            faces.append((i * segs + k, i * segs + k2, i2 * segs + k2, i2 * segs + k))
    if not closed:
        faces.append(tuple(reversed(range(segs))))
        faces.append(tuple(range((n - 1) * segs, n * segs)))
    obj = mesh_obj(name, verts, faces, merge=False)
    recalc(obj)
    obj.data.shade_smooth()
    return obj


def lathe(name, prof, segs=64, closed=False):
    """Revoluciona un perfil [(r, z)] alrededor del eje Z local."""
    verts, faces = [], []
    n = len(prof)
    for k in range(segs):
        a = 2 * math.pi * k / segs
        for r, z in prof:
            verts.append(Vector((r * math.cos(a), r * math.sin(a), z)))
    rng = n if closed else n - 1
    for k in range(segs):
        k2 = (k + 1) % segs
        for i in range(rng):
            i2 = (i + 1) % n
            faces.append((k * n + i, k2 * n + i, k2 * n + i2, k * n + i2))
    obj = mesh_obj(name, verts, faces)
    recalc(obj)
    shade(obj, 40)
    return obj


def torus(name, major, minor, z=0.0, segs=64):
    pts = [Vector((major * math.cos(2 * math.pi * k / segs), major * math.sin(2 * math.pi * k / segs), z)) for k in range(segs)]
    return tube(name, pts, minor, closed=True, segs=12)


def capsule(name, length, r, segs=20):
    prof = [(r * math.sin(math.radians(a)), -r + r * math.cos(math.radians(a))) for a in range(0, 91, 15)]
    prof += [(r * math.cos(math.radians(b)), -(length - r) - r * math.sin(math.radians(b))) for b in range(0, 91, 15)]
    return lathe(name, prof, segs)


# ------------------------------------------------------------------ jerarquía
root = link(bpy.data.objects.new("nova_root", None))
root.empty_display_type = "ARROWS"
root.scale = (S, S, S)
body_root = node("body_root", root, (0, 0, HOVER))
H = P["cabeza"]
NECK_Z = H["cuello_z"]
neck = node("jnt_neck", body_root, (0, 0, NECK_Z))
NECK_O = (0, 0, NECK_Z)  # origen local de las piezas de la cabeza en coordenadas del cuerpo

# ------------------------------------------------------------------ cabeza
head = Shape((0, 0, H["centro_z"]), H["radios"], H["radio_sup"], H["radio_inf"], H["exponente"], H["afinado_inferior"])
PL = H["placa"]
GAP = PL["junta_grados"] / 2

# núcleo oscuro bajo las placas (se ve por las juntas)
core_shell = loft("head_under_shell", head, lambda s: (-180 + 360 * s, -90), lambda s: (-180 + 360 * s, 90),
                  lambda s, t, th, ph: H["nucleo_oscuro_offset"], ns=72, nt=36, origin=NECK_O)
shade(core_shell, 60)
put(core_shell, neck, M["nucleo_oscuro"])

# visor
V = P["visor"]
vc, vs, vp = V["centro"], V["semiejes"], V["exponente"]


def visor_edge(alpha_deg, scale=1.0):
    a = math.radians(alpha_deg)
    c, s = math.cos(a), math.sin(a)
    return (vc[0] + scale * vs[0] * math.copysign(abs(c) ** (2 / vp), c),
            vc[1] + scale * vs[1] * math.copysign(abs(s) ** (2 / vp), s))


def glass_off(t):  # t: 0 en el borde, 1 en el centro
    r = 1.0 - t
    return V["offset_borde"] + V["abombado"] * (1.0 - r * r)


glass = loft("face_glass", head, lambda s: visor_edge(360 * s), lambda s: (vc[0], vc[1]),
             lambda s, t, th, ph: glass_off(t), ns=96, nt=20, origin=NECK_O)
shade(glass, 60)
put(glass, neck, M["visor"])
rim_pts = [head.point(*visor_edge(a), V["aro"]["offset"]) - Vector(NECK_O) for a in range(0, 360, 3)]
put(tube("face_rim", rim_pts, V["aro"]["radio"]), neck, M["plata"])

# placas del rostro (anillo alrededor del visor)
FR = P["placas_rostro"]
oe = FR["exterior"]


def outer_edge(alpha_deg):
    a = math.radians(alpha_deg)
    c, s = math.cos(a), math.sin(a)
    q = oe["exponente"]
    return (vc[0] + oe["semiejes"][0] * math.copysign(abs(c) ** (2 / q), c),
            vc[1] + oe["semiejes"][1] * math.copysign(abs(s) ** (2 / q), s))


for seg in FR["segmentos"]:
    a0, a1 = seg["alfa"]
    crease = seg["pliegue"]
    plate(seg["nombre"], head,
          lambda s, a0=a0, a1=a1: visor_edge(a0 + (a1 - a0) * s),
          lambda s, a0=a0, a1=a1: outer_edge(a0 + (a1 - a0) * s),
          lambda s, t, th, ph, c=crease: c * max(0.0, 1.0 - abs(t - 0.35) / 0.35) if t < 0.7 else 0.0,
          M["plata"], neck, NECK_O, PL["espesor"], PL["bisel"], ns=32, nt=14)

# placas traseras
BK = P["placas_traseras"]


def quad(t0, t1, p0, p1):
    return (lambda s: (t0 + (t1 - t0) * s, p0)), (lambda s: (t0 + (t1 - t0) * s, p1))


fr = BK["franja"]
A_, B_ = quad(fr["theta"][0], fr["theta"][1], fr["phi"][0], fr["phi"][1])
plate("back_stripe", head, A_, B_, lambda s, t, th, ph: fr["offset"], M["lavanda"], neck, NECK_O, PL["espesor"], PL["bisel"], ns=8, nt=30)
for bp in BK["laterales"]:
    A_, B_ = quad(bp["theta"][0], bp["theta"][1], bp["phi"][0], bp["phi"][1])
    plate(bp["nombre"], head, A_, B_, lambda s, t, th, ph: 0.0, M["plata"], neck, NECK_O, PL["espesor"], PL["bisel"], ns=24, nt=20)
pb = BK["base"]["phi"]
plate("head_plate_base", head, lambda s: (-180 + 360 * s, pb), lambda s: (-180 + 360 * s, -90),
      lambda s, t, th, ph: 0.0, M["plata"], neck, NECK_O, PL["espesor"], PL["bisel"], ns=48, nt=8)
rn = BK["ranura"]
A_, B_ = quad(rn["theta"][0], rn["theta"][1], rn["phi"][0], rn["phi"][1])
plate("back_slot_glow", head, A_, B_, lambda s, t, th, ph: 0.007, M["energia"], neck, NECK_O, 0.006, 0.001, ns=8, nt=3)

# cubierta origami
CU = P["cubierta"]
pk = CU["pico"]


def cap_off(s, t, th, ph, crease=True):
    o = CU["offset_base"]
    if ph > pk["desde_phi"]:
        o += pk["altura"] * ((ph - pk["desde_phi"]) / (90 - pk["desde_phi"])) ** pk["potencia"]
    if crease:
        o += CU["pliegue"] * tent(s) * (1.0 - 0.85 * t)
    return o


for pe in CU["petalos"]:
    edge = polyline(pe["borde"])
    crease = pe.get("pliegue", CU["pliegue"])
    plate(pe["nombre"], head, edge, lambda s, edge=edge: (edge(s)[0], 90.0),
          lambda s, t, th, ph, c=crease: cap_off(s, t, th, ph, crease=False) + c * tent(s) * (1.0 - 0.85 * t),
          M["lavanda"], neck, NECK_O, CU["espesor"], 0.004, ns=24, nt=18, angle=25, flat=CU["planitud"], clear=CU["holgura"])

# aleta: un pétalo levantado que nace de la cubierta (mismo espesor, bisel y material)
AL = CU["aleta"]
t_mid = (AL["theta"][0] + AL["theta"][1]) / 2
t_half = (AL["theta"][1] - AL["theta"][0]) / 2


def fin_uv(s, t):
    # contorno redondeado: cada fila se estrecha según un cuarto de elipse hacia la punta
    w = math.sqrt(max(0.04, 1.0 - t * t))
    return (t_mid + (2 * s - 1) * t_half * w, AL["phi_base"] + (AL["phi_punta"] - AL["phi_base"]) * t)


def fin_off(s, t, th, ph):
    # nace de la cubierta y se separa de ella como un pliegue levantado
    return cap_off(0.5, 0.0, th, ph, crease=False) + CU["espesor"] * 0.5 + AL["elevacion"] * t ** AL["potencia"] + 0.008 * tent(s)


plate(AL["nombre"], head, None, None, fin_off, M["lavanda"], neck, NECK_O, CU["espesor"], 0.004, ns=16, nt=16, angle=25, uv=fin_uv)

# módulos laterales
ML = P["modulos_laterales"]
for side in (1, -1):
    tag = "L" if side > 0 else "R"
    th = ML["theta"] * side
    d = sdir(th, ML["phi"])
    base = head.point(th, ML["phi"], -ML["hundimiento"]) - Vector(NECK_O)
    # orientar Z local según la dirección radial (sin balanceo)
    pivot = node(f"jnt_side_module_{tag}", neck, base, (0, 0, 0))
    pivot.rotation_mode = "QUATERNION"
    pivot.rotation_quaternion = d.to_track_quat("Z", "Y")
    put(lathe(f"side_module_{tag}", ML["perfil_carcasa"], 72), pivot, M["plata"])
    al = ML["anillo_lavanda"]
    put(torus(f"side_module_{tag}_ring", al["radio"], al["grosor"], al["altura"]), pivot, M["lavanda"])
    lu = ML["anillo_luz"]
    put(torus(f"side_module_{tag}_glow", lu["radio"], lu["grosor"], lu["altura"]), pivot, M["energia"])
    le = ML["lente"]
    lens = lathe(f"side_module_{tag}_lens", [(0.0, le["altura"] + 0.006), (le["radio"] * 0.6, le["altura"] + 0.004), (le["radio"], le["altura"])], 48)
    put(lens, pivot, M["visor"])

# ojos (MARCADOR TEMPORAL)
RM = P["rostro_marcador"]
for (et, ep), tag in zip(RM["ojos"], ("R", "L")):
    pts = []
    for a in range(10, 171, 8):
        th = et + RM["semiejes"][0] * math.cos(math.radians(a))
        ph = ep + RM["semiejes"][1] * math.sin(math.radians(a))
        u = (th - vc[0]) / vs[0]
        w = (ph - vc[1]) / vs[1]
        r = (abs(u) ** vp + abs(w) ** vp) ** (1 / vp)
        pts.append(head.point(th, ph, glass_off(1.0 - r) + 0.003) - Vector(NECK_O))
    put(tube(f"PLACEHOLDER_eye_{tag}", pts, RM["grosor"], closed=False, segs=10), neck, M["ojos"])

node("socket_face_center", neck, head.point(vc[0], vc[1], glass_off(1.0)) - Vector(NECK_O))
node("socket_top", neck, head.point(0, 90, cap_off(0.5, 1.0, 0, 90)) - Vector(NECK_O))

# cuello
neck_mesh = lathe("neck", [(0.0, -0.04), (0.06, -0.04), (0.066, -0.02), (0.062, 0.0), (0.05, 0.012), (0.0, 0.012)], 32)
put(neck_mesh, neck, M["oscuro"])

# ------------------------------------------------------------------ torso (gema + placas + núcleo)
T = P["torso"]
torso = Shape((0, 0, T["centro_z"]), T["radios"], T["radio_sup"], T["radio_inf"], T["exponente"], T["afinado_inferior"])
gem_shape = Shape((0, 0, T["centro_z"]), [r * T["gema_escala"] for r in T["radios"]], T["radio_sup"] * T["gema_escala"],
                  T["radio_inf"] * T["gema_escala"], 2.0, T["afinado_inferior"])
gem = loft("body_gem", gem_shape, lambda s: (-180 + 360 * s, -90), lambda s: (-180 + 360 * s, 90), lambda *a: 0.0, ns=10, nt=6)
put(gem, body_root, M["gema"])
for poly in gem.data.polygons:
    poly.use_smooth = False

TP = T["placa"]
for pl in T["placas"]:
    if "borde_inf" in pl:
        edge = polyline(pl["borde_inf"])
        A_, B_ = edge, (lambda s, edge=edge, top=pl["phi_sup"]: (edge(s)[0], top))
    else:
        t0, t1 = pl["theta"]
        p0, p1 = pl["phi"]
        sk = pl["sesgo"]
        A_ = (lambda s, t0=t0, t1=t1, p0=p0, sk=sk: (t0 + (t1 - t0) * s, p0 + sk * (s - 0.5)))
        B_ = (lambda s, t0=t0, t1=t1, p1=p1: (t0 + (t1 - t0) * s, p1))
    plate(pl["nombre"], torso, A_, B_, lambda s, t, th, ph: TP["offset"] + TP["pliegue"] * tent(s) * math.sin(math.pi * t),
          M["plata"], body_root, (0, 0, 0), TP["espesor"], 0.003, ns=24, nt=16, angle=28, flat=T["planitud"], clear=TP["espesor"] + 0.004)

N = P["nucleo"]
core_root = node("jnt_core", body_root, N["centro"])
bpy.ops.mesh.primitive_cube_add(size=N["lado"])
cube = bpy.context.view_layer.objects.active
bevel(cube, N["lado"] * 0.08, 2)
put(cube, core_root, M["energia"], rot=N["giro"])
cube.name = "core"
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=N["lado"] * N["cristal_escala"])
crystal = bpy.context.view_layer.objects.active
crystal.name = "core_crystal"
put(crystal, core_root, M["energia"], rot=(0, 45, 20))

# ------------------------------------------------------------------ propulsor (módulo separado)
PR = P["propulsor"]
emit = node("jnt_hover_emitter", body_root, (0, 0, PR["z_superior"]))
EO = PR["z_superior"]
lr = PR["anillo_luz"]
ring = lathe("hover_ring_glow", [(lr["radio_int"], lr["z"] - EO), (lr["radio_ext"], lr["z"] - EO), (lr["radio_ext"], lr["z"] - EO + lr["espesor"]),
                                 (lr["radio_int"], lr["z"] - EO + lr["espesor"])], 64, closed=True)
put(ring, emit, M["energia"])
put(lathe("hover_bowl", [(r, z - EO) for r, z in PR["cuenco"]], 64, closed=True), emit, M["lavanda"])
ab = PR["aro_cuenco"]
put(torus("hover_bowl_rim", ab["radio"], ab["grosor"], ab["z"] - EO), emit, M["plata"])
cu_ = PR["cupula"]
dome = lathe("hover_emitter_glow", [(cu_["radio"] * math.sin(math.radians(a)), cu_["z"] - EO - cu_["alto"] * math.cos(math.radians(a)))
                                    for a in range(0, 91, 10)], 48)
put(dome, emit, M["energia"])

# ------------------------------------------------------------------ brazos y manos (espacio local de cada articulación)
A = P["brazos"]
for side in (1, -1):
    tag = "L" if side > 0 else "R"
    sh = node(f"jnt_shoulder_{tag}", body_root, (side * A["hombro"]["x"], 0, A["hombro"]["z"]), (0, -side * A["hombro"]["apertura_grados"], 0))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=A["hombro"]["radio"])
    ball = bpy.context.view_layer.objects.active
    ball.name = f"shoulder_ball_{tag}"
    ball.data.shade_smooth()
    put(ball, sh, M["oscuro"])
    put(capsule(f"upper_arm_{tag}", A["brazo_superior"]["largo"], A["brazo_superior"]["radio"]), sh, M["oscuro"])
    elbow = node(f"jnt_elbow_{tag}", sh, (0, 0, -A["codo_d"]))
    MG = A["manga"]
    put(lathe(f"forearm_{tag}", MG["perfil"], 64, closed=True), elbow, M["plata"])
    put(torus(f"forearm_{tag}_rim", MG["aro"]["radio"], MG["aro"]["grosor"], MG["aro"]["z"]), elbow, M["lavanda"])

    wrist = node(f"jnt_wrist_{tag}", elbow, (0, 0, -A["muneca_d"]))
    HD = A["mano"]
    bpy.ops.mesh.primitive_cube_add(size=1)
    palm = bpy.context.view_layer.objects.active
    palm.name = f"hand_{tag}"
    palm.scale = HD["palma"]
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel(palm, 0.014, 4, angle=60)
    palm.data.shade_smooth()
    put(palm, wrist, M["oscuro"], loc=(0, 0, HD["palma_centro_z"]))
    palm_bottom = HD["palma_centro_z"] - HD["palma"][2] / 2
    c1, c2 = HD["curvatura_grados"]
    for i, fd in enumerate(HD["dedos"]):
        f1 = node(f"jnt_finger_{i + 1}_1_{tag}", wrist, (0, fd["y"], palm_bottom + 0.006), (0, side * c1, 0), 0.015)
        put(capsule(f"finger_{i + 1}_1_{tag}", HD["falanges"][0], HD["radio_dedo"]), f1, M["oscuro"])
        f2 = node(f"jnt_finger_{i + 1}_2_{tag}", f1, (0, 0, -HD["falanges"][0] + HD["radio_dedo"]), (0, side * c2, 0), 0.012)
        put(capsule(f"finger_{i + 1}_2_{tag}", HD["falanges"][1], HD["radio_dedo"] * 0.95), f2, M["oscuro"])
    TH = HD["pulgar"]
    bx, by, bz = TH["base"]
    t1_, t2_ = TH["curvatura_grados"]
    th1 = node(f"jnt_thumb_1_{tag}", wrist, (-side * bx, by, bz), (-TH["apertura_grados"], side * t1_, 0), 0.015)
    put(capsule(f"thumb_1_{tag}", TH["falanges"][0], HD["radio_dedo"]), th1, M["oscuro"])
    th2 = node(f"jnt_thumb_2_{tag}", th1, (0, 0, -TH["falanges"][0] + HD["radio_dedo"]), (0, side * t2_, 0), 0.012)
    put(capsule(f"thumb_2_{tag}", TH["falanges"][1], HD["radio_dedo"] * 0.95), th2, M["oscuro"])

bpy.context.view_layer.update()

# ------------------------------------------------------------------ render
out = Path(args.out).resolve()
out.mkdir(parents=True, exist_ok=True)
samples = 16 if args.rapido else 64
eb.setup_render(resolution=(1000, 1100), samples=samples, world_color="#D9D6EA")
HEIGHT_W = (1.0 + HOVER) * S
CZ = HEIGHT_W / 2 + 0.01
eb.studio_lights(target=(0, 0, CZ), scale=0.5)
bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0, 0))
floor = bpy.context.view_layer.objects.active
floor.name = "REF_floor"
eb.assign(floor, eb.pbr_material("REF_floor", "#D9D6EA", roughness=0.9))
floor.hide_render = True

views = dict(eb.VIEWS)
views["tres-cuartos"] = -35
if args.rapido:
    views = {"frontal": 0}
eb.turnaround(out, target_height=HEIGHT_W, center_z=CZ, prefix=args.prefix, views=views, margin=1.18, distance=3.0)

# vista principal: encuadre, escala y perspectiva comparables a la imagen conceptual (1312×1199, 3/4, cámara algo alta)
floor.hide_render = False
scene = bpy.context.scene
scene.render.resolution_x, scene.render.resolution_y = 1312, 1199
cam = eb.camera("main_cam", lens=50)
a = math.radians(-34)
dist = 1.05
cam.location = Vector((math.sin(a) * dist, -math.cos(a) * dist, 0.36))
eb.look_at(cam, (0, 0, 0.255))
scene.render.filepath = str(out / f"{args.prefix}principal.png")
bpy.ops.render.render(write_still=True)
scene.render.resolution_x, scene.render.resolution_y = 1000, 1100
floor.hide_render = True

# siluetas (negro sobre blanco) para la comparativa de contornos
if not args.rapido:
    black = eb.pbr_material("SILHOUETTE", "#000000", roughness=1.0)
    vl = bpy.context.view_layer
    vl.material_override = black
    vt = scene.view_settings.view_transform
    scene.view_settings.view_transform = "Standard"
    bg = scene.world.node_tree.nodes["Background"]
    old = (tuple(bg.inputs["Color"].default_value), bg.inputs["Strength"].default_value)
    bg.inputs["Color"].default_value = (1, 1, 1, 1)
    bg.inputs["Strength"].default_value = 1.0
    lights = [o for o in bpy.data.objects if o.type == "LIGHT"]
    for o in lights:
        o.hide_render = True
    eb.turnaround(out, target_height=HEIGHT_W, center_z=CZ, prefix=f"{args.prefix}silueta-", views=views, margin=1.18, distance=3.0)
    vl.material_override = None
    scene.view_settings.view_transform = vt
    bg.inputs["Color"].default_value, bg.inputs["Strength"].default_value = old
    for o in lights:
        o.hide_render = False

if args.blend:
    blend = Path(args.blend).resolve()
    blend.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(blend))
    print("BLEND", blend)
if args.glb:
    bpy.data.objects.remove(floor)
    for o in [o for o in bpy.data.objects if o.type in ("CAMERA", "LIGHT")]:
        bpy.data.objects.remove(o)
    print("GLB", eb.export_glb(out / "nova_blockout_v2.glb", apply_modifiers=True))

n = sum(1 for o in bpy.data.objects if o.type == "MESH")
print(f"BLOCKOUT_OK v2 mallas={n} salida={out}")
