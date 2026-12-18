"""
Evaluación local de Chatterbox Multilingual (finetune español latinoamericano, MIT) para Explicado fácil 01.
No es un proveedor de producción todavía: genera las muestras de comparación con el mismo fragmento.

Requiere (no versionado, ver tools/voice/README.md):
  tools/voice/.venv-chatterbox          (chatterbox-tts 0.1.7 + torch 2.6 CPU)
  tools/voice/.cache/chatterbox-v3/     (código v3 del Space oficial + ckpt/ de ResembleAI)
Uso (desde studio/): tools/voice/.venv-chatterbox/Scripts/python.exe tools/voice/evaluacion/chatterbox_latam.py
"""
import sys
from pathlib import Path

import soundfile as sf
import torch

V = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(V / ".cache/chatterbox-v3/chatterbox/src"))
from chatterbox.tts import ChatterboxTTS  # noqa: E402

out = V / ".cache/comparativa"
text = (out / "fragmento.txt").read_text(encoding="utf-8")
model = ChatterboxTTS.from_local(V / ".cache/chatterbox-v3/ckpt", "cpu")
ref = V / ".cache/muestras-ref"
variants = [
    ("chatterbox-latam-voz-integrada", None),
    ("chatterbox-latam-ref-es_mx_f1", ref / "es_mx_f1.wav"),
    ("chatterbox-latam-ref-es_m1", ref / "es_m1.flac"),
]
for name, prompt in variants:
    torch.manual_seed(7)
    wav = model.generate(text, audio_prompt_path=str(prompt) if prompt else None,
                         exaggeration=0.45, cfg_weight=0.4, temperature=0.75, language_id="es")
    sf.write(out / f"{name}.wav", wav.squeeze(0).numpy(), model.sr, subtype="PCM_16")
    print("OK", name, round(wav.shape[-1] / model.sr, 2), flush=True)
