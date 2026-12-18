#!/usr/bin/env node
/**
 * sync-brand — copia el kit oficial de EGORA a public/ y genera src/brand/logo-data.ts
 *
 * Fuente de verdad: ../EGORA/EGORA-kit-v1 (solo lectura; este script NUNCA la modifica).
 * - Copia SVG, PNG y LEEME a public/brand/kit-v1/ (para <Img>/staticFile).
 * - Extrae trazados, transformaciones y colores de los SVG oficiales y genera
 *   src/brand/logo-data.ts, de modo que los componentes React dibujan EXACTAMENTE
 *   los mismos trazados, sin redibujar ni copiar a mano.
 * - Registra hashes SHA-256 en public/brand/kit-v1/manifest.json.
 *
 * Uso: npm run sync:brand
 */
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const studioRoot = resolve(here, "..");
const kitDir = resolve(studioRoot, "../EGORA/EGORA-kit-v1");
const publicDir = join(studioRoot, "public/brand/kit-v1");
const outFile = join(studioRoot, "src/brand/logo-data.ts");

const LAYOUTS = ["horizontal", "vertical", "isotipo"];
const VARIANTS = ["oscuro", "claro", "blanco", "negro"];

const fail = (msg) => {
  console.error(`\n✖ sync-brand: ${msg}\n`);
  process.exit(1);
};

const read = (name) => readFileSync(join(kitDir, name), "utf8");
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

// ---------- 1. Copiar archivos oficiales ----------
let files;
try {
  files = readdirSync(kitDir).filter((f) => /\.(svg|png|ico|txt)$/i.test(f));
} catch {
  fail(`No se encontró el kit oficial en ${kitDir}`);
}
mkdirSync(publicDir, { recursive: true });
const manifest = {};
for (const f of files) {
  const buf = readFileSync(join(kitDir, f));
  copyFileSync(join(kitDir, f), join(publicDir, f));
  manifest[f] = sha256(buf);
}
writeFileSync(
  join(publicDir, "manifest.json"),
  JSON.stringify({ source: "EGORA/EGORA-kit-v1", note: "Copia generada por scripts/sync-brand.mjs. No editar.", files: manifest }, null, 2) + "\n",
);

// ---------- 2. Parsear SVG ----------
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? m[1] : undefined;
};

const parseSvg = (svg) => {
  const viewBox = attr(svg.match(/<svg[^>]*>/)[0], "viewBox").split(/\s+/).map(Number);
  const gradients = [...svg.matchAll(/<linearGradient([^>]*)>(.*?)<\/linearGradient>/g)].map(([, a, body]) => ({
    id: attr(a, "id"),
    x1: Number(attr(a, "x1")),
    y1: Number(attr(a, "y1")),
    x2: Number(attr(a, "x2")),
    y2: Number(attr(a, "y2")),
    stops: [...body.matchAll(/<stop([^>]*)\/>/g)].map(([, s]) => ({
      offset: Number(attr(s, "offset") ?? 0),
      color: attr(s, "stop-color"),
    })),
  }));
  const groups = [...svg.matchAll(/<g([^>]*)>(.*?)<\/g>/g)].map(([, a, body]) => ({
    transform: attr(a, "transform"),
    fill: attr(a, "fill"),
    stroke: attr(a, "stroke"),
    strokeWidth: attr(a, "stroke-width"),
    strokeLinejoin: attr(a, "stroke-linejoin"),
    paths: [...body.matchAll(/<path([^>]*)\/>/g)].map(([, p]) => ({
      d: attr(p, "d"),
      fill: attr(p, "fill"),
      transform: attr(p, "transform"),
    })),
  }));
  return { viewBox, gradients, groups };
};

const parsed = {};
for (const l of LAYOUTS) for (const v of VARIANTS) parsed[`${l}-${v}`] = parseSvg(read(`egora-${l}-${v}.svg`));

// Geometría de referencia: variante "oscuro".
const H = parsed["horizontal-oscuro"];
const V = parsed["vertical-oscuro"];
const I = parsed["isotipo-oscuro"];

if (H.groups.length !== 3 || V.groups.length !== 3 || I.groups.length !== 1)
  fail("La estructura de grupos de los SVG cambió. Revisar el kit antes de regenerar.");
if (H.groups[0].paths.length !== 4) fail("El isotipo debería tener 4 piezas.");

