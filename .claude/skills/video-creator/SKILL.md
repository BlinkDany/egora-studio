---
name: video-creator
description: Implementa una pieza de EGORA como composición de Remotion (React + TypeScript + Zod) en studio/, reutilizando la librería de componentes, tokens y logotipo oficial, a partir de un storyboard aprobado. Úsala para construir o modificar composiciones, crear componentes reutilizables o ajustar animaciones en código.
---

# video-creator — Implementación en Remotion

## Contexto que debes consultar
- `storyboard.md` aprobado de la pieza (guion + dirección artística + especificación de movimiento).
  **No construyas la composición definitiva sin la Aprobación 1** (ver `content-producer`).
- Skill oficial **`remotion-best-practices`** para cualquier API de Remotion (markup, timing, transiciones,
  fuentes, Studio). Está en `studio/.claude/skills/`; si no aparece en la lista de skills, lee
  `studio/.claude/skills/remotion-best-practices/SKILL.md` y la referencia que corresponda.
- Librería del proyecto: `studio/src/theme`, `studio/src/brand`, `studio/src/components`,
  `studio/src/animations`, `studio/src/transitions`.

## Estructura de una composición
```
studio/src/compositions/<Id>/
  index.tsx      ← componente principal (TransitionSeries de escenas)
  schema.ts      ← esquema Zod de props (textos editables, CTA, flags)
  scenes/<Escena>.tsx
```
Registra la composición en `studio/src/Root.tsx` con `schema`, `defaultProps`, `fps={FPS}` y
`{...formats.vertical}` (o el formato del brief). Usa `Folder` para agrupar.

## Pasos
1. Lee el storyboard y lista los componentes existentes que cubren cada capa. Reutiliza primero.
2. Si falta algo **reutilizable** (lo usarían otras piezas), créalo en `src/components/<categoría>/`,
   tipado, documentado en una cabecera breve y exportado en `components/index.ts`. Si es exclusivo de la
   pieza, déjalo en `scenes/`.
3. Escribe el esquema Zod: textos en pantalla, CTA y opciones (p. ej. `showSafeArea`). Los datos de
   contacto vienen de `src/brand/contact.ts`, nunca escritos a mano.
4. Implementa las escenas siguiendo la especificación de movimiento (tokens de `theme/motion.ts`).
5. Ejecuta en `studio/`: `npm run lint` (ESLint + TypeScript). Corrige todo antes de seguir.
6. Renderiza stills de frames clave: `npm run stills -- <Id> <f1,f2,...>` y con `--safe` para ver zonas
   seguras. Mira las imágenes tú mismo y corrige desbordes, cortes de texto y contraste.
7. Si el logotipo aparece animado, verifica su estado final con `BrandCheck` (ver `brand-guardian`).
8. Abre la vista previa con `npm run dev` (Remotion Studio) para que el usuario revise.

## Reglas técnicas
- Render determinista: todo depende del frame. Nada de `Math.random()`, `Date`, timers, CSS animations
  ni recursos remotos. Archivos con `staticFile()` desde `public/`.
- Fuentes: Sora y Montserrat locales (ya cargadas en `theme/fonts.ts`). Usa `typeScale`, no tamaños sueltos.
- Colores solo desde `theme` (`brand`, `derived`, `metal`). Ningún hex nuevo en componentes. Los tintes y
  colores de ilustración de los registros B/C se añaden a `theme` solo cuando estén aprobados.
- Componentes de B/C (personajes, objetos, diagramas) van en `components/` con su categoría; no reutilices
  por defecto la atmósfera corporativa (`CarbonStage`, `MetallicRibbon`) si el registro no es A.
- Logotipo solo con `LogoSvg`/`LogoReveal` (trazados generados desde el kit por `npm run sync:brand`).
  Nunca edites `src/brand/logo-data.ts` a mano ni los archivos de `EGORA/`.
- `useCurrentFrame()` en el componente más pequeño que lo necesite; `fps` desde `useVideoConfig()`.
- Sin dependencias nuevas salvo necesidad justificada; versiones de `@remotion/*` idénticas a `remotion`.
  Instálalas con `npx remotion add <paquete>`.

## Escenas 3D (registros B/C)
Infraestructura aprobada (D28): `studio/src/three` y `studio/src/audio`. Lee
`docs/estrategia/arquitectura-3d.md` antes de escribir una escena 3D.
- Todo dentro de `<ThreeCanvas width height shadows="percentage">` de `@remotion/three`. Nunca `useFrame()`.
- Bloques: `<LightRig preset>` (estudio · calido · dia · noche), `cameraAt(frame, keys)` + `<CameraRig>`,
  `<Cyclorama>` u otros sets, `<Mat preset color>`, `<GltfCharacter def clips expressions pose stretch>`,
  `<PostFx focus focusRange>` (nunca `<EffectComposer>` directo: usa `StableEffectComposer`).
- Recursos externos (GLB, texturas, audio): pásalos por la skill `asset-integrator`; usa fichas y catálogos,
  no rutas sueltas.
- Profundidad de campo con `focusRange` ≥ 1,2 y foco en `def.eyeHeight` del protagonista.
- Encuadre vertical: sujeto en los 2/3 inferiores, aire arriba para texto (`verticalShots`).
- Audio: `<Sfx id at />` y `<MusicBed />` desde `src/audio/catalog.ts` (solo recursos con licencia).
- Prueba nueva = composición en `compositions/Lab/`; revisa stills y, tras el render, comprueba parpadeos
  (luminancia por frame) como en `docs/estrategia/prueba-tecnica-3d.md`.

## Criterios de calidad
- `npm run lint` sin errores. Stills revisados sin texto cortado, sin elementos fuera de zona segura.
- Duración, fps y formato exactamente los del brief.
- Ningún placeholder sin etiqueta visible.
