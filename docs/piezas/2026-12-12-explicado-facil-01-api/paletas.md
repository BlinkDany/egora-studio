# Variantes cromáticas — Explicado fácil 01

La composición, la animación, los tiempos y la narrativa son las mismas en todas las variantes. Solo cambia la prop
`palette` (`base`, `A`, `B`, `C` o `D`). Los colores se reparten por **función** (`studio/src/theme/series.tsx`); no se
sustituyen hex de forma automática. El cierre con el logotipo usa siempre la paleta corporativa (D55).

Comparativa: `revision-previa/paletas/comparativa.png`. Columnas: base (aprobada), A, B, C, D. Filas: gancho (f130),
choque contra la pared (f275) y sello en la comanda (f492). También están los fotogramas sueltos.

| Función | A Soft Creative | B Modern Editorial | C Playful Intelligence | D EGORA Signature |
|---|---|---|---|---|
| Fondo | #F5F1E9 → toque lavanda | #191B2B → toque lavanda | #F8F5EF → toque amarillo | #111216 → toque lavanda |
| Texto y líneas | #303342 | Texto #F5F2EB; líneas sobre el fondo #D9D5F2 | #303044 | Texto #FFFFFF; líneas #C5C7CE |
| Objetos | Crema clara, contorno #303342 | Papel #F5F2EB con contorno azul noche (recortes editoriales) | Blanco, contorno #303044 | Carbón elevado con contorno plata |
| Sello del concepto («API», TÚ) | #A6A2DF con texto oscuro (no admite texto blanco) | #8585D9 | #6665D9 | #8585D9 |
| Énfasis de texto («comida») | Lavanda oscurecida, para contraste | #E7AE76 | #6665D9 | #D9D5F2 |
| Cálido / fresco (caldo, verduras) | #F2B8A2 / #A8C5B5 | #E7AE76 / lavanda clara | #F3C65D / violeta claro | Lavanda clara / plata (monocromo) |
| Rechazo (✕, NO DISPONIBLE) | Durazno oscurecido | #E7AE76 | #F08F83 (coral: se lee como error) | #D9D5F2 |
| Subtítulo activo | Pastilla #303342 | Pastilla #E7AE76 | Pastilla #F3C65D | Pastilla #8585D9 |

## Lectura (propuesta)
- **A** es la más serena y cálida. Su lavanda claro pierde fuerza en el sello y en los subtítulos, y por eso la
  pastilla activa va en tinta oscura. Es la que más se aleja de la marca.
- **B** es la más editorial y premium. Los objetos como recortes de papel sobre azul noche destacan mucho y el ámbar
  aporta calidez. En el móvil se lee muy bien.
- **C** es la más divertida y la que mejor codifica el significado: amarillo para lo apetecible, coral para el error y
  violeta para el concepto. Va bien con el humor de la serie.
- **D** es la más fiel a EGORA y sobria. Es casi monocroma, así que el encebollado pierde su color y el humor
  visual se apaga un poco.

**Mi recomendación para la serie:** C, o B si se busca un tono más premium. D encaja mejor en piezas de promoción o
del registro corporativo.

## E — Noche (estilo redes), a partir del video de referencia del usuario (2026-12-12)
El usuario mandó una grabación de pantalla del reel de referencia (D53) y pidió «más o menos como esta». Se adapta su
**lenguaje**, no su identidad:

| Rasgo de la referencia | Cómo se traduce (E) |
|---|---|
| Fondo casi negro con luces de color difusas y textura | #0D0E12 → carbón, luces lavanda y durazno y retícula de puntos propia (no la textura hexagonal) |
| Cabecera fija: etiqueta + título de la sección | «EXPLICADO FÁCIL» en etiqueta lavanda + «¿Qué es una API?» en blanco, Sora 800 |
| Subtítulos karaoke grandes en mayúsculas; palabra activa en caja con degradado; lo que viene, atenuado | Mismo mecanismo (`Captions` `variant="karaoke"`), Sora 800 74 px, degradado lavanda → durazno (no su cian → magenta) |
| Tarjetas oscuras con contorno claro | Objetos en carbón elevado con contorno plata claro; acentos de color (durazno, salvia) para conservar el apetito y el humor |
| Mezcla de audio densa (voz continua + música, ≈ −12,7 LUFS medidos) | A tener en cuenta en la mezcla final: voz más presente y música continua con ducking |

Archivos: `revision-previa/paletas/E.png` (gancho, choque, mesero, carta) y `revision-previa/previsualizacion-E-0-12s.mp4`
(movimiento y subtítulos karaoke). Esa previsualización usa todavía la voz Kokoro rechazada, solo para sincronizar.
