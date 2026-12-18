/**
 * CarbonStage — escenario base: carbón, luz clave lavanda y viñeta.
 * La luz deriva lentamente para dar vida sin distraer.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, brand, derived } from "../../theme";

export type CarbonStageProps = {
  /** Posición de la luz clave en % del lienzo. */
  light?: { x: number; y: number };
  /** Intensidad de la luz (0–1). */
  intensity?: number;
  /** Desplazamiento de la luz durante la escena, en % (x, y). */
  lightDrift?: { x: number; y: number };
  /** Intensidad de la viñeta (0–1). */
  vignette?: number;
  children?: React.ReactNode;
};

export const CarbonStage: React.FC<CarbonStageProps> = ({
  light = { x: 50, y: 30 },
  intensity = 0.55,
  lightDrift = { x: 0, y: 4 },
  vignette = 0.75,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  const lx = light.x + lightDrift.x * t;
  const ly = light.y + lightDrift.y * t;

  return (
    <AbsoluteFill style={{ backgroundColor: brand.carbon }}>
      {/* Luz clave lavanda */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 45% at ${lx}% ${ly}%, ${alpha(brand.lavanda, 0.38 * intensity)} 0%, ${alpha(
            brand.lavanda,
            0.12 * intensity,
          )} 38%, transparent 72%)`,
        }}
      />
      {/* Contraluz frío, muy sutil, opuesto a la luz clave */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 35% at ${100 - lx}% ${Math.min(95, ly + 55)}%, ${alpha(
            brand.plata,
            0.05 * intensity,
          )} 0%, transparent 70%)`,
        }}
      />
      {children}
      {/* Viñeta */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 85% 70% at 50% 45%, transparent 45%, ${alpha(derived.carbonDeep, vignette)} 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
