# Narración — referencia, proveedores en la nube y plan de muestras (tercera ronda)

Kokoro y Chatterbox quedan descartados para la serie (decisión del usuario, 2026-12-12). No se generan más muestras con
ellos.

## 1. Análisis de la narración de referencia
Fuente: grabación de pantalla del reel de referencia (6,15 s, AAC 44,1 kHz, recomprimida por WhatsApp). **No puedo
escuchar audio.** Lo de abajo son mediciones y lecturas del subtítulo; el timbre, el acento y la emoción los valora el
usuario. La voz está mezclada con música, así que las medidas de tono son aproximadas.

| Aspecto | Medición o evidencia | Lectura |
|---|---|---|
| Timbre / registro | Fundamental mediana ≈ 125 Hz | Probablemente voz masculina de registro medio |
| Entonación | Contorno amplio: arranca alto (≈ 165 Hz), baja al cerrar la frase y vuelve a subir en «ERROR NÚMERO DOS» (≈ 230 Hz) | Melódica y conversacional, con subidas de curiosidad al presentar cada idea; nada de tono plano |
| Velocidad | ≈ 18 palabras en ≈ 5,7 s según los subtítulos: **≈ 3,2 palabras/s (≈ 190 ppm)** | Rápida, propia de creadores de contenido |
| Pausas | **Ningún silencio de más de 80 ms**; la música rellena los huecos | Edición apretada: se recortan respiraciones y pausas. La sensación de pausa la dan la entonación y el corte de frase |
| Intensidad | Variación de nivel de solo 14,6 dB; mezcla a −12,7 LUFS | Voz muy comprimida, presente y constante |
| Mezcla | Graves fuertes respecto a la banda de la voz (+10,8 dB); agudos contenidos | Voz cálida y cercana (efecto de proximidad), con música con cuerpo debajo. Parte del recorte de agudos puede venir de WhatsApp |
| Lenguaje | «plata», «mercadería»; frases cortas en segunda persona | Español andino o latinoamericano coloquial, que le habla directamente al espectador |

**Qué replicar sin clonar a nadie:** ritmo ágil (170–190 ppm), frases cortas, entonación que sube al presentar y cierra
con seguridad, cero silencios muertos (se recortan al editar), voz cercana y comprimida con música continua debajo, y
mezcla final alrededor de −14 a −13 LUFS.

## 2. Perfil de interpretación de la serie (para cualquier proveedor)
> Habla como un creador de contenido latinoamericano de unos 25–30 años que le explica a un amigo algo que le parece
> genial. Cálido, suave y cercano, con una sonrisa en la voz, curiosidad y seguridad. Ritmo ágil pero sin prisa (unas
> 180 palabras por minuto), frases cortas, micro-pausas naturales justo antes de la idea clave y un remate ligero en el
> chiste. Español latinoamericano neutro, con seseo. Nada de locutor comercial, documental, audiolibro, asistente
> virtual ni tutorial.

Se guardará como perfil de la serie (proveedor, voz, modelo, instrucciones) y no en las composiciones.

## 3. Proveedores (datos de las páginas oficiales, 2026-12-12)

