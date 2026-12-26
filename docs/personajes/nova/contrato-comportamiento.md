# Contrato de comportamiento — NOVA (aprobado como propuesta técnica 2026-12-12)

> Propuesta técnica pendiente de aprobación. Las descripciones de rostro y postura son **intenciones de
> actuación**, no diseño. Los valores concretos (forma de ojos, brillo, inclinaciones) se fijarán contra la
> imagen original y se aprobarán en la hoja de expresiones (fase 5 del plan).

## Principio

Las composiciones piden **qué** hace y siente el personaje, nunca **cómo** está implementado:

```tsx
<ModularCharacter
  def={nova}
  state="companero"
  performance={[
    { f: 0,  action: "levitar" },
    { f: 12, action: "saludar", hand: "der" },
    { f: 40, action: "senalar", target: [1.2, 1.4, 0.5] },
    { f: 70, action: "transformarse", to: "nucleo" },
  ]}
  expressions={[
    { f: 0,  e: "curiosidad" },
    { f: 38, e: "idea", intensity: 1, blend: 4 },
  ]}
  look={[{ f: 0, target: "camara" }, { f: 40, target: [1.2, 1.4, 0.5] }]}
/>
```

Cada nombre semántico se resuelve en la **ficha** del personaje como clip, pose, procedimiento o combinación.
Si mañana cambia el modelo o la técnica (otro rig, otra cara), las composiciones no cambian.

## Capas

Un frame se compone sumando capas. Cada acción declara qué capas ocupa; dos acciones simultáneas solo
chocan si comparten capa, y en ese caso gana la más reciente, con fundido.

| Capa | Qué controla | Ejemplos |
|---|---|---|
| `base` | Altura, flotación y balanceo del cuerpo | levitar, reposar, perder el equilibrio |
| `torso` | Inclinación y giro del cuerpo | pensar, celebrar, asentir |
| `cabeza` | Orientación de la cabeza (mirada, gestos) | negar, asentir, mirar |
| `brazoIzq` / `brazoDer` | Brazo y mano | saludar, señalar, manipular |
| `manos` | Pose de dedos (abierta, puño, índice, pinza, pulgar) | señalar, manipular, interfaz |
| `rostro` | Pantalla facial | expresiones |
| `nucleo` | Intensidad, color y pulso del núcleo | emoción, idea, transformación |
| `modulos` | Posición de los componentes modulares | transformarse, perder el equilibrio |
| `sonido` | Sonidos electrónicos (catálogo de audio) | pitidos de afirmación, pregunta, idea |
| `voz` | Diálogo con subtítulos (sin implementar) | «Hello, World!» |

## Expresiones

Identificador en código: `ExpressionId`. Cada expresión combina:

- **Rostro:** parámetros de la pantalla (apertura y forma de los ojos, curvatura, mirada, cejas o boca si el
  diseño las tiene, brillo, glifo opcional).
- **Postura:** sesgo de cabeza y torso que se suma a la acción en curso.
- **Núcleo:** energía 0–1 y pulso.
- **Flotación:** amplitud y velocidad del balanceo.

| Id | Nombre | Rostro (intención) | Postura | Núcleo | Flotación |
|---|---|---|---|---|---|
| `neutral` | Neutral | Ojos abiertos relajados, mirada al frente | Erguido | 0,5 · pulso lento | Normal |
| `alegria` | Alegría | Ojos en arco hacia arriba («sonrisa con los ojos») | Cabeza un poco atrás | 0,7 | Algo más amplia |
| `sorpresa` | Sorpresa | Ojos muy abiertos y grandes; parpadeo previo opcional | Retroceso corto | Destello 0,9 → 0,6 | Sube un instante |
| `curiosidad` | Curiosidad | Un ojo algo más grande; mirada al objeto | Cabeza ladeada | 0,6 | Lenta |
| `concentracion` | Concentración | Ojos entrecerrados horizontales y quietos | Inclinado hacia delante | 0,6 estable, sin pulso | Mínima |
| `duda` | Duda | Ojos asimétricos; glifo «?» opcional | Cabeza ladeada al lado contrario | 0,45 intermitente | Leve vaivén lateral |
| `frustracion` | Frustración | Ojos con la parte superior en diagonal (ceño) | Hombros tensos | 0,55 · pulso rápido corto | Rígida |
| `tristeza` | Tristeza | Ojos caídos hacia fuera, más pequeños | Cabeza baja | 0,3 · tenue | Más baja y lenta |
| `emocion` | Emoción | Ojos grandes y brillantes (estrellas o destellos opcionales) | Rebotes pequeños | 0,9 · pulso rápido | Rápida |
| `travesura` | Travesura | Un ojo entrecerrado, mirada de reojo | Ligera inclinación, giro de cabeza | 0,65 | Normal |
| `idea` | Descubrimiento de una idea | Ojos que se abren de golpe; glifo de idea opcional | Se eleva y se estira | **Destello máximo** y onda de luz | Salto de altura |

