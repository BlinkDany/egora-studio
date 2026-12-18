/**
 * ComponentLab — banco de pruebas de la librería (no es una pieza publicable).
 * Valida fondos, geometría, tipografía, transiciones y revelado de logo en 9:16.
 */
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { LogoReveal } from "../../brand/LogoReveal";
import {
  BodyText,
  CarbonStage,
  ContactCard,
  Eyebrow,
  FilmGrain,
  IsoArchitecture,
  IsoGrid,
  KineticHeadline,
  MetallicRibbon,
  SafeAreaGuide,
} from "../../components";
import { duration, safeArea } from "../../theme";
import { depthPush, isoWipe } from "../../transitions";

export const componentLabSchema = z.object({
  showSafeArea: z.boolean(),
});

const sa = safeArea.vertical;

export const ComponentLab: React.FC<z.infer<typeof componentLabSchema>> = ({ showSafeArea }) => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Tipografía + cinta" durationInFrames={90}>
          <CarbonStage light={{ x: 30, y: 25 }}>
            <MetallicRibbon shape="sweepTop" finish="lavender" opacity={0.85} />
            <MetallicRibbon shape="sweepBottom" finish="silver" opacity={0.35} blur={6} />
            <AbsoluteFill style={{ paddingTop: sa.top + 420, paddingLeft: sa.left + 8, paddingRight: sa.right }}>
              <Eyebrow start={4}>EGORA Studio · Lab</Eyebrow>
              <KineticHeadline lines={["Todo comienza", "con una idea."]} accentLines={[1]} start={10} style={{ marginTop: 40 }} />
              <BodyText start={30} style={{ marginTop: 36 }}>
                Banco de pruebas de componentes.
              </BodyText>
            </AbsoluteFill>
          </CarbonStage>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={isoWipe({ direction: "up" })} timing={linearTiming({ durationInFrames: duration.scene })} />

        <TransitionSeries.Sequence name="Arquitectura isométrica" durationInFrames={100}>
          <CarbonStage light={{ x: 55, y: 55 }} intensity={0.7}>
            <IsoGrid opacity={0.45} focus={{ x: 50, y: 60 }} />
            <IsoArchitecture start={4} />
            <AbsoluteFill style={{ paddingTop: sa.top + 40, paddingLeft: sa.left + 8 }}>
              <KineticHeadline lines={["Las ideas", "construyen", "el futuro."]} role="h2" accentLines={[2]} start={14} />
            </AbsoluteFill>
          </CarbonStage>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={depthPush()} timing={linearTiming({ durationInFrames: duration.scene })} />

        <TransitionSeries.Sequence name="Cierre" durationInFrames={110}>
          <CarbonStage light={{ x: 50, y: 38 }} intensity={0.8}>
            <AbsoluteFill style={{ alignItems: "center", paddingTop: sa.top + 300, gap: 120 }}>
              <LogoReveal layout="vertical" width={620} />
              <ContactCard start={60} />
            </AbsoluteFill>
          </CarbonStage>
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <FilmGrain />
      {showSafeArea ? <SafeAreaGuide /> : null}
    </AbsoluteFill>
  );
};
