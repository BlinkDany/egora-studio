# Lenguajes audiovisuales de EGORA Studio — APROBADO con ajustes (D57–D61, 2026-12-13)

> **Ajustes del usuario:** los lenguajes se combinan (no son excluyentes); las reglas de cada lenguaje son
> **recursos**, no obligaciones; el ritmo lo marca la narración; el lavanda no es obligatorio; firma discreta y sin
> cierres largos; las familias visuales (Midnight, Editorial, Neon, Pastel, Cinematic, Product) son exploratorias; la
> infraestructura (Camera2D, kit de interfaz, kit 3D) solo se construye cuando una pieza la necesite.

Fuente: `referencias-2026-12.md`. Los nombres son provisionales y de uso interno. NOVA sigue en pausa (D49) y no es
dependencia de ningún lenguaje.

## 1. Cómo encajan con lo que ya existe
Los **registros** (A corporativo · B historias · C educativo, `docs/marca/registros-creativos.md`) responden al *para
qué* de una pieza. Los **lenguajes** responden al *cómo se ve y se mueve*. Son ejes distintos y se combinan:

| Lenguaje | Registros típicos | Ejemplo |
|---|---|---|
| **EGORA Motion** | C educativo (también B) | Explicado fácil: «¿Qué es una API?» |
| **EGORA Flow** | C, B y promoción; demostraciones conceptuales | «Un mensaje a las 11 p. m. → automatización → cita agendada» |
| **EGORA Play** | B historias y entretenimiento, también C | Objetos cotidianos con cara que viven un problema tecnológico |

No se crea un registro nuevo: se añade el eje «lenguaje» a la ficha de cada pieza (brief y storyboard).

## 2. Definición de cada lenguaje

### EGORA Motion — 2D explicativo
- **Recursos:** ilustración vectorial de línea, tipografía cinética, diagramas vivos, interfaces simplificadas, una
  metáfora por pieza y fondos limpios, claros u oscuros.
- **Recursos habituales (no obligatorios, D58):**
  - un objeto protagonista que persiste y se transforma;
  - cabecera fija con la pregunta;
  - subtítulos karaoke;
  - anotaciones con conector;
  - colores narrativos;
  - ritmo según la narración (como referencia, un cambio cada 1–1,5 s).
- **Cámara:** fija, con reencuadres por escala del objeto.
- **Técnica:** SVG + React en Remotion. **Existe hoy.**

### EGORA Flow — producto e interfaz
- **Recursos:** interfaces animadas (chat, notificaciones, formularios, tablas), simulación de apps, flujos de
  automatización con diagramas de nodos, una cámara virtual 2D que recorre un lienzo grande (pan, zoom y seguimiento) y
  pasos numerados.
- **Reglas:**
  - historia de problema y solución con personas **ficticias**;
  - toda demo lleva la etiqueta «Demostración conceptual»;
  - nunca se presenta como proyecto de un cliente;
  - sin logotipos de terceros salvo revisión de sus normas de marca (se usan íconos genéricos: «mensajería»,
    «calendario», «IA»).
- **Técnica:** SVG/HTML en Remotion. **Faltan** componentes de interfaz y la cámara 2D (ver §4).

### EGORA Play — 3D con humor
- **Recursos:** objetos cotidianos antropomorfizados (ojos y boca simples, sin crear una mascota de marca), escenarios 3D
  sencillos, iluminación creativa y mezcla con interfaz 2D.
- **Reglas:**
  - personajes por pieza, simples y desechables;
  - no son mascota ni NOVA;
  - D52 exige autorización expresa para cada personaje nuevo.
- **Técnica:** Three.js en Remotion y Blender para modelar. **Existe la base** (luces, materiales, cámara, posproceso y
  set). Falta un kit de «objeto con cara» reutilizable.

## 3. Sistema de color narrativo (propuesta)
Tres capas. La identidad se reconoce en la capa 1, aunque cada video se vea distinto:

