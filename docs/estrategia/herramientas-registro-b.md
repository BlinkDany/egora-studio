# Herramientas y recursos para el registro B/C (historias y educativo)

> Evaluación del 2026-12-09 · **Propuesta.** No se instaló nada nuevo para los fotogramas conceptuales:
> se hicieron con SVG + filtros en Remotion. Nada de lo siguiente implica gasto sin autorización.

## Lo que ya tenemos y alcanza
| Necesidad | Herramienta actual | Suficiente para |
|---|---|---|
| Personajes y objetos con vida | SVG en React (formas, expresiones por props) | Papel y Pop completos; Diorama en pseudo-3D |
| Movimiento orgánico | `spring()` e `interpolate()` de Remotion | Rebote, anticipación, squash & stretch |
| Texturas, papel, profundidad de campo | Filtros SVG (`feTurbulence`, `feDisplacementMap`, `feGaussianBlur`) | Papel recortado, desenfoque de fondo |
| Stop-motion | Escalonar el frame (12 fps) + vibración determinista con `random(seed)` | Look Papel |
| Audio | `SoundLayer` + `@remotion/media` | Música y SFX con licencia |

## Lo que recomendaría añadir (según la estética elegida)
| Recurso | Para qué | Costo | Estado |
|---|---|---|---|
| **`@remotion/three`** (Three.js + React Three Fiber) | 3D real para el Diorama: luz, sombras, materiales tipo arcilla/plástico, cámara física | Gratis (MIT; misma licencia Remotion) | **Adoptado** (D27): validado en la prueba técnica, ver `prueba-tecnica-3d.md` |
| **Blender** (local) | Modelar el set y los personajes 3D, exportar GLB | Gratis (GPL; lo que produces es tuyo) | Propuesta |
| **`@remotion/motion-blur`** | Desenfoque de movimiento en *smash cuts* y *whip pans* | Gratis | Propuesta |
| **`@remotion/noise`** | Temblor y respiración orgánica (cámara, papel) | Gratis | Se desinstaló por no usarse; reinstalar si se elige Papel/Diorama |
| **`@remotion/lottie`** | Usar animaciones Lottie hechas por un ilustrador/animador | Gratis el paquete; los assets según su licencia | Opcional |
| **Diseño de personajes por un ilustrador** (Figma/Illustrator → SVG) | Elevar el acabado de los personajes humanos y los rostros | Según contratación | **Recomendado** para la serie; el código anima, el ilustrador da el estilo |
| Audio y voz | Ver `docs/estrategia/audio-y-voz.md` | Gratis → ≈ $36/mes | Propuesta |

## Lectura honesta de los fotogramas conceptuales
- Son **bocetos de dirección**, no fotogramas finales: muestran estética, composición y humor.
- El **Diorama** está hecho en pseudo-3D (extrusión + luz en SVG). Con `@remotion/three` y modelos de Blender ganaría
  volumen real, materiales y luz física; es el salto de calidad más grande y también el más costoso en tiempo.
- Los **rostros y Carmen** están dibujados por código: funcionan, pero un diseño de personaje profesional subiría
  claramente el nivel en cualquiera de las tres estéticas.

## Siguiente paso técnico propuesto (tras elegir estética)
1. Prueba de 3 s con la estética elegida (gancho animado) para validar movimiento y ritmo antes del video completo.
2. Si es Diorama: prueba técnica de `@remotion/three` en este equipo (render determinista y tiempos).
3. Extraer a `components/` lo reutilizable: `LivingFile`, `Character`, `SpeechBubble`, `Stage` por estética, `ComicTiming`.