Reglas:
- Toda expresión acepta `intensity` (0–1) y `blend` (frames de transición; por defecto 6).
- Se pueden mezclar dos expresiones, por ejemplo `curiosidad` 0,6 + `travesura` 0,4.
- **Añadir una expresión nueva = añadir un preset de parámetros** (y, si hace falta, un glifo SVG). No se toca
  ni se reexporta el modelo 3D. Es un requisito del encargo.
- El parpadeo es automático, determinista y con semilla, y se puede desactivar o forzar por clave.

## Acciones

Identificador en código: `ActionId`. **Implementación** indica cómo se resuelve:

- *clip*: animación hecha en Blender.
- *proc*: procedural en código.
- *mixta*: clip y código combinados.

| Id | Acción | Capas | Parámetros | Implementación prevista | Bucle | Estados |
|---|---|---|---|---|---|---|
| `reposar` | Reposar | base, torso | — | proc (respiración mecánica, micro-movimientos) | Sí | compañero, núcleo |
| `levitar` | Levitar | base | `altura`, `amplitud`, `velocidad` | proc (balanceo con muelle-amortiguador, inclinación por inercia, sombra de contacto) | Sí | todos |
| `saludar` | Saludar | brazo, manos, cabeza | `mano`: izq/der · `energia` | clip + variación procedural | Sí | compañero |
| `senalar` | Señalar | brazo, manos, cabeza | `target` (punto o id de objeto) · `mano` | proc (IK de dos huesos + pose de índice) | No | compañero |
| `pensar` | Pensar | torso, cabeza, brazo, manos | `mano` | mixta (pose «mano al mentón» + mirada arriba) | Sí | compañero |
| `celebrar` | Celebrar | todas menos rostro | `intensidad` | clip + giro y salto procedural | No | compañero |
| `negar` | Negar | cabeza | `veces`, `amplitud` | proc (giro amortiguado) | No | compañero, núcleo |
| `asentir` | Asentir | cabeza, torso | `veces`, `amplitud` | proc | No | compañero, núcleo |
| `manipular` | Manipular objetos | brazos, manos | `objeto` (socket o ref.) · `agarre`: pinza/palma | proc (IK a socket + pose de mano + objeto hijo de la mano) | — | compañero |
| `interfaz` | Interactuar con interfaces | brazo, manos, cabeza | `panel` (ref.), `gesto`: tocar/deslizar/pellizcar | proc (IK al plano de la interfaz + gesto) | — | compañero |
| `transformarse` | Transformarse | modulos, nucleo, brazos | `to`: compañero/núcleo/transformación · `estilo` | mixta (poses de estado en Blender + coreografía en código) | No | todos |
| `perderEquilibrio` | Perder el equilibrio | base, torso, brazos, modulos | `direccion`, `fuerza` | proc (inclinación con inercia, brazos que compensan, módulos que se sueltan levemente) | No | compañero |
| `recuperarEquilibrio` | Recuperar el equilibrio | base, torso, brazos, modulos | — | proc (muelle amortiguado hacia la pose estable) | No | compañero |

Parámetros comunes de toda clave: `f` (frame de inicio), `duration` (opcional; cada acción trae una por
defecto), `speed`, `blend`.

## Estados

| Id | Estado | Descripción técnica |
|---|---|---|
| `companero` | Modo compañero | Configuración habitual: cabeza, cuerpo y brazos articulados |
| `nucleo` | Modo núcleo | Extremidades retraídas y componentes reorganizados en forma compacta |
| `transformacion` | Modo transformación | Piezas separadas y en órbita alrededor del núcleo |

