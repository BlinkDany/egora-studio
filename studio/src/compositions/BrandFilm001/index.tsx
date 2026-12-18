/**
 * BrandFilm001 — «El futuro comienza con una idea» · 1080×1920 · 30 fps · 20 s.
 * Hilo: chispa → línea de luz → cinta metálica → estructura → isotipo de EGORA.
 * Guion y storyboard: docs/piezas/2026-12-09-brandfilm-001/
 */
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { AbsoluteFill } from "remotion";
import { FilmGrain, SafeAreaGuide, SoundLayer } from "../../components";
import { brand } from "../../theme";
import { depthPush, isoWipe } from "../../transitions";
import { BenefitsScene } from "./scenes/BenefitsScene";
import { ClosingScene } from "./scenes/ClosingScene";
import { HookScene } from "./scenes/HookScene";
import { ServicesScene } from "./scenes/ServicesScene";
import { SloganScene } from "./scenes/SloganScene";
import type { BrandFilm001Props } from "./schema";
import { SCENES, TRANSITION } from "./timeline";

const timing = linearTiming({ durationInFrames: TRANSITION });

export const BrandFilm001: React.FC<BrandFilm001Props> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: brand.carbon }}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="1 · La idea" durationInFrames={SCENES.hook}>
          <HookScene lines={props.hook} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence name="2 · La forma" durationInFrames={SCENES.slogan}>
          <SloganScene lines={props.slogan} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={isoWipe({ direction: "up" })} timing={timing} />
        <TransitionSeries.Sequence name="3 · Servicios" durationInFrames={SCENES.services}>
          <ServicesScene eyebrow={props.servicesEyebrow} services={props.services} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={depthPush()} timing={timing} />
        <TransitionSeries.Sequence name="4 · Beneficios" durationInFrames={SCENES.benefits}>
          <BenefitsScene title={props.benefitsTitle} benefits={props.benefits} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={depthPush()} timing={timing} />
        <TransitionSeries.Sequence name="5 · Cierre" durationInFrames={SCENES.closing}>
          <ClosingScene lines={props.closing} cta={props.cta} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <FilmGrain />
      <SoundLayer musicSrc={props.soundtrack.musicSrc} musicVolume={props.soundtrack.musicVolume} sfx={props.soundtrack.sfx} />
      {props.showSafeArea ? <SafeAreaGuide /> : null}
    </AbsoluteFill>
  );
};
