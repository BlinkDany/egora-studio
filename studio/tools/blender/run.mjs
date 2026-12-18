#!/usr/bin/env node
/**
 * run — ejecuta un script de Blender en segundo plano (sin interfaz), de forma reproducible.
 *
 * Uso:  node tools/blender/run.mjs <script.py> [-- args del script]
 *       npm run blender -- tools/blender/smoke_test.py
 *
 * Busca blender.exe (BLENDER_EXE, o la instalación oficial de winget en Program Files) y lo lanza con
 * --factory-startup (ignora preferencias locales) y --python-exit-code 1 (un error en Python = fallo).
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const findBlender = () => {
  if (process.env.BLENDER_EXE && existsSync(process.env.BLENDER_EXE)) return process.env.BLENDER_EXE;
  const base = "C:/Program Files/Blender Foundation";
  if (existsSync(base)) {
    const dirs = readdirSync(base).filter((d) => d.startsWith("Blender")).sort().reverse();
    for (const d of dirs) {
      const exe = path.join(base, d, "blender.exe");
      if (existsSync(exe)) return exe;
    }
  }
  return "blender";
};

const [script, ...rest] = process.argv.slice(2);
if (!script) {
  console.error("Uso: node tools/blender/run.mjs <script.py> [-- args]");
  process.exit(1);
}
const sep = rest.indexOf("--");
const args = sep >= 0 ? rest.slice(sep + 1) : rest;
const blender = findBlender();
try {
  execFileSync(blender, ["-b", "--factory-startup", "--python-exit-code", "1", "--python", script, "--", ...args], { stdio: "inherit" });
} catch {
  console.error(`✖ Blender terminó con error (${script})`);
  process.exit(1);
}
