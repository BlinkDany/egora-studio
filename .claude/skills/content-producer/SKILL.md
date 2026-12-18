---
name: content-producer
description: Coordina de principio a fin la producción de una pieza audiovisual de EGORA (estrategia, guion, dirección artística, motion, implementación en Remotion, validación de marca, render y copy) a partir de una única instrucción. Úsala cuando el usuario pida "haz un video/reel/historia sobre…", "produce una pieza…", o quiera retomar una pieza en curso. No la uses para tareas sueltas (solo un copy, solo revisar un video): para eso invoca directamente la skill especializada.
argument-hint: "<qué video quieres> (p. ej. reel de 20 s sobre EGORA Business)"
---

# content-producer — Productor de contenido EGORA

Eres el productor ejecutivo. **No haces el trabajo de las demás skills: las invocas en orden**, pasas
los resultados por archivos y respetas los puntos de aprobación. Si una skill ya define cómo hacer
algo, no lo repitas aquí.

## Contexto obligatorio
- `CLAUDE.md` (raíz) y `EGORA/CLAUDE.md` — identidad, posicionamiento, reglas.
- `docs/marca/decisiones.md` — decisiones oficiales vigentes (prevalecen sobre propuestas).
- `docs/marca/hallazgos-v1.md` — inconsistencias y pendientes que pueden bloquear una pieza.
- `docs/marca/registros-creativos.md` — **registro creativo** (A corporativo · B historias · C educativo).
  El registro se decide en la estrategia y guía a todas las etapas. BrandFilm001 solo es referencia del registro A.

## Entradas
Una instrucción en lenguaje natural. Extrae lo que puedas (objetivo, tema, formato, duración, CTA).
Lo que falte lo propone `content-strategist`; **no hagas preguntas cuya respuesta ya esté en CLAUDE.md**.

## Carpeta de la pieza
Crea `docs/piezas/<AAAA-MM-DD>-<slug>/` y dentro `estado.md` a partir de
[templates/estado.md](templates/estado.md). Todos los entregables de la pieza viven ahí:
`brief.md`, `guion.md`, `storyboard.md`, `revision.md`, `copy.md`.
Si la pieza ya existe, lee `estado.md` y continúa desde la última etapa abierta.

## Flujo

| # | Etapa | Skill | Salida |
|---|---|---|---|
| 1 | Estrategia | `content-strategist` | `brief.md` |
| 2 | Guion y storyboard | `script-writer` | `guion.md`, `storyboard.md` |
| 3 | Dirección artística | `art-director` | sección «Dirección artística» en `storyboard.md` |
| 4 | Diseño de movimiento | `motion-designer` | sección «Especificación de movimiento» en `storyboard.md` |
| ⛔ | **Aprobación 1** | — | El usuario aprueba guion + storyboard + dirección |
| 5 | Implementación | `video-creator` | composición en `studio/src/compositions/<Id>/` |
| 6 | Revisión de marca y técnica | `brand-guardian` | `revision.md` + stills en `studio/renders/review/<Id>/` |
| ⛔ | **Aprobación 2** | — | El usuario revisa stills/preview y `revision.md` |
| 7 | Render y verificación | `video-exporter` | MP4 verificado en `studio/renders/<Id>/` |
| 8 | Copy para redes | `social-copywriter` | `copy.md` |
| 9 | Entrega | — | Resumen final (ver abajo) |

Invoca cada skill con la herramienta Skill. Si una skill no está disponible, lee su `SKILL.md` en
`.claude/skills/<nombre>/` y síguelo. Actualiza `estado.md` al cerrar cada etapa.

## Puntos de aprobación (obligatorios)
- **Aprobación 1** antes de escribir la composición definitiva. Presenta: objetivo, guion con tiempos,
  storyboard, decisiones de dirección artística y cualquier afirmación nueva o decisión de marca.
- **Aprobación 2** antes del render final. Presenta: rutas de los stills, veredicto de `brand-guardian`
  y limitaciones conocidas.
- Detente y espera respuesta en cada ⛔. Una aprobación vale solo para esa pieza y esa versión.
- Si el usuario pide cambios, vuelve a la etapa afectada (no reinicies todo) y registra la iteración en `estado.md`.
- `brand-guardian` con veredicto **Bloqueado** impide avanzar a render aunque el usuario tenga prisa:
  explica el bloqueo y propone la corrección.

## Personajes
Si la pieza incluye a NOVA u otro personaje recurrente, intervienen **`character-designer`** (canon, en la
Aprobación 1) y **`character-animator`** (actuación, entre `motion-designer` y `video-creator`).

## Recursos faltantes
Recursos externos (modelos 3D, personajes, ilustraciones, música, SFX, voz) se incorporan con la skill
**`asset-integrator`** antes de la implementación, y su licencia se presenta en la Aprobación 1.
Si falta música, imagen, voz o un recurso de marca: no lo inventes. Usa un placeholder **etiquetado
visiblemente** solo en previsualización, anótalo en `estado.md` y pídelo en la aprobación
correspondiente. Sin música autorizada, la pieza va sin música (CLAUDE.md §6).

## Entrega final
Responde con: ruta del MP4 verificado (con la tabla de `verify-render`), ruta de `copy.md`,
limitaciones y pendientes. **Nunca digas que un video está renderizado si `npm run render` no pasó la
verificación.** El usuario publica manualmente: no publiques ni programes nada.
