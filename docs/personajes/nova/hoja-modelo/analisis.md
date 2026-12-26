# NOVA — Análisis visual de las referencias

> Estado: **análisis para revisión** (2026-12-12). Describe lo que muestran las imágenes; no fija decisiones.
> Referencias: `../referencias/` (originales intactos, huellas verificadas). Prioridad artística: la imagen
> conceptual prevalece sobre la ficha (D36).

## 1. Método
- Recortes ampliados de cada vista de la ficha (frontal, tres cuartos, lateral, posterior, despiece, escala,
  modos y expresiones) y de zonas de la imagen conceptual (cabeza, cuerpo, manos). Los recortes son
  derivados temporales; las comparativas de `v1/comparativas/` y `v2/comparativas/` los reproducen con `compare.ps1`.
- **Medición por silueta**: perfil fila a fila de las vistas frontal y lateral de la ficha (diferencia contra
  el color de fondo). Altura total frontal = 177 px → 1,0 en `proporciones.json`.
- Contraste de cada medida con la imagen conceptual (perspectiva 3/4, no medible con exactitud).

## 2. Lectura del personaje (hechos observados)
| Zona | Imagen conceptual (prioridad 1) | Ficha v1 (prioridad 2) |
|---|---|---|
| Proporción general | Cabeza enorme, cuerpo compacto, sin piernas, levita | Igual; cabeza ≈ 61 % de la altura total |
| Carcasa de la cabeza | Plata satinada, redondeada, algo más ancha que alta, con juntas de paneles | Igual, más simplificada |
| Visor | Cristal negro abombado con marco plateado; ocupa casi todo el frente | Igual; ≈ 0,85 del ancho de la carcasa |
| Rostro | Ojos en arco «^^» lavanda luminosos y **rubor** ovalado; sin boca | Ojos en arco; **sin rubor**; sin boca (salvo una miniatura de expresiones) |
| Cubierta superior | Lavanda, facetada tipo origami, con pico; cae como ala sobre el visor | Igual; en lateral se ve como capucha con ala delante y detrás |
| Aleta | Pequeña placa redondeada arriba-atrás | Aleta **asimétrica** arriba-atrás, lado derecho del personaje |
| Módulos laterales | Discos tipo auricular con anillo lavanda y lente oscura | Igual; en lateral ocupan buena parte del costado |
| Anillo orbital | Fino anillo de energía lavanda alrededor de la cabeza | No aparece |
| Cuello | Junta oscura visible; la cabeza flota separada | Igual |
| Cuerpo | **Gema** oscura facetada envuelta por placas plateadas en diagonal; núcleo **cúbico** visible al frente | **Collar** facetado en V + **núcleo esférico** expuesto + **cuenco** inferior |
| Propulsor | Disco/cuenco luminoso **separado** bajo el cuerpo | Punta cónica bajo el cuenco, con brillo |
| Brazos | Hombro esférico oscuro → manga plateada gruesa y redondeada con filo lavanda → mano oscura | Igual; brazos más pegados al cuerpo |
| Manos | Oscuras, blandas: pulgar + 3 dedos visibles | Garras oscuras de 3–4 dedos, poco legibles |
| Elementos sueltos | Fragmentos curvos de carcasa flotando | No aparecen en el modo compañero (sí en «transformación») |
| Paleta | Plata y lavanda **más clara** que #8585D9; brillos lavanda-rosados | Declara Lavanda EGORA #8585D9 más tonos auxiliares (propuestas) |

## 3. Proporciones medidas (ficha frontal, normalizadas a altura 1,0)
| Medida | Valor | Nota |
|---|---|---|
| Pico de la cubierta | 1,00 | origen z=0 en la punta del propulsor |
| Barbilla de la carcasa | ≈ 0,40 | cuello 0,40–0,445 |
| Cabeza (cubierta incluida) | ≈ 0,60 de la altura | |
| Ancho de la cabeza con módulos | ≈ 0,87 | relación altura/ancho ≈ 1,15 (la ficha dice «1.1x» / «1.0x») |
| Ancho de la carcasa sin módulos | ≈ 0,60 | |
| Visor | ≈ 0,51 × 0,33 | centrado en z ≈ 0,655 |
| Collar | ancho ≈ 0,41 | z 0,335–0,40 |
| Ancho máximo con brazos | ≈ 0,85 | |

El detalle por componente está en `v1/proporciones.json` y `v2/proporciones.json` (fuente única de cada script).

## 4. Conclusiones para el modelado
1. La **silueta** depende de cuatro masas: cabeza-esfera achatada, cubierta-pirámide facetada, discos
   laterales y un cuerpo pequeño en forma de gota invertida. El blockout las respeta.
2. El cuerpo es la zona donde las dos referencias **más difieren** (ver `discrepancias.md`). Se construyó
   en **dos variantes** (concepto y ficha) con la misma cabeza y los mismos brazos, para que elijas.
3. El rostro no se modela: será dinámico (propuesta aprobada). Los ojos del blockout son un marcador.
