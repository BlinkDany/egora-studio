# Propuesta técnica — NOVA (fase EGORA Mascot) · APROBADA 2026-12-12

> Fecha: 2026-12-12. Autor: EGORA Studio (Claude Code). **Aprobada por el usuario el 2026-12-12**: enfoque
> híbrido (Blender para la forma y código para el comportamiento), instalación de Blender y skills nuevas.
>
> **Pendiente:** las referencias (`nova-concept-original.png`, `nova-character-sheet-v1.png`) **todavía no
> están** en `referencias/`. Las secciones 1 y 2 se basan en la descripción escrita y se actualizarán en
> `hoja-modelo/` al recibirlas.
>
> Convención: **[hecho]** confirmado · **[propuesta]** recomendación · **[pendiente]** decisión del usuario.

---

## 1. Análisis de las referencias visuales

### 1.1 Lo que establece el encargo [hecho]

| Rasgo | Implicación técnica |
|---|---|
| Cabeza grande y redondeada | Proporción tipo «chibi»: la cabeza es la masa dominante y define la lectura a distancia en 9:16. Pivote de cuello con rango amplio para actuar. |
| Rostro digital de cristal negro con expresiones luminosas | Pantalla con **dos capas**: cristal (reflejos, barniz) y emisión (expresiones). La expresión no debe estar en la geometría. |
| Cubierta superior inspirada en origami | Superficie **facetada con aristas vivas** y pliegues. Exige normales duras y biseles controlados; es justo lo que la IA y lo procedural genérico estropean (suavizan o deforman las facetas). |
| Módulos laterales circulares | Piezas independientes (candidatas a «orejas» expresivas y a módulos separables). |
| Brazos y manos articulados | Cadena hombro–codo–muñeca–dedos. Rig mecánico con piezas rígidas por articulación. |
| Cuerpo compacto e independiente de la cabeza | Cabeza y cuerpo separados físicamente: permite retraso secundario (la cabeza flota con desfase) y separación en transformación. |
| Sin piernas · levitación | La locomoción es procedural (flotación, inclinación por inercia). Hace falta un **elemento visual de levitación** (luz o anillo bajo el cuerpo, sombra de contacto que cambia con la altura) [pendiente: confirmar en la imagen]. |
| Núcleo energético lavanda | Emisivo con bloom. Es un **canal emocional** (intensidad y pulso). Lavanda corporativa `#8585D9`. |
| Componentes modulares separables | Cada módulo es un nodo propio con pivote correcto; base de los 3 estados. |
| Acabado metálico satinado, amigable y sofisticado | PBR metálico con rugosidad media (no espejo), biseles que atrapen luz, reflejos de entorno. La paleta corporativa (lavanda, plata, carbón, blanco) es el ancla; los complementarios de la ficha son propuestas [hecho, según el encargo]. |

### 1.2 Lo que hay que extraer de la imagen al recibirla [pendiente]

1. **Proporciones:** altura total en «cabezas», ancho de cabeza frente a cuerpo, separación cabeza–cuerpo,
   longitud de brazo y tamaño de mano respecto a la cabeza.
2. **Silueta:** debe reconocerse solo con la silueta, en negro. Es la prueba de identidad que pediremos en la
   hoja de modelo.
3. **Cubierta origami:** número de pliegues o facetas, simetría, si tiene una «cresta» y cómo cae sobre la
   pantalla.
4. **Pantalla facial:** forma del marco, curvatura, si hay boca o solo ojos, grosor del bisel.
5. **Módulos laterales:** diámetro, profundidad, si tienen luz o anillos.
6. **Manos:** número de dedos (3 + pulgar es habitual en robots amables), forma de las puntas.
7. **Núcleo:** posición (pecho, centro del cuerpo), forma (esfera, cristal, anillo) y visibilidad.
8. **Materiales:** qué piezas son plata satinada, lavanda, carbón o blanco; zonas de acento; dónde hay
   emisión.
9. **Levitación:** elemento visual bajo el cuerpo, si lo hay.
10. **Contradicciones** entre la imagen y la ficha. Según el encargo prevalece la **imagen**; se documentan en
    `hoja-modelo/discrepancias.md`.

