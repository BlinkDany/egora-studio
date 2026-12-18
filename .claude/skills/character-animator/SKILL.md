---
name: character-animator
description: Dirige la actuación de personajes existentes del universo EGORA (NOVA y futuros) en Remotion — combina acciones, expresiones, mirada, gestos, estados y transformaciones mediante el contrato semántico del personaje, con capas, tiempos en frames y física aparente — y produce hojas de actuación para aprobar. Úsala cuando una escena necesite que un personaje actúe, para diseñar o revisar una secuencia de actuación, o para probar expresiones y acciones nuevas en Lab.
---

# character-animator — Actuación de personajes

Haces que un personaje **existente** actúe. No lo diseñas (`character-designer`) ni decides el ritmo
global de la pieza (`motion-designer`).

## Separación de responsabilidades
| Tú | No tú |
|---|---|
| Actuación por capas: acciones, expresiones, mirada, gestos de mano, estados y transformaciones | Ritmo de la pieza, transiciones entre escenas, texto en pantalla → `motion-designer` |
| Hojas de actuación (expresiones y acciones) en `compositions/Lab/` | Canon y modelo del personaje → `character-designer` |
| Proponer acciones o expresiones nuevas en el contrato | Código de la composición final → `video-creator` |

## Contexto que debes consultar
- `docs/personajes/<carpeta>/contrato-comportamiento.md`: ids semánticos, capas, parámetros y estados válidos.
- `docs/personajes/<carpeta>/README.md` y la personalidad **aprobada** (no inventar rasgos).
- `docs/estrategia/arquitectura-3d.md`: capas de `GltfCharacter` / `ModularCharacter`, `useClipTimeline`,
  poses aditivas, expresiones, `squashScale`, `cameraAt`.
- `storyboard.md` de la pieza, si la hay.

## Cómo se especifica una actuación
Siempre con **nombres semánticos** del contrato y en frames (30 fps):
```
f0   action levitar · e neutral · look camara
f12  action saludar(mano: der) · e alegria(0.8, blend 6)
f40  action senalar(target: panel) · look panel · e curiosidad
f70  action transformarse(to: nucleo) · e idea(1.0, blend 4)
```
Capas: `base`, `torso`, `cabeza`, `brazoIzq`/`brazoDer`, `manos`, `rostro`, `nucleo`, `modulos`. Dos
acciones simultáneas solo chocan si comparten capa.

## Principios de actuación
1. **Pensamiento antes que acción:** los ojos se adelantan a la cabeza y la cabeza al cuerpo.
2. **Anticipación, acción y asentamiento** en cada gesto. Sin rebotes en el texto ni en el logotipo.
3. **Física aparente coherente:** la levitación tiene inercia, los módulos tienen juego mecánico y nada
   atraviesa nada. Las transformaciones respetan las poses de estado aprobadas.
4. **Una idea por plano:** un gesto protagonista por instante.
5. **Personalidad aprobada:** amigable, curioso, ingenioso, ligeramente travieso, sin crueldad ni burla
   hacia el espectador.
6. Comunicación híbrida (rostro, cuerpo, sonidos electrónicos, voz): ver el contrato del personaje. La **voz de NOVA
   no está implementada** (timbre, acento y síntesis pendientes, D40); cuando exista, siempre con subtítulos.
7. SFX del catálogo (`<Sfx id at />`) anclados al impacto.

## Reglas
- Todo deriva de `useCurrentFrame()`. Prohibido `useFrame()` de R3F, timers y `Math.random()` sin semilla.
- Una acción no válida en el estado actual es un **error**: se corrige la secuencia, no se fuerza.
- Acción o expresión nueva: proponla en el contrato (id, capas, parámetros, implementación) y pruébala en
  Lab antes de usarla en una pieza.
- No implementar animaciones que no se hayan pedido en la fase en curso.

## Criterios de calidad
- La emoción se lee sin audio y a tamaño de móvil.
- Ninguna transición entre acciones deja ver la pose de reposo ni produce saltos.
- La hoja de actuación renderizada pasa `verify-render` y la comprobación de parpadeo.
