"""
egora_bpy — utilidades compartidas para los scripts de Blender de EGORA Studio.

Se importan añadiendo esta carpeta al path:
    import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "lib"))
Reglas: deterministas (sin aleatorio sin semilla), unidades en metros, Y-arriba al exportar (glTF),
Z-arriba dentro de Blender (convención de Blender).
"""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector


def script_args():
    """Argumentos pasados tras `--` en la línea de comandos."""
    argv = sys.argv
    return argv[argv.index("--") + 1 :] if "--" in argv else []


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    return scene


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(hex_color, alpha=1.0):
    h = hex_color.lstrip("#")
    return tuple(srgb_to_linear(int(h[i : i + 2], 16) / 255) for i in (0, 2, 4)) + (alpha,)


def pbr_material(name, color="#C5C7CE", metallic=0.0, roughness=0.5, emission=None, emission_strength=0.0, alpha=1.0):
    """Material Principled BSDF con nombre estable (el nombre es contrato con el código)."""
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = hex_rgba(color)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Alpha"].default_value = alpha
    if emission:
        bsdf.inputs["Emission Color"].default_value = hex_rgba(emission)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    mat.diffuse_color = hex_rgba(color)
    return mat


def assign(obj, mat):
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    return obj


def empty(name, location=(0, 0, 0), parent=None, kind="PLAIN_AXES", size=0.05):
    e = bpy.data.objects.new(name, None)
    e.empty_display_type = kind
    e.empty_display_size = size
    e.location = location
    bpy.context.scene.collection.objects.link(e)
    if parent:
        e.parent = parent
    return e


def parent_keep(child, parent):
    """Emparenta conservando la posición en el mundo."""
    bpy.context.view_layer.update()  # sin esto, matrix_world puede estar desactualizada tras cambiar location/rotation
    mw = child.matrix_world.copy()
    child.parent = parent
    child.matrix_world = mw


def look_at(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def setup_render(resolution=(1080, 1080), samples=32, engine="BLENDER_EEVEE", film_transparent=False, world_color="#E9E8F4"):
    scene = bpy.context.scene
    scene.render.engine = engine
    scene.render.resolution_x, scene.render.resolution_y = resolution
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = film_transparent
    scene.view_settings.view_transform = "AgX"
    if engine == "CYCLES":
        scene.cycles.samples = samples
        scene.cycles.use_denoising = True
    else:
        try:
            scene.eevee.taa_render_samples = samples
        except AttributeError:
            pass
    world = scene.world or bpy.data.worlds.new("World")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = hex_rgba(world_color)
    bg.inputs["Strength"].default_value = 0.6
    return scene


def studio_lights(target=(0, 0, 0.6), scale=1.0):
    """Clave + relleno + contraluz, equivalentes al preset «estudio» de src/three/lighting."""
    def area(name, loc, energy, size, color=(1, 1, 1)):
        data = bpy.data.lights.new(name, "AREA")
        data.energy = energy * scale * scale
        data.size = size * scale
        data.color = color
        obj = bpy.data.objects.new(name, data)
        obj.location = Vector(loc) * scale
        bpy.context.scene.collection.objects.link(obj)
        look_at(obj, target)
        return obj

    area("key", (2.2, -2.6, 2.8), 260, 1.6)
    area("fill", (-2.8, -1.8, 1.4), 70, 2.5, (0.92, 0.93, 1.0))
    area("rim", (-1.2, 2.6, 2.4), 180, 1.2, (0.86, 0.85, 0.98))


def camera(name="cam", lens=85, ortho_scale=None):
    data = bpy.data.cameras.new(name)
    if ortho_scale:
        data.type = "ORTHO"
        data.ortho_scale = ortho_scale
    else:
        data.lens = lens
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.scene.camera = obj
    return obj


VIEWS = {
    # nombre: (azimut en grados desde el frente; el frente del personaje mira a -Y)
    "frontal": 0,
    "tres-cuartos": 35,
    "lateral": 90,
    "posterior": 180,
}


def turnaround(out_dir, target_height, center_z, prefix="", ortho=True, distance=6.0, margin=1.25, views=VIEWS):
    """Renderiza vistas estándar del personaje (ortográficas para comparar proporciones)."""
    out = Path(out_dir).resolve()  # Blender interpreta rutas relativas respecto al .blend, no al cwd
    out.mkdir(parents=True, exist_ok=True)
    cam = camera(ortho_scale=target_height * margin if ortho else None)
    paths = []
    for name, az in views.items():
        a = math.radians(az)
        cam.location = Vector((math.sin(a) * distance, -math.cos(a) * distance, center_z))
        look_at(cam, (0, 0, center_z))
        bpy.context.scene.render.filepath = str(out / f"{prefix}{name}.png")
        bpy.ops.render.render(write_still=True)
        paths.append(bpy.context.scene.render.filepath)
    return paths


def export_glb(path, extras=True, apply_modifiers=False):
    path = Path(path).resolve()
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(path),
        export_format="GLB",
        export_yup=True,
        export_extras=extras,
        export_animation_mode="ACTIONS",
        export_apply=apply_modifiers,  # True anula la exportación de shape keys
        export_materials="EXPORT",
    )
    return path