Con eso se elaborará la **hoja de modelo** (`hoja-modelo/`): vistas frontal, lateral y posterior extraídas o
dibujadas sobre la referencia, tabla de proporciones y tabla de materiales. Es el contrato visual que valida
cada fase.

---

## 2. Despiece técnico del personaje

**[propuesta — provisional hasta contrastar con la imagen]**

Jerarquía de nodos del GLB, con nombres en inglés técnico estable y sin espacios:

```
nova_root                        origen al nivel de la sombra; la levitación desplaza `body_root`
└─ body_root                     (desplazamiento de levitación)
   ├─ body                       carcasa del cuerpo compacto
   │  ├─ core_housing            alojamiento del núcleo
   │  │  └─ core                 núcleo emisivo (material `core_emissive`)
   │  ├─ hover_emitter           elemento de levitación (si existe en el diseño)
   │  ├─ shoulder_L ─ upper_arm_L ─ elbow_L ─ forearm_L ─ wrist_L ─ hand_L
   │  │                                                     ├─ finger_index_L_1 ─ _2 (─ _3)
   │  │                                                     ├─ finger_middle_L_1 ─ _2
   │  │                                                     ├─ (finger_ring_L …)
   │  │                                                     ├─ thumb_L_1 ─ _2
   │  │                                                     └─ socket_hand_L      (objetos que sostiene)
   │  └─ shoulder_R … (simétrico)
   └─ neck_pivot                 pivote invisible de la cabeza (cabeza separada del cuerpo)
      └─ head
         ├─ head_shell           casco redondeado
         ├─ origami_top          cubierta facetada
         │  ├─ origami_plate_01 … _NN   placas separables (cada una con su pivote de pliegue)
         ├─ face_glass           cristal negro (material `face_glass`)
         ├─ face_screen          superficie emisiva con UV 0–1 limpia (material `face_screen`)
         ├─ side_module_L        módulo circular izquierdo
         │  └─ side_module_L_ring (si tiene anillo o luz)
         └─ side_module_R
sockets (empties):  socket_face_center, socket_look, socket_core, socket_hand_L/R, socket_top
estados (empties o acciones de 1 frame): pose_companero, pose_nucleo, pose_transformacion
```

| Grupo | Tipo de articulación | Técnica |
|---|---|---|
| Cabeza, módulos laterales, placas origami, núcleo | **Rígidas** (nodo con pivote) | Jerarquía de nodos glTF animada por transformaciones. Sin pesos de piel: más limpio, más ligero y sin deformaciones raras. |
| Brazos | Rígidas por segmento | Segmentos mecánicos hijos de cada articulación. Si el diseño tiene fuelles o fundas flexibles, solo esas piezas llevan piel. |
| Manos y dedos | Rígidas por falange (o piel si son blandas) | Biblioteca de poses de mano (abierta, puño, índice, pinza, pulgar arriba, relajada). |
| Rostro | **Sin geometría expresiva** | La expresión se dibuja en una textura dinámica sobre `face_screen` (sección 4.3). |
| Núcleo | Rígido + material emisivo | Intensidad y pulso desde código. |

Requisitos de modelado derivados:
- Los pivotes de cada pieza deben estar en su articulación real (bisagra, rótula), no en el centro de la
  pieza.
- La cubierta origami debe tener **cada placa como objeto propio**, con normales duras y bisel pequeño (lo
  que da el brillo en las aristas).
- `face_screen` necesita UV planas sin distorsión (proyección frontal) para que la cara no se deforme en la
  curvatura.
- Escala real: 1 unidad = 1 m. Altura en compañero ≈ 1 u (se ajustará a la proporción). Origen en el suelo
  virtual.

---

## 3. Alternativas de modelado

Escala: ●●●●● mejor · ● peor.

