/**
 * IsoArchitecture — conjunto de prismas isométricos que emergen y respiran.
 * Metáfora de "construir": las ideas se convierten en estructura.
 * Determinista: alturas y retrasos vienen de random(seed) de Remotion.
 */
import React, { useId, useMemo } from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { ease, type MetalFinish } from "../../theme";
import { IsoBlock, IsoBlockDefs } from "./IsoBlock";

const TAN30 = Math.tan(Math.PI / 6);

export type IsoArchitectureProps = {
  /** Filas × columnas de la retícula. */
  rows?: number;
  cols?: number;
  /** Semiancho de cada bloque (px). */
  cell?: number;
  /** Centro del conjunto (px). Por defecto, centro del lienzo un poco abajo. */
  origin?: { x: number; y: number };
  /** Altura máxima (px). */
  maxHeight?: number;
  /** Frame en que empiezan a emerger y frames por bloque. */
  start?: number;
  riseFrames?: number;
  /** Retraso máximo aleatorio entre bloques (frames). */
  spread?: number;
  seed?: string;
  /** Probabilidad de acabado lavanda (acento) por bloque. */
  accentRatio?: number;
  opacity?: number;
};

export const IsoArchitecture: React.FC<IsoArchitectureProps> = ({
  rows = 5,
  cols = 5,
  cell = 70,
  origin,
  maxHeight = 320,
  start = 0,
  riseFrames = 30,
  spread = 24,
  seed = "egora",
  accentRatio = 0.18,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const prefix = "iso" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ox = origin?.x ?? width / 2;
  const oy = origin?.y ?? height * 0.58;

  const blocks = useMemo(() => {
    const out: { i: number; j: number; hMax: number; delay: number; finish: MetalFinish; breathe: number }[] = [];
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const r = random(`${seed}-h-${i}-${j}`);
        // Más altura hacia el centro: silueta arquitectónica.
        const centrality = 1 - (Math.abs(i - (rows - 1) / 2) + Math.abs(j - (cols - 1) / 2)) / ((rows + cols) / 2);
        out.push({
          i,
          j,
          hMax: maxHeight * (0.18 + 0.82 * (0.35 * r + 0.65 * Math.max(0, centrality))),
          delay: random(`${seed}-d-${i}-${j}`) * spread,
          finish: random(`${seed}-f-${i}-${j}`) < accentRatio ? "lavender" : "silver",
          breathe: random(`${seed}-b-${i}-${j}`) * Math.PI * 2,
        });
      }
    // Pintar de atrás hacia delante.
    return out.sort((a, b) => a.i + a.j - (b.i + b.j));
  }, [rows, cols, maxHeight, spread, seed, accentRatio]);

  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      <svg width={width} height={height}>
        <IsoBlockDefs prefix={prefix} />
        {blocks.map((b) => {
          const rise = interpolate(frame, [start + b.delay, start + b.delay + riseFrames], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ease.enter,
          });
          // Respiración lenta y sutil tras emerger.
          const breathe = 1 + 0.04 * Math.sin((frame / durationInFrames) * Math.PI * 2 + b.breathe);
          const x = ox + (b.i - b.j) * cell;
          const y = oy + (b.i + b.j - (rows + cols - 2) / 2) * cell * TAN30;
          return (
            <IsoBlock
              key={`${b.i}-${b.j}`}
              x={x}
              y={y}
              w={cell * 0.96}
              h={b.hMax * rise * breathe}
              finish={b.finish}
              gradientPrefix={prefix}
              opacity={Math.min(1, rise * 2)}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