// Verificar que todas las variantes comparten geometría.
const geomKey = (p) =>
  JSON.stringify({ vb: p.viewBox, g: p.groups.map((g) => ({ t: g.transform, sw: g.strokeWidth, d: g.paths.map((x) => [x.d, x.transform]) })) });
for (const l of LAYOUTS) {
  const ref = geomKey(parsed[`${l}-oscuro`]);
  for (const v of VARIANTS) if (geomKey(parsed[`${l}-${v}`]) !== ref) fail(`La geometría de ${l}-${v} difiere de ${l}-oscuro.`);
}
// Verificar que el isotipo es idéntico en los tres layouts.
const symbolD = (p) => JSON.stringify(p.groups[0].paths.map((x) => x.d));
if (symbolD(H) !== symbolD(V) || symbolD(H) !== symbolD(I)) fail("Los trazados del isotipo difieren entre layouts.");

const symbolPieces = H.groups[0].paths.map((p) => ({ d: p.d, gradient: p.fill.match(/url\(#(\w+)\)/)?.[1] }));
if (symbolPieces.some((p) => !p.gradient)) fail("El isotipo oscuro debería usar degradados.");

const wordmarkGroup = H.groups[1];
const wordmarkD = wordmarkGroup.paths[0].d;
const wordmarkSubpaths = wordmarkD.split(/\s(?=M)/).map((s) => s.trim());

const descriptorGlyphs = H.groups[2].paths.map((p) => ({ d: p.d, transform: p.transform }));

const layouts = {
  horizontal: { viewBox: H.viewBox, symbol: H.groups[0].transform, wordmark: H.groups[1].transform, descriptor: H.groups[2].transform },
  vertical: { viewBox: V.viewBox, symbol: V.groups[0].transform, wordmark: V.groups[1].transform, descriptor: V.groups[2].transform },
  isotipo: { viewBox: I.viewBox, symbol: I.groups[0].transform },
};

const variants = {};
for (const v of VARIANTS) {
  const p = parsed[`horizontal-${v}`];
  const symFill = p.groups[0].paths[0].fill;
  variants[v] = {
    symbol: symFill.startsWith("url(") ? "gradient" : symFill,
    wordmark: p.groups[1].stroke,
    descriptor: p.groups[2].fill,
  };
}

// ---------- 3. Generar TypeScript ----------
const ts = `/**
 * ARCHIVO GENERADO por scripts/sync-brand.mjs — NO EDITAR A MANO.
 * Fuente: EGORA/EGORA-kit-v1 (kit preliminar v1, pendiente de aprobación final).
 * Los trazados son los oficiales del kit; los componentes de marca los dibujan tal cual.
 */

export const LOGO_KIT = "EGORA-kit-v1" as const;

/** Degradados del símbolo. Uso EXCLUSIVO en el isotipo: no son colores oficiales de la marca. */
export const SYMBOL_GRADIENTS = ${JSON.stringify(H.gradients, null, 2)} as const;

/** Piezas del isotipo (orden de pintado original). */
export const SYMBOL_PIECES = ${JSON.stringify(symbolPieces, null, 2)} as const;

/** Wordmark "EGORA" construido con trazos. */
export const WORDMARK = {
  d: ${JSON.stringify(wordmarkD)},
  /** Subtrazados en orden (E, E-barra, G, O, R, R-pierna, Λ) para animaciones de dibujo. */
  subpaths: ${JSON.stringify(wordmarkSubpaths, null, 2)},
  strokeWidth: ${Number(wordmarkGroup.strokeWidth)},
  strokeLinejoin: ${JSON.stringify(wordmarkGroup.strokeLinejoin)},
} as const;

/** Descriptor "TECHNOLOGIES" (Lato convertido a trazados en el kit; no sustituir). */
export const DESCRIPTOR_GLYPHS = ${JSON.stringify(descriptorGlyphs, null, 2)} as const;

export const LOGO_LAYOUTS = ${JSON.stringify(layouts, null, 2)} as const;

export const LOGO_VARIANTS = ${JSON.stringify(variants, null, 2)} as const;

export type LogoLayout = keyof typeof LOGO_LAYOUTS;
export type LogoVariant = keyof typeof LOGO_VARIANTS;
`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ts);

console.log(`✔ sync-brand: ${files.length} archivos copiados a public/brand/kit-v1/`);
console.log(`✔ sync-brand: generado src/brand/logo-data.ts (${symbolPieces.length} piezas, ${wordmarkSubpaths.length} subtrazados, ${descriptorGlyphs.length} glifos)`);