| Criterio | A · Blender a mano | B · IA a partir de las referencias | C · Procedural (Three.js o scripts de Blender) | D · Híbrido (recomendado) |
|---|---|---|---|---|
| Fidelidad al diseño | ●●●●● (depende del modelador) | ●● (interpreta, suaviza facetas, inventa detalles ocultos) | ●●● hard-surface / ● orgánico | ●●●●● |
| Calidad visual | ●●●●● | ●● (textura con luz «horneada», malla triangulada) | ●●● (limpia pero tiende a lo genérico) | ●●●●● |
| Costo | 0 si lo modela el equipo o Claude por scripts; honorarios si se encarga | 0 en plan gratuito **con atribución CC BY**; ≈ USD 20/mes sin ella | 0 | 0 (o encargo puntual opcional) |
| Tiempo | Medio–alto | Bajo para un primer volumen; **alto** para dejarlo usable | Medio | Medio |
| Mantenimiento | ●●●● (archivo .blend editable) | ● (malla difícil de editar) | ●●●●● (todo versionado como código) | ●●●●● |
| Topología | ●●●●● | ● (triangulada, densa, sin bucles) | ●●●● | ●●●●● |
| Separación de componentes | ●●●●● | ● (una malla fusionada; la segmentación por partes es experimental) | ●●●●● | ●●●●● |
| Rigging | ●●●●● | ●● (el autorrig de IA es para humanoides; este personaje no lo es) | ●●●● | ●●●●● |
| Licencia comercial | Propia | **Riesgo**: plan gratuito CC BY (atribución en una mascota de marca); subir arte inédito a un tercero; términos cambiantes | Propia | Propia |
| Transformaciones | ●●●●● | ● | ●●●●● | ●●●●● |

### Conclusiones

- **B (IA) no sirve como modelo final.** Produce una sola malla fusionada, triangulada, con iluminación
  pintada y sin pivotes. No respeta facetas origami exactas ni separa módulos. En el mejor caso sirve para
  explorar volúmenes, y eso exigiría **subir el diseño inédito de NOVA a un servicio externo**. No lo
  recomiendo sin autorización expresa y sin revisar sus términos. Además, la GPU local (RTX 3050 Ti, 4 GB) no
  alcanza para ejecutar en local generadores como TRELLIS o Hunyuan3D. [hecho: VRAM medida con `nvidia-smi`]
- **C puro** es excelente para lo que es lógica (rostro, núcleo, levitación, coreografía de módulos), pero
  modelar la carcasa en Three.js sin herramientas de modelado lleva a primitivas genéricas. Eso está
  expresamente prohibido.
- **D (híbrido)** [propuesta]:
  - **Blender** para todo lo que es forma (carcasa, origami, módulos, brazos, manos), con jerarquía, pivotes
    y poses de estado.
  - **Código** para todo lo que es comportamiento (rostro dinámico, núcleo, levitación, IK, coreografía de
    transformaciones, contrato semántico).
  - El modelado en Blender puede **automatizarse en gran parte con scripts Python (bpy) ejecutados por Claude
    Code**: bloque de volúmenes, nomenclatura, pivotes, materiales, validación, renders de comparación con la
    referencia y exportación GLB. El personaje es hard-surface y geométrico, así que se presta a modelado por
    scripts más que un personaje orgánico.
  - Lo que no alcance la automatización en fidelidad (curvas sutiles, detalles finos) lo puede retocar a mano
    alguien del equipo en Blender, o un modelador por encargo si algún día se autoriza ese gasto.

### Blender por scripts desde Claude Code

Ver § 4.6 para el detalle técnico verificado.

---

## 4. Arquitectura propuesta

Se apoya en `studio/src/three/` sin duplicar nada. Reutiliza `useGltf`, `useClipTimeline`, `applyBonePose`,
`keyframes`, `squashScale`, `wobble`, presets de material (`metal`, `brillante`, `emisivo`, `vidrio`),
`LightRig`, `StudioEnvironment`, `PostFx` y `CameraRig`.

### 4.1 Extensión de la ficha (compatible con las fichas actuales)

`CharacterDef` gana campos **opcionales**: robotLab y futuras fichas siguen funcionando igual.

```ts
type CharacterDef = {
  // … campos actuales (src, scale, clips, expressions, bones, materials, license)
  rig?: "skinned" | "modular";            // modular = jerarquía de piezas rígidas
  sockets?: Record<string, string>;       // "mano.der" → "socket_hand_R"
  face?: FaceDef;                         // pantalla facial dinámica
  core?: { node: string; material: string; color: string };
  states?: Record<StateId, string>;       // "nucleo" → acción/empty con la pose del estado
  handPoses?: Record<string, BonePose>;   // "indice", "pinza", "puno"…
  behavior?: BehaviorLibrary;             // acciones semánticas → implementación
};
```

### 4.2 Componentes nuevos [propuesta]

