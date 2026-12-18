# Arquitectura de producción 3D y audio — EGORA Studio

> Estado: **infraestructura aprobada** (2026-12-10, D28). El diseño artístico de personajes y escenarios
> sigue **pendiente** y se trabaja por separado (D29). Lo que aquí aparece como preset visual es una
> **propuesta técnica**, no un acabado aprobado.

EGORA Studio deja de ser «un proyecto por video» y pasa a ser una **infraestructura de producción
audiovisual reutilizable**. Las piezas se componen con bloques: personaje, escenario, objetos, materiales,
animación, expresiones, iluminación, cámara, posprocesado y audio. Cada bloque vive en un único sitio y se
reutiliza en todas las piezas.

## Mapa del código

```
studio/src/
  licensing.ts                 tipo AssetLicense: licencia obligatoria de todo recurso externo
  three/                       todo lo 3D (solo dentro de <ThreeCanvas>)
    assets.ts                  carga GLB/glTF (con Meshopt) y texturas; Suspense determinista
    animation/
      keyframes.ts             keyNum, keyVec3, squashScale, wobble (ruido determinista)
      clips.ts                 useClipTimeline: mezcla de clips glTF por línea de tiempo
      expressions.ts           expresiones por morph targets y transiciones
      bones.ts                 poses aditivas sobre huesos (mirar, inclinar, exagerar)
    characters/
      types.ts                 CharacterDef: la «ficha» de cada personaje
      GltfCharacter.tsx        personaje articulado desde GLB (todas las capas)
      LivingFile3D.tsx         personaje hecho por código (boceto técnico de la prueba 1)
      library/                 catálogo de fichas (robotLab = laboratorio)
    materials/
      presets.ts               juguete, mate, arcilla, brillante, tela, metal, vidrio, emisivo
                               + restyleMaterials (re-vestir un GLB sin reexportarlo)
      components.tsx           <Mat preset color />, ToyMaterial, MatteMaterial
    lighting/
      LightRig.tsx             presets estudio · calido · dia · noche (en Kelvin)
      StudioEnvironment.tsx    reflejos de entorno locales (RoomEnvironment, sin HDRI externos)
      kelvin.ts                temperatura de color → hex
    camera/CameraRig.tsx       CameraRig, cameraAt (keyframes + cámara en mano), verticalShots
    postfx/
      StableEffectComposer.tsx compositor sin frames vacíos ni bloqueos (ver «Lecciones»)
      PostFx.tsx               pila AO · DOF · bloom · viñeta · tono con valores seguros
    sets/Cyclorama.tsx         estudio infinito (suelo + curva + fondo) para 9:16
  audio/
    catalog.ts                 catálogo de audio con licencia por pista
    SoundCue.tsx               <Sfx id at /> y <MusicBed duck={[…]} /> sobre @remotion/media
studio/scripts/
  inspect-model.mjs            revisa un GLB: altura, origen, triángulos, texturas, huesos, clips, morphs
  make-lab-sfx.mjs             SFX sintéticos de prueba (validan la cadena de audio)
studio/public/assets/          recursos externos (ver su README)
```

## Capas de un personaje articulado (`<GltfCharacter>`)

Se recalculan en cada frame desde `useCurrentFrame()`, en este orden:

1. **Clips** del archivo (`clips`). Se mezclan por línea de tiempo con fundidos y pesos normalizados, así
   que nunca asoma la pose de reposo. El mismo clip puede repetirse.
2. **Pose aditiva** sobre huesos (`pose`), por ejemplo mirar a cámara o inclinar la cabeza. Así se dirige la
   actuación sin reanimar el clip.
3. **Expresión facial** por morph targets (`expressions`), con transiciones suaves. La alternativa 2D
   (rostros SVG/PNG intercambiables) ya está probada en `LivingFile3D`.
4. **Squash & stretch** global con volumen constante (`stretch`), que da el toque caricaturesco sobre
   animación realista.
5. **Materiales**: los del archivo, los de la ficha (`"ficha"`) o reglas propias por pieza.

