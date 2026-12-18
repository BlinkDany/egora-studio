/**
 * IdeaSpark — la "idea": un punto de luz con halo que puede desplegarse en una línea.
 * Componente controlado: la escena decide `spark` y `line` con interpolate(),
 * lo que permite encenderla, estirarla, girarla o hacerla converger.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { alpha, brand } from "../../theme";

export type IdeaSparkProps = {
  /** Centro en px. */
  x: number;
  y: number;
  /** Intensidad del punto y su halo (0–1). */
  spark: number;
  /** Despliegue de la línea (0–1 del largo total). */
  line?: number;
  /** Largo máximo de la línea en px. */
  lineLength?: number;
  /** Ángulo de la línea en grados. */
  angle?: number;
  /** Multiplicador global de opacidad (0–1). */
  intensity?: number;
  color?: string;
  haloSize?: number;
};

export const IdeaSpark: React.FC<IdeaSparkProps> = ({
  x,
  y,
  spark,
  line = 0,
  lineLength = 1500,
  angle = 0,
  intensity = 1,
  color = brand.lavanda,
  haloSize = 760,
}) => {
  const frame = useCurrentFrame();
  // Respiración sutil y determinista (±6 %).
  const breath = 1 + 0.06 * Math.sin(frame / 7);
  const s = spark * intensity;
  const len = line * lineLength;

  if (intensity <= 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      {/* Halo amplio */}
      <div
        style={{
          position: "absolute",
          left: x - haloSize / 2,
          top: y - haloSize / 2,
          width: haloSize,
          height: haloSize,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(color, 0.42 * s * breath)} 0%, ${alpha(color, 0.12 * s)} 32%, transparent 68%)`,
        }}
      />
      {/* Línea de luz (resplandor + núcleo) */}
      {len > 1 ? (
        <div style={{ position: "absolute", left: x - len / 2, top: y, width: len, height: 0, rotate: `${angle}deg` }}>
          <div
            style={{
              position: "absolute",
              inset: "-9px 0",
              filter: "blur(10px)",
              background: `linear-gradient(90deg, transparent, ${alpha(color, 0.75 * intensity)} 30%, ${alpha(brand.blanco, 0.6 * intensity)} 50%, ${alpha(color, 0.75 * intensity)} 70%, transparent)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "-1.5px 0",
              background: `linear-gradient(90deg, transparent, ${alpha(color, intensity)} 25%, ${alpha(brand.blanco, intensity)} 50%, ${alpha(color, intensity)} 75%, transparent)`,
            }}
          />
        </div>
      ) : null}
      {/* Núcleo */}
      <div
        style={{
          position: "absolute",
          left: x - 9,
          top: y - 9,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: brand.blanco,
          opacity: Math.min(1, s * 1.2),
          scale: `${0.4 + 0.6 * spark}`,
          boxShadow: `0 0 18px 6px ${alpha(color, 0.9 * s)}, 0 0 60px 20px ${alpha(color, 0.45 * s)}`,
        }}
      />
    </AbsoluteFill>
  );
};
