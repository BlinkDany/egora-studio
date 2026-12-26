"""
export_glb.py — Exporta a GLB una versión de NOVA abriendo su .blend (fuente de verdad). Nunca se exporta a mano.

Uso (desde studio/):
  npm run blender -- tools/blender/characters/nova/export_glb.py -- --blend ../assets-src/nova/nova_blockout_v3.blend \
      --out renders/blender/nova/revision/v3/nova_blockout_v3.glb
Después: node scripts/inspect-model.mjs <archivo.glb>
"""
import argparse
import sys
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[2] / "lib"))

import bpy  # noqa: E402

import egora_bpy as eb  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("--blend", required=True)
ap.add_argument("--out", required=True)
args = ap.parse_args(eb.script_args())

bpy.ops.wm.open_mainfile(filepath=str(Path(args.blend).resolve()))
for o in list(bpy.data.objects):
    if o.type in ("CAMERA", "LIGHT") or o.name.startswith("REF_"):
        bpy.data.objects.remove(o)
print("GLB", eb.export_glb(args.out, apply_modifiers=True))
