/** Escena 1 — La idea: una chispa en la oscuridad que se despliega en una línea de luz. */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { exitStyle } from "../../../animations";
import { CarbonStage, IdeaSpark, KineticHeadline } from "../../../components";
import { ease, safeArea } from "../../../theme";
import { SCENES, TRANSITION } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Posición compartida con la escena 2 para que la línea continúe sin corte. */
export const LIGHT_LINE = { x: 540, y: 1060 } as const;

export const HookScene: React.FC<{ lines: readonly [string, string] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const spark = interpolate(frame, [0, 20], [0, 1], { ...clamp, easing: ease.enter });
  const line = interpolate(frame, [18, 60], [0, 1], { ...clamp, easing: ease.inOut });
  const light = interpolate(frame, [0, 60], [0.05, 0.45], { ...clamp, easing: ease.camera });

  return (
    <CarbonStage light={{ x: 50, y: 55 }} intensity={light} lightDrift={{ x: 0, y: 0 }} vignette={0.85}>
      <IdeaSpark x={LIGHT_LINE.x} y={LIGHT_LINE.y} spark={spark} line={line} />
      <AbsoluteFill style={{ paddingTop: 520, paddingLeft: safeArea.vertical.left + 8, ...exitStyle(frame, SCENES.hook - TRANSITION) }}>
        <KineticHeadline lines={lines} accentLines={[1]} start={10} />
      </AbsoluteFill>
    </CarbonStage>
  );
};
