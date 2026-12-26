"""
review_render.py — Renders de revisión de CUALQUIER versión de NOVA, abriendo su .blend (fuente de verdad).

Uso (desde studio/):
  npm run blender -- tools/blender/characters/nova/review_render.py -- --blend ../assets-src/nova/nova_blockout_v3.blend \
      --out renders/blender/nova/revision/v3 [--vistas] [--principal] [--siluetas] [--neutra] [--presentacion] [--primeros-planos]

El encuadre se calcula a partir de la caja del personaje (suelo → punto más alto), así v1, v2 y v3 salen con
encuadres y escalas EQUIVALENTES aunque sus unidades difieran. Borra cámaras, luces y objetos REF_* que
el .blend pudiera traer y monta siempre el mismo estudio. No guarda el .blend (solo lee).
"""
import argparse
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[2] / "lib"))

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

import egora_bpy as eb  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("--blend", required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--prefix", default="")
for flag in ("vistas", "principal", "siluetas", "neutra", "presentacion", "primeros-planos"):
    ap.add_argument(f"--{flag}", action="store_true")
ap.add_argument("--muestras", type=int, default=64)
args = ap.parse_args(eb.script_args())

bpy.ops.wm.open_mainfile(filepath=str(Path(args.blend).resolve()))
scene = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type in ("CAMERA", "LIGHT") or o.name.startswith("REF_"):
        bpy.data.objects.remove(o)
bpy.context.view_layer.material_override = None
bpy.context.view_layer.update()

MESHES = [o for o in scene.objects if o.type == "MESH" and not o.hide_render]


def bbox(objs):
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    return lo, hi


LO, HI = bbox(MESHES)
H = HI.z  # del suelo (z = 0) al punto más alto: incluye la levitación
out = Path(args.out).resolve()
out.mkdir(parents=True, exist_ok=True)


def studio(world="#D9D6EA"):
    eb.setup_render(resolution=(1000, 1100), samples=args.muestras, world_color=world)
    eb.studio_lights(target=(0, 0, H / 2), scale=H)


def shot(path, res=None):
    if res:
        scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)


def floor(color="#D9D6EA"):
    bpy.ops.mesh.primitive_plane_add(size=12 * H, location=(0, 0, 0))
    f = bpy.context.view_layer.objects.active
    f.name = "REF_floor"
    eb.assign(f, eb.pbr_material("REF_floor_mat", color, roughness=0.9))
    return f


def principal_cam():
    """Vista principal: 3/4 desde la derecha del personaje, cámara algo alta, 50 mm (como la imagen conceptual)."""
    cam = eb.camera("main_cam", lens=50)
    a = math.radians(-34)
    d = 2.1 * H
    cam.location = Vector((math.sin(a) * d, -math.cos(a) * d, 0.72 * H))
    eb.look_at(cam, (0, 0, 0.51 * H))
    return cam


def fit_cam(name, objs, az, el, lens=85, margin=1.25):
    lo, hi = bbox(objs)
    c = (lo + hi) / 2
    radius = (hi - lo).length / 2
    cam = eb.camera(name, lens=lens)
    fov = 2 * math.atan(18 / lens)
    d = radius / math.sin(fov / 2) * margin
    a, e = math.radians(az), math.radians(el)
    cam.location = c + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * d
    eb.look_at(cam, c)
    return cam


VIEWS = dict(eb.VIEWS)
VIEWS["tres-cuartos"] = -35
CZ = H / 2 + 0.01 * H


def views(prefix):
    eb.turnaround(out, target_height=H, center_z=CZ, prefix=prefix, views=VIEWS, margin=1.18, distance=6 * H)


studio()

if args.vistas:
    views(args.prefix)

if args.principal:
    f = floor()
    principal_cam()
    shot(out / f"{args.prefix}principal.png", (1312, 1199))
    bpy.data.objects.remove(f)
    scene.render.resolution_x, scene.render.resolution_y = 1000, 1100

