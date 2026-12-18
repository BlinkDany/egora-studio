/**
 * Keyframes deterministas por frame (números y vectores). Base de cámaras, luces y poses.
 * Cada clave define el valor en un frame; `ease` es la curva del tramo que TERMINA en esa clave.
 */
import { interpolate } from "remotion";

export type Vec3 = [number, number, number];
export type Ease = (t: number) => number;
export type Key<T> = { f: number; v: T; ease?: Ease };

const segment = <T>(frame: number, keys: Key<T>[]): { a: Key<T>; b: Key<T>; t: number } => {
  if (keys.length === 0) throw new Error("keyframes: lista vacía");
  if (frame <= keys[0].f || keys.length === 1) return { a: keys[0], b: keys[0], t: 0 };
  const last = keys[keys.length - 1];
  if (frame >= last.f) return { a: last, b: last, t: 0 };
  let i = 0;
  while (keys[i + 1].f <= frame) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = interpolate(frame, [a.f, b.f], [0, 1], { easing: b.ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { a, b, t };
};

export const keyNum = (frame: number, keys: Key<number>[]): number => {
  const { a, b, t } = segment(frame, keys);
  return a.v + (b.v - a.v) * t;
};

export const keyVec3 = (frame: number, keys: Key<Vec3>[]): Vec3 => {
  const { a, b, t } = segment(frame, keys);
  return [a.v[0] + (b.v[0] - a.v[0]) * t, a.v[1] + (b.v[1] - a.v[1]) * t, a.v[2] + (b.v[2] - a.v[2]) * t];
};

/** Escala de squash & stretch que conserva el volumen: s>1 estira, s<1 aplasta. */
export const squashScale = (s: number): Vec3 => [1 / Math.sqrt(s), s, 1 / Math.sqrt(s)];

/**
 * Ruido suave determinista (suma de senos) para cámara en mano, respiración o temblores.
 * Misma entrada → misma salida en cualquier pestaña del render.
 */
export const wobble = (frame: number, seed = 0, speed = 1): number =>
  (Math.sin(frame * 0.071 * speed + seed * 12.9898) + Math.sin(frame * 0.137 * speed + seed * 78.233) * 0.5 + Math.sin(frame * 0.29 * speed + seed * 3.7) * 0.25) / 1.75;
