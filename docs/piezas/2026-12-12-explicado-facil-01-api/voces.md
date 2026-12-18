# Narración — comparativa de voces (segunda ronda)

Kokoro `ef_dora` y `em_alex` quedaron rechazadas (D56). Se busca una voz suave, cálida, natural y conversacional.

**Fragmento común** (unos 10 s, en `revision-previa/voces/fragmento.txt`): «Tú estás en la mesa. La cocina tiene lo
que quieres, pero no puedes entrar. El mesero lleva tu pedido y te trae la respuesta. Pero solo puedes pedir lo que
está en la carta.»

Las cuatro muestras están normalizadas a −16 LUFS para compararlas al mismo volumen. **No he escuchado ninguna, porque
no puedo oír audio.** La valoración de naturalidad es tuya.

| # | Archivo | Motor | Voz | Duración | ¿Se puede usar en producción? |
|---|---|---|---|---|---|
| 1 | `1-chatterbox-latam-voz-integrada.wav` | Chatterbox Multilingual, finetune español latinoamericano (local, gratis) | Voz integrada del modelo | 8,4 s | Sí: la voz viene con el modelo (MIT). Ojo: dura menos que las otras; revisa que no se haya saltado palabras |
| 2 | `2-chatterbox-latam-ref-es_mx_f1.wav` | Ídem | Clonada de la muestra femenina mexicana de la demo oficial | 10,5 s | **No, de momento:** no consta la licencia de esa muestra. Sirve para evaluar el motor |
| 3 | `3-chatterbox-latam-ref-es_m1.wav` | Ídem | Clonada de la muestra masculina de la demo oficial | 10,3 s | **No, de momento:** ídem |
| 4 | `4-kokoro-ef_dora.wav` | Kokoro (local) | ef_dora a 0,95× | 10,2 s | Solo como referencia de lo rechazado |

Ajustes de Chatterbox: expresividad 0,45 (calmada), cfg 0,4 (ritmo pausado), temperatura 0,75, semilla fija 7.
Se pueden afinar por línea.

## Si Chatterbox convence: de dónde sale la voz definitiva
Chatterbox imita el timbre de una grabación de referencia de unos 10 s. Para producción hay dos caminos legales:
1. **La voz integrada** (muestra 1), sin trámites.
2. **Una grabación propia de referencia**: 10–20 s de alguien que dé su consentimiento por escrito (tú u otra
   persona), en un lugar silencioso y con el tono que buscas. El modelo la usa como timbre y la narración completa se
   genera en local, gratis y reproducible. Ese consentimiento quedaría registrado en `docs/licencias.md`.

Hechos del motor: el código y los pesos son MIT. El finetune latinoamericano de ResembleAI (modelo `t3_es_mx_latam`,
2,14 GB) tiene el SHA-256 verificado contra su ficha. Resemble declara el proyecto **retirado y sin mantenimiento
desde agosto de 2026**: funciona, pero no habrá mejoras. Cada audio lleva una marca de agua inaudible (Perth). En CPU
tarda alrededor de 1 min por cada 10 s de audio.

## Proveedores en la nube: verificado, sin cuentas creadas
Fuentes: páginas oficiales de precios, consultadas el 2026-12-12. Un video de esta serie son unos 500 caracteres.

| Proveedor | Nivel gratuito | Uso comercial | Plan de pago más barato | Automatización | Para probarlo hace falta |
|---|---|---|---|---|---|
| **ElevenLabs** | 10 000 créditos/mes | La licencia comercial aparece desde Starter. Que el plan gratuito no la incluya es deducción de la tabla de precios | Starter 6 USD/mes (5 USD con pago anual; promoción de 1 USD el primer mes hasta el 15-dic) | API (1 crédito por carácter) | Crear cuenta. Las muestras de evaluación sí podrían salir del plan gratuito |
| **Azure AI Speech** | 0,5 M caracteres/mes de voz neural (nivel F0) | La página de precios no lo dice | No legible en la página | SDK/REST (no verificado en la página) | Cuenta de Azure (no verifiqué si pide tarjeta) |
| **Amazon Polly** | Voces generativas: 100 000 caracteres/mes durante 12 meses | No consta en la página | 30 USD por 1 M de caracteres (generativas) | API | Cuenta de AWS |
| **OpenAI gpt-4o-mini-tts** | No hay | No consta en la página | ≈ 12 USD por 1 M de tokens de audio | API | Cuenta con pago |
| **Google Cloud TTS** | No se pudo leer la página | — | — | — | — |

No verifiqué los nombres de las voces latinoamericanas de ningún proveedor en la nube: las páginas de precios no los
listan.

## Recomendación (propuesta)
1. Escucha primero las muestras 1–3. Si el motor te convence, la opción gratuita y reproducible es Chatterbox con la
   voz integrada o con una grabación propia de referencia.
2. Si no te convence, la siguiente prueba con mejor relación calidad/esfuerzo es **ElevenLabs** (es la que tiene más
   fama de naturalidad conversacional). Generar el mismo fragmento con 3–4 voces latinoamericanas cabe en el nivel
   gratuito, pero **requiere crear una cuenta (tu autorización)**. Para publicar haría falta como mínimo el plan
   Starter (pago, también con autorización).
3. Azure queda como alternativa si buscas costo cero en producción con cuenta.
