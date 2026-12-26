# NOVA — Despiece técnico (blockout v2)

> Estado: **propuesta para revisión** (2026-12-12). Sustituye al despiece del v1 (la jerarquía del v1 está en
> `v1/desviaciones.md` y en `nova_blockout_v1_*.blend`). Los nombres son los objetos reales del `.blend` y del GLB.

Ejes: Z arriba, el personaje mira hacia −Y, «L» = izquierda del personaje (+X). Escala real en `nova_root`
(×0,45: 45 cm sin la levitación, D43); el resto de la geometría está en unidades normalizadas (altura 1,0).
Cada pieza vive en el espacio local de su articulación `jnt_*`: los pivotes ya están donde el rig los necesita.

```
nova_root                                  escala real
└─ body_root                               levitación (balanceo, inclinación global), a 4,5 cm del suelo
   ├─ jnt_neck                             cabeza (mirada, asentir, negar)
   │  ├─ head_under_shell                  núcleo oscuro: se ve por las juntas entre placas
   │  ├─ face_glass · face_rim             visor (pantalla dinámica en la fase de rostro) y aro
   │  ├─ face_plate_brow / cheek_L / cheek_R / chin      anillo de placas plata alrededor del visor
   │  ├─ back_stripe · back_slot_glow      franja lavanda trasera y ranura luminosa
   │  ├─ back_plate_upper/lower_L/R · head_plate_base    placas traseras con junta horizontal
   │  ├─ origami_front / side_L / back / side_R          cubierta: 4 pétalos con pliegue en cresta
   │  ├─ origami_fin_R                     aleta: pétalo levantado, mismo espesor y bisel
   │  ├─ jnt_side_module_L/R               módulos de audio/comunicación
   │  │  └─ side_module_* · _ring · _glow · _lens     carcasa revolucionada + anillos concéntricos
   │  ├─ PLACEHOLDER_eye_L/R               marcador; el rostro final es por código
   │  ├─ neck
   │  └─ socket_face_center · socket_top
   ├─ body_gem                             gema facetada oscura (interior del torso)
   ├─ torso_collar_F · torso_plate_FL/FR/BL/BR        placas envolventes; abertura frontal
   ├─ jnt_core → core · core_crystal       núcleo cúbico + cristal interior (pulso, modo núcleo)
   ├─ jnt_hover_emitter                    propulsor separado
   │  └─ hover_ring_glow · hover_bowl · hover_bowl_rim · hover_emitter_glow
   └─ jnt_shoulder_L/R
      ├─ shoulder_ball_* · upper_arm_*
      └─ jnt_elbow_*
         ├─ forearm_* · forearm_*_rim      carcasa envolvente cónica con boca abierta
         └─ jnt_wrist_*
            ├─ hand_*                      palma
            ├─ jnt_finger_{1,2,3}_1_* → finger_*_1_* → jnt_finger_*_2_* → finger_*_2_*
            └─ jnt_thumb_1_* → thumb_1_* → jnt_thumb_2_* → thumb_2_*
```

## Componentes
| Componente | Construcción | Material provisional | Articulación / uso |
|---|---|---|---|
| Carcasa de la cabeza | Superelipsoide achatada (exp. 2,5; más baja arriba, afinada abajo) dividida en placas con juntas | `shell_metal` plata | Rígida con `jnt_neck` |
| Visor | Superficie sobre la carcasa, contorno superelíptico, abombado 0,016; aro tubular | `face_glass` carbón (rugosidad 0,22) | Pantalla dinámica |
| Cubierta | 4 pétalos reglados (facetas casi planas) sobre la carcasa, pliegue en cresta, espesor 0,018 | `accent_lavender` | Separable en «transformación» |
| Aleta | Pétalo levantado de contorno redondeado | `accent_lavender` | Rígida |
| Placas traseras | Franja lavanda central, 4 placas plata con junta horizontal, ranura luminosa | plata, lavanda, `energy_violet` | Rígidas |
| Módulos laterales | Perfil revolucionado (carcasa + cañón de lente), anillo lavanda, anillo de luz, lente | plata, lavanda, violeta, carbón | Giro o brillo (voz, D40) |
| Torso | Gema facetada + 5 placas envolventes (collar en V, laterales en diagonal, traseras) | `body_gem` carbón, plata | Placas separables en el futuro |
| Núcleo | Cubo biselado girado + cristal | `energy_violet` | Pulso, modo núcleo |
| Propulsor | Anillo de luz + cuenco revolucionado + aro + cúpula de luz | violeta, lavanda, plata | Procedural (levitación) |
| Brazos | Rótula + brazo corto + manga envolvente cónica revolucionada con aro | carbón, plata, lavanda | Hombro, codo, muñeca |
| Manos | Palma + 3 dedos de 2 falanges + pulgar de 2 falanges, cada falange con su pivote | carbón | 4 dedos articulados (8 pivotes por mano) |

## Reglas para la fase de detalle (cuando se apruebe)
- Cada pieza conserva su nombre y su pivote; el GLB se anima por pivotes, no por deformación.
- Las piezas que se separan en «transformación» (pétalos, placas, módulos, brazos) son ya objetos independientes.
- El visor recibirá UVs planas para la textura dinámica del rostro.
- v3: cubierta = 4 placas separables (origami_front, origami_crown_L/R, origami_back) + origami_fin_R (vértices a mano, hoja-modelo/v3/cubierta.json); ≈ 77 000 triángulos.
- Presupuesto: el blockout v2 tiene ≈ 96 000 triángulos (superficies densas para validar curvatura). El
  modelo de detalle debe bajar de 50 000 (aviso de `inspect-model`).
