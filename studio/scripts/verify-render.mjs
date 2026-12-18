#!/usr/bin/env node
/**
 * verify-render — comprueba un MP4 con el ffprobe incluido en Remotion.
 *
 * Uso:
 *   node scripts/verify-render.mjs <archivo.mp4> [--width 1080] [--height 1920] [--fps 30] [--duration 20] [--tolerance 0.1]
 *
 * Sale con código 1 si el archivo no existe o no cumple lo esperado.
 * Nunca declarar un video como renderizado sin que este script pase.
 */
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";

const [file, ...rest] = process.argv.slice(2);
const opt = {};
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, "")] = rest[i + 1];

if (!file || !existsSync(file)) {
  console.error(`✖ verify-render: no existe el archivo "${file ?? ""}"`);
  process.exit(1);
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const raw = execFileSync(
  npx,
  ["remotion", "ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,color_space,nb_frames:format=duration,size", "-of", "json", file],
  { encoding: "utf8", shell: process.platform === "win32" },
);
const info = JSON.parse(raw);
const video = info.streams.find((s) => s.codec_type === "video");
const audio = info.streams.find((s) => s.codec_type === "audio");
const [num, den] = video.r_frame_rate.split("/").map(Number);
const fps = num / den;
const durationS = Number(info.format.duration);

const report = {
  archivo: file,
  tamañoMB: +(statSync(file).size / 1e6).toFixed(2),
  codec: video.codec_name,
  resolucion: `${video.width}x${video.height}`,
  fps: +fps.toFixed(3),
  duracionS: +durationS.toFixed(3),
  frames: Number(video.nb_frames),
  pixFmt: video.pix_fmt,
  colorSpace: video.color_space ?? "sin etiqueta",
  audio: audio ? audio.codec_name : "sin audio",
};
console.table(report);

const errors = [];
if (video.codec_name !== "h264") errors.push(`codec ${video.codec_name} ≠ h264`);
if (video.pix_fmt !== "yuv420p") errors.push(`pix_fmt ${video.pix_fmt} ≠ yuv420p`);
if (opt.width && video.width !== Number(opt.width)) errors.push(`ancho ${video.width} ≠ ${opt.width}`);
if (opt.height && video.height !== Number(opt.height)) errors.push(`alto ${video.height} ≠ ${opt.height}`);
if (opt.fps && Math.abs(fps - Number(opt.fps)) > 0.01) errors.push(`fps ${fps} ≠ ${opt.fps}`);
if (opt.duration && Math.abs(durationS - Number(opt.duration)) > Number(opt.tolerance ?? 0.1))
  errors.push(`duración ${durationS}s ≠ ${opt.duration}s`);

if (errors.length) {
  console.error("✖ verify-render:\n  - " + errors.join("\n  - "));
  process.exit(1);
}
console.log("✔ verify-render: el archivo cumple las especificaciones.");
