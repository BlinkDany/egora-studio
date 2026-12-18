# EGORA Studio

Herramienta interna de **EGORA Technologies** (Cuenca, Ecuador) para producir videos para redes sociales con
**Claude Code** y **Remotion**: estrategia, guion, animación, narración con IA, música, render y copy.

> Uso interno. No es un producto ni un servicio comercial de EGORA. Repositorio privado.

Primera pieza producida: **Explicado fácil 01 — «¿Qué es una API?»** (Reel 1080×1920, 34,7 s).

---

## Contenido
1. [Cómo funciona](#cómo-funciona)
2. [Requisitos](#requisitos)
3. [Instalación](#instalación)
4. [Producir un video con Claude Code](#producir-un-video-con-claude-code)
5. [Skills disponibles](#skills-disponibles)
6. [Comandos de EGORA Studio](#comandos-de-egora-studio)
7. [Narración (voz con IA)](#narración-voz-con-ia)
8. [Música y efectos de sonido](#música-y-efectos-de-sonido)
9. [Render, sonoridad y verificación](#render-sonoridad-y-verificación)
10. [Estructura del repositorio](#estructura-del-repositorio)
11. [Reglas de marca y de trabajo](#reglas-de-marca-y-de-trabajo)
12. [Licencias](#licencias)
13. [Solución de problemas](#solución-de-problemas)

---

## Cómo funciona

El repositorio combina tres cosas:

| Parte | Qué es | Dónde |
|---|---|---|
| **Skills de Claude Code** | Instrucciones especializadas (estratega, guionista, director de arte, motion designer, implementador, guardián de marca, exportador, copywriter…) | `.claude/skills/` |
| **EGORA Studio** | Proyecto Remotion (React + TypeScript + Zod) que convierte cada pieza en video de forma determinista | `studio/` |
| **Documentación** | Identidad de marca, decisiones oficiales, estrategia y una carpeta por pieza | `EGORA/`, `docs/` |

El flujo de una pieza lo coordina la skill **`content-producer`**:

```
content-strategist → script-writer → art-director → motion-designer
        → ⛔ aprobación 1 (tú)
video-creator → brand-guardian
        → ⛔ aprobación 2 (tú)
video-exporter → social-copywriter
```

Claude se detiene en las dos aprobaciones. Nada se publica automáticamente: **tú publicas a mano**.

---

## Requisitos

| Herramienta | Versión probada | Para qué |
|---|---|---|
| [Claude Code](https://claude.com/claude-code) | actual | Usar las skills |
| Node.js | 22.x | Remotion y scripts |
| npm | el que trae Node | Dependencias |
| Git | 2.x | Control de versiones |
| Clave de **Gemini API** (nivel gratuito) | — | Narración con IA (opcional, solo si la pieza lleva voz) |
| Blender 5.3 | opcional | Solo para la voz local Kokoro y la automatización 3D |

Remotion 4.0.549, React 19.3.1, TypeScript 5.9.3, Zod 4.6.7 y Three.js 0.187 se instalan con `npm install`.
Remotion incluye su propio Chrome headless y su propio ffmpeg: no hace falta instalarlos.

---

## Instalación

```bash
git clone git@github.com:BlinkDany/egora-studio.git
cd egora-studio/studio
npm install
npm run sync:brand      # copia el kit de marca oficial (EGORA/) a public/brand y genera el logotipo en código
npm run lint            # comprueba que todo compila (eslint + tsc)
npm run dev             # abre Remotion Studio en el navegador
```

### Claves de API (solo para narración)

Crea el archivo `studio/tools/voice/.env.txt` (también vale `.env`) con:

```
GEMINI_API_KEY=tu_clave_de_google_ai_studio
ELEVENLABS_API_KEY=tu_clave_de_elevenlabs   # opcional, solo para comparar voces
```

- La clave de Gemini se crea gratis en [Google AI Studio](https://aistudio.google.com/apikey), sin activar facturación.
- Estos archivos están en `.gitignore`: **nunca** se suben al repositorio. Los scripts no imprimen las claves.

---

## Producir un video con Claude Code

1. Abre Claude Code en la **raíz** del repositorio (no dentro de `studio/`), para que cargue `CLAUDE.md` y las skills.
2. Pide la pieza con una sola instrucción, por ejemplo:

   ```
   Haz un Explicado fácil sobre qué es la nube
   ```
   ```
   Produce un reel corto que explique qué es un dashboard para un negocio
   ```
   ```
   Retoma la pieza explicado-facil-02
   ```

3. Claude crea `docs/piezas/<fecha>-<nombre>/` con `brief.md`, `guion.md`, `storyboard.md` y `estado.md`, y te
   presenta la propuesta. **Aprobación 1:** revisa y aprueba o pide cambios.
4. Claude implementa la composición en `studio/src/compositions/<Pieza>/`, genera la narración, renderiza fotogramas de
   revisión y pasa la revisión de marca. **Aprobación 2:** revisa los fotogramas o la previsualización.
5. Claude renderiza el MP4, lo verifica con ffprobe y mide la sonoridad. También prepara la portada, el `.srt` y
   `copy.md` con los textos para Instagram y TikTok.
6. Publicas tú, a mano, activando la etiqueta de **contenido generado con IA** si lleva voz sintética.

También puedes invocar cualquier skill por separado, por ejemplo: «revisa si este video está en marca»
(`brand-guardian`), «escribe el copy de esta pieza» (`social-copywriter`) o «renderiza ExplicadoFacil01»
(`video-exporter`).

### Para ver o retocar una pieza a mano
```bash
cd studio
npm run dev                                   # Remotion Studio: elige la composición en la barra lateral
npm run stills -- ExplicadoFacil01 0,300,600  # fotogramas de revisión en renders/review/
npm run render -- ExplicadoFacil01 --loudnorm -13.5
```

---

## Skills disponibles

Skills de EGORA en `.claude/skills/`:

| Skill | Cuándo se usa |
|---|---|
| `content-producer` | **Punto de entrada.** Coordina toda la producción de una pieza desde una sola instrucción |
| `content-strategist` | Brief: registro creativo, objetivo, audiencia, gancho, formato y CTA; ideas y calendarios |
| `script-writer` | Guion en español de Ecuador y storyboard temporizado |
| `art-director` | Dirección artística según el registro (corporativo, historias o educativo) |
| `motion-designer` | Coreografía de movimiento: tiempos, curvas, transiciones |
| `video-creator` | Implementa la pieza en Remotion reutilizando componentes y tokens |
| `brand-guardian` | Valida colores, logotipo, tipografía, contraste, zonas seguras, tono y afirmaciones |
| `video-exporter` | Render, verificación técnica, sonoridad y entrega del MP4 |
| `social-copywriter` | Caption, CTA, hashtags y texto alternativo |
| `asset-integrator` | Incorpora recursos externos (audio, ilustraciones, modelos 3D) verificando su licencia |
| `character-designer` | Canon y modelado de personajes. **En pausa:** el material de personajes no está en este repositorio |
| `character-animator` | Actuación de personajes. **En pausa**, igual que la anterior |

Skills oficiales de Remotion (`remotion-best-practices` y relacionadas) en `studio/.claude/skills/`; se cargan
cuando Claude trabaja dentro de `studio/`.

### Registros creativos y lenguajes
- **Registros** (`docs/marca/registros-creativos.md`): **A** corporativo · **B** historias con humor · **C** educativo.
- **Lenguajes audiovisuales** (`docs/estrategia/lenguajes-egora.md`, nombres internos provisionales):
  **EGORA Motion** (2D explicativo), **EGORA Flow** (interfaces y demos conceptuales), **EGORA Play** (3D con objetos
  cotidianos). Se pueden combinar.
- Serie activa: **Explicado fácil** (`docs/estrategia/serie-explicado-facil.md`), un concepto técnico por episodio
  con una analogía cotidiana.

---

## Comandos de EGORA Studio

Todos se ejecutan desde `studio/`:

| Acción | Comando |
|---|---|
| Vista previa (Remotion Studio) | `npm run dev` |
| Lint + typecheck | `npm run lint` |
| Sincronizar kit de marca | `npm run sync:brand` |
| Fotogramas de revisión | `npm run stills -- <Id> 0,90,180 [--safe]` |
| Render + verificación | `npm run render -- <Id> [--version v2] [--loudnorm -13.5]` |
| Verificar un MP4 | `npm run verify -- <archivo> --width 1080 --height 1920 --fps 30 --duration 20` |
| Narración | `npm run voice -- <Pieza> --provider gemini --voice Achird --out-name narracion` |
| Música propia | `npm run music -- <nombre> --seconds 35 --end 30.5` |
| Efectos de sonido propios | `npm run sfx` |
| Imagen fija (portada) | `npx remotion still <IdPortada> renders/<Id>/portada.png` |
| Revisar un modelo GLB | `node scripts/inspect-model.mjs <archivo.glb>` |
| Script de Blender sin interfaz | `npm run blender -- tools/blender/<script>.py -- <args>` |

Composiciones registradas en `studio/src/Root.tsx`:

| Id | Qué es |
|---|---|
| `ExplicadoFacil01` | Episodio «¿Qué es una API?» (duración calculada desde la narración) |
| `ExplicadoFacil01Portada` | Portada del episodio (imagen fija 1080×1920) |
| `BrandFilm001` | Referencia del registro A (corporativo), 20 s |
| `ComponentLab`, `BrandCheck`, `Pilot001Looks`, `Diorama3DTest`, `RiggedCharacterTest` | Laboratorio y pruebas técnicas |

---

## Narración (voz con IA)

La narración está **desacoplada** del video: las composiciones solo leen un manifiesto JSON. Cambiar de voz o de
proveedor no toca la animación.

1. El guion vive en `studio/src/compositions/<Pieza>/narracion.guion.json`:

   ```json
   {
     "lang": "es-419",
     "inicio": 0.12,
     "lines": [
       { "id": "gancho", "text": "Si alguna vez pediste comida…", "pausa": 0.65 },
       { "id": "restaurante", "text": "Tú estás en la mesa…", "pausa": 0.35 }
     ]
   }
   ```
   Cada línea es una escena; `pausa` son los segundos de silencio tras la línea.

2. Genera la narración:
   ```bash
   npm run voice -- ExplicadoFacil01 --provider gemini --voice Achird --out-name narracion
   ```
   Salida: `public/voice/<Pieza>/narracion.wav` y `narracion.json`. El JSON incluye el inicio y el fin reales de
   cada línea, los tiempos por palabra y la licencia.

3. La composición calcula su duración y los tiempos de cada escena a partir de ese manifiesto, y los subtítulos se
   sincronizan solos.

| Proveedor | Estado | Notas |
|---|---|---|
| `gemini` | ✔ Voz oficial de la serie | Modelo `gemini-3.8-flash-tts`, voz **Achird**, estilo de creador de contenido. Nivel gratuito: **10 peticiones al día** (una por línea). Se reinicia a medianoche, hora del Pacífico (≈ 03:00 en Ecuador) |
| `kokoro` | Implementado, descartado para la serie | Local y gratuito; requiere `node tools/voice/setup.mjs` y Blender |

- Las líneas generadas se guardan en `tools/voice/.cache/lineas/` y no se vuelven a pedir. Con `--fresh` se regeneran
  todas. Para rehacer una sola línea, borra su `.wav` de la caché.
- Los tiempos por palabra se anclan a las pausas reales de la voz; dentro de cada frase se reparten por sílabas.
- Más detalle: `studio/tools/voice/README.md` y `docs/estrategia/audio-y-voz.md`.

---

## Música y efectos de sonido

Todo el audio de fondo es **propio**, generado por síntesis determinista en el repositorio. No usa muestras de
terceros y tiene licencia de uso comercial propia.

- **Música:** `npm run music -- curioso-ef01 --seconds 34.8 --end 30.68`
  - Electrónica ligera, deja libre la banda de la voz (1–4 kHz).
  - `--end` ajusta el tempo para que el acorde final caiga en un instante concreto, por ejemplo la firma.
- **Efectos:** `npm run sfx` genera 14 efectos en `public/audio/sfx/` (pop, whoosh, swish, golpe, campana, moneda…).
- **Catálogo:** todo recurso de audio se registra con su licencia en `studio/src/audio/catalog.ts` y en
  `docs/licencias.md` **antes** de usarse.
- **Mezcla:** `SoundLayer` baja la música automáticamente cuando habla la voz (*ducking*).

---

## Render, sonoridad y verificación

```bash
npm run render -- ExplicadoFacil01 --loudnorm -13.5
```

- Salida: `studio/renders/<Id>/<Id>-<AAAA-MM-DD>-<versión>.mp4`. Los renders **no** se versionan.
- `--loudnorm -13.5` normaliza el audio (EBU R128) a ≈ −14 LUFS con pico real ≤ −1 dBTP, el nivel habitual de
  Instagram y TikTok. El video se copia sin recodificar.
- El script verifica automáticamente con ffprobe el códec H.264, la resolución, los fps, la duración, el formato de
  píxel y el audio.
- Formatos de trabajo: reels e historias **1080×1920 (9:16)**, posts **1080×1350 (4:5)**, **30 fps**.

---

## Estructura del repositorio

```
.claude/skills/        skills de EGORA para Claude Code
CLAUDE.md              reglas del workspace (lo lee Claude Code)
EGORA/                 ORIGINALES de marca: contexto, manual y kit del logotipo (solo lectura)
docs/
  marca/               decisiones.md (oficial), registros-creativos.md, hallazgos-v1.md
  estrategia/          series, lenguajes audiovisuales, audio y voz, arquitectura 3D
  piezas/              una carpeta por pieza: brief, guion, storyboard, estado, revisión, copy
  licencias.md         licencias de software, fuentes, audio y voces con IA
studio/                EGORA Studio (Remotion)
  src/
    theme/             tokens de marca, paletas de serie (series.tsx), tipografías
    brand/             logotipo oficial en código (generado por sync:brand)
    components/        fondos, geometría, tipografía, subtítulos, CTA, audio, guías
    animations/        primitivas de animación
    transitions/       transiciones
    compositions/      piezas (ExplicadoFacil01, BrandFilm001) y Lab/ de pruebas
    three/             infraestructura 3D (Three.js)
    audio/             catálogo de audio con licencias
    Root.tsx           registro de composiciones
  public/              fuentes, audio, voz y copia del kit de marca
  scripts/             render, stills, verificación, música, SFX, sincronización de marca
  tools/voice/         generación de narración (Gemini, Kokoro)
  tools/blender/       automatización de Blender
```

---

## Reglas de marca y de trabajo

Resumen de `CLAUDE.md` y `EGORA/CLAUDE.md` (las fuentes completas mandan):

- **Prioridad de fuentes:** primero `docs/marca/decisiones.md`, luego `EGORA/CLAUDE.md` y el manual de marca.
- **Paleta corporativa fija:** carbón `#111216`, lavanda `#8585D9`, plata `#C5C7CE`, blanco `#FFFFFF`. Es la única
  del logotipo y de los cierres. Las series pueden tener paletas secundarias (`studio/src/theme/series.tsx`).
- **Tipografías:** Sora (principal) y Montserrat, locales y con licencia OFL.
- **Logotipo:** solo los archivos oficiales de `EGORA/`; nunca se redibuja ni se deforma.
- **Afirmaciones:** sin clientes, testimonios, métricas, proyectos ni precios inventados. EGORA es una empresa de
  software, no una agencia de marketing.
- **Contacto autorizado:** 099 007 2653 · wa.me/593990072653 · @egora.tech.
- **Proceso:** dos aprobaciones humanas por pieza; nada se publica automáticamente; sin gastos ni servicios de pago
  sin autorización.
- **Personajes:** NOVA está en pausa y su material no forma parte de este repositorio. No se crean personajes nuevos
  sin autorización expresa.

---

## Licencias

Detalle completo en [`docs/licencias.md`](docs/licencias.md).

| Recurso | Licencia |
|---|---|
| Remotion | Licencia gratuita de Remotion (individuos y empresas pequeñas). Revisar si crece el equipo |
| Sora, Montserrat | SIL Open Font License 1.1 |
| Música y SFX | Propios (EGORA Technologies) |
| Narración Gemini TTS | Google no reclama la propiedad del audio; uso profesional o empresarial. En el nivel gratuito Google puede usar el texto enviado para mejorar sus productos: **nunca enviar datos personales ni confidenciales** |
| Kit de marca (`EGORA/`) | Propiedad de EGORA Technologies, provisional |
| Skills oficiales de Remotion | github.com/remotion-dev/skills |

---

## Solución de problemas

| Problema | Solución |
|---|---|
| `Gemini 429` / «limit: 10 requests per day» | Se agotó el cupo gratuito diario. Espera al reinicio (≈ 03:00 en Ecuador). Las líneas ya generadas quedan en caché |
| `Falta GEMINI_API_KEY en tools/voice/.env` | Crea `studio/tools/voice/.env.txt` con la clave (ver [Instalación](#instalación)) |
| No aparece el logotipo | Ejecuta `npm run sync:brand` (también corre antes de `dev`, `stills` y `render`) |
| `Host key verification failed` al clonar | Ejecuta `ssh -T git@github.com` y acepta la huella oficial de GitHub |
| El render suena bajo o satura | Usa `--loudnorm -13.5` en `npm run render` |
| La duración del video no cambia tras editar el guion | Regenera la narración con `npm run voice`: la duración sale del manifiesto |