- Las transiciones entre estados son la acción `transformarse`.
- Cada estado es una **pose de módulos** creada en Blender y validada para que no haya interpenetraciones.
- La **coreografía** se calcula en código: orden de piezas, retardos, trayectoria (recta, arco u órbita),
  giro y asentamiento elástico.
- Las acciones declaran en qué estados son válidas. Pedir `saludar` en modo núcleo da error en desarrollo;
  nunca se resuelve en silencio.

## Mirada (`look`)

Claves `{ f, target }`. `target` puede ser `"camara"`, un punto del mundo o el id de un socket u objeto. La
cabeza gira con límites y retraso orgánico, y los ojos del rostro se adelantan a la cabeza (primero miran
los ojos, después gira la cabeza).

## Comunicación híbrida (D40) — contrato, sin implementar

NOVA se comunica por cuatro canales que se combinan en la misma actuación:

| Canal | Capa | Clave en la actuación | Estado |
|---|---|---|---|
| Expresiones faciales digitales | `rostro` | `expressions` | Contrato definido (arriba) |
| Lenguaje corporal | `base` … `modulos` | `performance` (acciones) y `look` | Contrato definido (arriba) |
| Sonidos electrónicos | `sonido` | `sounds: [{ f, id, intensity? }]` | Biblioteca **pendiente** (gratuita con uso comercial, D25) |
| Voz | `voz` | `lines: [{ f, text, emotion?, subtitles: true }]` | **No se implementa todavía.** Timbre, acento y síntesis pendientes |

Reglas del canal de voz (para cuando se implemente):
- Identidad: **digital amigable, masculina**. Referencias conceptuales de naturalidad y sofisticación sin
  imitar voces existentes ni usar recursos protegidos (E.D.I.T.H. y J.A.R.V.I.S. son solo referencias
  de carácter).
- **Subtítulos siempre**: la pieza debe entenderse sin audio (CLAUDE.md §6).
- Una voz sintética se etiqueta como tal donde corresponda y su licencia comercial se registra en
  `src/audio/catalog.ts` y `docs/licencias.md`.
- La primera frase canónica es **«Hello, World!»**.
- Rostro al hablar (D43): **sin boca física permanente**; los ojos digitales son el recurso principal. Como
  posibilidad futura, una **boca digital temporal** o una animación de voz en la pantalla del visor, más el
  pulso de los módulos laterales. Se diseñará con la hoja de expresiones.
- **Rubor** (D43): dinámico, no permanente; es una capa del rostro que aparece en expresiones concretas
  (alegría, timidez, emoción), nunca en el rostro neutro.

Sonidos electrónicos previstos (nombres semánticos; los archivos se eligen más adelante): `encendido`,
`afirmacion`, `negacion`, `pregunta`, `alegria`, `sorpresa`, `idea`, `error`, `transformacion`,
`desplazamiento`.

## Habilidades (D46) — previstas, sin implementar

Las habilidades del canon (`canon.md`) se expresarán como **acciones** de este contrato cuando se aprueben
su diseño y su coste de energía. No se implementan todavía.

| Habilidad | Acción o estado previsto | Recursos de actuación |
|---|---|---|
| Levitación | estado base, `levitar` | anillos del propulsor |
| Reconfiguración modular | estado `transformacion`, `transformarse` | placas y módulos separados, fragmentos flotantes |
| Proyección holográfica | `proyectar` (nueva, pendiente) | haz o plano de luz; fuente por definir |
| Materialización temporal | `materializar` (nueva, pendiente) | objeto de luz que aparece y se desvanece |
| Modo núcleo | estado `nucleo` | cierre de placas alrededor del núcleo |

Los fragmentos flotantes y los anillos orbitales son **efectos de actuación** que se activan con estas
acciones; el modelo no los lleva desplegados (D43).

## Validación

- Los ids son uniones literales de TypeScript validadas con Zod en las props de la composición. Un nombre
  inexistente es un error de tipos, no un fallo visual.
- La composición `Lab/NovaLab` (fase 5) renderiza la **hoja de expresiones** (las 11 en cuadrícula) y la
  **hoja de acciones**. Son la referencia de aprobación y de regresión visual.