```
src/three/characters/
  ModularCharacter.tsx     generaliza GltfCharacter para rigs de piezas rígidas (reutiliza sus capas)
  face/
    FaceScreen.tsx         textura dinámica aplicada al material `face_screen`
    faceParams.ts          parámetros de rostro + interpolación (contrato de expresiones)
    glyphs/                glifos SVG opcionales (idea, ?, estrellas)
  modular/
    states.ts              poses de estado y coreografía de transformación (orden, retardos, trayectorias)
  procedural/
    levitation.ts          flotación muelle-amortiguador + inclinación por inercia + sombra de contacto
    ik.ts                  IK analítica de dos huesos (señalar, manipular, interfaz)
    gaze.ts                mirada: ojos primero, cabeza después, con límites
  behavior/
    contract.ts            tipos ExpressionId, ActionId, StateId, claves y validación Zod
    performance.ts         motor de capas: resuelve la actuación por frame
src/three/characters/library/nova.ts         ficha de NOVA
src/compositions/Lab/NovaLab/                 hojas de expresiones, acciones y estados
```

`GltfCharacter` no se duplica: se extrae su núcleo de capas a un hook común (`useCharacterLayers`) que
usan ambos componentes.

### 4.3 Rostro digital: expresiones nuevas sin reexportar

- El modelo solo aporta `face_screen` con UV limpias. El código pinta encima una **textura dinámica
  determinista** (1024 × 1024), usada como emisión. Por encima va `face_glass`, cristal negro con barniz y
  reflejos de entorno, que da la sensación de pantalla real.
- Dos motores, que se decidirán en la prueba técnica de la fase 2:
  - **Shader SDF (recomendado):** ojos y rasgos definidos como formas matemáticas parametrizadas (apertura,
    curvatura, inclinación, escala, desplazamiento de mirada). Bordes nítidos a cualquier tamaño, halo de luz
    real e interpolación continua entre expresiones.
  - **Canvas 2D o SVG:** más sencillo. Además sirve para **glifos** (idea, interrogación, estrellas,
    corazones) y efectos especiales.
- Una expresión = **un preset de parámetros** (+ glifo opcional). Añadir una no toca el GLB.
- Se pueden añadir *scanlines* sutiles, parpadeo de encendido o falla de transmisión (*glitch*) como efectos
  de actuación, siempre como opción.

### 4.4 Núcleo, levitación y física aparente

- **Núcleo:** material emisivo lavanda + bloom. Su intensidad y pulso salen de la expresión y de la acción
  (`idea` = destello). Ruido interno opcional por shader.
- **Levitación:** altura base + oscilación lenta + respuesta muelle-amortiguador a aceleraciones (al moverse,
  el cuerpo se inclina por inercia y la cabeza llega con retraso). Sombra de contacto suave que se encoge y
  aclara con la altura. Cálculo determinista: se simula desde el frame 0 hasta el actual, o con muelles de
  forma cerrada (`spring` de Remotion).
- **Perder y recuperar el equilibrio:** se resuelven con el mismo sistema de muelles: impulso → oscilación
  amortiguada, brazos que compensan y módulos con un leve juego mecánico.

### 4.5 Transformaciones

- **Poses de estado en Blender** (compañero, núcleo, transformación) validadas sin interpenetraciones:
  coherencia física del diseño.
- **Coreografía en código:** cada módulo viaja de su transformación A a la B con orden (de fuera hacia
  dentro), retardo escalonado, trayectoria (recta, arco u órbita alrededor del núcleo), giro sobre su pivote y
  asentamiento elástico. El núcleo marca el ritmo con pulsos de luz.
- Regla física: ninguna pieza atraviesa a otra. Se comprueba en la hoja de transformación (fase 7) frame a
  frame en los cruces críticos.

### 4.6 Blender automatizado desde Claude Code

[hecho] Blender no está instalado en este equipo. Se instala gratis con `winget`, **previa autorización**.
Verificación de capacidades: ver el anexo al final de este documento.

Scripts propuestos en `studio/tools/blender/`, ejecutados en segundo plano sin abrir la interfaz:

