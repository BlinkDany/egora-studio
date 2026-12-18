/**
 * IsoGrid — retícula isométrica (verticales y ±30°, la geometría del isotipo).
 * Se desvanece hacia los bordes y deriva lentamente: arquitectura, no "circuito".
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, brand } from "../../theme";

export type IsoGridProps = {
  /** Separación de celdas en px. */
  cell?: number;
  opacity?: number;
  /** Deriva total en px durante la escena. */
  driftPx?: number;
  /** Centro del foco (área visible) en %. */
  focus?: { x: number; y: number };
  /** Aparición de la retícula (0–1), p. ej. para trazarla al entrar. */
  reveal?: number;
};

const TAN30 = Math.tan(Math.PI / 6);

export const IsoGrid: React.FC<IsoGridProps> = ({ cell = 120, opacity = 0.5, driftPx = 60, focus = { x: 50, y: 55 }, reveal = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const shift = interpolate(frame, [0, durationInFrames], [0, driftPx]);
  const stroke = alpha(brand.plata, 0.16);

  const lines: React.ReactNode[] = [];
  const span = width + height;
  // Verticales
  for (let x = -cell; x <= width + cell; x += cell) {
    lines.push(<line key={`v${x}`} x1={x} y1={-cell} x2={x} y2={height + cell} />);
  }
  // Diagonales ±30°
  const dy = cell * TAN30 * 2;
  for (let y = -span; y <= span + height; y += dy) {
    lines.push(<line key={`p${y}`} x1={-cell} y1={y} x2={width + cell} y2={y - (width + 2 * cell) * TAN30} />);
    lines.push(<line key={`n${y}`} x1={-cell} y1={y} x2={width + cell} y2={y + (width + 2 * cell) * TAN30} />);
  }

  const maskId = "isogrid-mask";
  return (
    <AbsoluteFill style={{ opacity: opacity * reveal, pointerEvents: "none" }}>
      <svg width={width} height={height}>
        <defs>
          <radialGradient id={maskId + "-g"} cx={`${focus.x}%`} cy={`${focus.y}%`} r="60%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={maskId}>
            <rect width={width} height={height} fill={`url(#${maskId}-g)`} />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <g stroke={stroke} strokeWidth={1.25} transform={`translate(0 ${shift % dy})`}>
            {lines}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
