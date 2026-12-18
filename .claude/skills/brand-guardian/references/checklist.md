# Checklist de marca y técnica — EGORA

## 1. Posicionamiento y afirmaciones (bloqueantes)
- [ ] Comunica una empresa de **desarrollo de software y soluciones tecnológicas**, no una agencia de marketing.
- [ ] No promete gestión de redes, publicidad pagada ni resultados de marketing.
- [ ] Sin clientes, testimonios, métricas, estadísticas ni proyectos entregados inventados.
- [ ] No usa las oportunidades internas (CLAUDE.md §4) como publicidad o casos.
- [ ] No atribuye a EGORA proyectos de empleadores del fundador.
- [ ] EGORA Labs no se presenta como producto disponible. Las líneas no se tratan como submarcas.
- [ ] Sin precios sin aprobación. No afirma que la marca está registrada.
- [ ] Mockups/interfaces identificados como conceptuales o demos.
- [ ] Afirmaciones nuevas marcadas y aprobadas.

## 1b. Historias, humor y personajes (registros B y C)
- [ ] Personajes y negocios ficticios; nada sugiere que sean clientes reales.
- [ ] El humor exagera la situación, no a la persona; sin burlas, estereotipos ni chistes excluyentes.
- [ ] Sin mascota de marca ni personaje que parezca serlo (D17).
- [ ] Sin memes, audios o personajes con derechos de terceros.
- [ ] Metáforas educativas correctas (simplifican sin falsear).
- [ ] Presencia de marca según la escalera del brief; no abre con el logotipo.

## 2. Tono
- [ ] Profesional, cercano, seguro, claro, orientado a beneficios; español natural de Ecuador.
- [ ] Sin exageraciones («revolucionamos», «disruptivo», «garantizado»).
- [ ] Valores, si aparecen, en la versión oficial del manual: Creatividad con propósito · Calidad técnica ·
      Innovación constante · Confianza · Enfoque en el cliente.
- [ ] Eslogan literal: «Las ideas construyen el futuro».
- [ ] CTA del catálogo: «Hablemos de tu proyecto» / «Escríbenos» / «Cotiza tu proyecto».

## 3. Color
- [ ] Solo paleta oficial (Carbón, Lavanda, Plata, Blanco) y derivados técnicos de `theme/colors.ts`.
- [ ] Degradados del isotipo usados **solo** en el logotipo.
- [ ] Jerarquía: carbón fondo · blanco titulares · plata secundario · lavanda acento/acción.
- [ ] Un solo acento lavanda dominante por escena.

## 4. Contraste (WCAG, sobre Carbón #111216)
| Color de texto | Ratio aprox. | Uso permitido |
|---|---|---|
| Blanco | ≈ 18,6:1 | Todo |
| Plata #C5C7CE | ≈ 11,0:1 | Todo |
| Lavanda #8585D9 | ≈ 5,6:1 | Titulares/acentos ≥ 40 px; evitar en cuerpo pequeño |
| Carbón sobre Lavanda (botón) | ≈ 5,6:1 | CTA con peso ≥ 600 |
- [ ] Ningún texto sobre brillo, cinta o geometría que reduzca el contraste por debajo de 4,5:1.

## 5. Tipografía
- [ ] Sora (titulares, 500–700) y Montserrat (texto, 400–600), cargadas localmente. Sin fuentes de sistema visibles.
- [ ] Tamaños de `typeScale`; nada por debajo de 28 px en 1080 de ancho.
- [ ] Sin párrafos en mayúsculas; antetítulos cortos permitidos.
- [ ] Sin texto cortado, viudas forzadas ni líneas fuera del ancho seguro.

## 6. Logotipo
- [ ] Solo `LogoSvg`/`LogoReveal` (trazados del kit v1). `BrandCheck` negro en el estado final.
- [ ] Sin estirar, rotar, recolorear, sombras, efectos, ni cambio de espaciado.
- [ ] Variante según fondo (oscuro sobre carbón). Tamaño ≥ mínimos (horizontal 160, vertical 120, isotipo 24 px).
- [ ] Margen de protección ≥ ¼ de la altura del isotipo, sin elementos invasores.
- [ ] Recordatorio: el kit v1 es **provisional** (ver hallazgos).

## 7. Composición y técnica
- [ ] Todo texto, logo y CTA dentro de la zona segura (`--safe`).
- [ ] Se entiende sin audio. Tiempo de lectura ≥ 1,5 s por línea.
- [ ] Formato, fps y duración iguales al brief.
- [ ] Sin placeholders sin etiqueta. Sin recursos remotos ni de origen desconocido.
- [ ] Música, imágenes, voces y fuentes con derechos de uso comercial documentados en `docs/licencias.md`.
- [ ] Contacto correcto: @egora.tech · WhatsApp 099 007 2653 (desde `src/brand/contact.ts`).

## 8. Calidad visual
- [ ] Profundidad (≥ 2 capas), jerarquía clara, sin clichés (binario, circuitos, neón, glitch gratuito).
- [ ] Movimientos sin rebotes ni saltos; transiciones coherentes.
- [ ] Sin banding visible en degradados oscuros (grano activo).
