---
name: video-exporter
description: Previsualiza, renderiza y verifica videos de EGORA Studio — MP4 H.264 con la resolución, fps, duración, códec y formato de píxel correctos, comprobados con ffprobe — y entrega la ruta del archivo. Úsala cuando una pieza esté aprobada para render, cuando el usuario pida "renderiza/exporta/dame el MP4", o para verificar un archivo existente.
---

# video-exporter — Render y exportación

## Contexto que debes consultar
- `studio/remotion.config.ts` — códec H.264, `yuv420p`, BT.709, CRF 16 (estándar del proyecto).
- `studio/scripts/render.mjs` y `studio/scripts/verify-render.mjs`.
- Skill oficial `remotion-render` (en `studio/.claude/skills/`) para opciones avanzadas.
- `revision.md` de la pieza: **no renderices la versión final si el veredicto es Bloqueado** o si falta la Aprobación 2.

## Comandos (en `studio/`)
| Acción | Comando |
|---|---|
| Vista previa interactiva | `npm run dev` (Remotion Studio) |
| Frames clave para revisión | `npm run stills -- <Id> 0,90,180[,...] [--safe]` |
| Render + verificación | `npm run render -- <Id> [--version v2]` |
| Verificar un archivo existente | `npm run verify -- <archivo.mp4> --width 1080 --height 1920 --fps 30 --duration 20` |

`npm run render` escribe `renders/<Id>/<Id>-<AAAA-MM-DD>-<versión>.mp4`, lee de la composición sus
dimensiones, fps y duración, y ejecuta `verify-render` automáticamente. Las piezas se sincronizan con el
kit oficial antes de renderizar (`prerender`).

## Pasos
1. Confirma aprobación y veredicto de `brand-guardian`.
2. Ejecuta `npm run render -- <Id> --version <vN>`. Usa una versión nueva por cada iteración; no sobrescribas
   versiones entregadas.
3. Lee la tabla de verificación. Si falla, **no la des por buena**: diagnostica y vuelve a renderizar.
4. Opcional: genera una portada con `npx remotion still <Id> renders/<Id>/<Id>-portada.jpg --frame=<f>`.
5. Entrega: ruta absoluta del MP4, tabla de verificación (códec, resolución, fps, duración, pix_fmt, audio,
   tamaño) y limitaciones (p. ej. sin música).

## Piezas 3D y con audio
- El render 3D usa la GPU (ANGLE, `remotion.config.ts`): ≈ 11–12 s de render por segundo de video.
- Tras el render, comprueba parpadeos: extrae frames (`npx remotion ffmpeg -i <mp4> -vf scale=108:192 f%03d.png`
  en una carpeta temporal) y compara la luminancia media; ningún frame vacío ni saltos bruscos no buscados.
- Si la pieza lleva audio, la tabla debe mostrar `audio: aac`; si muestra «sin audio», revisa el catálogo.

## Sonoridad y subtítulos (piezas con voz)
- Mide la sonoridad del MP4 (`ffmpeg -af loudnorm=print_format=summary` vía `npx remotion ffmpeg`, salida WAV). Objetivo
  propuesto para redes: ≈ −14 a −13 LUFS integrados, pico verdadero ≤ −1 dBTP. Las referencias estudiadas rondan −12 LUFS.
- Entrega el `.srt` junto al MP4 cuando la pieza tenga narración.

## Reglas
- **Nunca afirmes que un video está renderizado si el MP4 no existe y `verify-render` no pasó.**
- No subas ni publiques archivos. No uses servicios de render en la nube (Lambda) sin aprobación.
- Los renders no se versionan en git (`.gitignore`).

## Especificaciones por formato
| Formato | Resolución | fps | Códec | Notas |
|---|---|---|---|---|
| Reel / Historia / TikTok | 1080×1920 | 30 | H.264 yuv420p BT.709 | Zonas seguras verificadas |
| Post 4:5 | 1080×1350 | 30 | H.264 yuv420p BT.709 | |
