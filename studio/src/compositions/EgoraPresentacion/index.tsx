/**
 * EGORA Presentación — «Tu próximo cliente ya te escribió» (reel de presentación, lenguaje EGORA Flow, v1).
 * Celular e interfaz como protagonistas; negocio FICTICIO «Nogal · Muebles a medida» (demo).
 * La línea de tiempo sale del manifiesto de voz (npm run voice -- EgoraPresentacion --provider gemini --voice Achird).
 */
import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  staticFile,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { SafeAreaGuide, SoundLayer, type SfxCue } from "../../components";
import { Captions } from "../../components/typography/Captions";
import { FPS, PaletteProvider, seriesPalettes } from "../../theme";
import { narrationSchema, TAIL, type Narration } from "./narration";
import {
  Backdrop,
  type Beats,
  Closing,
  DemoTag,
  derive,
  InterrogationLamp,
  PhoneStory,
  ThreeScreens,
} from "./scenes";
import { wordFrame } from "./ui";

export const egoraPresentacionSchema = z.object({
  showSafeArea: z.boolean(),
  showCaptions: z.boolean(),
  voiceManifest: z.string(),
  musicSrc: z.string().nullable(),
  narration: narrationSchema.nullable(),
});
type Props = z.infer<typeof egoraPresentacionSchema>;

export const calculateEgoraPresentacionMetadata: CalculateMetadataFunction<
  Props
> = async ({ props }) => {
  const res = await fetch(
    staticFile(`voice/EgoraPresentacion/${props.voiceManifest}.json`),
  );
  const narration = narrationSchema.parse(await res.json());
  return {
    durationInFrames: Math.ceil((narration.duration + TAIL) * FPS),
    props: { ...props, narration },
  };
};

const beatsFrom = (n: Narration): Beats => {
  const w = (id: string, needle: string, nth = 0) =>
    wordFrame(n, id, needle, nth);
  const lineEnd = (id: string) =>
    Math.round((n.lines.find((l) => l.id === id)?.end ?? 0) * FPS);
  const cierre = n.lines.find((l) => l.id === "cierre");
  return {
    foto: w("gancho", "foto"),
    interrog: w("gancho", "interrogatorio"),
    q: [
      w("preguntas", "necesitas") - 4,
      w("preguntas", "donde"),
      w("preguntas", "para"),
    ],
    ahora: w("imagina", "ahora"),
    vio: w("imagina", "vio"),
    escribe: w("imagina", "escribe"),
    rows: [
      w("imagina", "quiere"),
      w("imagina", "donde"),
      w("imagina", "cuando"),
    ],
    imaginaEnd: lineEnd("imagina"),
    somos: w("somos", "somos"),
    egora: w("somos", "egora"),
    web: w("somos", "web"),
    apps: w("somos", "apps"),
    sistemas: w("somos", "sistemas"),
    facil: w("somos", "facil"),
    manejar: w("somos", "manejar"),
    cierre: w("cierre", "cuentanos"),
    cierreWords: (cierre?.words ?? []).map((x) => ({
      text: x.text,
      at: Math.round(x.start * FPS),
    })),
    cierreEnd: lineEnd("cierre"),
  };
};

const buildSfx = (b: Beats): SfxCue[] => {
  const t = derive(b);
  const c = (at: number, name: string, volume: number): SfxCue => ({
    at: Math.max(0, at),
    src: `audio/sfx/${name}.wav`,
    volume,
  });
  return [
    c(3, "pop", 0.3),
    c(10, "pop", 0.3),
    c(b.foto - 2, "tic", 0.25),
    c(t.lampOn - 2, "swish", 0.3),
    c(t.lampOn + 6, "clic", 0.45),
    ...b.q.map((q) => c(q - 3, "pop", 0.35)),
    c(t.lampOff, "clic", 0.4),
    c(t.morph + 2, "whoosh", 0.35),
    ...[0, 1, 2].map((i) => c(t.valuesAt + i * 9, "tic", 0.2)),
    ...[0, 1, 2].map((i) => c(b.vio - 6 + i * 4, "pop", 0.22)),
    c(t.tap, "clic", 0.45),
    c(t.switchAt, "whoosh", 0.35),
    ...b.rows.map((r) => c(r - 3, "tic", 0.22)),
    c(t.send, "clic", 0.4),
    c(t.send + 4, "swish", 0.3),
    c(t.send + 14, "chime", 0.3),
    c(t.dStart + 2, "whoosh", 0.35),
    c(b.web - 6, "pop", 0.3),
    c(b.apps - 4, "pop", 0.3),
    c(b.sistemas - 6, "pop", 0.3),
    c(b.facil - 2, "swish", 0.25),
    c(b.facil + 14, "pop", 0.28),
    c(t.closeAt, "whoosh", 0.35),
    c(t.closeAt + 8, "firma", 0.45),
  ];
};

export const EgoraPresentacion: React.FC<Props> = ({
  showSafeArea,
  showCaptions,
  musicSrc,
  narration,
}) => {
  const pal = seriesPalettes.presentacion.FC;
  useVideoConfig();
  if (!narration) return <AbsoluteFill style={{ background: pal.bg }} />;
  const b = beatsFrom(narration);
  const t = derive(b);
  const capWords = narration.lines
    .filter((l) => l.id !== "cierre")
    .flatMap((l) =>
      l.words.map((w) => ({
        text: w.text,
        from: Math.round(w.start * FPS),
        to: Math.round(w.end * FPS),
      })),
    );
  const voiceSpans = narration.lines.map(
    (l) => [Math.round(l.start * FPS), Math.round(l.end * FPS)] as const,
  );
  return (
    <PaletteProvider palette={pal}>
      <AbsoluteFill style={{ background: pal.bg }}>
        <Backdrop />
        <InterrogationLamp on={t.lampOn} off={t.lampOff} />
        <PhoneStory b={b} />
        <ThreeScreens b={b} />
        <DemoTag from={t.morph + 10} to={t.dStart + 4} />
        <Closing b={b} />
        {showCaptions ? (
          <Captions
            words={capWords}
            y={1432}
            fontSize={54}
            maxWords={4}
            variant="pill"
            color={pal.capText}
            accent={pal.capActive}
            pill={pal.capBg}
            onAccent={pal.onCapActive}
          />
        ) : null}
        <Audio src={staticFile(narration.audio)} />
        <SoundLayer
          musicSrc={musicSrc}
          musicVolume={0.5}
          duck={voiceSpans}
          duckTo={0.35}
          sfx={buildSfx(b)}
        />
        {showSafeArea ? <SafeAreaGuide /> : null}
      </AbsoluteFill>
    </PaletteProvider>
  );
};
