# Reorientación estratégica — producción de contenido (2026-12-12)

> Decisiones: D49 (NOVA en pausa) y D50–D54 en `docs/marca/decisiones.md`.
> Etiquetas: **hecho** = verificado en el repositorio o en la fuente · **propuesta** · **pendiente** = requiere decisión del usuario.

## 1. Referencias creativas: lo que se pudo verificar
| Referencia | Acceso | Hechos obtenidos | Qué NO se pudo analizar |
|---|---|---|---|
| Principal (reel de Instagram) | Página pública sin sesión | Cuenta de una empresa de software de Ecuador. Pie de foto en formato lista («3 errores que le cuestan plata a tu negocio…»), audio original, publicado el 14 de noviembre. La miniatura se describe como «póster con texto». | El video en sí: imagen, ritmo, transiciones, voz, música, duración. **No se puede reproducir con las herramientas disponibles.** |
| Secundaria (TikTok) | Bloqueada para lectura automática | Solo el usuario de la cuenta (en la URL) | Todo el contenido |

- **No se infirieron características de estos videos.** Para estudiarlos de verdad hay tres vías: capturas de pantalla, una grabación de pantalla
  local (MP4) o una descripción tuya. Con un MP4 local se pueden extraer fotogramas y medir la duración de los planos sin
  subirlo a ningún servicio.
- La referencia principal pertenece a una empresa del mismo sector y del mismo mercado. Se estudia el *lenguaje* y nada se
  replica: ni la estructura de la serie, ni los textos, ni la identidad.

## 2. Pilares (D51, distribución flexible)
| Pilar | Peso | Ejemplos de series (propuesta) |
|---|---|---|
| Educación tecnológica | 40 % | **Explicado fácil** (API, nube, base de datos, app vs. web); «Mito o realidad» |
| Entretenimiento y humor | 30 % | Situaciones de negocio con objetos con vida; «POV: tu Excel a fin de mes» |
| Promoción de EGORA y servicios | 20 % | Qué resolvemos (Web, Business, Care), con demos identificadas como demos |
| Detrás de cámaras | 10 % | Cómo se construye una pieza con EGORA Studio, el proceso de una idea |

## 3. Capacidades: inventario honesto
| Capacidad | Estado (hecho) | Para el primer video |
|---|---|---|
| Composición vertical 1080×1920, tokens, fuentes locales y logotipo oficial | ✔ Existe (`theme/`, `brand/`) | Se reutiliza |
| Tipografía cinética | ✔ `KineticHeadline`, `BodyText`, `Eyebrow` | Se reutiliza |
| Ilustración vectorial animada / diagrama vivo | ◐ Lenguaje definido (`lenguaje-visual-redes.md`) sin piezas previas | Ilustraciones propias de la pieza (SVG en código) |
| Transiciones | ✔ `@remotion/transitions` instalado | Cortes con continuidad (zoom de pantalla a escena) |
| Ritmo de edición | ✔ Guía en las skills (cambio cada 1–2 s en B/C) | Aplicado en el storyboard |
| **Narración y voz** | ✘ **No hay flujo**. `audio-y-voz.md` tiene la investigación; `npm run voice` está «por construir» | **Imprescindible**: ver opciones en la propuesta |
| **Subtítulos sincronizados** | ◐ `@remotion/captions` instalado. **Nuevo:** `components/typography/Captions.tsx` (palabra activa resaltada). Falta la fuente de los tiempos por palabra | Tiempos de la voz sintética (marcas de palabra) o transcripción local (whisper.cpp) + exportación .srt |
| **Diseño sonoro** | ◐ `SoundLayer` y `SoundCue` + catálogo con licencias. Solo hay 3 SFX de laboratorio (`labOnly`) | Biblioteca mínima de SFX: síntesis propia o CC0 registrados |
| Música | ✘ Ninguna pista autorizada | Opcional: pista gratuita con licencia comercial, elegida por ti |
| Render + verificación | ✔ `npm run render` / `verify` (ffprobe: resolución, fps, duración, códec) | Añadir comprobación de audio (pista presente, sonoridad ≈ −14 LUFS) |
| Zonas seguras Reels/TikTok | ✔ `safeArea` + `SafeAreaGuide` + `stills --safe` | Se reutiliza |
| Control de marca | ✔ `brand-guardian` + checklist | Se reutiliza |
| Portada | ◐ No hay flujo propio | Fotograma de la composición (`remotion still`) |
| Preparación de la publicación | ✔ `social-copywriter` + plantilla `copy.md` | Se reutiliza; añadir alt text y la etiqueta de IA si hay voz sintética |
| Investigación y verificación | ✔ `content-strategist` | Para la pieza 1: afirmaciones técnicas simples y verificables (sin cifras) |
| 3D / personajes | ✔ Infraestructura (D28); NOVA en pausa (D49) | No se usa: el 2D comunica mejor esta idea |

### Mejoras imprescindibles (solo para el primer video, tras la aprobación)
1. **Voz:** script `npm run voice` según la vía elegida. Guarda el audio, los tiempos por palabra y su registro de licencia. El render no depende de servicios.
2. **Subtítulos:** `Captions` + generación de `.srt` a partir de los mismos tiempos.
3. **SFX:** 10–12 efectos registrados en `audio/catalog.ts` y `docs/licencias.md`.
4. **QC de audio:** ampliar `verify` con la presencia de audio y la sonoridad.
5. **Ajustes de skills** (sin crear skills nuevas): `content-producer` incorpora las etapas de narración y subtítulos;
   `video-exporter` incorpora la portada, el `.srt` y el QC de audio.

No se construye nada más hasta que lo pida una pieza real (D50).

## Actualización 2026-12-12 — referencia principal vista
El usuario compartió una grabación de pantalla (6 s, 384×848) del reel de referencia de `elitesoftwarecompany`
(«3 errores que le cuestan plata a tu negocio»). Rasgos observados:
- fondo oscuro con luces de color y textura;
- cabecera fija («ERROR #1» + título);
- objeto o tarjeta central con datos animados (contador de días);
- subtítulos karaoke en mayúsculas con la palabra activa en caja de degradado;
- ritmo muy rápido;
- voz continua sobre música, mezcla fuerte (≈ −12,7 LUFS).

La grabación no se guarda en el repositorio porque es contenido de terceros. Su lenguaje se adaptó con colores EGORA
en la variante E (`docs/piezas/2026-12-12-explicado-facil-01-api/paletas.md`).
