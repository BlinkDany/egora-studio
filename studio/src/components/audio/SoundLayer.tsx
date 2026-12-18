/**
 * SoundLayer — música de fondo y efectos sonoros opcionales.
 * Sin archivos configurados no renderiza nada (versiones sin audio).
 * Solo usar audio con licencia comercial documentada en docs/licencias.md;
 * los archivos van en public/audio/.
 */
import { Audio } from "@remotion/media";
import React from "react";
import { interpolate, Sequence, staticFile, useVideoConfig } from "remotion";

export type SfxCue = { at: number; src: string; volume?: number };

export type SoundLayerProps = {
  /** Ruta relativa a public/ (p. ej. "audio/musica.mp3") o null. */
  musicSrc: string | null;
  musicVolume?: number;
  /** Fundidos de entrada/salida de la música, en frames. */
  fadeIn?: number;
  fadeOut?: number;
  sfx?: readonly SfxCue[];
  /** Ducking: tramos de voz [desde, hasta] en frames; la música baja a musicVolume × duckTo con rampas de duckRamp frames. */
  duck?: readonly (readonly [number, number])[];
  duckTo?: number;
  duckRamp?: number;
};

/** Multiplicador de ducking en un frame (1 = sin voz). */
export const duckGain = (
  f: number,
  spans: readonly (readonly [number, number])[],
  to: number,
  ramp: number,
): number => {
  let g = 1;
  for (const [a, b] of spans) {
    const k = Math.min(
      interpolate(f, [a - ramp, a], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      interpolate(f, [b, b + ramp * 2], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    g = Math.min(g, 1 - k * (1 - to));
  }
  return g;
};

export const SoundLayer: React.FC<SoundLayerProps> = ({
  musicSrc,
  musicVolume = 0.8,
  fadeIn = 15,
  fadeOut = 30,
  sfx = [],
  duck = [],
  duckTo = 0.3,
  duckRamp = 6,
}) => {
  const { durationInFrames } = useVideoConfig();
  return (
    <>
      {musicSrc ? (
        <Audio
          src={staticFile(musicSrc)}
          volume={(f) =>
            musicVolume *
            duckGain(f, duck, duckTo, duckRamp) *
            Math.min(
              interpolate(f, [0, fadeIn], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              interpolate(
                f,
                [durationInFrames - fadeOut, durationInFrames],
                [1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            )
          }
        />
      ) : null}
      {sfx.map((cue, i) => (
        <Sequence key={i} from={cue.at} layout="none" name={`SFX ${cue.src}`}>
          <Audio src={staticFile(cue.src)} volume={cue.volume ?? 1} />
        </Sequence>
      ))}
    </>
  );
};
