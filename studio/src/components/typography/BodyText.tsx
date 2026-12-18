/**
 * BodyText — texto secundario (Montserrat, plata) con entrada suave.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { brand, duration, ease, travel, typeScale, type TypeRole } from "../../theme";

export type BodyTextProps = {
  children: React.ReactNode;
  role?: Extract<TypeRole, "body" | "caption" | "h3">;
  color?: string;
  start?: number;
  maxWidth?: number;
  style?: React.CSSProperties;
};

export const BodyText: React.FC<BodyTextProps> = ({ children, role = "body", color = brand.plata, start = 0, maxWidth = 820, style }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + duration.base], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.enter,
  });
  return (
    <div style={{ ...typeScale[role], color, maxWidth, opacity: t, translate: `0 ${(1 - t) * travel.subtle}px`, ...style }}>
      {children}
    </div>
  );
};
