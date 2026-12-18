/**
 * Paletas de SERIE — identidad audiovisual flexible (decisión D55, 2026-12-12).
 *
 * La paleta corporativa (`brand`) no cambia: el logotipo, la firma y los cierres siguen usando sus colores
 * oficiales. Cada serie de contenido puede tener paletas secundarias propias. Las escenas NO usan hex
 * directos: piden colores por FUNCIÓN (fondo, texto, línea, superficie, acento…) con `usePalette()`.
 * Cambiar de paleta es cambiar una prop: no se duplican composiciones.
 */
import React, { createContext, use } from "react";
import { brand, creative, mix } from "./colors";

/** Colores por función visual. Cada paleta los asigna a mano (no por sustitución automática). */
export type SeriesPalette = {
  name: string;
  /** Fondo: degradado vertical de bg a bgEnd y retícula de puntos. */
  bg: string;
  bgEnd: string;
  dots: string;
  /** Texto sobre el fondo (tipografía cinética) y líneas dibujadas directamente sobre el fondo (suelo, techo). */
  text: string;
  rule: string;
  /** Objetos ilustrados: relleno principal, relleno secundario (pantallas, carta) y su contorno / texto interior. */
  surface: string;
  surfaceAlt: string;
  line: string;
  /** Acento principal (sello del concepto, TÚ, flechas, palabra activa) y su texto encima. */
  accent: string;
  onAccent: string;
  /** Acento usado como TEXTO sobre el fondo (ajustado para contraste). */
  accentText: string;
  /** Relleno suave de apoyo. */
  accentSoft: string;
  /** Tonos de ilustración: cálido (caldo, moneda) y fresco (verduras, confirmaciones). */
  warm: string;
  cool: string;
  /** Rechazo / error (✕, «NO DISPONIBLE»). */
  alert: string;
  /** Etiquetas (chips, marco de serie) y su texto. */
  chip: string;
  onChip: string;
  /** Subtítulos: pastilla, texto, palabra activa y su texto. */
  capBg: string;
  capText: string;
  capActive: string;
  onCapActive: string;
  /** El fondo es oscuro (afecta a sombras y versiones del logotipo). */
  dark: boolean;
  /** Estilo ligado a la paleta: subtítulos («pill» pastillas / «karaoke» mayúsculas grandes), cabecera
   *  («pill» etiqueta / «title» etiqueta + título) y luces de fondo opcionales. */
  captions?: "pill" | "karaoke";
  header?: "pill" | "title";
  glows?: readonly [string, string];
  /** Colores NARRATIVOS (significado, no marca): información, éxito, advertencia y error. Opcionales; si faltan,
   *  las escenas usan accent / cool / warm / alert. Nunca se aplican al logotipo. */
  info?: string;
  success?: string;
  warning?: string;
  error?: string;
};

/** Colores narrativos propuestos (EGORA Motion). Ajustados en claro y en oscuro para contraste ≥ 3:1 con su fondo. */
export const narrative = {
  dark: {
    info: "#6FA8FF",
    success: "#4FD18B",
    warning: "#F5C451",
    error: "#FF6B6B",
  },
  light: {
    info: "#2F6FE0",
    success: "#1F8F5C",
    warning: "#B7791F",
    error: "#D63B45",
  },
} as const;

/** Paleta con la que se aprobó la animación (registro C: blanco → lavanda suave). */
const base: SeriesPalette = {
  name: "Base (aprobada en la previsualización)",
  bg: brand.blanco,
  bgEnd: mix(brand.blanco, creative.lavandaSuave, 0.55),
  dots: mix(brand.lavanda, brand.blanco, 0.55),
  text: brand.carbon,
  rule: brand.carbon,
  surface: brand.blanco,
  surfaceAlt: creative.crema,
  line: brand.carbon,
  accent: brand.lavanda,
  onAccent: brand.blanco,
  accentText: brand.lavanda,
  accentSoft: mix(brand.lavanda, brand.blanco, 0.78),
  warm: creative.durazno,
  cool: creative.salvia,
  alert: brand.lavanda,
  chip: brand.carbon,
  onChip: brand.blanco,
  capBg: brand.blanco,
  capText: brand.carbon,
  capActive: brand.lavanda,
  onCapActive: brand.blanco,
  dark: false,
};

