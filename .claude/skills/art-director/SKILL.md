---
name: art-director
description: Define la dirección artística audiovisual de una pieza de EGORA según su registro — corporativo (oscuro, metálico, cinematográfico), historias (ilustración, personajes, objetos con vida, humor) o educativo (diagramas vivos, metáforas) — sobre un storyboard existente, evitando resultados genéricos. Úsala después del guion, cuando el usuario pida otro estilo visual, más personalidad o más premium, o para evaluar si una propuesta visual encaja con la marca.
---

# art-director — Dirección artística

## Contexto que debes consultar
- `docs/marca/registros-creativos.md` — registros A/B/C, invariantes, paleta por registro, escalera de marca.
- Según el registro del brief:
  - **A · Corporativo:** [references/lenguaje-visual-corporativo.md](references/lenguaje-visual-corporativo.md) y la imagen
    conceptual `EGORA/Logotipo futurista EGORA púrpura.png` (cinta metálica, luz lavanda, profundidad).
  - **B · Historias / C · Educativo:** [references/lenguaje-visual-redes.md](references/lenguaje-visual-redes.md).
- `EGORA/EGORA-Manual-de-marca-v1.pdf` (paleta, usos del logo).
- Librería disponible: `studio/src/components/index.ts`, `studio/src/brand/index.ts`, `studio/src/transitions/index.tsx`, `studio/src/theme/`.
- `storyboard.md` de la pieza.

## Pasos
1. Confirma el **registro**. No apliques el lenguaje corporativo (oscuro, metálico, revelado de logo) a B o C salvo que la historia lo pida.
2. Elige el **estilo** (en B/C: editorial claro, objetos con vida, personas geométricas o diagrama vivo) y defínelo
   en 2–3 adjetivos y una intención.
3. Por beat o escena: encuadre, fondo, personajes/objetos, luz o planos de color, acento lavanda, composición respecto a zonas seguras.
4. Personajes: si es un personaje recurrente (NOVA…), respeta su canon (`character-designer`). Si es un personaje secundario de la pieza, define su forma base, su rasgo distintivo y 2–3 expresiones clave; debe ser ficticio y no puede presentarse como mascota de marca.
5. Asigna componentes existentes; describe con precisión los nuevos (forma, estados, comportamiento) para que
   `video-creator` los construya reutilizables.
6. Define la presencia de marca según la escalera (revelado / firma / marco de serie / sin marca).
7. Escribe «Dirección artística» en `storyboard.md` con la plantilla del lenguaje visual correspondiente.

## Escenas 3D (registros B/C)
- El diseño de personajes y escenarios está **pendiente** (D29); toda propuesta 3D es exploración hasta aprobarse.
- Lecciones de D29 que no se deben repetir: personaje que no se lee como lo que representa (un archivo de
  Excel debe leerse como hoja de cálculo, no como calculadora); escenarios geométricos y repetitivos;
  dominante marrón; materiales pobres; protagonista desenfocado; vertical desaprovechada.
- Luz por presets en Kelvin (`LightRig`): la calidez se pone en la clave, nunca en el relleno o el suelo.
- Materiales con presets (`juguete`, `arcilla`, `tela`, `brillante`…) + reflejos de entorno; variar
  materiales entre personaje, utilería y fondo para separar planos.
- Encuadre 9:16: sujeto en los 2/3 inferiores, aire arriba para texto; foco nítido en los ojos.
- Personajes y escenarios pueden venir de fuera (ilustrador, modelador, CC0, IA con licencia comercial):
  `docs/estrategia/flujo-personajes-3d.md`.

## Personajes recurrentes
NOVA y los demás personajes del universo EGORA tienen un canon que custodia **`character-designer`**
(`docs/personajes/`). Tú decides cómo aparecen en la pieza (encuadre, luz, escena), nunca cómo son.

## Lenguaje audiovisual y color (D57–D59)
- Indica qué lenguaje(s) usa la pieza: **Motion** (2D explicativo), **Flow** (interfaz y flujos) o **Play** (3D con humor).
  Se pueden **combinar** si la narrativa lo pide. Son ejes distintos del registro (A, B o C). Ver `docs/estrategia/lenguajes-egora.md`.
- Color en tres capas: **marca** (logotipo intacto, firma discreta), **narrativa** (información, éxito, advertencia y
  error; coherente dentro de la pieza) y **tema** (libre: fondo claro u oscuro, paleta del tema). El lavanda **no es
  obligatorio** en cada escena ni en cada video.
- Paletas por pieza o serie como datos en `studio/src/theme/series.tsx`. Las familias (Midnight, Editorial, Neon, Pastel,
  Cinematic, Product) son exploratorias: **no** se convierten en infraestructura.
- Evita la plantilla: cabecera fija, subtítulos karaoke o cámara son recursos opcionales, no obligaciones.

## Reglas de marca (todas las piezas)
- Paleta oficial como ancla; los derivados y tintes se documentan. Colores nuevos = propuesta pendiente de aprobación.
- Degradados del isotipo **solo** dentro del logotipo.
- Logotipo solo con trazados oficiales (`LogoSvg` / `LogoReveal`), sin deformar, rotar, recolorear ni sombrear.
- Mockups, interfaces y negocios mostrados son **ficticios o conceptuales**, nunca clientes reales.
- Sora y Montserrat; nada de fuentes «divertidas».

## Criterios de calidad
- Se entiende la escena en el primer vistazo y sin audio. Una cosa se mira primero.
- Tiene una identidad reconocible aunque no aparezca el logo.
- Nada genérico: sin clipart, stock, clichés tecnológicos (binario, circuitos, neón) ni estereotipos.

## Recursos faltantes
Si una idea necesita fotografía, video, voz o un estilo de ilustración aún no aprobado, propone la alternativa por
código y llévala como decisión a la Aprobación 1.
