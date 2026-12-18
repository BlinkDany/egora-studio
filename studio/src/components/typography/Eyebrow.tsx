/**
 * Eyebrow — antetítulo corto con la barra de acento lavanda del manual de marca.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { brand, duration, ease, typeScale } from "../../theme";

export type EyebrowProps = {
  children: string;
  start?: number;
  color?: string;
  style?: React.CSSProperties;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Eyebrow: React.FC<EyebrowProps> = ({ children, start = 0, color = brand.lavanda, style }) => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [start, start + duration.base], [0, 1], { ...clamp, easing: ease.enter });
  const text = interpolate(frame, [start + 6, start + 6 + duration.base], [0, 1], { ...clamp, easing: ease.enter });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, ...style }}>
      <div style={{ width: 64, height: 6, backgroundColor: color, scale: `${bar} 1`, transformOrigin: "left center" }} />
      <div style={{ ...typeScale.eyebrow, color, opacity: text, translate: `${(1 - text) * -16}px 0` }}>{children}</div>
    </div>
  );
};