/** A — Soft Creative: crema cálida, pasteles, tinta azul pizarra. El lavanda claro no sostiene texto blanco. */
const softCreative: SeriesPalette = {
  name: "A — Soft Creative",
  bg: "#F5F1E9",
  bgEnd: mix("#F5F1E9", "#A6A2DF", 0.22),
  dots: mix("#F5F1E9", "#303342", 0.16),
  text: "#303342",
  rule: "#303342",
  surface: mix("#F5F1E9", "#FFFFFF", 0.7),
  surfaceAlt: mix("#F5F1E9", "#A8C5B5", 0.18),
  line: "#303342",
  accent: "#A6A2DF",
  onAccent: "#303342",
  accentText: mix("#A6A2DF", "#303342", 0.4),
  accentSoft: mix("#A6A2DF", "#F5F1E9", 0.55),
  warm: "#F2B8A2",
  cool: "#A8C5B5",
  alert: mix("#F2B8A2", "#303342", 0.35),
  chip: "#303342",
  onChip: "#F5F1E9",
  capBg: mix("#F5F1E9", "#FFFFFF", 0.7),
  capText: "#303342",
  capActive: "#303342",
  onCapActive: "#F5F1E9",
  dark: false,
};

/** B — Modern Editorial: fondo azul noche; objetos como papel claro (recortes editoriales); acento lavanda y ámbar. */
const modernEditorial: SeriesPalette = {
  name: "B — Modern Editorial",
  bg: "#191B2B",
  bgEnd: mix("#191B2B", "#8585D9", 0.16),
  dots: mix("#191B2B", "#D9D5F2", 0.14),
  text: "#F5F2EB",
  rule: "#D9D5F2",
  surface: "#F5F2EB",
  surfaceAlt: "#D9D5F2",
  line: "#191B2B",
  accent: "#8585D9",
  onAccent: "#FFFFFF",
  accentText: "#E7AE76",
  accentSoft: "#D9D5F2",
  warm: "#E7AE76",
  cool: mix("#8585D9", "#F5F2EB", 0.55),
  alert: "#E7AE76",
  chip: "#F5F2EB",
  onChip: "#191B2B",
  capBg: "#F5F2EB",
  capText: "#191B2B",
  capActive: "#E7AE76",
  onCapActive: "#191B2B",
  dark: true,
};

/** C — Playful Intelligence: violeta intenso para el concepto, amarillo para lo apetecible, coral para el error. */
const playful: SeriesPalette = {
  name: "C — Playful Intelligence",
  bg: "#F8F5EF",
  bgEnd: mix("#F8F5EF", "#F3C65D", 0.18),
  dots: mix("#F8F5EF", "#303044", 0.15),
  text: "#303044",
  rule: "#303044",
  surface: "#FFFFFF",
  surfaceAlt: mix("#F8F5EF", "#F3C65D", 0.25),
  line: "#303044",
  accent: "#6665D9",
  onAccent: "#FFFFFF",
  accentText: "#6665D9",
  accentSoft: mix("#6665D9", "#F8F5EF", 0.75),
  warm: "#F3C65D",
  cool: mix("#6665D9", "#F8F5EF", 0.6),
  alert: "#F08F83",
  chip: "#303044",
  onChip: "#F8F5EF",
  capBg: "#FFFFFF",
  capText: "#303044",
  capActive: "#F3C65D",
  onCapActive: "#303044",
  dark: false,
};

