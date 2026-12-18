/**
 * Primitivas de animación — funciones puras frame → valor.
 * Siempre deterministas: dependen solo del frame recibido.
 */
import { interpolate, type EasingFunction } from "remotion";
import { ease } from "../theme/motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progreso 0–1 entre `start` y `start + duration`. */
export const progress = (frame: number, start: number, duration: number, easing: EasingFunction = ease.enter): number =>
  interpolate(frame, [start, start + duration], [0, 1], { ...clamp, easing });

/**
 * Envolvente entrada–mantener–salida (0 → 1 → 0) para contenido de una escena.
 * `total` es la duración de la escena; `inFrames`/`outFrames` las rampas.
 */
export const envelope = (frame: number, total: number, inFrames: number, outFrames: number): number => {
  const enter = interpolate(frame, [0, inFrames], [0, 1], { ...clamp, easing: ease.enter });
  const exit = interpolate(frame, [total - outFrames, total], [1, 0], { ...clamp, easing: ease.exit });
  return Math.min(enter, exit);
};

/** Deriva lenta y continua (cámara): desplazamiento lineal suave en px durante `total` frames. */
export const drift = (frame: number, total: number, distance: number): number =>
  interpolate(frame, [0, total], [-distance / 2, distance / 2], { ...clamp, easing: ease.camera });

/**
 * Estilo de salida para un bloque de texto: se desvanece y sube levemente a partir de `at`.
 * Regla de la casa: el texto saliente se va cuando empieza la transición; el entrante
 * aparece cuando la transición termina. Así nunca conviven dos textos.
 */
export const exitStyle = (frame: number, at: number, frames = 15): { opacity: number; translate: string } => {
  const t = interpolate(frame, [at, at + frames], [0, 1], { ...clamp, easing: ease.exit });
  return { opacity: 1 - t, translate: `0 ${-24 * t}px` };
};