| Script | Función |
|---|---|
| `build_blockout.py` | Genera el bloque de volúmenes con nombres, jerarquía y pivotes del despiece (§ 2), desde una tabla de proporciones en JSON |
| `apply_materials.py` | Crea materiales PBR con los nombres del contrato (`shell_metal`, `face_glass`, `face_screen`, `core_emissive`…) |
| `validate_rig.py` | Comprueba nomenclatura, pivotes, escala, UV de `face_screen`, poses de estado y ausencia de transformaciones sin aplicar |
| `turnaround.py` | Renderiza vistas frontal, lateral, posterior y 3/4 con la misma cámara que la hoja de modelo, para superponerlas a la referencia |
| `export_glb.py` | Exporta el GLB con la configuración del proyecto (sin Draco; acciones como clips; extras con metadatos) |

Después corre `scripts/inspect-model.mjs`, que ya existe.

---

## 5. Estructura de archivos y recursos [propuesta]

```
docs/personajes/nova/
  README.md · propuesta-tecnica.md · contrato-comportamiento.md
  referencias/            originales intactos (solo lectura)
  hoja-modelo/            proporciones, vistas, materiales, discrepancias imagen ↔ ficha
  personalidad.md         biblia de personaje (personalidad, límites, tono, qué nunca hace)
  aprobaciones.md         registro de aprobaciones por fase
assets-src/nova/          fuentes .blend (versionadas; copias *.blend1 ignoradas)
studio/tools/blender/     scripts bpy (§ 4.6)
studio/public/assets/characters/nova/
  nova.glb                exportación optimizada
  face/glyphs/*.svg       glifos del rostro
  LICENSE.md              autoría y derechos del diseño
studio/src/three/characters/…   (§ 4.2)
studio/src/compositions/Lab/NovaLab/
```

`.gitignore` añadiría `*.blend1` y `*.blend@`. Los `.blend` se versionan si pesan menos de unos 20 MB; si
crecen, se evaluaría Git LFS, cuya activación requiere autorización.

---

## 6. Contrato de acciones y expresiones

Ver [contrato-comportamiento.md](contrato-comportamiento.md): 11 expresiones, 13 acciones, 3 estados, capas,
mirada y validación.

---

## 7. Flujo de integración con EGORA Studio

```
referencia original ─▶ hoja de modelo (aprobación A)
   ─▶ bloque de volúmenes en Blender por script ─▶ turnaround vs referencia (aprobación B: proporciones)
   ─▶ modelado de detalle + materiales + UV de pantalla ─▶ turnaround (aprobación C: fidelidad)
   ─▶ jerarquía, pivotes, rig de brazos y manos, poses de estado, clips ─▶ validate_rig.py
   ─▶ export_glb.py ─▶ inspect-model.mjs ─▶ ficha `nova.ts`
   ─▶ NovaLab: hoja de expresiones + hoja de acciones (aprobación D: actuación)
   ─▶ transformaciones (aprobación E) ─▶ disponible para piezas vía content-producer
```

Skills que intervienen: `character-designer` (canon visual) → `asset-integrator` (importación y
licencia) → `character-animator` (actuación) → `video-creator` (pieza) → `brand-guardian` (revisión).

### Evaluación de las dos skills nuevas [propuesta]

| Skill | Responsabilidad propia | Qué NO hace (lo hace otra) | Veredicto |
|---|---|---|---|
| `character-designer` | Canon de cada personaje: referencias oficiales, hoja de modelo, proporciones, materiales, personalidad, límites, y control de consistencia entre piezas y versiones | Dirección artística de cada pieza (`art-director`) · conformidad con la marca (`brand-guardian`) · importación técnica (`asset-integrator`) | **Crear.** No hay ninguna skill que custodie a un personaje a través de muchas piezas. |
| `character-animator` | Actuación: combinar acciones, expresiones, mirada, gestos y transformaciones mediante el contrato semántico; hojas de actuación | Ritmo, transiciones y texto de la pieza (`motion-designer`) · código de la composición (`video-creator`) | **Crear** y trasladar a ella la sección «Personajes 3D articulados» de `motion-designer`, que pasará a remitirle. |

Se crearían tras aprobar esta propuesta. No se crean ahora.

---

