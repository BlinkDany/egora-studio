# Música — Explicado fácil 01

**Pista final (2026-12-15):** `studio/public/audio/music/curioso-ef01.wav`, propia, sintetizada con
`npm run music -- curioso-ef01 --seconds 34.8 --end 30.68`. Fa mayor, 101,7 BPM; el acorde final cae en la firma.
Se eligió una pista propia porque las candidatas de Pixabay exigían descarga manual. Siguen como alternativa:

## Alternativas: tres propuestas (Explicado fácil 01)

**Estado:** propuesta. No he escuchado las pistas: se eligieron por descripción, etiquetas, duración y licencia.
La elección es por oído. Pixabay bloquea la descarga automática (Cloudflare), así que la pista elegida se descarga
a mano en `studio/public/audio/music/` y se registra en `docs/licencias.md`.

| # | Pista (buscar en pixabay.com/music) | Autor | Duración | Carácter | Content ID |
|---|---|---|---|---|---|
| 1 | **Curious Circuits** (recomendada) | Sonican | 1:38 | Electrónica juguetona, curiosa y moderna. Encaja con el humor sutil y no suena a anuncio corporativo | Registrada |
| 2 | **90s Y2K Electronic Arcade** | Musinova | 1:43 | Breakbeat enérgico de aire retro. La más dinámica; hay que vigilar que no tape la voz | Sin marca de registro |
| 3 | **The Future Is Near** | moodmode-studio | 2:22 | Electrónica con aire de trap futurista. La más «tech»; algo más seria | Registrada |

Descartadas: *Optimistic Electronic – Air Light* (etiquetada corporativa), *Light House* (no consta como instrumental)
y *Quirky Electronic Playful Loop* (0:55; útil como reserva de la 1).

## Licencia (hechos, términos de Pixabay actualizados el 20-oct-2026)
- Se permite usar, copiar y adaptar el contenido **con fines comerciales o no comerciales**, sin atribución.
- Está prohibido redistribuirlo «tal cual» (standalone). Un video que combina la pista con otros medios es una obra
  nueva y no cuenta como standalone.
- Los términos **no mencionan redes sociales ni Content ID**. Hay un aviso general: en un uso comercial, el usuario
  debe valorar si necesita permisos de terceros (personas, marcas, etc.). Es una advertencia, no una prohibición.
- Content ID «registrada» significa que la plataforma puede detectar la pista y reclamarla; Pixabay entrega un
  certificado para levantar el reclamo. Afecta sobre todo a YouTube. En Instagram o TikTok no hay garantía en ningún
  sentido. Una pista sin registro (la 2) reduce ese riesgo.
- Prohibido el uso en contexto político; no aplica.

## Mezcla (ya implementada)
`SoundLayer` con `duck`: la música baja al 35 % mientras hay voz, con rampas de 6 frames de bajada y 12 de subida.
Volumen base 0,55. La sonoridad se ajusta en el render final; la meta propuesta es ≈ −14 LUFS integrados con pico
≤ −1 dBTP. La previsualización sin música mide −16,5 LUFS y −1,5 dBTP.
