/**
 * Línea de tiempo de BrandFilm001 (30 fps).
 * Duraciones propias de cada escena; las transiciones solapan TRANSITION frames.
 * Total = Σ escenas − 4 × TRANSITION = 630 frames (21 s).
 * Regla: el texto saliente se va al iniciar la transición y el entrante aparece al terminarla.
 */
export const TRANSITION = 18;

export const SCENES = {
  hook: 92,
  slogan: 114,
  services: 156,
  benefits: 138,
  closing: 202,
} as const;

type SceneName = keyof typeof SCENES;
const ORDER: SceneName[] = ["hook", "slogan", "services", "benefits", "closing"];

/** Frame absoluto en que empieza cada escena en el timeline final. */
export const SCENE_START = ORDER.reduce(
  (acc, name, i) => {
    acc[name] = i === 0 ? 0 : acc[ORDER[i - 1]] + SCENES[ORDER[i - 1]] - TRANSITION;
    return acc;
  },
  {} as Record<SceneName, number>,
);

export const TOTAL_FRAMES = ORDER.reduce((sum, n) => sum + SCENES[n], 0) - (ORDER.length - 1) * TRANSITION;

/**
 * Puntos de sincronía para efectos sonoros (frame absoluto).
 * Úsalos al añadir SFX con licencia: soundtrack.sfx = [{ at: CUES.spark, src: "audio/..." }].
 */
export const CUES = {
  spark: 2,
  lightLine: 18,
  ribbon: SCENE_START.slogan + 6,
  servicesWipe: SCENE_START.services,
  web: SCENE_START.services + 18,
  apps: SCENE_START.services + 56,
  software: SCENE_START.services + 94,
  architecture: SCENE_START.benefits,
  converge: SCENE_START.closing + 12,
  logoAssemble: SCENE_START.closing + 24,
  logoComplete: SCENE_START.closing + 90,
  cta: SCENE_START.closing + 66,
} as const;
