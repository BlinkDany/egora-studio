/**
 * Color — EGORA Studio
 *
 * OFICIAL: paleta aprobada en CLAUDE.md §5 y Manual de marca v1 (p. 04).
 * DERIVADO: valores técnicos construidos SOLO a partir de la paleta oficial
 * (opacidades o mezclas) para luz, profundidad y metal en video. No son colores
 * de marca nuevos y no deben usarse en piezas estáticas sin aprobación.
 *
 * Los degradados del isotipo viven en src/brand/logo-data.ts y se usan
 * exclusivamente dentro del logotipo.
 */

/** Paleta oficial. */
export const brand = {
  carbon: "#111216", // fondo principal
  lavanda: "#8585D9", // acentos y acciones
  plata: "#C5C7CE", // texto secundario
  blanco: "#FFFFFF", // titulares y alto contraste
} as const;

export type BrandColor = keyof typeof brand;

/** rgba() a partir de un hex de 6 dígitos. */
export const alpha = (hex: string, a: number): string => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

/** Mezcla lineal entre dos hex (t = 0 → a, t = 1 → b). */
export const mix = (a: string, b: string, t: number): string => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (shift: number) =>
    Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("")}`;
};

/** Derivados técnicos para video (ver cabecera). */
export const derived = {
  /** Carbón más profundo para viñetas y fondos de máxima profundidad. */
  carbonDeep: mix(brand.carbon, "#000000", 0.45),
  /** Carbón elevado para superficies y caras de geometría en sombra. */
  carbonRaised: mix(brand.carbon, brand.plata, 0.06),
  /** Luz clave lavanda (usar con alpha, nunca como relleno plano saturado). */
  keyLight: brand.lavanda,
  /** Línea fina de interfaz / retícula. */
  hairline: alpha(brand.plata, 0.14),
} as const;

/**
 * Rampas metálicas construidas con la paleta oficial (plata, blanco, carbón,
 * tinte lavanda). Paradas para linear-gradient / <linearGradient>.
 */
export const metal = {
  /** Plata satinada con tinte lavanda — superficies iluminadas. */
  silver: [
    { offset: 0, color: mix(brand.plata, brand.carbon, 0.55) },
    { offset: 0.38, color: brand.plata },
    { offset: 0.5, color: brand.blanco },
    { offset: 0.62, color: mix(brand.plata, brand.lavanda, 0.25) },
    { offset: 1, color: mix(brand.plata, brand.carbon, 0.7) },
  ],
  /** Metal lavanda — cintas y aristas con luz de acento. */
  lavender: [
    { offset: 0, color: mix(brand.lavanda, brand.carbon, 0.75) },
    { offset: 0.35, color: mix(brand.lavanda, brand.carbon, 0.2) },
    { offset: 0.5, color: mix(brand.lavanda, brand.blanco, 0.55) },
    { offset: 0.65, color: brand.lavanda },
    { offset: 1, color: mix(brand.lavanda, brand.carbon, 0.8) },
  ],
  /** Metal oscuro — caras en sombra con reflejo sutil. */
  graphite: [
    { offset: 0, color: derived.carbonDeep },
    { offset: 0.5, color: mix(brand.carbon, brand.plata, 0.18) },
    { offset: 1, color: derived.carbonDeep },
  ],
} as const;

export type MetalFinish = keyof typeof metal;

/** CSS linear-gradient a partir de una rampa metálica. */
export const metalCss = (finish: MetalFinish, angleDeg = 120): string =>
  `linear-gradient(${angleDeg}deg, ${metal[finish]
    .map((s) => `${s.color} ${Math.round(s.offset * 100)}%`)
    .join(", ")})`;

/**
 * PALETA CREATIVA SECUNDARIA — PROVISIONAL (decisión D19, 2026-12-09).
 * Solo registros B (Historias) y C (Educativo). No sustituye a `brand`.
 * Texto sobre fondos claros: brand.carbon. Durazno y salvia son de ilustración.
 */
export const creative = {
  lavandaSuave: "#DCD9FA",
  crema: "#F5F1E9",
  durazno: "#F2B77B",
  salvia: "#B9D5C5",
} as const;

/** Tonos de piel y cabello para personajes humanos — PROPUESTA (registros-creativos.md). */
export const characterTones = {
  skin: ["#F6D7C3", "#E8B896", "#CF9A6E", "#A8714A", "#7A4E31", "#4E3221"],
  hair: ["#2B211C", "#5A3B28", "#8A8F99"],
} as const;
