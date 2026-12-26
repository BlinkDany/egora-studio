"""
silhouettes.py — Comparativa de siluetas de NOVA: referencia (ficha) frente a blockout, superpuestas.

Uso (desde studio/):
  npm run blender -- tools/blender/characters/nova/silhouettes.py -- --version v2 [--prefix hibrido-]
  v3: ... -- --version v3 --prefix "" --renders renders/blender/nova/revision/v3

- Referencia: recorte de cada vista de la ficha; máscara = píxeles que difieren del fondo, quedándose solo
  con la región conectada al personaje (descarta el halo del suelo y los textos).
- Blockout: render de silueta (negro sobre blanco) de build_blockout_v*.py.
- Alineación: ambas siluetas se escalan a la misma altura total (pico de la cubierta → punta del
  propulsor) y se alinean por la base y el centro horizontal de su caja.
- Colores: gris = coinciden · rojo = solo referencia (falta volumen) · azul = solo blockout (sobra volumen).
- Imprime IoU (intersección / unión) por vista: 1,0 = silueta idéntica.
Las referencias se leen sin modificarse.
"""
import argparse
import json
import sys
from pathlib import Path

import bpy
import numpy as np

HERE = Path(__file__).resolve()
REPO = HERE.parents[5]
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--version", default="v2")
ap.add_argument("--prefix", default="hibrido-")
ap.add_argument("--renders", default=None, help="carpeta de renders (v3: renders/blender/nova/revision/v3, prefijo vacío)")
args = ap.parse_args(argv)

SHEET = REPO / "docs/personajes/nova/referencias/nova-character-sheet-v1.png.png"
RENDERS = (REPO / "studio" / args.renders) if args.renders else REPO / f"studio/renders/blender/nova/blockout-{args.version}"
OUT = REPO / f"docs/personajes/nova/hoja-modelo/{args.version}/comparativas"
OUT.mkdir(parents=True, exist_ok=True)

# x, y, ancho, alto en la ficha: recortes ajustados al interior de cada panel, por encima del halo del suelo
VIEWS = {
    "frontal": (497, 132, 172, 190),
    "tres-cuartos": (688, 132, 142, 190),
    "lateral": (870, 132, 122, 190),
    "posterior": (1018, 132, 146, 190),
}
H_OUT = 800


def load(path):
    img = bpy.data.images.load(str(path), check_existing=False)
    w, h = img.size
    arr = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(arr)
    bpy.data.images.remove(img)
    return arr.reshape(h, w, 4)[::-1]  # filas de arriba abajo


def save(rgb, path):
    h, w, _ = rgb.shape
    img = bpy.data.images.new(path.stem, w, h, alpha=True)
    rgba = np.concatenate([rgb, np.ones((h, w, 1), dtype=np.float32)], axis=2)[::-1]
    img.pixels.foreach_set(rgba.ravel())
    img.filepath_raw = str(path)
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def component(mask, seed):
    """Región conectada (4-vecinos) a `seed` dentro de la máscara, por dilatación iterativa."""
    reg = np.zeros_like(mask)
    sy, sx = seed
    if not mask[sy, sx]:
        ys, xs = np.nonzero(mask)
        k = np.argmin((ys - sy) ** 2 + (xs - sx) ** 2)
        sy, sx = ys[k], xs[k]
    reg[sy, sx] = True
    while True:
        grow = reg.copy()
        grow[1:] |= reg[:-1]
        grow[:-1] |= reg[1:]
        grow[:, 1:] |= reg[:, :-1]
        grow[:, :-1] |= reg[:, 1:]
        grow &= mask
        if (grow == reg).all():
            return reg
        reg = grow


def crop_box(mask):
    ys, xs = np.nonzero(mask)
    return mask[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def resize(mask, h):
    oh, ow = mask.shape
    w = max(1, round(ow * h / oh))
    yi = (np.arange(h) * oh / h).astype(int)
    xi = (np.arange(w) * ow / w).astype(int)
    return mask[yi][:, xi]


sheet = load(SHEET)
scores = {}
for view, (x, y, w, h) in VIEWS.items():
    rgb = sheet[y:y + h, x:x + w, :3] * 255
    # fondo con degradado: se estima por fila a partir de los bordes izquierdo y derecho del recorte
    left = rgb[:, :4].mean(axis=1)
    right = rgb[:, -4:].mean(axis=1)
    k = np.linspace(0.0, 1.0, w)[None, :, None]
    bg = left[:, None, :] * (1 - k) + right[:, None, :] * k
    ref = np.abs(rgb - bg).sum(axis=2) > 45
    ref = component(ref, (int(h * 0.45), w // 2))
    # rellenar huecos interiores (zonas del personaje con el mismo tono que el fondo)
    outside = component(~ref, (0, 0)) | component(~ref, (0, w - 1)) | component(~ref, (h - 1, 0)) | component(~ref, (h - 1, w - 1))
    ref = ~outside
    ref = resize(crop_box(ref), H_OUT)

    src = RENDERS / f"{args.prefix}silueta-{view}.png"
    if not src.exists():
        continue
    model = load(src)
    lum = model[..., :3].mean(axis=2)
    mod = resize(crop_box(lum < 0.5), H_OUT)

    W = max(ref.shape[1], mod.shape[1]) + 80
    canvas_r = np.zeros((H_OUT + 80, W), bool)
    canvas_m = np.zeros((H_OUT + 80, W), bool)
    for cv, m in ((canvas_r, ref), (canvas_m, mod)):
        ox = (W - m.shape[1]) // 2
        cv[40:40 + H_OUT, ox:ox + m.shape[1]] = m
    both = canvas_r & canvas_m
    union = canvas_r | canvas_m
    iou = both.sum() / union.sum()
    scores[view] = round(float(iou), 3)
    out = np.ones((H_OUT + 80, W, 3), dtype=np.float32)
    out[canvas_r & ~canvas_m] = (0.89, 0.42, 0.42)
    out[canvas_m & ~canvas_r] = (0.33, 0.52, 0.9)
    out[both] = (0.3, 0.3, 0.34)
    save(out, OUT / f"silueta-{view}.png")

(OUT / "siluetas-iou.json").write_text(json.dumps(scores, indent=2), encoding="utf-8")
print("IOU", json.dumps(scores))
