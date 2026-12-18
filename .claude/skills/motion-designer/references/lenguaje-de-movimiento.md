# Lenguaje de movimiento de EGORA

> Estado: **propuesta técnica**. Valores en `studio/src/theme/motion.ts` (fuente única).

## Carácter
Preciso, calmado, profundo. El movimiento **construye**: las cosas se ensamblan, se revelan, se asientan.
Inspiración: títulos cinematográficos y producto premium, no publicidad agresiva.

## Curvas (`ease`)
| Token | Curva | Uso |
|---|---|---|
| `enter` | bezier(0.16, 1, 0.3, 1) | Entradas principales (expo-out) |
| `exit` | bezier(0.7, 0, 0.84, 0) | Salidas (expo-in) |
| `inOut` | bezier(0.65, 0, 0.35, 1) | Cambios de estado, dibujos de trazo, barridos |
| `camera` | bezier(0.45, 0.05, 0.25, 1) | Parallax y derivas de cámara |
| `settle` | spring damping 200 | Empujes sin rebote |

## Tiempos (frames a 30 fps)
micro 9 · short 15 · base 24 · long 36 · scene (transición) 18 · stagger tight 2 / base 4 / loose 6.

## Patrones
- **Revelado editorial de titular:** línea a línea tras máscara, `stagger.base`, `duration.base`, `ease.enter`.
- **Antetítulo:** barra lavanda que crece (scaleX) y texto 6 frames después.
- **Ensamblaje isométrico:** piezas que llegan por ejes de ±30° con `ease.enter`, `stagger.loose`.
- **Dibujo de trazo:** `strokeDashoffset` con `ease.inOut`; al terminar se elimina el dash (estado exacto).
- **Brillo especular:** banda inclinada 30° que cruza una vez con `ease.inOut` (no en bucle).
- **Emergencia arquitectónica:** prismas que crecen en altura con retrasos `random(seed)`.
- **Cámara:** deriva lenta (`drift`) de 20–60 px por escena; nunca zooms bruscos.
- **Transiciones:** `isoWipe` para avanzar en la narrativa; `depthPush` para cambiar de tema/plano.

## Perfil de movimiento por registro
| | A · Corporativo | B · Historias | C · Educativo |
|---|---|---|---|
| Carácter | Preciso, cinematográfico | Expresivo, cómico | Claro, explicativo |
| Curvas | `ease.enter`/`exit`/`camera` | + `spring` con poco amortiguamiento, anticipación, sobreimpulso | `ease.enter` + acentos `spring` puntuales |
| Cortes | Transiciones largas (18 f) | Cortes secos, *smash cuts*, zooms rápidos, *whip pans* (4–8 f) | Transiciones medias, construcción progresiva |
| Ritmo | Plano cada 3–4 s | Cambio cada 1–2 s | Bloque cada 4–8 s |
| Timing cómico | — | Pausa antes del remate (8–15 f de quietud), reacción después | — |
| Personajes | — | Squash & stretch, parpadeo, *holds* expresivos | Gestos de señalar/mostrar |

En todos: la lectura no se acelera; lo rápido es la imagen, no el texto.

## Regla de texto y transiciones
El texto saliente se va al **iniciar** la transición (`exitStyle` en `studio/src/animations`) y el entrante aparece
cuando la transición **termina** (≥ frame local 16 con transiciones de 18 f). Con `isoWipe` el texto saliente
puede quedarse: lo barre la propia transición. Nunca conviven textos de dos escenas.
Si la lectura no cabe, se alarga la escena o se reduce texto; nunca se acelera.

## Plantilla
Sección para `storyboard.md`:

```markdown
## Especificación de movimiento
**Ritmo:** <descripción> · **Beats:** f<..>, f<..>

| Escena | Frames | Elemento | Entra (f, dur, curva) | Sale (f, dur, curva) | Notas |
|---|---|---|---|---|---|
| 1 | 0–90 | Titular L1–L2 | f10, base, enter, stagger base | f78, short, exit | lectura quieta f34–f78 |

**Transiciones:** 1→2 <presentación, frames> · 2→3 …
**Total:** Σ escenas − Σ transiciones = <N> frames
```
