/**
 * FilmGrain — grano fílmico determinista (la semilla cambia con el frame).
 * Rompe el banding de los degradados oscuros y aporta textura cinematográfica.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export type FilmGrainProps = {
  opacity?: number;
  /** Cambia la semilla cada N frames (2 = grano a 15 fps, más orgánico). */
  every?: number;
};

export const FilmGrain: React.FC<FilmGrainProps> = ({ opacity = 0.07, every = 2 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const seed = Math.floor(frame / every) % 97;
  const id = `grain-${seed}`;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity }}>
      <svg width={width} height={height}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};
