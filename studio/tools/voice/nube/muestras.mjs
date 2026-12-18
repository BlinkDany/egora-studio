/**
 * Evaluación de voces en la nube (ElevenLabs / Gemini) con el MISMO fragmento. Solo niveles gratuitos.
 * Uso (desde studio/): node tools/voice/nube/muestras.mjs [el|gemini|todo]
 * Salida: tools/voice/.cache/nube/<id>.wav (+ .json con marcas de tiempo si el proveedor las da).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { clave } from "./claves.mjs";

const OUT = "tools/voice/.cache/nube";
mkdirSync(OUT, { recursive: true });
const texto = readFileSync("tools/voice/.cache/comparativa/fragmento.txt", "utf8").trim();
const PERFIL =
  "Lee el texto en español latinoamericano neutro, con seseo, como una persona joven creadora de contenido que le explica a un amigo algo que le parece genial: voz suave, cálida y cercana, con una sonrisa, curiosidad y seguridad. Ritmo natural y ágil pero sin prisa, con micro-pausas antes de la idea clave. Nada de locutor comercial, documental, audiolibro ni asistente virtual. No añadas nada al texto.";

const wavFromPcm = (pcm, sr = 24000) => {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sr, 24);
  h.writeUInt32LE(sr * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
};

const elevenlabs = async (id, voiceId) => {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=pcm_24000`,
    {
      method: "POST",
      headers: { "xi-api-key": clave("ELEVENLABS_API_KEY"), "Content-Type": "application/json" },
      body: JSON.stringify({ text: texto, model_id: "eleven_v4", language_code: "es" }),
    },
  );
  if (!r.ok) throw new Error(`${id}: ${r.status} ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  writeFileSync(`${OUT}/${id}.wav`, wavFromPcm(Buffer.from(j.audio_base64, "base64")));
  writeFileSync(`${OUT}/${id}.json`, JSON.stringify(j.alignment ?? j.normalized_alignment ?? {}, null, 0));
  console.log("OK", id);
};

/** Gemini 3.8 TTS (API Interactions): el texto es transcripción literal; el estilo va en speech_metadata. */
const ESTILO = "warm, soft and friendly; curious and conversational, like a young Latin American content creator telling a friend something cool; neutral Latin American Spanish accent";
const gemini = async (id, voice, model = "gemini-3.8-flash-tts") => {
  for (let intento = 0; intento < 4; intento++) {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "x-goog-api-key": clave("GEMINI_API_KEY"), "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        input: [{ type: "user_input", content: [{ type: "text", text: texto, annotations: [{ type: "speech_metadata", style: ESTILO }] }] }],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice }] },
      }),
    });
    if (r.status === 429) {
      await new Promise((ok) => setTimeout(ok, 30000));
      continue;
    }
    if (!r.ok) throw new Error(`${id}: ${r.status} ${(await r.text()).slice(0, 400)}`);
    const j = await r.json();
    const audio = (j.steps ?? []).flatMap((st) => st.content ?? []).find((c) => c.type === "audio" && c.data);
    if (!audio) throw new Error(`${id}: sin audio ${JSON.stringify(j).slice(0, 300)}`);
    const buf = Buffer.from(audio.data, "base64");
    writeFileSync(`${OUT}/${id}.wav`, buf.subarray(0, 4).toString() === "RIFF" ? buf : wavFromPcm(buf));
    console.log("OK", id);
    return;
  }
  throw new Error(`${id}: límite de peticiones del nivel gratuito`);
};

const que = process.argv[2] ?? "todo";
const tareas = [];
if (que !== "gemini") {
  tareas.push(() => elevenlabs("1-elevenlabs-v4-jessica", "cgSgspJ2msm6clMCkdW9"));
  tareas.push(() => elevenlabs("2-elevenlabs-v4-will", "bIHbv24MWmeRgasZH58o"));
}
if (que !== "el") {
  tareas.push(() => gemini("3-gemini-sulafat", "Sulafat"));
  tareas.push(() => gemini("4-gemini-achird", "Achird"));
  tareas.push(() => gemini("5-gemini-vindemiatrix", "Vindemiatrix"));
  tareas.push(() => gemini("6-gemini-zubenelgenubi", "Zubenelgenubi"));
}
for (const t of tareas) {
  try {
    await t();
  } catch (e) {
    console.log("ERROR", e.message);
  }
}
