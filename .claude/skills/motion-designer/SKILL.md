---
name: motion-designer
description: Diseña la coreografía de movimiento de una pieza de EGORA — entradas, salidas, ritmo, curvas, tiempos en frames, transiciones y animaciones de logotipo — de forma reproducible con los tokens de movimiento del proyecto. Úsala después de la dirección artística, o cuando el usuario pida animaciones más fluidas, elegantes o un ritmo distinto.
---

# motion-designer — Diseño de movimiento

## Contexto que debes consultar
- `studio/src/theme/motion.ts` — curvas (`ease`), duraciones, desfases y distancias **oficiales del proyecto**.
- [references/lenguaje-de-movimiento.md](references/lenguaje-de-movimiento.md) — principios y patrones; incluye el **perfil de movimiento por registro** (A preciso · B expresivo · C explicativo).
- `docs/marca/registros-creativos.md` — registro de la pieza (ver `brief.md`).
- `storyboard.md` de la pieza (guion y dirección artística ya definidos).
- Componentes animados existentes: `studio/src/components`, `studio/src/brand/LogoReveal.tsx`, `studio/src/transitions`.

## Pasos
1. Define el **ritmo** global: dónde respira la pieza y dónde acelera. Marca los acentos (beats) en frames.
2. Para cada escena especifica en frames (30 fps): qué entra, cuándo, con qué curva y duración, qué
   permanece, y qué sale. Usa solo tokens (`ease.enter`, `duration.base`, `stagger.base`…); si necesitas
   un valor nuevo, justifícalo y propón añadirlo a `motion.ts`.
3. Define cada **transición**: presentación (`isoWipe`, `depthPush`, `fade`…), duración y por qué.
   Recuerda que una transición solapa escenas y acorta el total.
4. Comprueba los tiempos de lectura del guion: el texto debe estar **quieto y legible** ≥ 1,5 s por línea.
5. Escribe la sección «Especificación de movimiento» de `storyboard.md` con la plantilla de la referencia.

## Reglas
- Todo movimiento se deriva de `useCurrentFrame()` + `interpolate()`/`Easing` de Remotion. Prohibido:
  CSS `transition`/`animation`, `setTimeout`, `Math.random()` (usar `random(seed)`), `useFrame()` de R3F.
- Registro A: sin rebotes ni sobreimpulsos. Registros B y C: rebote, anticipación y squash & stretch permitidos
  **en personajes y objetos**, nunca en el logotipo ni en el texto que se está leyendo. Sin rotar el logotipo. Escala con `output: 'perceptual-scale'`.
- El logotipo puede **ensamblarse o dibujarse**, pero su estado final debe ser idéntico al SVG oficial
  (se verifica con la composición `BrandCheck`).
- Máximo un movimiento protagonista por instante; lo demás acompaña.

## Ritmo y continuidad (D58)
- Principios: continuidad visual, claridad, curiosidad, personalidad, naturalidad, variedad, identidad y calidad.
- El ritmo responde a la narración y a la intención de cada escena; no hay un intervalo fijo entre cambios. Como
  referencia, las piezas de redes estudiadas cambian algo cada 0,7–1,5 s.
- Prefiere un hilo visual continuo (el objeto se transforma) a los cortes. En Flow, la cámara 2D puede ser la
  transición, pero solo se construye cuando una pieza la necesite (D60).

## Personajes
La actuación de los personajes (acciones, expresiones, mirada, estados, transformaciones) es
responsabilidad de **`character-animator`**. Tú defines el ritmo de la pieza y los momentos (beats) en los que el
personaje actúa; `character-animator` especifica la actuación con el contrato semántico del personaje.

## Criterios de calidad
- Entradas con aceleración inicial y asentamiento largo (`ease.enter`); salidas más cortas que entradas.
- Desfases consistentes dentro de un grupo; continuidad de dirección entre escenas (lo que sale hacia
  arriba conecta con lo que entra desde abajo).
- Nada aparece «de golpe» salvo un corte intencional y justificado.
