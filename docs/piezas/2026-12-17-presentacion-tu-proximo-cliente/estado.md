# Estado — «Tu próximo cliente ya te escribió» (reel de presentación, v1)

| Campo | Valor |
|---|---|
| Composición | `studio/src/compositions/EgoraPresentacion/` (id `EgoraPresentacion`) |
| Registro / lenguaje | B (historias, humor ligero) · EGORA Flow (interfaz y flujo) |
| Formato | 1080×1920, 30 fps, 30,37 s (911 frames), H.264 + AAC, −13,5 LUFS |
| Paleta | **FC — Flow claro** (propuesta nueva, `theme/series.tsx`): papel cálido, tinta carbón, lavanda profundizado `#5D5CC4`, verde narrativo para «enviar». Cierre en blanco con logotipo oficial variante «claro». |
| Voz | Gemini TTS «Achird» (nivel gratuito, 5 peticiones; caché en `tools/voice/.cache/lineas/EgoraPresentacion-Achird-1.1`) |
| Música | Propia, `public/audio/music/presentacion-v1.wav` (síntesis, acorde final alineado al cierre) |
| Render | `studio/renders/EgoraPresentacion/EGORA-Presentacion-v1.mp4` — **borrador local**, verificado con ffprobe |

## Etapas
| Etapa | Estado |
|---|---|
| Brief, guion y dirección | Entregados por el usuario el 2026-12-17 (guion literal y dirección visual), con autorización de producir y renderizar la v1 como borrador. |
| Implementación | Hecha. |
| Revisión de marca y técnica | `revision.md` (stills en `studio/renders/review/EgoraPresentacion/`). |
| Render v1 | Hecho y verificado. |
| Copy | `copy.md` (propuesta). |
| Aprobación final y publicación | **Pendiente** del usuario. No se publica nada automáticamente. |

## Iteraciones
| Fecha | Versión | Cambio |
|---|---|---|
| 2026-12-17 | v1 | Primer render (`EGORA-Presentacion-v1.mp4`, 30,37 s) con «EGORA Technologies» y logotipo oficial del kit v1. |
| 2026-12-17 | v2 (descartada) | Prueba de cambio de nombre a «EGORA Tech» con wordmark provisional. **El usuario descartó el cambio de nombre**: se revirtió en código, voz y documentos (no hay decisión registrada). El archivo `EGORA-Presentacion-v2.mp4` se conserva solo como referencia y **no debe publicarse**. La versión vigente es la v1. |