if args.primeros_planos:
    names = {o.name for o in MESHES}
    cap = [o for o in MESHES if o.name.startswith("origami_")]
    if cap:
        fit_cam("cap_cam", cap, -30, 22, lens=85, margin=1.15)
        shot(out / f"{args.prefix}primer-plano-cubierta.png", (1200, 1000))
        fit_cam("cap_back_cam", cap, 150, 28, lens=85, margin=1.15)
        shot(out / f"{args.prefix}primer-plano-cubierta-trasera.png", (1200, 1000))
    hand = [o for o in MESHES if o.name.endswith("_R") and (o.name.startswith(("hand_", "finger_", "thumb_", "forearm_R")))]
    if hand:
        fit_cam("hand_cam", hand, -55, 5, lens=85, margin=1.1)
        shot(out / f"{args.prefix}primer-plano-manos.png", (1000, 1200))
    scene.render.resolution_x, scene.render.resolution_y = 1000, 1100

if args.neutra:
    clay = eb.pbr_material("REF_clay", "#BFBEC6", roughness=0.62)
    bpy.context.view_layer.material_override = clay
    f = floor()
    principal_cam()
    shot(out / f"{args.prefix}neutra-principal.png", (1312, 1199))
    bpy.data.objects.remove(f)
    scene.render.resolution_x, scene.render.resolution_y = 1000, 1100
    eb.turnaround(out, target_height=H, center_z=CZ, prefix=f"{args.prefix}neutra-", views={"frontal": 0, "lateral": 90}, margin=1.18, distance=6 * H)
    bpy.context.view_layer.material_override = None

if args.siluetas:
    black = eb.pbr_material("REF_silhouette", "#000000", roughness=1.0)
    bpy.context.view_layer.material_override = black
    scene.view_settings.view_transform = "Standard"
    bg = scene.world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (1, 1, 1, 1)
    bg.inputs["Strength"].default_value = 1.0
    for o in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        o.hide_render = True
    views(f"{args.prefix}silueta-")
    bpy.context.view_layer.material_override = None
    for o in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        o.hide_render = False
    studio()

if args.presentacion:
    # materiales e iluminación PROVISIONALES (no son el look final): fondo lavanda, contraluz energético #B78CFF
    for o in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        bpy.data.objects.remove(o)
    eb.setup_render(resolution=(1312, 1199), samples=max(args.muestras, 96), world_color="#CDC3E8")
    try:
        scene.eevee.use_raytracing = True
    except AttributeError:
        pass

    def area(name, loc, energy, size, color):
        data = bpy.data.lights.new(name, "AREA")
        data.energy, data.size, data.color = energy * H * H, size * H, color
        obj = bpy.data.objects.new(name, data)
        scene.collection.objects.link(obj)
        obj.location = Vector(loc) * H
        eb.look_at(obj, (0, 0, 0.55 * H))

    area("key", (-1.6, -2.4, 2.6), 300, 1.4, (1.0, 0.97, 0.95))
    area("fill", (2.4, -1.6, 1.0), 90, 2.5, (0.86, 0.84, 1.0))
    area("rim", (1.0, 2.6, 2.0), 380, 1.2, (0.72, 0.55, 1.0))
    f = floor("#CFC6EA")
    bpy.ops.mesh.primitive_circle_add(vertices=64, radius=0.22 * H, fill_type="NGON", location=(0, 0, 0.002 * H))
    glow = bpy.context.view_layer.objects.active
    glow.name = "REF_glow"
    eb.assign(glow, eb.pbr_material("REF_glow_mat", "#B78CFF", emission="#B78CFF", emission_strength=1.2))
    energy = bpy.data.materials.get("energy_violet")
    if energy:
        energy.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 3.0
    principal_cam()
    shot(out / f"{args.prefix}presentacion.png", (1312, 1199))

print("REVIEW_OK", out, "H=", round(H, 4))
