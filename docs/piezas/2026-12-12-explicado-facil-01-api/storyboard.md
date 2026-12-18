# Storyboard y propuesta de producción — Explicado fácil 01

Fotogramas representativos: `fotogramas/`. Son fotogramas reales de la composición `ExplicadoFacil01`, sin voz ni sonido
todavía; los subtítulos usan tiempos estimados.

| Beat | Fotograma | Plano | Lo que se ve |
|---|---|---|---|
| Gancho | `1-gancho-f0080.jpg` | Celular centrado, rótulo «API» arriba | Tarjetas cotidianas + golpe visual |
| Restaurante | `2-restaurante-f0250.jpg` | Diorama en corte lateral | La flecha intenta entrar a la cocina (gag) |
| Mesero | `3-mesero-f0360.jpg` | Mismo plano, acción en la ventanilla | La bandeja con la comanda cruza a la cocina |
| Equivalencias | `4-equivalencias-f0600.jpg` | App ↔ servidor | «API = el mesero» sobre la línea |
| Firma | `5-firma-f0860.jpg` | Fondo carbón | Serie + logotipo oficial + @egora.tech |

## Dirección artística
**Registro:** C · **Estilo:** diagrama vivo sobre editorial claro (`art-director/references/lenguaje-visual-redes.md`).
- **Paleta:** fondo blanco con degradado hacia el lavanda suave, línea carbón gruesa (6 px), acento lavanda #8585D9 en lo
  que importa (TÚ, MESERO, API). Paleta creativa D19 (crema, durazno, salvia) solo en la ilustración. La firma va en
  carbón, como contraste final.
- **Tipografía:** Sora en todo el texto gráfico; Montserrat en los detalles. Subtítulos en Sora 700 de 62 px; la palabra
  activa va en lavanda.
- **Ilustración:** formas planas con contorno, en un solo plano en corte, como un diorama de papel. Objetos con
  personalidad mediante el movimiento (vapor, campana, bandeja que se balancea) **sin personajes** (D52): el «mesero» es
  la bandeja.
- **Toques locales:** Cuenca y el encebollado dan cercanía ecuatoriana sin estereotipos.
- **Zonas seguras:** marco de serie en y = 270; acción entre y = 520 y 1180; subtítulos en y ≈ 1440 (por encima de la
  interfaz de Reels y TikTok); nada importante en la franja derecha de 140 px.

## Técnica audiovisual
Motion graphics 2D vectoriales con tipografía cinética, en Remotion. **Sin Three.js**: la analogía es plana y se lee
mejor en 2D a tamaño de celular. Todo es determinista (frame a frame) y reproducible; las ilustraciones se dibujan en
código, sin recursos de terceros.

## Especificación de movimiento
- **Ritmo:** algo cambia cada 1–1,5 s; ningún plano está quieto más de 2 s.
- **Entradas:** resorte amable (damping 13; un rebote leve está permitido en el registro C). Los golpes de énfasis
  («API», el ✕) usan damping 9–10.
- **Transiciones con significado:** se entra *dentro* de la pantalla del celular hacia el restaurante, y la mesa y la
  cocina se *transforman* en app y servidor (continuidad de posición: el ojo no se pierde).
- **Gag:** la flecha acelera hacia la puerta, choca (la pared vibra 6 px durante 12 frames) y rebota.
- **Trayectoria:** la bandeja sigue un arco por la ventanilla, con easing seno de ida y vuelta, y se balancea ±4°.
- **Sin** rotaciones del logotipo ni efectos gratuitos (D52).

## Narración (pendiente de tu decisión)
Voz cercana, segura, con sonrisa; ritmo ágil de redes, ≈ 165 palabras por minuto; español latinoamericano neutro con
acento ecuatoriano suave.

| Vía | Costo | Calidad / acento | Requisitos | Subtítulos |
|---|---|---|---|---|
| **A · Voz sintética Azure AI Speech, nivel gratuito** (recomendada para automatizar) | $0 (0,5 M caracteres/mes; esta pieza usa ≈ 500) | Neural, **es-EC** (Andrea / Luis) o es-MX | **Crear una cuenta de Azure: necesita tu autorización** (suele pedir una tarjeta para verificar identidad; el nivel F0 no cobra) | Exactos: la API devuelve los tiempos por palabra |
| B · Tu propia voz grabada con el celular | $0 | Auténtica, ecuatoriana | Grabar 30 s en un lugar silencioso; yo limpio y normalizo | Transcripción local (whisper.cpp, MIT; ≈ 500 MB de modelo) |
| C · Kokoro-82M local (Apache-2.0) | $0 | Experimental; acento no confirmado | Instalar Python y el modelo | Transcripción local |

- Con voz sintética, en el copy se añade «Voz generada con IA» y se activa la etiqueta de IA de la plataforma.
- **Descartadas:** ElevenLabs (de pago), OpenAI (de pago), Piper/XTTS (licencias no comerciales o ambiguas).

## Diseño sonoro
- **SFX (≈ 12):** pop × 3, golpe grave, whoosh × 2, «boing» suave, papel, ding de campana, plato, clics, chime, moneda,
  firma. **Recomendación:** síntesis propia en el repositorio (licencia propia, $0, sin riesgo de reclamos). Se pueden
  complementar con SFX CC0 de Freesound o Pixabay, con la procedencia registrada.
- **Música (opcional):** un fondo suave, rítmico y sin voces, a −24 dB por debajo de la narración. Sin una pista
  autorizada, el video va sin música (CLAUDE.md §6). Si la quieres, puedo proponer 3 pistas de Pixabay Music, revisando
  el riesgo de Content ID; la descarga y la licencia quedarían registradas.
- **Mezcla:** voz a −14 LUFS integrados, SFX 6–10 dB por debajo de la voz, ducking de la música cuando hay voz.

## Recursos
| Recurso | Estado | Licencia |
|---|---|---|
| Logotipo, fuentes y paleta | Existen | Oficiales (kit v1) · OFL |
| Ilustraciones | Creadas para la pieza (código) | Propias |
| Componente de subtítulos | Creado (`components/typography/Captions.tsx`) | Propio |
| Voz | **Falta** | Según la vía elegida |
| SFX | Faltan (síntesis propia propuesta) | Propia / CC0 |
| Música | Opcional | Pendiente de elección |

## Estimación de producción y costos
| Tarea tras la aprobación | Esfuerzo estimado |
|---|---|
| Voz + tiempos por palabra + ajuste de escenas a la locución | 1 bloque de trabajo |
| SFX + mezcla + QC de audio en `verify` | 1 bloque |
| Pulido de animación, revisión de marca, stills de aprobación 2 | 1 bloque |
| Render verificado, portada, .srt, copy, registro de licencias, informe QC | 1 bloque |

**Costo monetario: $0** con cualquiera de las vías A, B o C, y sin música de pago. El único requisito no técnico es tu
autorización si eliges la vía A (cuenta de Azure).

## Entregables finales (tras producir)
MP4 verificado · portada 1080×1920 (y recorte 4:5 para la cuadrícula) · `copy.md` con hashtags y texto alternativo ·
subtítulos `.srt` · composición reproducible `ExplicadoFacil01` · registro de recursos y licencias · informe breve de QC.
