#!/usr/bin/env node
/**
 * Prepara el proveedor de voz local Kokoro (gratis, sin cuentas). Idempotente. Uso (desde studio/):
 *   node tools/voice/setup.mjs [--python <ruta a python ≥ 3.10>]
 * Por defecto usa el Python que trae Blender 5.3 (no instala software nuevo en el sistema).
 * Crea tools/voice/.venv, instala requirements.lock.txt y descarga el modelo (con reanudación y verificación SHA-256).
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync } from "node:fs";

const i = process.argv.indexOf("--python");
const python = i > 0 ? process.argv[i + 1] : "C:/Program Files/Blender Foundation/Blender 5.3/5.3/python/bin/python.exe";
const dir = "tools/voice";
const venvPy = process.platform === "win32" ? `${dir}/.venv/Scripts/python.exe` : `${dir}/.venv/bin/python`;
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });

if (!existsSync(venvPy)) run(python, ["-m", "venv", `${dir}/.venv`]);
run(venvPy, ["-m", "pip", "install", "--disable-pip-version-check", "--retries", "10", "--timeout", "60", "-r", `${dir}/requirements.lock.txt`]);

const BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0";
const MODELS = {
  "kokoro-v1.0.onnx": "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5",
  "voices-v1.0.bin": "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d",
};
mkdirSync(`${dir}/.cache/models`, { recursive: true });
for (const [file, sha] of Object.entries(MODELS)) {
  const out = `${dir}/.cache/models/${file}`;
  const ok = () => existsSync(out) && createHash("sha256").update(readFileSync(out)).digest("hex") === sha;
  for (let n = 0; n < 8 && !ok(); n++) run("curl", ["-sSL", "-C", "-", "--retry", "5", "-o", out, `${BASE}/${file}`]);
  if (!ok()) throw new Error(`No se pudo verificar ${file}`);
  console.log(`✔ ${file} (sha256 verificado)`);
}
console.log("✔ Kokoro listo: npm run voice -- <Pieza> --voice em_alex");