/** D — EGORA Signature: la paleta oficial en oscuro; objetos en carbón elevado con contorno plata (sin neón). */
const signature: SeriesPalette = {
  name: "D — EGORA Signature",
  bg: brand.carbon,
  bgEnd: mix(brand.carbon, brand.lavanda, 0.14),
  dots: mix(brand.carbon, brand.plata, 0.16),
  text: brand.blanco,
  rule: brand.plata,
  surface: mix(brand.carbon, brand.plata, 0.1),
  surfaceAlt: mix(brand.carbon, "#D9D5F2", 0.2),
  line: brand.plata,
  accent: brand.lavanda,
  onAccent: brand.blanco,
  accentText: "#D9D5F2",
  accentSoft: mix(brand.carbon, brand.lavanda, 0.4),
  warm: mix(brand.lavanda, brand.blanco, 0.45),
  cool: mix(brand.plata, brand.lavanda, 0.3),
  alert: "#D9D5F2",
  chip: "#D9D5F2",
  onChip: brand.carbon,
  capBg: mix(brand.carbon, brand.plata, 0.14),
  capText: brand.blanco,
  capActive: brand.lavanda,
  onCapActive: brand.blanco,
  dark: true,
};

/**
 * E — Noche (estilo redes): adapta el LENGUAJE del reel de referencia (D53) sin copiar su identidad: fondo casi negro
 * con luces suaves, subtítulos karaoke grandes en mayúsculas, cabecera con título y objetos oscuros de contorno claro.
 * Colores 100 % EGORA (oficiales + paleta creativa): lavanda → durazno en lugar de su degradado cian → magenta.
 */
const noche: SeriesPalette = {
  name: "E — Noche (estilo redes)",
  bg: "#0D0E12",
  bgEnd: brand.carbon,
  dots: mix(brand.carbon, brand.plata, 0.12),
  text: brand.blanco,
  rule: mix(brand.plata, brand.carbon, 0.25),
  surface: mix(brand.carbon, brand.plata, 0.13),
  surfaceAlt: mix(brand.carbon, brand.lavanda, 0.24),
  line: mix(brand.plata, brand.blanco, 0.4),
  accent: brand.lavanda,
  onAccent: brand.blanco,
  accentText: creative.lavandaSuave,
  accentSoft: mix(brand.carbon, brand.lavanda, 0.45),
  warm: creative.durazno,
  cool: creative.salvia,
  alert: creative.durazno,
  chip: brand.lavanda,
  onChip: brand.blanco,
  capBg: "transparent",
  capText: brand.blanco,
  capActive: `linear-gradient(90deg, ${brand.lavanda} 0%, ${creative.durazno} 100%)`,
  onCapActive: brand.carbon,
  dark: true,
  captions: "karaoke",
  header: "title",
  glows: [brand.lavanda, creative.durazno],
};

/**
 * PROPUESTAS EGORA Motion (2026-12-13) para Explicado fácil 01 — pendientes de aprobación.
 * MA — Oscuro tecnológico: azul noche, objetos en línea blanca (diagrama), acento lavanda y azul informativo.
 */
const motionOscuro: SeriesPalette = {
  name: "Motion A — Oscuro tecnológico",
  bg: "#0B0F1E",
  bgEnd: "#121833",
  dots: mix("#0B0F1E", "#C5C7CE", 0.12),
  text: brand.blanco,
  rule: mix(brand.plata, "#0B0F1E", 0.2),
  surface: "#151B33",
  surfaceAlt: "#1B2347",
  line: "#E6E8F0",
  accent: brand.lavanda,
  onAccent: brand.blanco,
  accentText: narrative.dark.info,
  accentSoft: mix("#151B33", brand.lavanda, 0.35),
  warm: narrative.dark.warning,
  cool: mix(narrative.dark.info, "#151B33", 0.35),
  alert: narrative.dark.error,
  chip: brand.lavanda,
  onChip: brand.blanco,
  capBg: "transparent",
  capText: brand.blanco,
  capActive: brand.lavanda,
  onCapActive: brand.blanco,
  dark: true,
  captions: "karaoke",
  header: "title",
  ...narrative.dark,
};

