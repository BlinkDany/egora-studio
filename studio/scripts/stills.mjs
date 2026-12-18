#!/usr/bin/env node
/**
 * stills — renderiza frames clave para revisión (dirección de arte / brand-guardian).
 *
 * Uso:
 *   node scripts/stills.mjs <CompositionId> <frame,frame,...> [--safe]
 *
 * Salida: renders/review/<CompositionId>/f<frame>.jpg
 * --safe superpone las zonas seguras (solo si la composición acepta la prop showSafeArea).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const [comp, frameList, ...flags] = process.argv.slice(2);
if (!comp || !frameList) {
  console.error("Uso: node scripts/stills.mjs <CompositionId> <frame,frame,...> [--safe]");
  process.exit(1);
}
const outDir = `renders/review/${comp}`;
mkdirSync(outDir, { recursive: true });
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
// Las props van en un archivo: pasar JSON por la línea de comandos falla en Windows (shell).
const propsFile = `${outDir}/.safe-props.json`;
if (flags.includes("--safe")) writeFileSync(propsFile, JSON.stringify({ showSafeArea: true }));
const extra = flags.includes("--safe") ? [`--props=${propsFile}`] : [];

for (const f of frameList.split(",").map((s) => s.trim()).filter(Boolean)) {
  const out = `${outDir}/f${f.padStart(4, "0")}${flags.includes("--safe") ? "-safe" : ""}.jpg`;
  execFileSync(npx, ["remotion", "still", comp, out, `--frame=${f}`, "--image-format=jpeg", "--log=error", ...extra], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  console.log(`✔ ${out}`);
}