Las escenas hablan **en semántico**: `"saludar"`, `"sorpresa"`, `"cabeza"`. La ficha (`CharacterDef`) los
traduce a los nombres reales del archivo. Cambiar el modelo implica cambiar la ficha, no las escenas.

```tsx
<GltfCharacter
  def={robotLab}
  clips={[{ clip: "reposo", from: 0, to: 34 }, { clip: "saludar", from: 26, to: 70 }]}
  expressions={[{ f: 0, e: "neutral" }, { f: 62, e: "sorpresa", blend: 4 }]}
  pose={{ cabeza: [0, headY, headTilt] }}
  stretch={stretch}
/>
```

## Iluminación, cámara y posprocesado

- **Luz por presets en Kelvin** (`<LightRig preset="estudio" />`). La calidez se dosifica en la luz clave,
  no en el relleno ni en el suelo. Ese era el origen de la dominante marrón de la prueba 1.
- **Reflejos de entorno locales** (`StudioEnvironment`): dan riqueza a plásticos, barnices y ojos sin
  descargar HDRI.
- **Cámara por keyframes** (`cameraAt`) con cámara en mano opcional y encuadres de referencia para 9:16
  (`verticalShots`). Regla: el sujeto va en los 2/3 inferiores y deja aire arriba para el texto. Hay que
  evitar planos generales que desperdician la vertical.
- **Profundidad de campo segura** (`<PostFx focus focusRange />`): `focusRange` es la profundidad nítida en
  unidades de mundo (por defecto 1,6 ≈ un personaje entero). El foco se pone en los ojos del protagonista
  (`def.eyeHeight`).

## Audio

- Todo audio pasa por `src/audio/catalog.ts` con su licencia (`AssetLicense`) y se copia a
  `docs/licencias.md`. Sin licencia comercial verificada, no entra.
- `<Sfx id="…" at={frame} />` sirve para efectos sincronizados con la acción. `<MusicBed>` sirve para la
  música, con fundidos y *ducking* (baja durante la voz).
- Política vigente (D25): primero recursos gratuitos con uso comercial (Pixabay, Mixkit, Freesound CC0).
  Los videos deben entenderse sin sonido.

## Lecciones técnicas (no repetir)

| Problema | Causa | Solución en la arquitectura |
|---|---|---|
| Primer frame de cada pestaña vacío con posprocesado | `EffectComposer` registra su render antes de existir | `StableEffectComposer` retiene el frame hasta que el compositor está listo |
| Render bloqueado 28 s con un GLB cargando | Al suspender, React reejecutaba `useState` y dejaba un `delayRender` huérfano | El `delayRender` se abre en `useLayoutEffect` (solo en montajes reales) |
| Protagonista desenfocado | `focalLength` de postprocessing es el **rango** de foco en unidades de mundo; 0,03 = 3 cm | `PostFx.focusRange` explícito (1,4–1,6) |
| Dominante marrón | Relleno de suelo durazno + clave cálida + fondo crema | Presets en Kelvin con relleno neutro |
| `PCFSoftShadowMap` eliminado en three 0.187 (se sustituía en silencio) | Cambio de three | `shadows="percentage"` (PCF con `shadow-radius`) |
| Pose de reposo visible entre clips | Pesos que no suman 1 | Pesos normalizados en `useClipTimeline` |
| Mallas con esqueleto recortadas | Frustum culling con la caja de reposo | `frustumCulled = false` en mallas con esqueleto |

## Rendimiento (RTX 3050 Ti, ANGLE)

| Prueba | Duración | Render |
|---|---|---|
| Diorama3DTest (set por código, 5 efectos) | 3 s | ≈ 35 s |
| RiggedCharacterTest (GLB articulado, 5 efectos, audio) | 4 s | ≈ 43 s |

Un piloto de 15–18 s rondará los 3–4 min de render.

## Qué falta (fuera de esta etapa)

- Diseño de personajes y escenarios (dirección artística, D29).
- Personaje humano con esqueleto y expresiones propias. La arquitectura ya lo admite (ver
  `flujo-personajes-3d.md`).
- Música y SFX reales con licencia (D25).
- Escenarios modulares por GLB (estanterías, mostradores, oficinas) en lugar de geometría por código
  repetitiva.
