/**
 * Tipografía — EGORA Studio
 *
 * OFICIAL (Manual v1 p. 05, propuesta aprobada para uso): Sora principal (500–700),
 * Montserrat complementaria (400–600). Fuentes locales OFL en public/fonts/.
 *
 * PROPUESTA TÉCNICA: escala para video vertical 1080×1920 (el manual solo
 * define web y documentos). Validar legibilidad en móvil con brand-guardian.
 */
import type { CSSProperties } from "react";

export const fontFamily = {
  display: "Sora, 'Helvetica Neue', Arial, sans-serif",
  text: "Montserrat, 'Helvetica Neue', Arial, sans-serif",
} as const;

/** Escala para lienzo de 1080 px de ancho (px). Mínimo legible: 28 px. */
export const typeScale = {
  display: { fontFamily: fontFamily.display, fontWeight: 600, fontSize: 124, lineHeight: 1.04, letterSpacing: "-0.03em" },
  h1: { fontFamily: fontFamily.display, fontWeight: 600, fontSize: 96, lineHeight: 1.06, letterSpacing: "-0.025em" },
  h2: { fontFamily: fontFamily.display, fontWeight: 600, fontSize: 72, lineHeight: 1.1, letterSpacing: "-0.02em" },
  h3: { fontFamily: fontFamily.display, fontWeight: 500, fontSize: 52, lineHeight: 1.15, letterSpacing: "-0.01em" },
  body: { fontFamily: fontFamily.text, fontWeight: 500, fontSize: 40, lineHeight: 1.4, letterSpacing: "0em" },
  caption: { fontFamily: fontFamily.text, fontWeight: 500, fontSize: 32, lineHeight: 1.4, letterSpacing: "0.01em" },
  /** Antetítulo corto en mayúsculas (permitido: no es párrafo). */
  eyebrow: { fontFamily: fontFamily.display, fontWeight: 600, fontSize: 28, lineHeight: 1.2, letterSpacing: "0.22em", textTransform: "uppercase" },
} as const satisfies Record<string, CSSProperties>;

export type TypeRole = keyof typeof typeScale;

export const MIN_FONT_SIZE = 28;
