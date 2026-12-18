# Storyboard — Brand Film 001

> **Implementado en v1 (2026-12-09).** La implementación es la referencia de tiempos:
> `studio/src/compositions/BrandFilm001/timeline.ts`. Cambios aprobados/aplicados: beneficios nuevos;
> duración 21 s (630 f) con escenas de 92 + 114 + 156 + 138 + 202 f; el texto saliente se va al iniciar
> cada transición y el entrante aparece al terminarla; dispositivo (esc. 3) y arquitectura (esc. 4) más grandes;
> cinta plata desenfocada en la escena 3 como hilo de continuidad. Los tiempos de las tablas de abajo son los de la propuesta original.

Composición: `BrandFilm001` · 1080×1920 · 30 fps · 630 frames.

## Escenas

### Escena 1 · La idea · 0,0–3,2 s · f0–96
- **Texto:** «Todo comienza / con una idea.» (h1; «con una idea.» en lavanda) — entra en f24.
- **Visual:** negro carbón absoluto. En f0–20 un punto de luz lavanda se enciende en el centro óptico (≈ y 1050), con un halo que respira. En f20–60 el punto se estira en una **línea de luz horizontal** que cruza el cuadro (la idea se despliega). Grano fílmico.
- **Composición:** texto anclado a la izquierda en el tercio superior (y ≈ 560), la luz por debajo; mucho espacio negativo.
- **Recursos:** `CarbonStage` (luz muy baja), **nuevo `IdeaSpark`** (punto + halo + línea), `KineticHeadline`, `FilmGrain`.
- **Transición de salida:** fundido cruzado de 18 f con `LightSweep` superpuesto: la línea de luz «barre» hacia la escena 2.

### Escena 2 · La forma · 2,6–6,4 s · f78–192
- **Texto:** «Las ideas / construyen / el futuro.» (h1; «el futuro.» en lavanda).
- **Visual:** la línea de luz se convierte en una **cinta metálica lavanda** que entra en diagonal (`sweepTop`) con su reflejo especular; una segunda cinta plata, desenfocada, al fondo (`sweepBottom`, profundidad). La retícula isométrica se traza tenuemente desde el centro.
- **Composición:** texto en el tercio medio-izquierdo (y ≈ 760); cinta por encima del texto, sin cruzarlo.
- **Recursos:** `MetallicRibbon` ×2, `IsoGrid` (reveal), `KineticHeadline`.
- **Transición:** `isoWipe` hacia arriba (diagonal 30° con canto de luz lavanda), 18 f.

### Escena 3 · Lo que desarrollamos · 5,8–10,8 s · f174–324
- **Texto:** antetítulo «LO QUE DESARROLLAMOS»; titulares acumulados «Web.» (f12) «Apps.» (f54) «Software.» (f96) en display; apoyo en Montserrat plata que cambia con cada titular.
- **Visual:** a la derecha/abajo, un **panel de interfaz conceptual** en perspectiva 3D (CSS, rotado ≈ −18° en Y, 8° en X) con cantos metálicos: se transforma de **navegador** (Web) a **teléfono** (Apps) a **panel de gestión** (Software). Solo estructuras abstractas: barras, bloques, líneas; **sin textos ni datos falsos**. Luz clave desde arriba a la derecha.
- **Composición:** titulares a la izquierda (y 420–760); panel en el tercio inferior (y 900–1440), respetando el margen derecho de 140 px.
- **Recursos:** `Eyebrow`, `KineticHeadline`, `BodyText`, **nuevo `ConceptDevice`** (navegador/teléfono/panel con morph), `IsoGrid` muy tenue.
- **Transición:** `depthPush` 18 f (cambio de plano: de lo que hacemos a para qué sirve).

### Escena 4 · Para tu negocio · 10,2–14,4 s · f306–432
- **Texto:** «Tecnología que / impulsa tu negocio.» (h2; «impulsa tu negocio.» en lavanda). Tres beneficios (body, blanco) con marcador isométrico lavanda: «Procesos más eficientes» · «Experiencias digitales intuitivas» · «Soluciones que crecen contigo».
- **Visual:** **arquitectura isométrica** metálica que emerge desde abajo (prismas plata con acentos lavanda), la cámara deriva lentamente hacia arriba; la luz clave se intensifica: las ideas ya son estructura.
- **Composición:** texto arriba (y 300–900); arquitectura en el tercio inferior (base y ≈ 1500), sin invadir la zona inferior segura con texto.
- **Recursos:** `IsoArchitecture`, `KineticHeadline`, **nuevo `BenefitList`**, `CarbonStage`.
- **Transición:** `depthPush` 18 f hacia la oscuridad (la estructura retrocede).

### Escena 5 · Tu idea · 13,8–20,0 s · f414–600
- **Texto:** «Tu idea. / Nuestro próximo / desafío.» (h2, centrado, tres líneas para caber en el ancho seguro; «Nuestro próximo / desafío.» en lavanda) arriba; CTA y contacto abajo.
- **Visual:** oscuridad con luz clave central. Una **cinta de luz lavanda converge** al centro y el **logotipo vertical se ensambla** (cuatro piezas por sus ejes de 30°, brillo especular, wordmark dibujado, descriptor revelado) — la idea se pliega en la E. Después aparecen CTA (píldora lavanda), WhatsApp y @egora.tech. Los últimos 1,5 s se mantienen quietos.
- **Composición:** titular en y ≈ 290–520; logotipo vertical 560 px de ancho centrado en y ≈ 880; CTA y contacto en y 1250–1480 (por encima de la zona inferior segura de 420 px).
- **Recursos:** `KineticHeadline`, `LogoReveal` (vertical, oscuro), `ContactCard`, `LightSweep` (convergencia).
- **Salida:** ninguna (cierre quieto).

