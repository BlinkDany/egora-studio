# NOVA — Desviaciones del blockout v1 respecto a las referencias

> Estado: **para evaluación** (2026-12-12). Un blockout valida masas, proporciones y silueta; no detalle ni
> materiales. Aquí se lista todo lo que el blockout **no** reproduce todavía, para que nada pase por fiel sin serlo.

## Resultado
| Criterio | Valoración | Comentario |
|---|---|---|
| Proporción cabeza/cuerpo | ✔ Fiel | Cabeza ≈ 0,60 de la altura, como la ficha |
| Silueta frontal | ✔ Cercana | Cubierta con pico y ala, discos laterales, cuello, cuerpo en gota, brazos |
| Silueta tres cuartos / héroe | ◐ Aceptable | Se reconoce el personaje; falta el volumen de las mangas y la pose dinámica |
| Silueta lateral | ◐ Parcial | La cubierta se ve más plana y algo inclinada hacia atrás; en la ficha es una capucha simétrica con ala delante y detrás |
| Silueta posterior | ◐ Parcial | Falta la franja lavanda central y la abertura inferior trasera |
| Despiece y pivotes | ✔ Completo | Todos los componentes con nombre y pivote; exporta a GLB |

## Desviaciones conocidas
| # | Zona | Desviación | Motivo | Se corrige en |
|---|---|---|---|---|
| D-1 | Cubierta | Facetas de una envolvente convexa: menos pliegues que el origami de la referencia; perfil lateral plano | Método de blockout | Detalle (modelado manual o facetas dirigidas) |
| D-2 | Cubierta | El borde frontal del marco del visor asoma por debajo en una línea fina | Intersección de piezas de blockout | Detalle |
| D-3 | Carcasa | Sin juntas de paneles ni franja lavanda trasera | Fuera del alcance del blockout | Detalle |
| D-4 | Rostro | Ojos = marcador blanco de geometría; sin brillo lavanda ni rubor | El rostro final es dinámico (propuesta aprobada) | Fase de rostro |
| D-5 | Cuerpo concepto | Las placas son caras recortadas de una envolvente; en la referencia son placas grandes y anguladas que se cruzan en diagonal | Método de blockout | Detalle, tras elegir variante (I1) |
| D-6 | Cuerpo ficha | Collar y cuenco correctos en vista frontal; en lateral se ven delgados | Medidas laterales aproximadas | Detalle, tras elegir variante (I1) |
| D-7 | Brazos | Mangas cilíndricas; en la referencia son más gruesas, redondeadas y algo cónicas | Primitiva biselada | Detalle |
| D-8 | Manos | Bloques simplificados; menos expresivas que las manos blandas del concepto | Fuera del alcance del blockout | Detalle (manos con poses) |
| D-9 | Pose | Pose neutra simétrica; la imagen conceptual muestra una pose dinámica | La hoja de modelo usa pose neutra | Poses de estado (fase de animación) |
| D-10 | Color | Lavanda corporativa #8585D9 y plata #C5C7CE con materiales simples; la referencia es más clara y brillante | Paleta oficial; tono final pendiente (I12) | Materiales (fase de detalle) |
| D-11 | Elementos | Sin anillo orbital ni fragmentos flotantes | Pendiente de decisión (I10, I11) | Según decisión |
| D-12 | Escala | Altura normalizada a 1,0 | Escala real pendiente (I7) | Al decidir la altura |

## Ninguna sustitución por primitivas genéricas sin aviso
Las formas complejas (cubierta, aleta, placas, collar) **no** se sustituyeron por cubos o esferas sin más:
se construyeron con puntos medidos de las referencias. Las primitivas que sí se usan (esferas, cilindros)
corresponden a formas que en la referencia ya son esencialmente esféricas o cilíndricas (carcasa, discos,
hombros, mangas); sus simplificaciones figuran en esta tabla.

## Reproducibilidad
```
cd studio
npm run blender -- tools/blender/characters/nova/build_blockout_v1.py -- --cuerpo concepto \
    --out renders/blender/nova/blockout-v1 --blend ../assets-src/nova/nova_blockout_v1_concepto.blend --glb
npm run blender -- tools/blender/characters/nova/build_blockout_v1.py -- --cuerpo ficha \
    --out renders/blender/nova/blockout-v1 --blend ../assets-src/nova/nova_blockout_v1_ficha.blend --glb
powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare.ps1 -Version v1
```
Las medidas se cambian solo en `v1/proporciones.json`; el script no contiene cifras de diseño propias salvo
detalles de construcción (segmentos, biseles).
