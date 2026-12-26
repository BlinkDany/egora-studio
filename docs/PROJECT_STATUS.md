# EGORA — Estado del proyecto (evidencia verificada)

**Última actualización:** 2026-12-25 · **Autor:** Claude Code (auditoría de solo lectura, autorizada por Esteban)
**Contexto estable:** [`EGORA_MASTER_CONTEXT.md`](../EGORA_MASTER_CONTEXT.md) · **Decisiones oficiales:** [`docs/marca/decisiones.md`](marca/decisiones.md)

> Solo se registra lo comprobado con un archivo, commit, prueba o confirmación del fundador. «REPORTADO» = lo dice Esteban o una IA, pero todavía no hay evidencia en el repo.

## 1. Repositorios

| Repo | Ruta | Rama / HEAD | Remoto | Notas |
|---|---|---|---|---|
| egora-studio | `C:\GitHub\egora-studio` | `main` (sin NOVA) y `nova` (= `main` + archivos de NOVA) | `origin` = `github.com/BlinkDany/egora-studio`; las dos ramas están publicadas (D66) | Hasta el 2026-12-25, `main` local (con NOVA) y `origin/main` (compactado, sin NOVA) tenían historias paralelas. Se reconcilió así: `main` = `origin/main` + reel + sincronización; NOVA va en la rama `nova`; el historial anterior queda en la rama local `respaldo/main-local-2026-12-17`. `publicacion` es una rama local obsoleta (= antiguo `origin/main`). Sin commitear: `AGENTS.md` y `.agents/` (D39, no tocar). |
| Web de construcción | — | — | — | **No existe** (stack aprobado en D64). |
| Sitio oficial EGORA | — | — | — | **No existe** (stack aprobado en D64). |