/** MB — Claro editorial: papel cálido, tinta carbón, lavanda profundizado para que el texto blanco contraste. */
const motionClaro: SeriesPalette = {
  name: "Motion B — Claro editorial",
  bg: "#F6F4EF",
  bgEnd: "#EEEBF7",
  dots: mix("#F6F4EF", brand.carbon, 0.1),
  text: brand.carbon,
  rule: brand.carbon,
  surface: brand.blanco,
  surfaceAlt: "#FBF8F1",
  line: brand.carbon,
  accent: mix(brand.lavanda, brand.carbon, 0.22),
  onAccent: brand.blanco,
  accentText: mix(brand.lavanda, brand.carbon, 0.22),
  accentSoft: creative.lavandaSuave,
  warm: creative.durazno,
  cool: creative.salvia,
  alert: narrative.light.error,
  chip: brand.carbon,
  onChip: brand.blanco,
  capBg: "transparent",
  capText: brand.carbon,
  capActive: mix(brand.lavanda, brand.carbon, 0.22),
  onCapActive: brand.blanco,
  dark: false,
  captions: "karaoke",
  header: "title",
  ...narrative.light,
};

/** MC — Oscuro expresivo: carbón con luces de color, acentos cálidos y colores narrativos saturados. */
const motionExpresivo: SeriesPalette = {
  ...noche,
  name: "Motion C — Oscuro expresivo",
  surface: mix(brand.carbon, brand.plata, 0.1),
  accentText: creative.durazno,
  alert: narrative.dark.error,
  glows: [brand.lavanda, "#FF7A59"],
  ...narrative.dark,
};

/**
 * FC — Flow claro (PROPUESTA 2026-12-17, reel «Tu próximo cliente ya te escribió»): papel cálido, tinta carbón,
 * lavanda profundizado (texto blanco ≥ 4,5:1) y verde narrativo para «enviar». Pensada para que las interfaces
 * (celular, web, panel) se lean como producto real sobre fondo claro, sin el look oscuro de EF01.
 */
const flowClaro: SeriesPalette = {
  name: "Flow claro",
  bg: "#F6F3EC",
  bgEnd: "#ECE9F7",
  dots: mix("#F6F3EC", brand.carbon, 0.09),
  text: brand.carbon,
  rule: brand.carbon,
  surface: brand.blanco,
  surfaceAlt: "#F3F1FA",
  line: brand.carbon,
  accent: "#5D5CC4",
  onAccent: brand.blanco,
  accentText: "#4B4AB0",
  accentSoft: creative.lavandaSuave,
  warm: creative.durazno,
  cool: creative.salvia,
  alert: narrative.light.error,
  chip: brand.carbon,
  onChip: brand.blanco,
  capBg: brand.blanco,
  capText: brand.carbon,
  capActive: "#5D5CC4",
  onCapActive: brand.blanco,
  dark: false,
  captions: "pill",
  ...narrative.light,
};

/** Paletas por serie. La primera de cada serie es la predeterminada. */
export const seriesPalettes = {
  presentacion: { FC: flowClaro },
  explicadoFacil: {
    base,
    A: softCreative,
    B: modernEditorial,
    C: playful,
    D: signature,
    E: noche,
    MA: motionOscuro,
    MB: motionClaro,
    MC: motionExpresivo,
  },
} as const;

export const PaletteContext = createContext<SeriesPalette>(base);

export const PaletteProvider: React.FC<{
  palette: SeriesPalette;
  children: React.ReactNode;
}> = ({ palette, children }) => (
  <PaletteContext value={palette}>{children}</PaletteContext>
);

/** Colores por función de la paleta activa (dentro de un PaletteProvider). */
export const usePalette = (): SeriesPalette => use(PaletteContext);
