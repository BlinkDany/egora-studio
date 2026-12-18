/**
 * Componentes de audio sobre <Audio> de @remotion/media, alimentados por el catálogo.
 * - <Sfx>: efecto puntual en un frame.
 * - <MusicBed>: música de fondo con fundidos y «ducking» (bajar volumen mientras hay voz).
 * Todo el audio es opcional: los videos deben entenderse sin sonido.
 */
import { Audio } from "@remotion/media";
import React from "react";
import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { audioLibrary, type AudioId } from "./catalog";

export const Sfx: React.FC<{ id: AudioId; at: number; volume?: number; pitch?: number }> = ({ id, at, volume = 1, pitch }) => {
  const a = audioLibrary[id];
  return <Audio name={`sfx ${id}`} src={staticFile(a.src)} from={at} volume={a.gain * volume} toneFrequency={pitch} />;
};

export type DuckRange = [from: number, to: number];

export const MusicBed: React.FC<{
  id: AudioId;
  /** Frames totales de la pieza (para el fundido de salida). */
  duration: number;
  volume?: number;
  fadeIn?: number;
  fadeOut?: number;
  /** Tramos (frames) en los que la música baja para dejar oír la voz. */
  duck?: DuckRange[];
  duckTo?: number;
}> = ({ id, duration, volume = 1, fadeIn = 15, fadeOut = 30, duck = [], duckTo = 0.35 }) => {
  const frame = useCurrentFrame();
  const a = audioLibrary[id];
  const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const env = Math.min(interpolate(frame, [0, fadeIn], [0, 1], c), interpolate(frame, [duration - fadeOut, duration], [1, 0], c));
  const ducking = duck.reduce((acc, [f0, f1]) => Math.min(acc, interpolate(frame, [f0 - 8, f0, f1, f1 + 12], [1, duckTo, duckTo, 1], c)), 1);
  return <Audio name={`música ${id}`} src={staticFile(a.src)} loop volume={a.gain * volume * env * ducking} />;
};