Originales de marca: `egora-studio/EGORA/` (solo lectura), copia en `C:\Users\Usuario\Downloads\EGORA\`.
La ficha EG-01 existe como `Documents\Codex\2026-12-06\...\outputs\EG-01-Diagnostico-empresarial.{docx,pdf}` (puede ser anterior a F02).
F03–F08 (catálogo EG-02, demo de solicitudes, conceptos web, guiones de La última unidad, MP4) **no están en local**: viven en ChatGPT Library o en las sesiones de Claude en la nube.

## 2. Estado por área

| Área | Estado | Evidencia | Falta |
|---|---|---|---|
| Studio (infraestructura) | Operativo | `studio/package.json`: Remotion 4.0.549, React 19.3.1, TS 5.9.3, Zod 4.6.7, Three 0.187; `node_modules` instalado | — |
| Tokens de marca | Coinciden con el manual v1 | `studio/src/theme/colors.ts` (#111216, #8585D9, #C5C7CE, #FFFFFF); secundaria D19; paletas por serie D55 en `theme/series.tsx` | — |
| Logotipo | Provisional (kit v1, D5) | `docs/marca/hallazgos-v1.md` H5–H8 | Vector definitivo fiel al concepto; documentar degradados |
| Tipografías | Sora y Montserrat, variables y con licencia OFL | `studio/public/fonts/` (D4) | — |
| Contacto | @egora.tech · 099 007 2653 · wa.me/593990072653 | `studio/src/brand/contact.ts` | — |
| Skills | 12 skills EGORA + skills oficiales de Remotion | `.claude/skills/`, `studio/.claude/skills/`, `studio/skills-lock.json` | — |
| NOVA | En pausa (D49, D65) | `assets-src/nova/`, `docs/personajes/nova/`, commit `ea962ed` | Nada hasta su reactivación |
| Landing de construcción | No existe | — | Contenido (real o ficticio etiquetado) y aprobación del alcance |
| Sitio oficial | No existe | — | Después de la landing |
| Material comercial (EG-01/02, demo) | No está en el repo | Solo EG-01 en `Documents\Codex` | Decidir si se versiona aquí |
| Legal y marca | Sin registro | — | SENADI, dominio y correo |

## 3. Piezas audiovisuales

Duraciones medidas con ffprobe el 2026-12-25. Todas en 1080×1920, H.264, 30 fps.

| Pieza | Guion | Render | Aprobación | Publicación |
|---|---|---|---|---|
| BrandFilm001 | ✔ `docs/piezas/2026-12-09-brandfilm-001/` | `studio/renders/BrandFilm001/BrandFilm001-2026-12-09-v1-preliminar.mp4` (21,0 s, sin audio) | Aprobación 2 pendiente | No |
| Explicado fácil 01 · API | ✔ `docs/piezas/2026-12-12-explicado-facil-01-api/` | `studio/renders/ExplicadoFacil01/ExplicadoFacil01-2026-12-15-v1.mp4` (34,8 s, AAC) + `portada.png` + `.srt` | ✔ 2026-12-17 (D62) | ¿? Por confirmar |
| Tu próximo cliente ya te escribió (Flow) | ✔ `docs/piezas/2026-12-17-presentacion-tu-proximo-cliente/` | `studio/renders/EgoraPresentacion/EGORA-Presentacion-v1.mp4` (30,4 s) | Aprobación final pendiente | No. La v2 está descartada y **no debe publicarse** |
| Así no se puede 01 | ✔ | — | En espera (D29) | — |
| Diorama3DTest / RiggedCharacterTest | — | 3,0 s / 4,0 s | Pruebas técnicas aprobadas (D28, D32) | No corresponde |
| La última unidad (StockComprometido) | REPORTADO (v1 y v2 en ChatGPT Library) | REPORTADO (`EGORA-Ultima-Unidad-v1.mp4`, Claude en la nube) | Implícita (publicado) | **Probable:** reel publicado en Instagram el 2026-12-20 (`instagram.com/reel/DhMAHIoA6oi`). La fecha coincide con el MP4; contenido por confirmar |
| Imagen para redes | — | REPORTADO (Claude en la nube, con las skills) | Implícita (publicado) | **Probable:** imagen publicada el 2026-12-25 (`instagram.com/p/DhYILujs1Vs`) |

**Instagram @egora.tech** (vista pública revisada el 2026-12-25; no muestra captions ni métricas): 51 seguidores, 37 seguidos. Publicaciones visibles: carrusel e imágenes de lanzamiento (2026-12-05, 4 piezas), reel (2026-12-20) e imagen (2026-12-25). **No aparecen publicados** EF01 ni «Tu próximo cliente». Las fuentes de las dos piezas de diciembre viven en sesiones de Claude Duet y no están en el repo.

## 4. Bloqueos y preguntas abiertas

1. **Fuentes del trabajo de Claude Duet** (canales `chan_014Fhi9E6opNQTdgSabZERCF` y `chan_01Mu2iZKwkhYMWKY2b6FrNNB`): Claude Code local no puede leer los canales de Duet, y en GitHub no hay ramas suyas. Hay que pedir en Duet un push a una rama (por ejemplo `duet/ultima-unidad`) o copiar los archivos a `Downloads\EGORA`.
2. **Confirmar** que el reel del 20-dic es «La última unidad» y que la imagen del 25-dic es la creada en Duet.
3. **¿Publicar EF01 y «Tu próximo cliente»?** Están aprobados o en borrador, pero no publicados.
4. **Construcción:** ¿hay contenido real (nombre, servicios, fotos, WhatsApp) o empezamos con datos ficticios etiquetados?

## 5. Siguiente tarea propuesta

**P1-01: landing de construcción** en un repo nuevo (`C:\GitHub\egora-construccion`) con Next.js + TS + Tailwind, estática (D64). Combina los conceptos A y B, galería de ejemplo etiquetada y formulario que abre WhatsApp con un mensaje revisable.
Criterios de aceptación:
- Se usa bien en el teléfono.
- El formulario valida los campos.
- El mensaje de WhatsApp no se envía automáticamente.
- Los ejemplos están marcados como ficticios.
- `build` y `lint` pasan.
- Sin backend ni despliegue.

## 6. Handoff — 2026-12-25

- **Autor / herramienta:** Claude Code (local, Windows)
- **Objetivo:** auditoría inicial (sección 13 del contexto maestro) y sincronización de la documentación (opción A)
- **Repositorio / ramas:** `egora-studio` / `main` (con push, sin NOVA) y `nova` (con push), autorizados por Esteban el 2026-12-25
- **Archivos:** `EGORA_MASTER_CONTEXT.md` (nuevo, v1.1), `docs/PROJECT_STATUS.md` (nuevo), `docs/marca/decisiones.md` (D63–D66), `CLAUDE.md` (skills y enlaces). Reel «Tu próximo cliente» (antes solo local) incorporado a `main`.
- **Qué se probó:** ffprobe sobre los 7 MP4 de `studio/renders/`; `git ls-remote` a GitHub; revisión de que no hay secretos en el diff; vista pública de Instagram. No se ejecutaron lint, build ni render (no hubo cambios de código de Studio).
- **Pendiente:** P0-03 (fuentes de Duet al repo), P1-01
- **Pausado:** NOVA (D49, D65; rama `nova`), panel administrativo de construcción (HOLD-02)
- **Decisiones nuevas:** D63 (contexto maestro), D64 (stack web), D65 (NOVA), D66 (Git y GitHub)
- **Siguiente tarea:** P1-01, la landing de construcción, previa aprobación
