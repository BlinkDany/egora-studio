/**
 * Lenguaje de movimiento — EGORA Studio (PROPUESTA TÉCNICA)
 *
 * Principios: precisión, calma y profundidad. Entradas decididas que se
 * asientan suavemente; sin rebotes, sin sobreimpulsos, sin rotar el logotipo.
 * Todo se expresa en frames a 30 fps y se evalúa con interpolate() de Remotion.
 */
import { Easing } from "remotion";

export const ease = {
  /** Entrada principal (expo-out): rápida al inicio, asentamiento largo. */
  enter: Easing.bezier(0.16, 1, 0.3, 1),
  /** Salida (expo-in): acelera al irse. */
  exit: Easing.bezier(0.7, 0, 0.84, 0),
  /** Movimiento continuo entre dos estados. */
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  /** Cámara / parallax: muy suave, cinematográfico. */
  camera: Easing.bezier(0.45, 0.05, 0.25, 1),
  /** Empuje sin rebote (spring críticamente amortiguado). */
  settle: Easing.spring({ damping: 200 }),
  linear: Easing.linear,
} as const;

/** Duraciones en frames (30 fps). */
export const duration = {
  micro: 9, // 0.3 s — detalles, opacidades
  short: 15, // 0.5 s — elementos secundarios
  base: 24, // 0.8 s — titulares, piezas principales
  long: 36, // 1.2 s — logotipo, grandes masas
  scene: 18, // 0.6 s — transición entre escenas
} as const;

/** Desfase entre elementos de un mismo grupo (frames). */
export const stagger = {
  tight: 2,
  base: 4,
  loose: 6,
} as const;

/** Distancias de desplazamiento (px a 1080 de ancho). */
export const travel = {
  subtle: 24,
  base: 60,
  large: 140,
} as const;

/** Ángulo isométrico del isotipo: las aristas siguen ±30°. */
export const ISO_ANGLE_DEG = 30;
