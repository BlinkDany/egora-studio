# EGORA Technologies — Workspace central

@EGORA/CLAUDE.md

> El archivo importado arriba (`EGORA/CLAUDE.md`) es el contexto original de la empresa y la fuente
> principal de identidad, posicionamiento y reglas. Este archivo solo añade las reglas del workspace y
> las decisiones tomadas después. Responde siempre en español.

## Sincronización (leer al inicio de cada sesión)
- [`EGORA_MASTER_CONTEXT.md`](EGORA_MASTER_CONTEXT.md): contexto estable de la empresa, compartido con ChatGPT (D63).
- [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md): estado verificado por área, bloqueos y handoff de la última sesión.
- Al cerrar una sesión: actualizar PROJECT_STATUS (y el contexto maestro si cambió algo relevante) y registrar las decisiones nuevas aquí abajo.

## Jerarquía de fuentes
1. **Decisiones oficiales** registradas en `docs/marca/decisiones.md` (prevalecen en lo que cubren).
2. `EGORA/CLAUDE.md` y `EGORA/EGORA-Manual-de-marca-v1.pdf`. Si discrepan, ver `docs/marca/hallazgos-v1.md`
   y, si el caso no está resuelto, preguntar.
3. Propuestas técnicas (tokens de video, lenguaje visual y de movimiento): útiles pero no oficiales;
   están marcadas como tales en el código y en las skills.

## Mapa del workspace
```
EGORA_MASTER_CONTEXT.md  contexto maestro compartido (D63) · docs/PROJECT_STATUS.md estado verificado
EGORA/              ORIGINALES de marca — solo lectura. No mover, renombrar, editar ni borrar.
docs/marca/         decisiones.md (oficial) · registros-creativos.md · hallazgos-v1.md
docs/estrategia/    propuestas de series y calendarios (no publicados)
docs/licencias.md   licencias de software, fuentes y recursos
docs/piezas/         una carpeta por pieza audiovisual (brief, guion, storyboard, revisión, copy, estado)
docs/personajes/     universo de personajes (NOVA en nova/): canon, referencias intactas, hoja de modelo
.claude/skills/     skills EGORA (producción de contenido)
studio/             EGORA Studio — proyecto Remotion (React + TypeScript + Zod)
```
La estructura de `EGORA/CLAUDE.md` §7 (repositorio independiente) queda sustituida por esta: el workspace
es central y EGORA Studio vive en `studio/` (decisión 2026-12-09). No crear carpetas para áreas sin contenido.

## Reglas del workspace
- **No modificar, mover ni eliminar archivos originales sin autorización expresa.** `studio/public/brand/`
  es una copia generada por `npm run sync:brand`; `studio/src/brand/logo-data.ts` también es generado.
- No inventar recursos gráficos si existen archivos oficiales. Placeholders solo etiquetados.
- Git local únicamente: no añadir remotos ni publicar sin autorización.
- Sin backend, base de datos, servidores ni interfaz propia mientras no se apruebe. Las webs (construcción, sitio oficial)
  van en repositorios aparte con Next.js + TypeScript + Tailwind, estáticas (D64).
- Distinguir siempre en las respuestas: hecho confirmado · propuesta · decisión pendiente.

## Producción de contenido
Cada pieza pertenece a un **registro creativo** (A corporativo · B historias · C educativo): ver
`docs/marca/registros-creativos.md`. La identidad de marca es fija; la dirección creativa del contenido para
redes es libre dentro de esos invariantes. BrandFilm001 es solo la referencia del registro A.

Hay 12 skills EGORA en `.claude/skills/` (D9 contaba 8 + `content-producer`; después se añadieron `asset-integrator`,
`character-designer` y `character-animator`). Para pedir un video con una sola instrucción usa la skill **`content-producer`**; coordina al resto:

`content-strategist` → `script-writer` → `art-director` → `motion-designer` → ⛔ aprobación 1 →
`video-creator` → `brand-guardian` → ⛔ aprobación 2 → `video-exporter` → `social-copywriter`

Las skills oficiales de Remotion (`remotion-best-practices` y relacionadas) están en `studio/.claude/skills/`.

## EGORA Studio — comandos (desde `studio/`)
| Acción | Comando |
|---|---|
| Vista previa (Remotion Studio) | `npm run dev` |
| Lint + typecheck | `npm run lint` |
| Sincronizar kit de marca | `npm run sync:brand` |
| Stills de revisión | `npm run stills -- <Id> 0,90,180 [--safe]` |
| Render + verificación ffprobe | `npm run render -- <Id> [--version v2]` |
| Revisar un modelo GLB | `node scripts/inspect-model.mjs <archivo.glb>` |
| Script de Blender (sin interfaz) | `npm run blender -- tools/blender/<script>.py -- <args>` |
| Verificar un MP4 | `npm run verify -- <archivo> --width 1080 --height 1920 --fps 30 --duration 20` |

Arquitectura de `studio/src/`: `theme/` (tokens) · `brand/` (logotipo oficial, contacto) ·
`animations/` (primitivas) · `components/` (fondos, geometría, tipografía, CTA, guías) ·
`transitions/` · `compositions/` (piezas y `Lab/` de pruebas) · `Root.tsx` (registro) · `three/` (3D: personajes,
animación, materiales, luz, cámara, posprocesado, sets) · `audio/` (catálogo y SFX/música) · `licensing.ts`.
Arquitectura 3D: `docs/estrategia/arquitectura-3d.md`. Recursos externos: skill **`asset-integrator`**.
Personajes: **`character-designer`** (canon y modelado) y **`character-animator`** (actuación). Blender 5.3 se automatiza
con `studio/tools/blender/`.
