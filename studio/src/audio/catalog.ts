/**
 * Catálogo de audio. Cada pista o efecto se registra aquí con su licencia ANTES de usarse,
 * y se copia a docs/licencias.md. Política vigente (D21/D25): primero opciones gratuitas con uso
 * comercial (Pixabay, Mixkit, Freesound CC0). Nada con licencia NC/ND ni «solo uso personal».
 */
import type { AssetLicense } from "../licensing";

export type AudioKind = "musica" | "sfx" | "voz" | "ambiente";

export type AudioAsset = {
  /** Ruta en public/ (p. ej. "assets/audio/sfx/pop.wav"). */
  src: string;
  kind: AudioKind;
  /** Duración en segundos (orientativa, para planificar). */
  seconds: number;
  /** Volumen de referencia 0–1 al que la pista suena «bien» en la mezcla. */
  gain: number;
  license: AssetLicense;
};

const lab = {
  license: "generado-lab",
  author: "EGORA Studio (scripts/make-lab-sfx.mjs)",
  source: "Síntesis procedural en el repositorio",
  labOnly: true,
} as const;

const own = {
  license: "propio",
  author: "EGORA Studio (scripts/make-sfx.mjs)",
  source: "Síntesis determinista en el repositorio (npm run sfx)",
} as const;

export const audioLibrary = {
  "sfx/pop": {
    src: "audio/sfx/pop.wav",
    kind: "sfx",
    seconds: 0.18,
    gain: 0.5,
    license: own,
  },
  "sfx/impacto": {
    src: "audio/sfx/impacto.wav",
    kind: "sfx",
    seconds: 0.45,
    gain: 0.7,
    license: own,
  },
  "sfx/whoosh": {
    src: "audio/sfx/whoosh.wav",
    kind: "sfx",
    seconds: 0.55,
    gain: 0.45,
    license: own,
  },
  "sfx/swish": {
    src: "audio/sfx/swish.wav",
    kind: "sfx",
    seconds: 0.3,
    gain: 0.4,
    license: own,
  },
  "sfx/golpe": {
    src: "audio/sfx/golpe.wav",
    kind: "sfx",
    seconds: 0.3,
    gain: 0.6,
    license: own,
  },
  "sfx/rebote": {
    src: "audio/sfx/rebote.wav",
    kind: "sfx",
    seconds: 0.42,
    gain: 0.45,
    license: own,
  },
  "sfx/papel": {
    src: "audio/sfx/papel.wav",
    kind: "sfx",
    seconds: 0.28,
    gain: 0.5,
    license: own,
  },
  "sfx/campana": {
    src: "audio/sfx/campana.wav",
    kind: "sfx",
    seconds: 1.3,
    gain: 0.45,
    license: own,
  },
  "sfx/plato": {
    src: "audio/sfx/plato.wav",
    kind: "sfx",
    seconds: 0.5,
    gain: 0.5,
    license: own,
  },
  "sfx/clic": {
    src: "audio/sfx/clic.wav",
    kind: "sfx",
    seconds: 0.06,
    gain: 0.35,
    license: own,
  },
  "sfx/chime": {
    src: "audio/sfx/chime.wav",
    kind: "sfx",
    seconds: 0.9,
    gain: 0.4,
    license: own,
  },
  "sfx/tic": {
    src: "audio/sfx/tic.wav",
    kind: "sfx",
    seconds: 0.09,
    gain: 0.3,
    license: own,
  },
  "sfx/moneda": {
    src: "audio/sfx/moneda.wav",
    kind: "sfx",
    seconds: 0.7,
    gain: 0.45,
    license: own,
  },
  "sfx/firma": {
    src: "audio/sfx/firma.wav",
    kind: "sfx",
    seconds: 1.6,
    gain: 0.55,
    license: own,
  },
  /** Fondo de Explicado fácil 01: tempo ajustado para que el acorde final caiga en la firma (npm run music). */
  "musica/curioso-ef01": {
    src: "audio/music/curioso-ef01.wav",
    kind: "musica",
    seconds: 34.8,
    gain: 0.55,
    license: {
      license: "propio",
      author: "EGORA Studio (scripts/make-music.mjs)",
      source: "Síntesis determinista en el repositorio (npm run music)",
    },
  },
  "lab/pop": {
    src: "assets/lab/audio/pop.wav",
    kind: "sfx",
    seconds: 0.25,
    gain: 0.8,
    license: lab,
  },
  "lab/whoosh": {
    src: "assets/lab/audio/whoosh.wav",
    kind: "sfx",
    seconds: 0.5,
    gain: 0.6,
    license: lab,
  },
  "lab/boing": {
    src: "assets/lab/audio/boing.wav",
    kind: "sfx",
    seconds: 0.45,
    gain: 0.7,
    license: lab,
  },
} satisfies Record<string, AudioAsset>;

export type AudioId = keyof typeof audioLibrary;