| Capa | Qué incluye | Reglas |
|---|---|---|
| **1 · Marca (fija)** | Logotipo oficial y sus colores (carbón, lavanda, plata, blanco), Sora y Montserrat, firma o cierre | El logotipo no se modifica ni se recolorea. Firma discreta. El lavanda es opcional (D59) |
| **2 · Narrativa (significado)** | Información, éxito, advertencia, error (en oscuro: #6FA8FF, #4FD18B, #F5C451, #FF6B6B; en claro: #2F6FE0, #1F8F5C, #B7791F, #D63B45) | Solo con significado: el rojo **solo** para errores o problemas, el verde **solo** para lo resuelto. Nunca como decoración |
| **3 · Tema (libre)** | Fondo claro u oscuro y paleta del tema (comida, finanzas, salud…), incluidos los colores creativos (durazno, salvia, lavanda suave, crema) | Se elige por pieza o por serie y se registra en su ficha. Se vigila el contraste del texto (≥ 4,5:1 en subtítulos) |

Implementación: ya existe. `studio/src/theme/series.tsx` define las paletas por función y los colores narrativos
(`narrative`, roles `info` / `success` / `warning` / `error`). Las escenas los piden con `usePalette()`. Una paleta nueva es
un objeto de datos, no una composición nueva.

## 4. Auditoría de infraestructura

| Capacidad | Estado | Reutilizable para | Brecha |
|---|---|---|---|
| Remotion 4.0.549 + React 19 + Zod | ✔ | Todo | — |
| Línea de tiempo guiada por la narración (`calculateMetadata`, manifiesto de voz) | ✔ | Todos los lenguajes | — |
| SVG en código (ilustraciones de EF01, geometría, `@remotion/paths`) | ✔ | Motion y Flow | Una librería de íconos genéricos propia (≈ 20 íconos) |
| Tipografía cinética (`KineticHeadline`, `HookScene`) | ✔ | Motion y Play | Extraer `KWord` de EF01 a `components/typography` |
| Subtítulos (`Captions`: pastilla y karaoke, palabra activa, sin palabras huérfanas) | ✔ | Todos | Exportar `.srt` (pendiente) y opción «arriba» |
| Paletas por serie y colores narrativos | ✔ | Todos | — |
| Transiciones (`src/transitions`, `@remotion/transitions`) | ✔ básico | Todos | Para Flow, la transición es la cámara (ver abajo) |
| **Cámara virtual 2D** (pan, zoom, seguimiento de un elemento en un lienzo grande) | ✘ | Flow (esencial) y Motion | **Falta**: componente `Camera2D` con fotogramas clave y suavizado (≈ 1 día) |
| **Kit de interfaz** (ventana o navegador, chat con burbujas y nota de voz, notificación, nodo y conector, chip de paso, tarjeta de dato con contador) | Parcial (`ConceptDevice`, `Phone`/`AppCard` de EF01) | Flow y Motion | **Falta**: 6–8 componentes (≈ 2–3 días) |
| Three.js (`@remotion/three`, `three/`: luces, materiales, cámara, posproceso, ciclorama, personaje articulado) | ✔ | Play | Kit «objeto con cara» (ojos, párpados y boca como capas, expresiones básicas) |
| Blender 5.3 automatizado (`tools/blender`) | ✔ | Play (modelado) | — |
| Audio: `SoundLayer` (música + SFX + ducking), 14 SFX propios | ✔ | Todos | Mezcla final a ≈ −14/−13 LUFS con verificación en `verify` |
| Narración desacoplada del proveedor (`tools/voice`, manifiesto) | ✔ (Kokoro descartado) | Todos | **Proveedor de calidad** (ElevenLabs o Gemini) y perfil por serie |
| Skills creativas (11) | ✔ | — | Ajustes menores (§6) |

**No hacen falta dependencias nuevas** para Motion ni Flow. Play usa lo instalado.

## 5. Plan de producción incremental (prioridad: publicar)
| Paso | Entregable | Bloqueo |
|---|---|---|
| 1 | **EF01 «¿Qué es una API?» (Motion)**: elegir propuesta visual (MA, MB o MC) y voz → resincronizar las escenas 3–7 con la voz definitiva → música → render completo → QC → copy | Elección de paleta, claves de ElevenLabs/Gemini y pista musical |
| 2 | Extraer a componentes lo reutilizable de EF01 (`KWord`, cabecera de serie, colores narrativos) | — (≈ medio día, solo lo usado) |
| 3 | **Primer Flow**: demo conceptual corta (≈ 20 s) de un problema y solución de automatización, construyendo **solo** `Camera2D` + 4 componentes de interfaz | Aprobación del guion |
| 4 | Segundo Motion (otra pregunta de la serie) reutilizando todo | — |
| 5 | **Primer Play**: prueba de 8–10 s con 1–2 objetos con cara (sin mascota), con autorización expresa de esos personajes | Autorización D52 |

Cada paso termina en un video publicable; la infraestructura nueva solo se construye dentro de una pieza real.

## 6. Cambios propuestos a las skills (mínimos; no se crean skills nuevas)
| Skill | Cambio |
|---|---|
| `art-director` | Añadir el eje «lenguaje» (Motion / Flow / Play) y las tres capas de color, con enlace a este documento |
| `motion-designer` | Reglas de ritmo (cambio cada 0,7–1,5 s), hilo visual continuo, cámara 2D en Flow |
| `content-strategist` / `script-writer` | Indicar el lenguaje en el brief; en Flow, personas ficticias + etiqueta «Demostración conceptual» |
| `brand-guardian` | Nuevas comprobaciones: color narrativo usado con significado, sin logotipos de terceros sin revisar, demos etiquetadas, contraste de subtítulos |
| `video-exporter` | Verificar sonoridad (≈ −14/−13 LUFS, pico ≤ −1 dBTP) y exportar `.srt` |
| `registros-creativos.md` | Una nota que enlace los lenguajes (sin reescribir los registros) |

Estos cambios se aplican solo tras aprobar esta propuesta.
