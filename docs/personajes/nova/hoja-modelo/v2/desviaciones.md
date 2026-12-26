# NOVA — Blockout v2: resultado, desviaciones pendientes y método

> Estado: **presentado para aprobación artística** (2026-12-12). No es todavía la base del modelado
> detallado. Referencia principal: la imagen conceptual (D36, D42). El v1 se conserva en `../v1/`.

## Entregables
| Entregable | Archivo |
|---|---|
| Cuatro vistas comparadas con la ficha | `comparativas/frontal.png`, `tres-cuartos.png`, `lateral.png`, `posterior.png` |
| Vista principal frente a la imagen conceptual (1312 × 1199, 3/4, cámara algo alta, 50 mm) | `comparativas/principal.png` |
| Siluetas superpuestas e IoU | `comparativas/silueta-*.png`, `comparativas/siluetas-iou.json` |
| v1 frente a v2 | `comparativas/v1-vs-v2-*.png` |
| Modelo | `assets-src/nova/nova_blockout_v2.blend` · GLB en `studio/renders/blender/nova/blockout-v2/` (no versionado) |
| Proporciones | `proporciones.json` (fuente única del script) |

## Medición de silueta (IoU)
Siluetas de la ficha frente a las del blockout, igualadas en altura total. Colores de las imágenes: gris
= coinciden, rojo = falta volumen, azul = sobra volumen. 1,0 sería idéntica.

| Vista | v1 (variante concepto) | v2 |
|---|---|---|
| Frontal | 0,786 | **0,802** |
| Tres cuartos | — | **0,818** |
| Lateral | 0,874 | **0,881** |
| Posterior | — | **0,830** |

Lectura honesta: la silueta global ya era razonable en el v1, y el v2 la mejora poco. La mejora del v2
está en el **lenguaje de formas**, que la IoU no mide: placas con juntas, visor integrado, módulos con
volumen, distribución trasera, mangas envolventes, manos articuladas y propulsor por módulos. Las IoU
tienen un límite práctico: la ficha es una ilustración en perspectiva suave, no una proyección ortográfica.

