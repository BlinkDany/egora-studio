"""
smoke_test — comprueba que la cadena Blender → render → GLB funciona en este equipo.
Uso: npm run blender -- tools/blender/smoke_test.py -- <carpeta_salida>
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "lib"))
import bpy  # noqa: E402
import egora_bpy as eb  # noqa: E402

out = Path(eb.script_args()[0] if eb.script_args() else "renders/blender/smoke")
eb.reset_scene()
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.4, location=(0, 0, 0.4), segments=48, ring_count=24)
ball = bpy.context.active_object
ball.name = "smoke_ball"
bpy.ops.object.shade_smooth()
eb.assign(ball, eb.pbr_material("plata_satinada", "#C5C7CE", metallic=0.9, roughness=0.35))
bpy.ops.mesh.primitive_plane_add(size=6)
eb.assign(bpy.context.active_object, eb.pbr_material("suelo", "#E9E8F4", roughness=0.8))
eb.setup_render(resolution=(512, 512), samples=16)
eb.studio_lights(target=(0, 0, 0.4))
paths = eb.turnaround(out, target_height=0.8, center_z=0.4, views={"frontal": 0})
glb = eb.export_glb(out / "smoke.glb")
print("SMOKE_OK", paths, glb, Path(glb).stat().st_size)
