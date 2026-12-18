#!/usr/bin/env node
/**
 * inspect-model — revisa un GLB/glTF antes de usarlo en EGORA Studio (personajes, props, modelos de IA).
 *
 * Uso: node scripts/inspect-model.mjs <archivo.glb> [--json]
 *
 * Informa: tamaño, altura y origen, triángulos, mallas, materiales, texturas (dimensiones), huesos,
 * clips (duración) y morph targets. Avisa si incumple las especificaciones de public/assets/README.md.
 * No modifica el archivo. Para optimizar: npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt
 */
import { readFileSync, statSync } from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const [file, flag] = process.argv.slice(2);
if (!file) {
  console.error("Uso: node scripts/inspect-model.mjs <archivo.glb> [--json]");
  process.exit(1);
}
const LIMITS = { tris: 50000, texture: 2048, sizeMB: 15 };

const buf = readFileSync(file);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

// JSON crudo (GLB): imágenes y extensiones sin decodificar texturas.
let json = null;
if (buf.readUInt32LE(0) === 0x46546c67) json = JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString());
else json = JSON.parse(buf.toString());
let bin = null;
if (buf.readUInt32LE(0) === 0x46546c67) {
  const jl = buf.readUInt32LE(12);
  bin = buf.subarray(20 + jl + 8);
}
const imageSize = (b) => {
  if (b[0] === 0x89 && b[1] === 0x50) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      const m = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + len;
    }
  }
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return ["webp", "?"];
  return ["?", "?"];
};
const images = (json.images ?? []).map((img, i) => {
  if (img.bufferView === undefined || !bin) return { i, name: img.name ?? img.uri ?? `img${i}`, size: "externa" };
  const bv = json.bufferViews[img.bufferView];
  const b = bin.subarray(bv.byteOffset ?? 0, (bv.byteOffset ?? 0) + bv.byteLength);
  const [w, h] = imageSize(b);
  return { i, name: img.name ?? `img${i}`, mime: img.mimeType, size: `${w}x${h}`, w, h, kb: Math.round(bv.byteLength / 1024) };
});

// Hack mínimo para cargar en Node sin DOM (las texturas no se decodifican aquí).
globalThis.self ??= globalThis;
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
await MeshoptDecoder.ready;
json.images = [];
const strip = JSON.stringify({ ...json, textures: [], images: [], materials: (json.materials ?? []).map((m) => ({ ...m, pbrMetallicRoughness: { ...(m.pbrMetallicRoughness ?? {}), baseColorTexture: undefined, metallicRoughnessTexture: undefined }, normalTexture: undefined, occlusionTexture: undefined, emissiveTexture: undefined })) });
let input = ab;
if (bin) {
  const jb = Buffer.from(strip.padEnd(Math.ceil(strip.length / 4) * 4, " "));
  const hdr = Buffer.alloc(12);
  hdr.writeUInt32LE(0x46546c67, 0);
  hdr.writeUInt32LE(2, 4);
  const jc = Buffer.alloc(8);
  jc.writeUInt32LE(jb.length, 0);
  jc.writeUInt32LE(0x4e4f534a, 4);
  const bc = Buffer.alloc(8);
  bc.writeUInt32LE(bin.length, 0);
  bc.writeUInt32LE(0x004e4942, 4);
  const all = Buffer.concat([hdr, jc, jb, bc, bin]);
  all.writeUInt32LE(all.length, 8);
  input = all.buffer.slice(all.byteOffset, all.byteOffset + all.byteLength);
}

const gltf = await new Promise((res, rej) => loader.parse(input, "", res, rej));
const root = gltf.scene;
const box = new THREE.Box3().setFromObject(root);
let tris = 0;
const meshes = [];
const bones = [];
const morphs = new Set();
const materials = new Set();
root.traverse((o) => {
  if (o.isBone) bones.push(o.name);
  if (o.isMesh) {
    const g = o.geometry;
    const t = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
    tris += t;
    meshes.push({ name: o.name, tris: Math.round(t), skinned: !!o.isSkinnedMesh });
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => materials.add(m.name || "(sin nombre)"));
    Object.keys(o.morphTargetDictionary ?? {}).forEach((m) => morphs.add(m));
  }
});
const report = {
  archivo: file,
  tamañoMB: +(statSync(file).size / 1e6).toFixed(2),
  generador: json.asset?.generator ?? "?",
  extensiones: json.extensionsUsed ?? [],
  altura: +(box.max.y - box.min.y).toFixed(3),
  base: +box.min.y.toFixed(3),
  ancho: +(box.max.x - box.min.x).toFixed(3),
  centroXZ: [+((box.max.x + box.min.x) / 2).toFixed(3), +((box.max.z + box.min.z) / 2).toFixed(3)],
  triangulos: Math.round(tris),
  mallas: meshes.length,
  materiales: [...materials],
  texturas: images.map((i) => `${i.name} ${i.size}${i.kb ? ` ${i.kb}KB` : ""}`),
  huesos: bones.length,
  clips: gltf.animations.map((a) => `${a.name} (${a.duration.toFixed(2)} s)`),
  morphTargets: [...morphs],
};

const warn = [];
if (report.triangulos > LIMITS.tris) warn.push(`${report.triangulos} triángulos > ${LIMITS.tris} (simplificar o decimar)`);
if (report.tamañoMB > LIMITS.sizeMB) warn.push(`archivo de ${report.tamañoMB} MB > ${LIMITS.sizeMB} MB (optimizar con gltf-transform)`);
images.forEach((i) => typeof i.w === "number" && Math.max(i.w, i.h) > LIMITS.texture && warn.push(`textura ${i.name} ${i.size} > ${LIMITS.texture}px (gltf-transform resize)`));
if (Math.abs(report.base) > 0.05) warn.push(`la base está en y=${report.base}: el origen debería estar a los pies (y=0)`);
if (Math.abs(report.centroXZ[0]) > 0.2 || Math.abs(report.centroXZ[1]) > 0.2) warn.push(`el modelo no está centrado en XZ (${report.centroXZ})`);
if (report.altura > 3 || report.altura < 0.2) warn.push(`altura ${report.altura} u: se esperaba escala ≈ metros (escalar en la ficha o reexportar)`);
const unsupported = (json.extensionsRequired ?? []).filter((e) => ["KHR_draco_mesh_compression", "KHR_texture_basisu"].includes(e));
if (unsupported.length) warn.push(`extensiones no habilitadas en EGORA Studio: ${unsupported.join(", ")} (usar meshopt + webp)`);
if (bones.length && !gltf.animations.length) warn.push("tiene esqueleto pero ningún clip (exportar acciones/NLA desde Blender)");
if (meshes.some((m) => m.name === "")) warn.push("hay mallas sin nombre");

if (flag === "--json") console.log(JSON.stringify({ ...report, avisos: warn }, null, 2));
else {
  for (const [k, v] of Object.entries(report)) console.log(`${k.padEnd(13)} ${Array.isArray(v) ? (v.length ? v.join(" · ") : "—") : v}`);
  console.log(warn.length ? `\n⚠ Avisos:\n  - ${warn.join("\n  - ")}` : "\n✔ Cumple las especificaciones de public/assets/README.md");
}
