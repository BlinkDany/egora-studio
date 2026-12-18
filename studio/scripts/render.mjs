#!/usr/bin/env node
/**
 * render — renderiza una composición a MP4 y la verifica con ffprobe.
 *
 * Uso:
 *   node scripts/render.mjs <CompositionId> [--version v1] [--loudnorm -14]
 *
 * Salida: renders/<CompositionId>/<CompositionId>-<AAAA-MM-DD>-<version>.mp4
 * Códec y calidad: remotion.config.ts. Dimensiones, fps y duración esperadas
 * se leen de la propia composición y se verifican con scripts/verify-render.mjs.
 * --loudnorm <LUFS>: normaliza el audio (EBU R128, pico real −1,5 dBTP) con el ffmpeg de Remotion; el video
 * se copia sin recodificar. Para piezas con voz y música destinadas a redes (≈ −14 LUFS).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, renameSync, rmSync } from "node:fs";

const [comp, ...rest] = process.argv.slice(2);
if (!comp) {
  console.error("Uso: node scripts/render.mjs <CompositionId> [--version v1]");
  process.exit(1);
}
const vIdx = rest.indexOf("--version");
const version = vIdx >= 0 ? rest[vIdx + 1] : "v1";
const date = new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD en hora local
const dir = `renders/${comp}`;
const out = `${dir}/${comp}-${date}-${version}.mp4`;
mkdirSync(dir, { recursive: true });

const win = process.platform === "win32";
const npx = win ? "npx.cmd" : "npx";

// Metadatos: "Id  fps  WxH  frames (x sec)"
const table = execFileSync(npx, ["remotion", "compositions"], { encoding: "utf8", shell: win }).replace(/\x1b\[[0-9;]*m/g, "");
const row = table
  .split(/\r?\n/)
  .map((l) => l.trim().match(/^(\S+)\s+([\d.]+)\s+(\d+)x(\d+)\s+(\d+)/))
  .find((m) => m && m[1] === comp);
if (!row) {
  console.error(`✖ render: no existe la composición "${comp}"`);
  process.exit(1);
}
const [, , fps, width, height, frames] = row;

execFileSync(npx, ["remotion", "render", comp, out], { stdio: "inherit", shell: win });

const lIdx = rest.indexOf("--loudnorm");
if (lIdx >= 0) {
  const target = rest[lIdx + 1] ?? "-14";
  const ff = `node_modules/@remotion/compositor-${win ? "win32-x64-msvc" : process.platform === "darwin" ? `darwin-${process.arch}` : "linux-x64-gnu"}/ffmpeg${win ? ".exe" : ""}`;
  const tmp = out.replace(/\.mp4$/, ".pre-loudnorm.mp4");
  renameSync(out, tmp);
  execFileSync(
    ff,
    ["-hide_banner", "-loglevel", "error", "-y", "-i", tmp, "-c:v", "copy", "-af", `loudnorm=I=${target}:TP=-1.5:LRA=11`, "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-f", "mp4", out],
    { stdio: "inherit" },
  );
  rmSync(tmp);
  console.log(`✔ audio normalizado a ${target} LUFS (pico real −1,5 dBTP)`);
}

execFileSync(
  process.execPath,
  ["scripts/verify-render.mjs", out, "--width", width, "--height", height, "--fps", fps, "--duration", String(Number(frames) / Number(fps))],
  { stdio: "inherit" },
);
