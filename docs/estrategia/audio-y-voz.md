# Audio y voz — alternativas con licencia comercial

> Investigación del 2026-12-09. **Propuesta, sin contrataciones ni gastos** (D21).
> ✔ verificado en la página oficial · ~ fuente secundaria (página oficial inaccesible) · ✘ no verificado.
> Antes de pagar cualquier servicio, reconfirmar precios y licencias en las páginas vigentes.

## Música
| Opción | Costo | Uso comercial en redes | Atribución | Riesgo de reclamos (Content ID) | Nota |
|---|---|---|---|---|---|
| Pixabay Music | Gratis | Sí ✔ (no revender el audio suelto) | No ✔ | **Medio**: algunas pistas registradas en Content ID ~ | Calidad variable; guardar URL y certificado si lo hay |
| Mixkit | Gratis | Sí ~ | No ~ | Bajo–medio ✘ | Catálogo pequeño |
| Uppbeat | Gratis limitado; ≈ $7/mes ~ | Sí ~ | Gratis: sí · Pago: no ~ | Bajo con canal habilitado ~ | Cobertura «marca propia» no verificada |
| **Epidemic Sound Business** | ≈ $30/mes (anual) ~ | **Sí, para la promoción de la propia empresa** ✔ (Personal/Creator no) | No | Muy bajo ✔ | Incluye música y SFX; requisito facturación < 10 M ✔ |
| Artlist | ≈ $10–17/mes (anual) ~ | Social: canales propios; Pro para más ~ | No | Bajo ~ | |
| YouTube Audio Library | Gratis | Dudoso fuera de YouTube ✘ | Según pista | — | **No recomendado** |

## Efectos de sonido
| Opción | Costo | Uso comercial | Atribución | Nota |
|---|---|---|---|---|
| Freesound | Gratis | CC0 y CC-BY sí; CC-BY-NC no ✔ | CC0 no; CC-BY sí ✔ | **Usar solo CC0** |
| Pixabay SFX | Gratis | Sí ✔ | No ✔ | Buenos cómicos y de interfaz |
| Mixkit SFX | Gratis | Sí ~ | No ~ | Poca variedad |
| Zapsplat | Gratis MP3 / ≈ £5/mes ~ | Sí ~ | Gratis: sí ~ | Muchísimos cómicos |
| Sonniss GDC | Gratis | Regalías libres ✔ | No ✔ | Estilo cinematográfico; cobertura para reels interpretativa ✘ |

## Voz en off (español latinoamericano)
| Opción | Gratis | Pago mínimo | Comercial en gratis | Voces | API Node | Nota |
|---|---|---|---|---|---|---|
| **Azure AI Speech** | 0,5 M caracteres/mes ✔ | Por uso (tarifa ✘) | Sí ~ | **es-EC Andrea / Luis** ✔ (acento ecuatoriano), es-MX HD con estilos ✔, es-CO, es-PE… | Sí | Única con voces de Ecuador |
| Google Cloud TTS | Chirp 3 HD 1 M/mes ~ | $30/1 M ~ | Sí ~ | es-US Chirp3-HD ✔ | Sí | Requiere activar facturación |
| Amazon Polly | Neural 1 M/mes (12 meses) ✔ | $16/1 M ✔ | Sí ~ | es-MX, es-US ~ | Sí | Menos natural |
| **ElevenLabs** | Sin uso comercial ✔ | **Starter $6/mes** ✔ | No ✔ | Acentos latinos ~ | Sí | La más expresiva; lo generado en plan de pago conserva licencia ✔ |
| OpenAI TTS | — | ~$0,015/min ~ | — | Optimizada para inglés ✔ | Sí | Exige avisar que es IA; modelos se retiran 2027-01-06 ✔ → no recomendado |
| Kokoro-82M (local) | Gratis | — | Apache-2.0 ✔ | 3 voces en español, acento no confirmado | CLI | Experimental |
| Piper / XTTS-v2 / F5-TTS (local) | Gratis | — | Ambigua / **no comercial** ✔ | — | — | Descartados |

## Etiquetado de voz IA
Instagram/Meta pide la etiqueta «Información de IA» para audio realista generado ✔; TikTok exige etiquetar contenido
IA realista ~. **Regla propuesta:** siempre que haya voz sintética, activar la etiqueta de la plataforma y añadir
«Voz generada con IA» en el copy.

## Recomendación
**(a) Arranque sin costo:** música Pixabay Music (evitando pistas con Content ID) o Mixkit · SFX Freesound **CC0** +
Pixabay SFX · voz **Azure (nivel gratuito)** con `es-EC-AndreaNeural`/`LuisNeural` o `es-MX` HD. Cada archivo
se registra en `docs/licencias.md` (URL, autor, licencia, fecha).

**(b) Bajo costo recomendado (≈ $36/mes, requiere autorización):** **Epidemic Sound Business** (música + SFX,
cubre la promoción de la propia empresa, sin reclamos) + **ElevenLabs Starter** para voces expresivas; Azure como
respaldo gratuito y acento ecuatoriano.

**Integración técnica:** los archivos se colocan en `studio/public/audio/` y se usan con `SoundLayer`; la voz se genera
con un script local (`npm run voice`, por construir) que guarda el MP3 y su registro de licencia — sin depender de la API
durante el render.
