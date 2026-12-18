/**
 * Narración desacoplada del proveedor: la composición solo conoce este manifiesto (generado por
 * `npm run voice`). Cambiar Kokoro por Azure o por una grabación no toca las escenas.
 */
import { z } from "zod";
import { FPS } from "../../theme";

export const narrationSchema = z.object({
  provider: z.string(),
  voice: z.string(),
  audio: z.string(),
  duration: z.number(),
  lines: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      start: z.number(),
      end: z.number(),
      words: z.array(
        z.object({ text: z.string(), start: z.number(), end: z.number() }),
      ),
    }),
  ),
});
export type Narration = z.infer<typeof narrationSchema>;

/** Frames de anticipación: la imagen de cada escena llega un poco antes que la voz. */
export const LEAD = 8;
/** Cola tras la última palabra (firma visual + silencio final). */
export const TAIL = 1.0;

export type SceneSlot = {
  id: string;
  from: number;
  dur: number;
  voiceFrom: number;
};

/** Escenas = líneas del guion; cada una empieza LEAD frames antes de su voz y dura hasta la siguiente. */
export const scenesFrom = (n: Narration, total: number): SceneSlot[] => {
  const froms = n.lines.map((l, i) =>
    i === 0 ? 0 : Math.round(l.start * FPS) - LEAD,
  );
  return n.lines.map((l, i) => ({
    id: l.id,
    from: froms[i],
    dur: (i + 1 < froms.length ? froms[i + 1] : total) - froms[i],
    voiceFrom: Math.round(l.start * FPS),
  }));
};

/** Frame (relativo a la escena) en que empieza la palabra que contiene `needle` (n-ésima aparición). */
export const wordAt = (
  n: Narration,
  scene: SceneSlot,
  needle: string,
  nth = 0,
): number => {
  const line = n.lines.find((l) => l.id === scene.id);
  const hits = (line?.words ?? []).filter((w) =>
    w.text.toLowerCase().includes(needle.toLowerCase()),
  );
  const w = hits[Math.min(nth, hits.length - 1)];
  return w ? Math.round(w.start * FPS) - scene.from : 0;
};