## 8. Limitaciones y riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| **Referencias no recibidas** | Bloquea § 1–2 y todo el modelado | Copiar los originales en `referencias/` |
| **Derechos sobre el diseño.** Las referencias se generaron con ChatGPT (confirmado el 2026-12-12). La protección por derechos de autor de una imagen generada por IA puede ser limitada según la jurisdicción. | Una mascota es un activo central de marca | Procedencia documentada en `referencias/LEEME.md`. El trabajo humano posterior (modelo, hoja de modelo, animación) refuerza la autoría. Asesoría legal antes de registrar. |
| Fidelidad del modelado por scripts en curvas sutiles y detalles finos | Que el personaje «se parezca» pero no sea él | Aprobaciones B y C con superposición sobre la referencia. Retoque manual en Blender donde haga falta. |
| Ficha conceptual ≠ plano técnico; vistas ocultas (espalda, interior de módulos) no definidas | Hay que inventar zonas no vistas | Proponer esas zonas como bocetos (turnarounds) y aprobarlas. **No se decide diseño sin aprobación.** |
| Coherencia física de las transformaciones | Piezas que se atraviesan o no caben en el modo núcleo | Diseñar las poses de estado en Blender antes de animar. Si el modo núcleo no cabe, se plantea como decisión de diseño, no como «truco». |
| Rostro sobre cristal curvo: legibilidad a tamaño móvil | Expresiones que no se leen | Hoja de expresiones a escala de teléfono. Formas simples y contraste alto. |
| Rendimiento: shader del rostro + bloom + muchas piezas | Renders más lentos | Hoy: ≈ 11 s de render por segundo de video. Margen amplio para piezas de 15–30 s. |
| Blender en un portátil de 4 GB de VRAM | Turnarounds lentos con Cycles | EEVEE para validar. Renders de comprobación a resolución media. |
| Automatización Blender + Claude: ejecución de código arbitrario | Seguridad del equipo | Scripts propios versionados. Sin servidores MCP de terceros sin revisarlos y autorizarlos. |
| Encaje con D17 («no mascota todavía») y con `EGORA/CLAUDE.md` | Contradicción documental | Resuelto: D33 y D34 en `decisiones.md`. |
| **Disponibilidad del nombre NOVA** | «Nova» es un nombre muy usado en tecnología (por ejemplo, la familia de modelos de IA «Amazon Nova»). Puede haber conflictos de marca en clases de software o IA. | Verificación de marca pendiente (decisión del usuario). Búsqueda en SENADI (Ecuador) y en las bases internacionales (WIPO Global Brand Database), con asesoría legal. |

---

## 9. Estimación de tiempo y costos [propuesta]

**Costos:** **USD 0**. Herramientas: Blender (gratuito, GPL; no impone condiciones sobre lo que se crea),
scripts propios y la infraestructura actual. Un encargo a un modelador solo si se autoriza expresamente
(referencia de mercado orientativa: varios cientos de USD por un personaje hard-surface con rig; no
verificado).

**Tiempo** en sesiones de trabajo con Claude Code, más la revisión del equipo, que no se puede estimar desde
aquí:

| Fase | Sesiones | Depende de |
|---|---|---|
| 0 · Referencias y hoja de modelo | 1 | Recibir imágenes |
| 1 · Instalación de Blender y scripts base | 1 | Autorización para instalar |
| 2 · Pruebas técnicas (rostro, levitación, coreografía modular) con marcador neutro | 1–2 | — |
| 3 · Bloque de volúmenes y proporciones | 1–2 | Aprobación A |
| 4 · Modelado de detalle y materiales | 3–5 | Aprobación B (la fase más incierta: fidelidad) |
| 5 · Rig, poses, contrato e integración (NovaLab) | 2–3 | Aprobación C |
| 6 · Hojas de expresiones y acciones | 1–2 | — |
| 7 · Transformaciones | 2–3 | Aprobación D |
| 8 · Skills `character-designer` y `character-animator` | 1 | En paralelo |
| **Total** | **≈ 13–20 sesiones** | |

---

## 10. Plan de implementación por fases

Cada fase termina con evidencia (stills, turnarounds, MP4 verificado) y **se detiene a esperar aprobación**.

