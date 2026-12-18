/**
 * Genera un modelo GLB de PRUEBA para validar la importación de modelos externos:
 * `public/assets/lab/tubos-pvc.glb` — tres tubos de PVC apilados, con una animación
 * «rodar» (clip glTF) para comprobar la reproducción de clips por frame.
 *
 * En producción, los modelos vienen de Blender u otra herramienta (glTF 2.0 binario).
 * Uso: node scripts/make-test-glb.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as THREE from "three";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "public", "assets", "lab", "tubos-pvc.glb");

// Perfil de pared del tubo → torno alrededor de Y, luego tumbado sobre X.
const R_OUT = 0.07;
const R_IN = 0.055;
const LEN = 0.9;
const profile = [
  [R_IN, -LEN / 2],
  [R_OUT, -LEN / 2],
  [R_OUT, LEN / 2],
  [R_IN, LEN / 2],
  [R_IN, -LEN / 2],
].map(([x, y]) => new THREE.Vector2(x, y));
const geo = new THREE.LatheGeometry(profile, 48).toNonIndexed();
geo.rotateZ(Math.PI / 2);
geo.computeVertexNormals();
const pos = geo.getAttribute("position").array;
const nor = geo.getAttribute("normal").array;

// Clip «rodar»: el tubo superior rueda medio giro y vuelve (2 s).
const times = new Float32Array([0, 1, 2]);
const q = (a) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a).toArray();
const rots = new Float32Array([...q(0), ...q(Math.PI), ...q(Math.PI * 2)]);

// --- binario ---
const chunks = [];
let offset = 0;
const views = [];
const addView = (typed) => {
  const bytes = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
  const pad = (4 - (bytes.length % 4)) % 4;
  views.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length });
  chunks.push(bytes, Buffer.alloc(pad));
  offset += bytes.length + pad;
  return views.length - 1;
};
const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) {
  min[k] = Math.min(min[k], pos[i + k]);
  max[k] = Math.max(max[k], pos[i + k]);
}
const vPos = addView(new Float32Array(pos));
const vNor = addView(new Float32Array(nor));
const vT = addView(times);
const vR = addView(rots);
const count = pos.length / 3;

const gap = R_OUT * 2 + 0.005;
const json = {
  asset: { version: "2.0", generator: "EGORA Studio make-test-glb (prueba)" },
  scene: 0,
  scenes: [{ name: "TubosPVC", nodes: [0, 1, 2] }],
  nodes: [
    { name: "tubo_a", mesh: 0, translation: [0, R_OUT, -gap / 2] },
    { name: "tubo_b", mesh: 0, translation: [0, R_OUT, gap / 2] },
    { name: "tubo_c", mesh: 0, translation: [0.04, R_OUT + gap * 0.87, 0] },
  ],
  meshes: [{ name: "tubo", primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, material: 0 }] }],
  materials: [
    { name: "pvc", pbrMetallicRoughness: { baseColorFactor: [0.93, 0.93, 0.95, 1], metallicFactor: 0, roughnessFactor: 0.38 }, doubleSided: true },
  ],
  accessors: [
    { bufferView: vPos, componentType: 5126, count, type: "VEC3", min, max },
    { bufferView: vNor, componentType: 5126, count, type: "VEC3" },
    { bufferView: vT, componentType: 5126, count: 3, type: "SCALAR", min: [0], max: [2] },
    { bufferView: vR, componentType: 5126, count: 3, type: "VEC4" },
  ],
  animations: [{ name: "rodar", channels: [{ sampler: 0, target: { node: 2, path: "rotation" } }], samplers: [{ input: 2, output: 3, interpolation: "LINEAR" }] }],
  bufferViews: views,
  buffers: [{ byteLength: offset }],
};

const bin = Buffer.concat(chunks);
let jsonBuf = Buffer.from(JSON.stringify(json), "utf8");
jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc((4 - (jsonBuf.length % 4)) % 4, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonBuf.length + 8 + bin.length, 8);
const chunkHead = (len, type) => {
  const b = Buffer.alloc(8);
  b.writeUInt32LE(len, 0);
  b.writeUInt32LE(type, 4);
  return b;
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.concat([header, chunkHead(jsonBuf.length, 0x4e4f534a), jsonBuf, chunkHead(bin.length, 0x004e4942), bin]));
console.log(`✔ ${out} (${(header.readUInt32LE(8) / 1024).toFixed(1)} KB, ${count} vértices, clip «rodar»)`);