| | **ElevenLabs** | **Gemini TTS (Google)** | **Azure Speech** | **OpenAI TTS** |
|---|---|---|---|---|
| Modelos | Eleven v4 («el más emotivo»), v4 Turbo, v3, Multilingual v2 (Spanish España/México) | gemini-3.8-flash-tts y flash-lite-tts | Neural, Dragon HD y MAI-Voice | gpt-4o-mini-tts |
| Español latinoamericano | Español en v4 y v3; Voice Design admite pedir el acento; la Voice Library filtra por acento | Español con detección automática; en Google Cloud, es-419 y es-MX están en preview | es-MX: Dalia, Jorge, Ximena y Tristán (Dragon HD), Alejo y Valeria (MAI-Voice). HD solo en es-MX y es-ES | Voces «optimizadas para inglés»; el español «funciona bien» |
| Dirección de la interpretación | Etiquetas de audio en el texto ([laughs], [sighs]…) en v4/v3; voces originales diseñadas por descripción (Voice Design) | **Instrucciones en lenguaje natural** («cálido y cercano…») y etiquetas como `<short pause>` y `<laugh>` | Estilos SSML por voz (Jorge: chat, cheerful…; Alejo y Valeria: happy, excited…), con intensidad de 0,01 a 2 | Instrucciones en lenguaje natural |
| Voces suaves | Se diseñan a medida | Hay descriptores: Sulafat *Warm*, Achird *Friendly*, Vindemiatrix *Gentle*, Achernar *Soft*, Zubenelgenubi *Casual* | Depende de la voz | marin y cedar (recomendadas) |
| Marcas de tiempo | **Sí**: `/with-timestamps` por carácter, más una API de alineación forzada | No | Sí, eventos de palabra (verificado en HD Omni; en español no consta) | No |
| Plan gratuito | 10 000 créditos/mes, **sin licencia comercial** y sin voces de la Library por API | **Gratis** en el nivel free (Google usa los textos para mejorar sus productos) | 0,5 M caracteres/mes, **exige tarjeta** para crear la cuenta | No hay |
| Pago | Starter 6 USD/mes (30 000 créditos, licencia comercial); Creator 22 USD (121 000) | 3.8 Flash: 9 USD por 1 M de tokens de audio (18 USD desde 2027); 25 tokens por segundo | Precio no legible en la página | 12 USD por 1 M de tokens de audio |
| Licencia | Comercial desde Starter | Google no reclama la salida; uso profesional, mayores de 18 | Sin restricción hallada para la salida | Eres dueño de la salida; **hay que avisar que la voz es IA** |
| Automatización | API (`xi-api-key`) | API REST (`x-goog-api-key`) | REST/SDK con clave y región | API |
| ⚠️ | — | Modelos recientes; documentación cambiante | Tarjeta obligatoria | **La API de voz se apaga el 6-ene-2027** (migran a Realtime) |

**Descarto OpenAI:** su endpoint de voz deja de existir en tres semanas.

### Coste mensual estimado
Supuesto: 30 s ≈ 75 palabras ≈ 450 caracteres, con 4 tomas por video ≈ 1 800 caracteres o 3 000 tokens de audio.

| Videos/mes | ElevenLabs (plan necesario) | Gemini 3.8 Flash (pago) | Azure | OpenAI |
|---|---|---|---|---|
| 12 (≈ 22 k caracteres) | **6 USD** (Starter) | ≈ 0,32 USD (0,65 desde 2027) | Probablemente 0 dentro de F0* | — |
| 20 (≈ 36 k) | **22 USD** (Creator; Starter no alcanza) | ≈ 0,54 USD (1,08) | ≈ 0* | — |
| 30 (≈ 54 k) | **22 USD** (Creator) | ≈ 0,81 USD (1,62) | ≈ 0* | — |

\* No verifiqué si las voces HD o MAI entran en el nivel F0. Gemini también se puede usar gratis, pero en ese nivel
Google aprovecha los textos. Para publicar conviene el nivel de pago, que cuesta céntimos.

## 4. Muestras propuestas (máximo 6, mismo fragmento)
Fragmento: el mismo de la ronda anterior (`revision-previa/voces/fragmento.txt`).

| # | Proveedor | Voz | Cómo se dirige |
|---|---|---|---|
| 1 | ElevenLabs v4 | Voz original femenina con Voice Design: «joven adulta latinoamericana, cálida, suave, conversacional» | Etiquetas de audio + perfil |
| 2 | ElevenLabs v4 | Voz original masculina con Voice Design: ídem | Ídem |
| 3 | Gemini 3.8 Flash TTS | Sulafat (*Warm*) | Perfil de interpretación en lenguaje natural |
| 4 | Gemini 3.8 Flash TTS | Achird (*Friendly*) | Ídem |
| 5 | Gemini 3.8 Flash TTS | Zubenelgenubi (*Casual*) o Vindemiatrix (*Gentle*) | Ídem |
| 6 | Azure (opcional, requiere tarjeta) | es-MX Alejo o Valeria (MAI-Voice) | Estilo SSML |

