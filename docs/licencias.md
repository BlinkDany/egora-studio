# Licencias y derechos de uso

Revisión: 2026-12-09. Actualizar antes de cada uso comercial nuevo.

## Remotion (software de producción)
- Versión instalada: **4.0.549** (todas las dependencias `@remotion/*` fijadas a la misma versión).
- **Licencia gratuita** (LICENSE.md vigente de Remotion 4): individuos, organizaciones con fines de lucro
  de **hasta 3 empleados** y organizaciones sin fines de lucro. Permite uso comercial para crear videos e
  imágenes. Remotion no impone restricciones sobre el contenido generado.
- **Company License** obligatoria si la organización no cumple lo anterior:
  Creators USD 25/mes por puesto; Automators USD 0,01 por render (mínimo USD 100/mes); Enterprise desde USD 500/mes.
- **Remotion 5.0 (anunciado, sin fecha):** el umbral pasa a «4 o más personas de plantilla» contando
  explícitamente fundadores y contratistas. Quedarse en 4.x mantiene los términos actuales; actualizar a 5.0
  implica aceptar los nuevos.
- **Estado: PENDIENTE DE CONFIRMACIÓN.** Usar la licencia gratuita requiere que EGORA Technologies tenga
  como máximo 3 personas (recomendado contar también fundadores y contratistas, criterio de 5.0).
  Si se superan, adquirir la Company License antes del uso comercial.
- Fuentes: https://www.remotion.dev/docs/license · https://www.remotion.dev/docs/license/pricing ·
  https://www.remotion.dev/docs/license/5-0-changes · https://github.com/remotion-dev/remotion/blob/main/LICENSE.md

## Tipografías
| Fuente | Archivo | Licencia | Origen |
|---|---|---|---|
| Sora (variable) | `studio/public/fonts/sora/Sora-Variable.ttf` | SIL OFL 1.1 (`OFL.txt` adjunto) | github.com/google/fonts — `ofl/sora` |
| Montserrat (variable) | `studio/public/fonts/montserrat/Montserrat-Variable.ttf` | SIL OFL 1.1 (`OFL.txt` adjunto) | github.com/google/fonts — `ofl/montserrat` |

La OFL permite uso comercial, incrustación y uso en videos. No vender las fuentes por separado.

## 3D (prueba técnica 2026-12-10)
| Paquete | Versión | Licencia |
|---|---|---|
| `@remotion/three` | 4.0.549 | Licencia Remotion (ver arriba) |
| `three` | 0.187.0 | MIT |
| `@react-three/fiber` | 9.8.2 | MIT |
| `@react-three/postprocessing` | 3.2.2 | MIT |
| `postprocessing` | 6.39.6 | Zlib |

Recursos de prueba en `studio/public/assets/lab/` (modelo `tubos-pvc.glb` y rostros SVG): generados por EGORA Studio, sin terceros.

### Modelos 3D de terceros
| Archivo | Autor | Origen | Licencia | Uso | Fecha |
|---|---|---|---|---|---|
| `studio/public/assets/lab/robot-expressive/RobotExpressive.glb` | Tomás Laulhé (Quaternius); morph targets: Don McCurdy | github.com/mrdoob/three.js — `examples/models/gltf/RobotExpressive` (r180) | CC0 1.0 | Solo laboratorio (RiggedCharacterTest) | 2026-12-10 |

Toda salida de IA (Meshy, etc.) se registra aquí con la herramienta, el plan y la atribución exigida.

## Recursos de marca
| Recurso | Estado |
|---|---|
| `EGORA/EGORA-kit-v1` | Propiedad de EGORA. Provisional (pendiente de aprobación final y validación legal del nombre). |
| `EGORA/Logotipo futurista EGORA púrpura.png` | Concepto generado (según `LEEME.txt`). Solo referencia interna de dirección artística. |

## Música, imágenes, voces
Solo se usan recursos con licencia de uso comercial documentada aquí.
Las composiciones aceptan audio por props (`soundtrack`) desde `studio/public/audio/` y, desde 2026-12-10, por el catálogo `src/audio/` con archivos en `studio/public/assets/audio/` (`@remotion/media` 4.0.549).

