/**
 * LogoReveal — revelado del logotipo oficial.
 *
 * 1. Las cuatro piezas del isotipo se ensamblan desde sus ejes isométricos (±30°).
 * 2. Un brillo especular recorre el símbolo (acabado metálico).
 * 3. El wordmark se dibuja trazo a trazo.
 * 4. El descriptor se revela de izquierda a derecha.
 *
 * A partir de `totalFrames` el resultado es EXACTAMENTE el logotipo oficial.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ease, stagger as staggerTokens } from "../theme";
import type { LogoLayout, LogoVariant } from "./logo-data";
import { LogoSvg, type PieceState } from "./LogoSvg";

/** Direcciones de entrada de cada pieza (vectores isométricos unitarios). */
const ISO = 0.866;
const PIECE_DIRECTIONS: ReadonlyArray<readonly [number, number]> = [
  [-ISO, -0.5], // a: carcasa superior ← arriba-izquierda
  [ISO, -0.5], // b: barra central ← arriba-derecha
  [-ISO, 0.5], // c: carcasa inferior ← abajo-izquierda
  [ISO, 0.5], // d: remate inferior ← abajo-derecha
];

export type LogoRevealProps = {
  layout?: LogoLayout;
  variant?: LogoVariant;
  width: number;
  /** Distancia de ensamblaje en unidades del isotipo. */
  distance?: number;
  /** Frames del ensamblaje de cada pieza. */
  pieceFrames?: number;
  /** Incluir el brillo especular. */
  withSheen?: boolean;
  style?: React.CSSProperties;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Frames totales del revelado con los valores por defecto. */
export const LOGO_REVEAL_FRAMES = 66;

export const LogoReveal: React.FC<LogoRevealProps> = ({
  layout = "horizontal",
  variant = "oscuro",
  width,
  distance = 70,
  pieceFrames = 30,
  withSheen = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const pieceStagger = staggerTokens.loose;

  const pieces: PieceState[] = PIECE_DIRECTIONS.map(([vx, vy], i) => {
    const start = i * pieceStagger;
    const t = interpolate(frame, [start, start + pieceFrames], [0, 1], { ...clamp, easing: ease.enter });
    const remaining = (1 - t) * distance;
    return {
      opacity: interpolate(frame, [start, start + pieceFrames * 0.45], [0, 1], clamp),
      dx: vx * remaining,
      dy: vy * remaining,
    };
  });

  const assembleEnd = (PIECE_DIRECTIONS.length - 1) * pieceStagger + pieceFrames; // 48
  const sheenStart = assembleEnd - 14;
  const sheen = withSheen
    ? frame >= sheenStart && frame <= sheenStart + 30
      ? interpolate(frame, [sheenStart, sheenStart + 30], [0, 1], { ...clamp, easing: ease.inOut })
      : undefined
    : undefined;

  const wordStart = 18;
  const wordmark = Array.from({ length: 7 }, (_, i) =>
    interpolate(frame, [wordStart + i * staggerTokens.base, wordStart + i * staggerTokens.base + 24], [0, 1], {
      ...clamp,
      easing: ease.inOut,
    }),
  );

  const descriptor = interpolate(frame, [LOGO_REVEAL_FRAMES - 26, LOGO_REVEAL_FRAMES], [0, 1], {
    ...clamp,
    easing: ease.enter,
  });

  return (
    <LogoSvg
      layout={layout}
      variant={variant}
      width={width}
      style={style}
      pieces={pieces}
      wordmark={wordmark}
      descriptor={descriptor}
      sheen={sheen}
    />
  );
};
