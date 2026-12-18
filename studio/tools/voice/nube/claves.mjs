/** Lee claves de tools/voice/.env o .env.txt (ignorados por git). Nunca imprime valores. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const claves = {};
for (const f of [".env", ".env.txt"]) {
  const p = path.join(dir, f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) claves[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
  }
}
export const clave = (n) => {
  const v = process.env[n] || claves[n];
  if (!v) throw new Error(`Falta ${n} en tools/voice/.env`);
  return v;
};