| Archivo | Título / autor | Fuente | Licencia | Fecha |
|---|---|---|---|---|
| `studio/public/assets/lab/audio/{pop,whoosh,boing}.wav` | SFX sintéticos de prueba | `studio/scripts/make-lab-sfx.mjs` (generados en el repo) | Propios — solo laboratorio | 2026-12-10 |
| `studio/public/audio/sfx/*.wav` (14 efectos) | Biblioteca de SFX de EGORA Studio | `studio/scripts/make-sfx.mjs` (síntesis determinista en el repo, sin muestras de terceros) | **Propia** (EGORA Technologies), uso comercial | 2026-12-12 |
| `studio/public/audio/music/curioso-ef01.wav` | «Curioso» — fondo electrónico ligero (Fa mayor) | `studio/scripts/make-music.mjs` (síntesis determinista en el repo, sin muestras ni loops de terceros) | **Propia** (EGORA Technologies), uso comercial | 2026-12-15 |
| `studio/public/voice/ExplicadoFacil01/narracion.wav` | Narración de Explicado fácil 01, voz «Achird» | Gemini TTS `gemini-3.8-flash-tts` (API Interactions, nivel gratuito), generada con `npm run voice -- ExplicadoFacil01 --provider gemini --voice Achird` | Salida de IA: ver «Voces generadas con IA» | 2026-12-13/15 |
| `studio/public/audio/music/presentacion-v1.wav` | Fondo para el reel de presentación (Fa mayor, 93 BPM, acorde final a 25,8 s) | `npm run music -- presentacion-v1 --seconds 31 --bpm 96 --end 25.8` (síntesis determinista, sin muestras de terceros) | **Propia** (EGORA Technologies), uso comercial | 2026-12-17 |
| `studio/public/voice/EgoraPresentacion/narracion.wav` | Narración del reel «Tu próximo cliente ya te escribió», voz «Achird» | Gemini TTS `gemini-3.8-flash-tts` (nivel gratuito, 5 peticiones; se usa la toma original), `npm run voice -- EgoraPresentacion --provider gemini --voice Achird` | Salida de IA: ver «Voces generadas con IA» | 2026-12-17 |

### Voces generadas con IA (Gemini TTS)
Verificado el 2026-12-15 en «Gemini API Additional Terms of Service», vigentes desde el 2026-03-23
(https://aistudio.google.com/docs/terms):
- **Propiedad:** «Google won't claim ownership over that content». El responsable del uso es EGORA.
- **Uso comercial:** el servicio es «for professional or business purposes». La página no contiene ninguna
  restricción al uso comercial o en producción de lo generado en el nivel gratuito. No es asesoría legal.
- **Edad:** 18 años o más para usar la API.
- **Nivel gratuito:** Google usa entradas y salidas para mejorar sus productos, con posible revisión humana.
  Solo se envían el guion y el audio de la narración; nunca datos personales, de clientes ni confidenciales.
  Límite observado: 10 peticiones/día para `gemini-3.8-flash-tts`.
- **Voz:** precompilada del catálogo de Gemini («Achird»); **no** es un clon de una persona real.
- **Divulgación:** estos términos no la exigen; EGORA la aplica por transparencia y por las normas de cada red:
  activar la etiqueta de IA al publicar y mencionarlo en el copy.
- **Sin coste:** la clave opera en el nivel gratuito (lo confirma el mensaje de límite «Free Tier»). Pasar a
  un nivel de pago evitaría el uso de datos para mejorar productos, pero requiere autorización expresa (gasto).

Catálogo en código: `studio/src/audio/catalog.ts` (cada entrada declara su licencia).

## Skills de terceros
`studio/.claude/skills/remotion-*` — skills oficiales de Remotion (github.com/remotion-dev/skills),
instaladas el 2026-12-09 con `npx skills add remotion-dev/skills --agent claude-code`.
