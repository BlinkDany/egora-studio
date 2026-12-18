# Narración — proveedores intercambiables

Las composiciones **solo** leen el manifiesto `public/voice/<Pieza>/<nombre>.json` (audio, líneas con inicio/fin y
palabras con tiempos). Cambiar de proveedor o de toma regenera ese manifiesto; las escenas se reajustan solas.

| Proveedor | Estado | Costo | Notas |
|---|---|---|---|
| `gemini` | ✔ Voz de la serie Explicado fácil | $0, nivel gratuito (10 peticiones/día) | `gemini-3.8-flash-tts` vía API Interactions; voz `Achird`; estilo de interpretación aprobado (muestra 04) en `run.mjs`. Clave `GEMINI_API_KEY` en `tools/voice/.env.txt` (ignorado por git). Uso: `npm run voice -- <Pieza> --provider gemini --voice Achird` |
| `kokoro` | ✔ Implementado | $0, local | Kokoro-82M v1.0 (pesos Apache-2.0), `kokoro-onnx` 0.6.1 (MIT), fonemas espeak-ng `es-419` (vía `espeakng-loader`; espeak-ng es GPL-3.0, se usa como herramienta y no se distribuye). Voces en español: `em_alex`, `ef_dora`, `em_santa` |
| `azure` | ✘ No implementado | Nivel gratuito, requiere cuenta | Solo con autorización (`docs/estrategia/audio-y-voz.md`) |
| `archivo` | ✘ No implementado | $0 | Grabación propia + alineación local por palabra |

## Preparación (una vez)
```
node tools/voice/setup.mjs          # venv con el Python de Blender, dependencias fijadas, modelo verificado por SHA-256
```
`.venv/` y `.cache/` no se versionan (≈ 360 MB).

## Uso
```
npm run voice -- ExplicadoFacil01 --voice em_alex --speed 1.1 --out-name narracion
```
- Guion: `src/compositions/<Pieza>/narracion.guion.json`. Cada línea es una escena; `pausa` (s) tras la línea;
  `pronunciacion` cambia lo que lee la voz sin tocar los subtítulos (p. ej. «API» → «a pe í»).
- Tiempos por palabra: el inicio y el fin de cada línea son reales (detección de voz). Dentro de la línea, el reparto
  es estimado por sílabas. Si un proveedor entrega marcas por palabra, el manifiesto las usa tal cual.
- Voz sintética: etiquetar «Información de IA» en la plataforma y «Voz generada con IA» en el copy.

## Evaluación: Chatterbox Multilingual (español latinoamericano)
Todavía no es un proveedor de producción, solo se usa para la comparativa (`evaluacion/chatterbox_latam.py`). Entorno
aparte (≈ 4 GB, no versionado):
- `.venv-chatterbox`: Python de Blender, torch 2.6.0+cpu, torchaudio 2.6.0+cpu, `chatterbox-tts` 0.1.7 y `setuptools<81`
  (perth necesita `pkg_resources`). Con la red inestable conviene bajar las ruedas con `curl -C -` a `.cache/wheels` e
  instalar con `--no-index --find-links`.
- `.cache/chatterbox-v3/`: código v3 del Space oficial `ResembleAI/Chatterbox-Multilingual-TTS-es-mx-latam` y `ckpt/`
  con `ve.pt`, `conds.pt` y `grapheme_mtl_merged_expanded_v1.json` (de `ResembleAI/chatterbox`), más `s3gen_v3.pt` y
  `t3_es_mx_latam.safetensors` (SHA-256 c66c4517…a063f8) de `ResembleAI/Chatterbox-Multilingual-es-mx-latam`. Todo MIT.