## Dirección artística
**Atmósfera:** silenciosa, precisa, luminosa — «de la chispa a la estructura».
**Hilo de continuidad:** la luz lavanda. Punto → línea → cinta → aristas de interfaz → estructura → logotipo.
**Referencia:** imagen conceptual 3D (cinta metálica plegada, halo lavanda, carbón profundo).

| Escena | Luz | Capas (fondo / medio / frente) | Material | Acento lavanda | Componentes |
|---|---|---|---|---|---|
| 1 | Casi nula; la chispa es la única fuente | carbón + grano / línea de luz / titular | luz pura | «con una idea.» + chispa | CarbonStage, IdeaSpark, KineticHeadline |
| 2 | Clave arriba-izquierda, media | cinta plata desenfocada + retícula / cinta lavanda / titular | lavanda metálico, plata | «el futuro.» | MetallicRibbon×2, IsoGrid, KineticHeadline |
| 3 | Clave arriba-derecha | retícula tenue / dispositivo conceptual / titulares | grafito + aristas plata | aristas del dispositivo | ConceptDevice, Eyebrow, KineticHeadline, BodyText |
| 4 | Clave baja-central, creciente | carbón / arquitectura isométrica / texto | plata satinada + acentos lavanda | «impulsa tu negocio.» + marcadores | IsoArchitecture, BenefitList |
| 5 | Clave central, alta | carbón / logotipo / CTA | degradado oficial del isotipo | CTA | LogoReveal, ContactCard, LightSweep |

**Recursos nuevos a construir (reutilizables):**
- `IdeaSpark` — punto de luz con halo y expansión en línea; parámetros de posición, color e intensidad.
- `ConceptDevice` — marco de dispositivo conceptual (navegador · teléfono · panel) con cantos metálicos, perspectiva CSS 3D y transición entre tipos. Contenido abstracto, sin datos.
- `BenefitList` — lista de beneficios con marcador isométrico (rombo lavanda) y entrada escalonada.

**3D:** no se usa Three.js; la profundidad se resuelve con capas, desenfoque, perspectiva CSS y geometría isométrica.
**Riesgos de legibilidad:** el texto nunca se coloca sobre la cinta ni sobre el brillo; la lavanda solo en titulares ≥ 72 px.

## Especificación de movimiento
**Ritmo:** entrada contenida (esc. 1) → aceleración (esc. 2–3) → asentamiento (esc. 4) → calma final (esc. 5).
**Beats (timeline final):** f24 primera palabra · f78 la luz se vuelve cinta · f186 «Web.» · f270 «Software.» · f470 logotipo completo · f560–600 cierre quieto.

| Escena | Frames locales | Elemento | Entra | Sale | Notas |
|---|---|---|---|---|---|
| 1 | 0–96 | Chispa | f0, 20 f, enter (escala perceptual 0→1 + halo) | — | Respira ±6 % de intensidad |
| 1 | | Línea de luz | f20, 40 f, inOut (ancho 0→100 %) | — | |
| 1 | | Titular L1–L2 | f24, base, enter, stagger base | — | Quieto f52–96 |
| 2 | 0–114 | Cinta lavanda | f0, 36 f, enter (revelado a lo largo del eje) | — | Reflejo cruza 1 vez |
| 2 | | Retícula | f6, 30 f (opacidad) | — | Deriva 40 px |
| 2 | | Titular L1–L3 | f10, base, enter, stagger base | — | Quieto f42–114 |
| 3 | 0–150 | Antetítulo | f4 (barra + texto) | — | |
| 3 | | Web. / Apps. / Software. | f12 / f54 / f96, base, enter | — | Se acumulan |
| 3 | | Apoyo ×3 | f18 / f60 / f102, short, enter | antes del siguiente, micro, exit | |
| 3 | | Dispositivo | f8, long, enter (desde 60 px abajo, opacidad) | — | Morph navegador→teléfono f48–66; teléfono→panel f90–108 (inOut) |
| 4 | 0–126 | Arquitectura | f0, rise 30 f, retrasos hasta 24 f | — | Deriva de cámara 40 px hacia arriba |
| 4 | | Titular L1–L2 | f8, base, enter | — | |
| 4 | | Beneficios ×3 | f34, base, enter, stagger loose (+6 f) | — | Quietos f70–126 |
| 5 | 0–186 | Titular | f6, base, enter | — | |
| 5 | | Logotipo vertical | f30 → completo f96 (LogoReveal, 66 f) | — | Estado final = SVG oficial |
| 5 | | CTA / WhatsApp / IG | f100, base, enter, stagger loose | — | Quietos f140–186 |

**Transiciones:** 1→2 fundido + LightSweep, 18 f · 2→3 `isoWipe` arriba, 18 f · 3→4 `depthPush`, 18 f · 4→5 `depthPush`, 18 f.
**Total:** 672 − 72 = **600 frames (20,0 s)**.
