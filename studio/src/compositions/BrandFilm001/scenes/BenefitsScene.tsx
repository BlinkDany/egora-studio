/** Escena 4 — Para tu negocio: beneficios sobre una arquitectura isométrica que emerge. */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BenefitList, CarbonStage, IsoArchitecture, IsoGrid, KineticHeadline } from "../../../components";
import { exitStyle } from "../../../animations";
import { ease, safeArea } from "../../../theme";
import { SCENES, TRANSITION } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const BenefitsScene: React.FC<{ title: readonly [string, string]; benefits: readonly string[] }> = ({ title, benefits }) => {
  const frame = useCurrentFrame();
  // Cámara: la estructura sube lentamente; la luz crece con ella.
  const cameraY = interpolate(frame, [0, SCENES.benefits], [60, -10], { ...clamp, easing: ease.camera });
  const light = interpolate(frame, [0, 90], [0.45, 0.85], { ...clamp, easing: ease.camera });

  return (
    <CarbonStage light={{ x: 50, y: 74 }} intensity={light} lightDrift={{ x: 0, y: -4 }}>
      <AbsoluteFill style={{ translate: `0 ${cameraY}px` }}>
        <IsoGrid opacity={0.25} focus={{ x: 50, y: 78 }} />
        <IsoArchitecture origin={{ x: 540, y: 1480 }} rows={6} cols={6} cell={70} maxHeight={340} riseFrames={34} spread={26} seed="brandfilm001" />
      </AbsoluteFill>
      <AbsoluteFill style={{ paddingTop: 300, paddingLeft: safeArea.vertical.left + 8, paddingRight: safeArea.vertical.right, ...exitStyle(frame, SCENES.benefits - TRANSITION) }}>
        <KineticHeadline lines={title} role="h2" accentLines={[1]} start={16} />
        <BenefitList items={benefits} start={38} style={{ marginTop: 36 }} />
      </AbsoluteFill>
    </CarbonStage>
  );
};