## Correcciones pedidas y estado
| Pedido | Resultado en v2 | Valoración |
|---|---|---|
| Cubierta de placas origami curvas, envolventes, con pliegues y espesor | 4 pétalos con espesor real, pliegue en cresta, valles en las juntas; facetas casi planas sobre la carcasa; baja hasta los módulos como en la ficha | ◐ **Mejorada pero no resuelta**: se lee como un sombrero facetado y no como la capucha angular de la referencia (ver P-1) |
| Aleta integrada | Pétalo levantado con el mismo espesor, bisel y material, contorno redondeado | ◐ Integrada; forma final pendiente |
| Cabeza orgánica y algo achatada | Superelipsoide (exp. 2,5), más baja arriba y afinada abajo | ✔ |
| Visor integrado, sin intersecciones ni reflejos molestos | Superficie sobre la propia curvatura, aro tubular, rugosidad 0,22; ojos legibles en todas las vistas | ✔ |
| Módulos laterales integrados, anillos concéntricos y volumen | Carcasa revolucionada hundida en la cabeza, cañón de lente, anillo lavanda, anillo de luz y lente | ✔ |
| Parte posterior | Franja lavanda central, placas con junta horizontal, ranura luminosa | ✔ Distribución; ◐ la franja de la ficha se ensancha arriba |
| Brazos envolventes, algo cónicos | Mangas revolucionadas con espesor, boca abierta y aro | ✔ Forma; ◐ algo voluminosas («campana») |
| Palma y cuatro dedos articulados | Palma + 3 dedos + pulgar, 2 falanges y 2 pivotes por dedo | ✔ Estructura; ◐ manos pequeñas frente al concepto |
| Propulsor con volumen, separación y anillos | Anillo de luz, cuenco, aro y cúpula, como módulo separado | ✔ |
| Cuerpo híbrido | Gema facetada, 5 placas envolventes con abertura en V, núcleo cúbico + cristal, propulsor separado | ✔ Estructura; ◐ placas redondeadas, menos angulosas que en el concepto |
| Escala 45 cm | GLB: 0,446 m de altura + 0,046 m de levitación | ✔ |
| Paleta D43 | Lavanda, plata, carbón y violeta luminoso (#B78CFF provisional) | ✔ |
| Sin compensar con luz ni materiales | Iluminación de estudio fija, sin bloom ni posprocesado; materiales simples | ✔ |

## Desviaciones pendientes
| # | Zona | Desviación | Propuesta |
|---|---|---|---|
| P-1 | **Cubierta** | Facetas suavizadas por la holgura sobre la cúpula; la pieza frontal no forma la «cometa» de la referencia; ápice poco afilado | **Intervención manual** (abajo) o pasar la cubierta a vértices explícitos medidos |
| P-2 | Placas del torso | Más redondeadas que las losas angulares del concepto | Misma técnica que P-1 en la fase de detalle |
| P-3 | Manos | Pequeñas; dedos como cápsulas | Escalar ×1,2 y modelar dedos con nudillos en el detalle |
| P-4 | Mangas | Forma de campana | Reducir el ensanche inferior y alargar ligeramente |
| P-5 | Franja trasera | Ancho constante; en la ficha se ensancha hacia la cubierta | Franja trapezoidal |
| P-6 | Propulsor | La cúpula de luz es más grande que en el concepto | Ajuste de proporción |
| P-7 | Rostro | Ojos como marcador geométrico; rubor no modelado (D43: dinámico) | Fase de rostro |
| P-8 | Pose | Neutra; el concepto tiene pose dinámica | Poses de estado tras el rig |
| P-9 | Densidad | ≈ 96 000 triángulos | Detalle: menos de 50 000 |
| P-10 | Violeta luminoso | Hex provisional #B78CFF | Confirmar hex |

## Intervención manual recomendada (P-1, cubierta)
**Por qué:** la cubierta es la firma visual de NOVA y es una pieza *hard surface* de pocas caras grandes,
con aristas decididas a ojo de artista. Generada sobre la carcasa, hereda su curvatura. Ajustar parámetros
ya no la acerca a la referencia (tres iteraciones). Mover una docena de vértices a mano con las referencias
de fondo es más rápido y más fiel.

**Qué hacer (Blender, ≈ 1–2 h):**
1. Abrir `assets-src/nova/nova_blockout_v2.blend`. Cargar como imágenes de referencia ortográficas los
   recortes frontal y lateral de la ficha y, en perspectiva, la imagen conceptual. Las imágenes se cargan
   solo como fondo; los originales no se modifican.
2. Duplicar los cuatro pétalos `origami_*`, aplicar sus modificadores y unirlos en una malla de trabajo.
3. Reducirla a una «capucha» de unas 12–16 caras planas:
   - una gran **cometa frontal** con cresta central y punta sobre el visor;
   - dos **faldones laterales** que bajan hasta los módulos;
   - un **faldón trasero** con la franja lavanda;
   - un **ápice** afilado algo retrasado.
4. Dar espesor 0,018 (normalizado) con *solidify* y un bisel de 0,004 en 2 segmentos. Separar de nuevo en
   pétalos por las juntas (P → por selección), conservando los nombres `origami_front/side_L/back/side_R`.
5. Rehacer la aleta como prolongación de un pétalo trasero, con el mismo grosor.
6. Exportar los vértices de la capucha a `proporciones.json` (lista `cubierta.vertices`). El script los
   leerá y el resultado seguirá siendo reproducible. El volcado lo prepararé yo con un script de apoyo
   cuando se haga el ajuste.

## Evaluación de técnicas (punto 4 del encargo)
| Técnica | Uso en v2 | Conclusión |
|---|---|---|
| Superficies paramétricas sobre superelipsoide (θ, φ) | Carcasa en placas, visor, cubierta, torso | Excelente para piezas que siguen una forma base; insuficiente para *hard surface* de caras grandes |
| Perfiles revolucionados (*lathe*) | Módulos, mangas, propulsor, cuello, dedos | Muy fiel y controlable; recomendado también en el detalle |
| Tubos a lo largo de curvas | Aros, anillos, ojos | Adecuado |
| Bevel + solidify controlados | Todas las placas | Adecuado; sin *subdivision surface* para no ablandar los pliegues |
| Modelado *hard surface* manual | — | **Recomendado para la cubierta y las placas del torso** (P-1, P-2) |
| Ajuste manual + volcado a JSON | — | Mantiene la reproducibilidad: lo manual se registra como datos |

## Reproducibilidad
```
cd studio
npm run blender -- tools/blender/characters/nova/build_blockout_v2.py -- --out renders/blender/nova/blockout-v2 \
    --blend ../assets-src/nova/nova_blockout_v2.blend --glb
powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare.ps1 -Version v2
npm run blender -- tools/blender/characters/nova/silhouettes.py -- --version v2 --prefix hibrido-
```