| Fase | Entregable | Aprobación |
|---|---|---|
| 0 | Referencias archivadas; análisis § 1.2; hoja de modelo (proporciones, vistas, materiales, discrepancias) | **A**: lectura correcta del diseño |
| 1 | Blender instalado (con autorización); scripts `build_blockout`, `validate_rig`, `turnaround`, `export_glb`; prueba de ida y vuelta con un cubo | — |
| 2 | Pruebas técnicas en Lab con un **marcador neutro etiquetado** (no es NOVA): rostro SDF frente a canvas, levitación con inercia, coreografía de 6 módulos en órbita | Elección del motor del rostro |
| 3 | Bloque de volúmenes por script + superposición con la referencia | **B**: proporciones y silueta |
| 4 | Modelo de detalle: origami facetado, biseles, módulos, manos, materiales PBR, UV de pantalla | **C**: fidelidad visual |
| 5 | Jerarquía, pivotes, rig de brazos y manos, poses de estado, ficha `nova.ts`, `ModularCharacter`, motor de actuación | — |
| 6 | `NovaLab`: hoja de las 11 expresiones y de las 13 acciones (MP4 verificado) | **D**: actuación y personalidad |
| 7 | Transformaciones compañero ↔ núcleo ↔ transformación | **E**: coherencia física |
| 8 | Skills nuevas y actualización de las existentes; documentación del canon | — |

Fuera de esta fase: el nombre, la historia, el primer cortometraje y cualquier gasto.

---

## Anexo — Verificación de Blender y herramientas

Verificado el 2026-12-12. Varias páginas oficiales de blender.org bloquearon la consulta automática; lo que
viene de fuentes secundarias se marca *(secundaria)*.

| Tema | Resultado |
|---|---|
| Versión de Blender | Estable **5.3** (2026-11-10) *(secundaria)*. LTS **5.2**, con soporte hasta julio de 2028 *(secundaria)*. |
| Instalación | `winget install --id BlenderFoundation.Blender --exact` (gratuito). **Requiere autorización.** |
| Licencia | GPL: cubre el programa, no lo que se crea con él. Los .blend y GLB de EGORA son de EGORA. |
| Ejecución sin interfaz | `blender -b --factory-startup --python script.py --python-exit-code 1 -- <args>`. Los argumentos tras `--` llegan por `sys.argv`. Apto para que Claude Code lo ejecute y lea el resultado. |
| `bpy` como módulo Python | Existe en PyPI (bpy 5.3.1, 2026-12-08), pero exige exactamente Python 3.13, que este equipo no tiene. **Recomendado:** usar el ejecutable de Blender en segundo plano. |
| Exportador glTF (add-on 5.4.x) | Opciones clave: `export_animation_mode="ACTIONS"` (una animación por acción), `export_extras=True` (metadatos → `userData` en three.js), `export_yup=True`, sin Draco. **Ojo:** `export_apply=True` impide exportar shape keys. Aquí no importa porque el rostro no usa morphs, pero se documenta. |
| Servidores MCP de Blender | Existen uno comunitario (GPL-3.0 desde la v2.4; socket local sin autenticación y ejecución de código arbitrario) y uno **oficial de Blender Lab** (2026, detalles sin verificar). **No hacen falta:** los scripts en segundo plano son reproducibles y no abren puertos. Solo se evaluarían con autorización. |
| Render en 4 GB de VRAM | EEVEE/Cycles para turnarounds de un personaje hard-surface: viable a resolución media (estimación, sin verificar). |
| IA multivista en local | Hunyuan3D-2mv pide 6 GB para la forma y 16 GB con textura; TRELLIS.2 pide 24 GB o más. **Ninguno cabe en 4 GB.** Solo quedaría la nube (subir el diseño inédito, véase § 3). |
| IA con piezas separadas | Hunyuan3D-Part, PartCrafter (8 GB o más), HoloPart y Tripo Segmentation (nube, licencia gratuita dudosa): experimentales o fuera del hardware. **No producen piezas limpias, con nombre y pivotes**, como exige un personaje modular. |
| Meshy plan gratuito | CC BY 4.0 (uso comercial con atribución), confirmado. La conversión multivista en el plan gratuito no está confirmada. |

Fuentes: phoronix.com/news/Blender-5.3-Released · pypi.org/project/bpy · github.com/KhronosGroup/glTF-Blender-IO ·
github.com/ahujasid/mcp-for-blender · lab.blender.org/mcp-server · huggingface.co/tencent/Hunyuan3D-2mv ·
github.com/microsoft/TRELLIS.2 · docs.meshy.ai/en/webapp/pricing.
