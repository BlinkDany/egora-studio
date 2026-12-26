# NOVA — Blockout v3: entregables, desviaciones y pendientes

> Estado: **pausado** (D49). No se aprobó como modelo definitivo y no se abre un v4 por ahora; se retomará cuando NOVA se integre como presentador.

## Mediciones de altura (aclaración)
Dos herramientas miden cosas distintas:
- `inspect-model.mjs` → «altura» = alto del cuerpo (máx − mín), **sin** el hueco de levitación; «base» = el hueco (0,046 m).
- `review_render.py` → H = del suelo al pico = cuerpo + levitación. Solo se usa para encuadrar.

| Versión | Cuerpo (inspect) | Levitación | Suelo → pico (H) |
|---|---|---|---|
| v2 | 0,446 m | 0,046 m | 0,492 m |
| v3 | 0,447 m | 0,046 m | 0,493 m |

Las dos versiones cumplen D43 (45 cm sin contar la levitación). En una iteración intermedia del v3, H llegó a 0,516 m porque la capucha piramidal era más alta; el valor final es 0,493 m. Antes de esta aclaración, la tabla de cambios decía por error «con levitación».

> Estado anterior: presentado para aprobación artística (2026-12-12). No incluye rigging, animación, voz, habilidades
> ni modelado detallado definitivo. Decisiones aplicadas: D43, D47 (v3 autorizado; el .blend es la fuente de verdad)
> y D48 (#B78CFF, color energético oficial).

## Fuente de verdad y proceso reproducible
| Paso | Herramienta | Resultado |
|---|---|---|
| Crear | `build_blockout_v3.py` + `v3/proporciones.json` + `v3/cubierta.json` | `assets-src/nova/nova_blockout_v3.blend` |
| Revisar y renderizar | `review_render.py --blend <archivo>` | `studio/renders/blender/nova/revision/<versión>/` |
| Exportar | `export_glb.py --blend <archivo>` | `revision/v3/nova_blockout_v3.glb` |
| Comparar | `compare_v3.ps1`, `silhouettes.py --renders …` | `v3/comparativas/` |

- **Desde el v3, el .blend es la fuente de verdad.** Si en adelante se retoca a mano en Blender, el render y la
  exportación siguen siendo los mismos scripts, porque abren el .blend y no lo regeneran.
- **Qué significa aquí «manual».** La capucha no es una superficie paramétrica: sus 13 vértices y sus caras (los
  pliegues) se colocaron uno a uno en `cubierta.json` y se ajustaron en cinco iteraciones visuales.
  - Una validación de holgura solo empuja hacia fuera un vértice si una cara atraviesa la carcasa o el aro del
    visor.
  - Los empujes se registran en `cubierta-validacion.json`: el máximo es 3,5 mm a escala normalizada, en la punta
    de la cometa, y el residuo es 0,4 mm.
- **Encuadre equivalente.** `review_render.py` coloca la cámara según la altura total de cada modelo, desde el suelo
  hasta el pico. Por eso v1 (escala unitaria) y v2/v3 (45 cm) se comparan con el mismo encuadre y la misma escala.

## Entregables
| Pedido | Archivo (`v3/comparativas/` salvo indicación) |
|---|---|
| Vista frontal, lateral, posterior y tres cuartos | `frontal.png`, `lateral.png`, `posterior.png`, `tres-cuartos.png` (ficha \| v3) |
| Comparativa v1 / v2 / v3 | `v1-v2-v3-{frontal,lateral,posterior,tres-cuartos,principal}.png` |
| Comparación directa con la imagen conceptual | `concepto-vs-v3.png` |
| Primer plano de la cubierta | `cubierta-v2-v3.png`; `v3/renders/primer-plano-cubierta{,-trasera}.png` |
| Primer plano de las manos | `manos-v2-v3.png`; `v3/renders/primer-plano-manos.png` |
| Render de presentación (materiales e iluminación provisionales) | `concepto-vs-v3-presentacion.png`; `v3/renders/presentacion.png` |
| Versión neutra (solo geometría) | `concepto-vs-v3-neutra.png`; `v3/renders/neutra-{principal,frontal,lateral}.png` |
| Siluetas (métrica auxiliar) | `silueta-*.png`, `siluetas-iou.json` |

## Cambios respecto al v2
| Petición | Resultado | Estado |
|---|---|---|
| Cubierta como capucha integrada, no sombrero | La capucha es ahora la parte superior de la cabeza: bajo ella la carcasa se recorta (φ ≤ 27°) y solo queda una cúpula oscura baja. Los bordes laterales y trasero se encajan en la carcasa. | ✔ mejor que v2 (ver pendientes) |
| Pieza frontal en cometa | Cometa de 2 caras con pliegue central y punta desplazada hacia la izquierda del personaje, como en el concepto | ✔ |
| Pliegues asimétricos | Pliegue derecho más alto (φ 54°) y más saliente que el izquierdo (φ 50°); coronas izquierda y derecha con distinta partición | ✔ |
| Aleta integrada | Pliegue levantado desde la placa trasera derecha, con bisagra en la propia placa y contorno redondeado (no es una pieza añadida) | ✔ |
| Superficies angulares con bordes suavizados | Caras planas, bisel de 3 segmentos y normales ponderadas | ✔ |
| Evitar la triangulación innecesaria | 18 caras en total, cada una un pliegue intencional; ni subdivisión ni ruido | ✔ |
| Modularidad para transformaciones | 4 placas separables (`origami_front`, `crown_L`, `crown_R`, `back`) + `origami_fin_R`, con juntas visibles | ✔ |
| Manos un poco más grandes | Palma, dedos y pulgar a ×1,2 | ✔ |
| Brazos sin forma de campana | La manga es casi cilíndrica (ensanche de 4 mm frente a 14 mm) y el aro va ajustado | ✔ |
| Placas del cuerpo con lenguaje geométrico | Placas casi regladas sobre una rejilla gruesa: paneles planos con pliegues marcados | ◐ parcial |
| Cabeza, visor, módulos, núcleo y propulsor como base | Se mantienen. Ajustes de integración: marco facial superior más bajo, franja y placas traseras recortadas bajo la capucha, núcleo retrasado 2 cm para que quede encajado entre las placas | ✔ |
| Escala | Cuerpo 0,447 m **sin** levitación + 0,046 m de levitación (v2: 0,446 + 0,046) | ✔ |

## Métrica auxiliar: IoU de silueta con la ficha
| Vista | v1 | v2 | v3 |
|---|---|---|---|
| Frontal | 0,786 | 0,802 | 0,791 |
| Tres cuartos | — | 0,818 | 0,785 |
| Lateral | 0,874 | 0,881 | 0,858 |
| Posterior | — | 0,830 | 0,821 |

- La métrica baja ligeramente porque la aleta y la cúpula de la capucha sobresalen más que en la ficha.
- Se aceptó a propósito: la imagen conceptual tiene prioridad y la silueta es solo auxiliar.

## Desviaciones y pendientes (hecho confirmado / propuesta)
| # | Observación | Propuesta |
|---|---|---|
| P3-1 | En el concepto la capucha baja más por los laterales, hasta enmarcar el visor y los módulos, con placas plateadas intermedias. En el v3 los faldones laterales se quedan por encima de los módulos. | Añadir placas laterales plateadas entre la capucha y el módulo, con más vértices en la capucha (`cubierta.json`) |
| P3-2 | Un remate mínimo del marco facial asoma junto a la esquina derecha de la cometa en tres cuartos | Recortar el marco facial bajo la cometa o subir la esquina KL 1–2° |
| P3-3 | Las placas del torso todavía son más redondeadas que las del concepto, que muestran grandes facetas diagonales sobre la gema | Losas planas colocadas a mano, como en la capucha. Una primera prueba con losas proyectadas dejó huecos y se descartó |
| P3-4 | Los dedos siguen siendo cápsulas; en el concepto, la mano es más orgánica y expresiva | Corresponde al modelado detallado |
| P3-5 | Los materiales y la luz de presentación son provisionales: sin bloom, glow ni anillos | Look final en Remotion/Three (no se compensa la geometría con luz) |
| P3-6 | El presupuesto de mallas es de 77 000 triángulos (v2: 96 000); el objetivo es menos de 50 000 | Reducir segmentos de los lathe y de los biseles en la fase de detalle |
| P3-7 | Hojas de modelo y renders se generaron con EEVEE a 64 muestras | — |

## Reproducción (desde `studio/`)
```
npm run blender -- tools/blender/characters/nova/build_blockout_v3.py -- --blend ../assets-src/nova/nova_blockout_v3.blend
npm run blender -- tools/blender/characters/nova/review_render.py -- --blend ../assets-src/nova/nova_blockout_v3.blend --out renders/blender/nova/revision/v3 --vistas --principal --siluetas --neutra --presentacion --primeros-planos
npm run blender -- tools/blender/characters/nova/review_render.py -- --blend ../assets-src/nova/nova_blockout_v2.blend --out renders/blender/nova/revision/v2 --vistas --principal --siluetas --neutra --primeros-planos
npm run blender -- tools/blender/characters/nova/review_render.py -- --blend ../assets-src/nova/nova_blockout_v1_concepto.blend --out renders/blender/nova/revision/v1 --vistas --principal --siluetas --neutra --primeros-planos
npm run blender -- tools/blender/characters/nova/export_glb.py -- --blend ../assets-src/nova/nova_blockout_v3.blend --out renders/blender/nova/revision/v3/nova_blockout_v3.glb
powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare_v3.ps1
npm run blender -- tools/blender/characters/nova/silhouettes.py -- --version v3 --prefix "" --renders renders/blender/nova/revision/v3
```
Atención: `build_blockout_v3.py` **sobrescribe** el .blend v3. Si este se retoca a mano, no debe volver a
ejecutarse sin antes volcar los cambios a los JSON o guardar el .blend con otro nombre.