Las voces de diseño son **originales**: no se clona a nadie. Las muestras 1–5 caben en los niveles gratuitos de
ElevenLabs y Gemini, sin tarjeta.

---

## 5. Muestras generadas (2026-12-13)
Carpeta `revision-previa/voces-nube/`, normalizadas a −16 LUFS. Es el mismo fragmento de ≈ 34 palabras de las rondas
anteriores (`fragmento.txt`).

**No he escuchado ninguna, porque no puedo oír audio.** Las columnas son mediciones; la naturalidad, el acento y la
calidez las valoras tú.

| # | Archivo | Proveedor y modelo | Voz | Duración | Ritmo | Tono (registro) | Pausas medidas |
|---|---|---|---|---|---|---|---|
| 1 | `1-elevenlabs-v4-jessica.wav` | ElevenLabs Eleven v4 | Jessica, predefinida («playful, bright, warm») | 11,1 s | 189 ppm | ≈ 220 Hz (femenina); rango muy amplio, 25 st | 3 (0,37–0,44 s) |
| 2 | `2-elevenlabs-v4-will.wav` | ElevenLabs Eleven v4 | Will, predefinida («relaxed optimist») | 11,0 s | 192 ppm | ≈ 118 Hz (masculina) | 3 (0,34–0,47 s) |
| 3 | `3-gemini-sulafat.wav` | Gemini 3.8 Flash TTS | Sulafat (*Warm*) | 11,2 s | 188 ppm | ≈ 225 Hz (femenina) | 7, más variadas |
| 4 | `4-gemini-achird.wav` | Gemini 3.8 Flash TTS | Achird (*Friendly*) | 10,4 s | 203 ppm | ≈ 156 Hz (masculina clara) | 4 |
| 5 | `5-gemini-vindemiatrix.wav` | Gemini 3.8 Flash TTS | Vindemiatrix (*Gentle*) | 10,4 s | 203 ppm | ≈ 206 Hz (femenina) | 6 |
| 6 | `6-gemini-zubenelgenubi.wav` | Gemini 3.8 Flash TTS | Zubenelgenubi (*Casual*) | 9,7 s | 216 ppm | ≈ 150 Hz (masculina) | 4 |

**Cómo se dirigió:**
- **Gemini:** estilo en `speech_metadata` («warm, soft and friendly; curious and conversational, like a young Latin
  American content creator telling a friend something cool; neutral Latin American Spanish accent»). El texto se lee
  literal.
- **ElevenLabs:** texto plano con `language_code: es`. Las etiquetas de emoción quedan para cuando haya voz elegida.

**Limitaciones (hechos):**
- **ElevenLabs:** la API **no permite crear voces con Voice Design en el plan gratuito** (respuesta 403: «only available
  on a paid plan»). Por eso las muestras usan voces predefinidas, que son **nativas de inglés estadounidense**: pueden
  tener acento extranjero en español. Para probar una voz latinoamericana gratis hay dos vías:
  - diseñar la voz en la web de ElevenLabs (Voice Design figura en el plan gratuito) y pasarme su *voice ID*;
  - elegir una voz de la Voice Library (por API exige plan de pago).

  Para publicar con ElevenLabs hace falta como mínimo Starter (licencia comercial).
- **Gemini:** el nivel gratuito limita a unas 3 peticiones seguidas, pero se reintenta solo. En ese nivel Google puede
  usar los textos enviados para mejorar sus productos; aquí solo se envió el fragmento del guion. Gemini no da marcas
  de tiempo por palabra (nuestro sistema sincroniza por línea). ElevenLabs sí las da (se guardaron por carácter).
- **Consumo:** ElevenLabs ≈ 350 de 10 000 caracteres gratuitos del mes. Gemini, 0 USD (nivel gratuito).

Script reproducible: `node tools/voice/nube/muestras.mjs [el|gemini|todo]`. Lee las claves de `tools/voice/.env` o
`.env.txt` (ignorados por git) sin mostrarlas.
