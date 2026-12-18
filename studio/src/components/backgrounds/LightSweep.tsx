/**
 * LightSweep — haz de luz diagonal (30°) que cruza el cuadro una vez.
 * Útil para acentuar revelados o como transición superpuesta.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, brand, ease } from "../../theme";

export type LightSweepProps = {
  /** Frames que tarda en cruzar. Por defecto, toda la secuencia. */
  frames?: number;
  intensity?: number;
  color?: string;
};

export const LightSweep: React.FC<LightSweepProps> = ({ frames, intensity = 0.5, color = brand.lavanda }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const total = frames ?? durationInFrames;
  const x = interpolate(frame, [0, total], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.inOut,
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        mixBlendMode: "screen",
        background: `linear-gradient(120deg, transparent ${x - 18}%, ${alpha(color, 0.25 * intensity)} ${x - 6}%, ${alpha(
          brand.blanco,
          0.35 * intensity,
        )} ${x}%, ${alpha(color, 0.25 * intensity)} ${x + 6}%, transparent ${x + 18}%)`,
      }}
    />
  );
};
