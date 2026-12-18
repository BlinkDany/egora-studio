"""
Proveedor de narración: Kokoro-82M local (kokoro-onnx, MIT; pesos Apache-2.0). Sin red, sin cuentas.

Lo invoca tools/voice/run.mjs; no se usa directamente. Entrada (JSON por argumento):
  {"lines": [{"id": "...", "text": "..."}], "voice": "em_alex", "speed": 1.1, "lang": "es-419", "out": "<carpeta>"}
Salida: <out>/<id>.wav (mono, 16 bits, 24 kHz) por línea y <out>/fonemas.json (fonemas por línea, para el
reparto de tiempos por palabra y para auditar la pronunciación).
"""
import json
import sys
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).resolve().parent.parent
spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
out = Path(spec["out"])
out.mkdir(parents=True, exist_ok=True)

k = Kokoro(str(HERE / ".cache/models/kokoro-v1.0.onnx"), str(HERE / ".cache/models/voices-v1.0.bin"))
phon = {}
for line in spec["lines"]:
    text = line.get("pronunciacion", line["text"])
    audio, sr = k.create(text, voice=spec["voice"], speed=spec.get("speed", 1.0), lang=spec.get("lang", "es-419"))
    sf.write(out / f"{line['id']}.wav", audio, sr, subtype="PCM_16")
    phon[line["id"]] = {"words": [k.tokenizer.phonemize(w, spec.get("lang", "es-419")) for w in line["text"].split()]}
    print("OK", line["id"], round(len(audio) / sr, 2), flush=True)
(out / "fonemas.json").write_text(json.dumps(phon, ensure_ascii=False, indent=1), encoding="utf-8")
