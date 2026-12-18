# Revisión de marca — Brand Film 001 · v1-preliminar · 2026-12-09

**Veredicto:** Aprobado con observaciones (preliminar — **pendiente de validación personal del usuario; no apto para publicación hasta entonces**)
**Alcance:** composición + stills + video completo
**Evidencia:**
- Video: `studio/renders/BrandFilm001/BrandFilm001-2026-12-09-v1-preliminar.mp4` (verificado con ffprobe: H.264, 1080×1920, 30 fps, 21,0 s, 630 frames, yuv420p, BT.709, sin audio)
- Stills: `studio/renders/review/BrandFilm001/` (frames clave, transiciones `v1-transiciones.jpg`, escenas `v1-escenas.jpg`, zonas seguras `*-safe.jpg`)
- Fidelidad del logotipo: `studio/renders/review/BrandFilm001/brandcheck-vertical.png` (solo contorno de antialiasing)

## Hallazgos
| # | Severidad | Sección checklist | Evidencia | Problema | Corrección / estado |
|---|---|---|---|---|---|
| 1 | Mayor | 7. Composición | f0084, f0282 (versión previa) | Textos de escenas consecutivas convivían durante las transiciones. | **Corregido**: regla de salida/entrada de texto; duración 21 s. |
| 2 | Mayor | 8. Calidad visual | f0262, f0380 (versión previa) | Dispositivo y arquitectura pequeños: vacío central, aspecto de diapositiva. | **Corregido**: escala 1,2 y arquitectura 6×6. |
| 3 | Menor | 7. Técnica | f0215-safe, f0380-safe | El dispositivo (esc. 3) y la base de la arquitectura (esc. 4) entran en la franja inferior de 420 px. | Aceptado: son gráficos, sin texto; la interfaz de la red puede cubrirlos parcialmente. |
| 4 | Menor | 6. Logotipo | — | El kit v1 es provisional (hallazgo H5). | Informativo. Sustituir cuando exista el vector definitivo. |
| 5 | Menor | 4. Contraste | f0629 | Dos líneas del cierre en lavanda (≈ 5,6:1) a 72 px. | Cumple WCAG para texto grande. |

## Checklist
1. Posicionamiento y afirmaciones ✔ (empresa de software; sin clientes, métricas ni promesas; interfaces abstractas sin datos)
2. Tono ✔ (eslogan literal, CTA del catálogo)
3. Color ✔ (paleta oficial y derivados; degradados solo en el isotipo)
4. Contraste ✔
5. Tipografía ✔ (Sora/Montserrat locales; mínimo 28 px — antetítulo)
6. Logotipo ✔ (trazados oficiales; estado final idéntico; margen de protección ≥ ¼ isotipo; variante oscuro)
7. Composición y técnica ✔ (texto, logo y CTA en zona segura; formato/fps verificados; sin recursos remotos)
8. Calidad visual ✔ con observaciones (ver arriba)

## No verificable
- Sensación de ritmo y fluidez en reproducción real en móvil: requiere revisión del usuario.
- Licencia de Remotion para uso comercial: pendiente de confirmar el número de personas (docs/licencias.md).
