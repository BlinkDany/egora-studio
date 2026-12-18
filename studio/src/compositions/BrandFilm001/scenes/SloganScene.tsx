/** Escena 2 — La forma: la línea de luz gira y se convierte en cinta metálica. */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CarbonStage, IdeaSpark, IsoGrid, KineticHeadline, MetallicRibbon } from "../../../components";
import { ease, safeArea } from "../../../theme";
import { LIGHT_LINE } from "./HookScene";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** Inclinación de la cinta "diagonal" (≈ −37°). */
const RIBBON_ANGLE = -37;

export const SloganScene: React.FC<{ lines: readonly [string, string, string] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 30], [0, RIBBON_ANGLE], { ...clamp, easing: ease.inOut });
  const lineFade = interpolate(frame, [16, 42], [1, 0], { ...clamp, easing: ease.exit });
  const ribbon = interpolate(frame, [6, 46], [0, 1], { ...clamp, easing: ease.enter });
  const grid = interpolate(frame, [6, 40], [0, 1], { ...clamp, easing: ease.enter });

  return (
    <CarbonStage light={{ x: 38, y: 34 }} intensity={0.6} lightDrift={{ x: 6, y: 4 }}>
      <MetallicRibbon shape="sweepBottom" finish="silver" opacity={0.3} blur={10} />
      <IsoGrid opacity={0.32} reveal={grid} focus={{ x: 55, y: 55 }} />
      <MetallicRibbon shape="diagonal" finish="lavender" reveal={ribbon} opacity={0.92} />
      <IdeaSpark x={LIGHT_LINE.x} y={LIGHT_LINE.y} spark={lineFade * 0.6} line={1} angle={angle} intensity={lineFade} />
      <AbsoluteFill style={{ paddingTop: 330, paddingLeft: safeArea.vertical.left + 8 }}>
        <KineticHeadline lines={lines} accentLines={[2]} start={18} />
      </AbsoluteFill>
    </CarbonStage>
  );
};
