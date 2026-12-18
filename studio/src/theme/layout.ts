/**
 * Formatos y zonas seguras — EGORA Studio
 *
 * OFICIAL (CLAUDE.md §6): reels/historias 1080×1920 (9:16), posts 1080×1350 (4:5),
 * 30 fps como valor propuesto, MP4 H.264.
 *
 * PROPUESTA TÉCNICA: zonas seguras para la interfaz de Instagram/TikTok.
 * Valores conservadores; revisar con capturas reales antes de fijarlos.
 */

export const FPS = 30;

export const formats = {
  vertical: { width: 1080, height: 1920 }, // reels, historias, TikTok
  portrait: { width: 1080, height: 1350 }, // post 4:5
} as const;

export type FormatName = keyof typeof formats;

/** Márgenes (px) donde no debe caer texto, logo ni CTA. */
export const safeArea = {
  vertical: { top: 250, bottom: 420, left: 72, right: 140 },
  portrait: { top: 72, bottom: 72, left: 72, right: 72 },
} as const satisfies Record<FormatName, { top: number; bottom: number; left: number; right: number }>;

/** Logo: margen de protección = ¼ de la altura del isotipo (Manual v1 p. 06). */
export const logoClearSpaceRatio = 0.25;

/** Tamaños mínimos del logotipo en px (Manual v1 p. 06, punto de partida). */
export const logoMinWidth = { horizontal: 160, vertical: 120, isotipo: 24 } as const;
