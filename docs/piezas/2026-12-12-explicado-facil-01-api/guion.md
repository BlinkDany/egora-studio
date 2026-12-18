# Guion — Explicado fácil 01: «¿Qué es una API?»

≈ 30 s · 900 frames a 30 fps · 87 palabras de narración (≈ 2,8 palabras/s: ritmo ágil de redes).
Los tiempos son estimados: se ajustan a la locución real (las escenas se cortan con la voz, no al revés).

| # | Tiempo | Frames | Narración (español latinoamericano) | Pantalla | Sonido |
|---|---|---|---|---|---|
| 1 | 0,0–3,5 s | 0–105 | «Cada vez que pagas en línea o revisas el clima, usas una API.» | Un celular recibe 3 tarjetas (Pago aprobado ✓ · Cuenca 18 °C · Tu pedido). Al decir «API», un rótulo lavanda entra de golpe sobre el celular. | Pop × 3, golpe grave en «API» |
| 2 | 3,5–5,5 s | 105–165 | «¿Qué es? Imagina un restaurante.» | La cámara entra en la pantalla del celular (zoom de transición) y aparece «Imagina un **restaurante**». Entra el marco de serie. | Whoosh de entrada |
| 3 | 5,5–10,5 s | 165–315 | «Tú estás en la mesa. La cocina tiene lo que quieres, pero no puedes entrar.» | Corte del restaurante en diorama: mesa (TÚ), pared con ventanilla y puerta «SOLO PERSONAL», cocina con ollas humeantes. Una flecha intenta cruzar la puerta, choca y rebota; aparece un ✕. *(Gag.)* | Ambiente de cocina tenue, golpe sordo + «boing» suave |
| 4 | 10,5–15,5 s | 315–465 | «El mesero toma tu pedido, lo lleva a la cocina y te trae la respuesta.» | La bandeja (MESERO) recoge la comanda «1 × encebollado», cruza por la ventanilla, suena la campana y vuelve con el plato humeante a la mesa. | Papel, whoosh, **ding** de campana, plato que se apoya |
| 5 | 15,5–21,5 s | 465–645 | «En software, tu app es la mesa, el servidor es la cocina… y la API es el mesero.» | La mesa se transforma en celular y la cocina en servidor. Las etiquetas «Tu app = la mesa» y «Servidor = la cocina» entran sincronizadas con la voz; se dibuja la línea y aparece «API = el mesero». | Clic por etiqueta, chime en «API» |
| 6 | 21,5–25 s | 645–750 | «Pides, recibes, y nunca tienes que entrar a la cocina.» | Bucle de mensajes «Pedido →» / «← Respuesta» entre la app y el servidor, y una tarjeta de datos `{ "ciudad": "Cuenca", "clima": "18 °C" }`, que retoma el gancho. | Tics rítmicos de envío y recepción |
| 7 | 25–27 s | 750–810 | «Y sí: este mesero no cobra propina.» | «Este mesero **no cobra propina**»: la bandeja se inclina y una moneda sale rebotando. *(Remate.)* | Moneda tintineando |
| 8 | 27–30 s | 810–900 | «Explicado fácil, con EGORA.» | Firma en carbón: «Explicado fácil · ¿Qué es una API?», logotipo oficial y @egora.tech. | Firma sonora breve, cola de 1 s en silencio |

## Texto en pantalla
Solo etiquetas que forman parte del dibujo: TÚ, COCINA, SOLO PERSONAL, MESERO y las equivalencias, más los subtítulos
palabra a palabra. Ningún bloque de texto supera 4 palabras a la vez.

## Variantes de gancho (elegir una)
- A (propuesta): «Cada vez que pagas en línea o revisas el clima, usas una API.»
- B: «Usas APIs todos los días… y probablemente no lo sabes.»
- C: «¿API? Suena complicado. Es más fácil que pedir un encebollado.»

---

## Revisión 2026-12-12 — evaluación de ganchos (indicación del usuario)

Criterio: lo que provoca más curiosidad en los primeros 3 s a alguien que **no** programa.

| | Gancho | Lo que pasa en los primeros 3 s | Valoración |
|---|---|---|---|
| A | «Cada vez que pagas en línea o revisas el clima, usas una API.» | Afirmación informativa; nombra la palabra técnica pronto | Clara, pero no abre una pregunta. Media |
| B | «Usas APIs todos los días… y probablemente no lo sabes.» | Fórmula muy vista en reels de tecnología | Curiosidad genérica, se olvida. Baja |
| C | «¿API? Suena complicado. Es más fácil que pedir un encebollado.» | Arranca con la jerga; el encebollado llega a los 2–3 s | Humor local bueno, pero la primera palabra ahuyenta al no técnico. Media |
| D | «Si alguna vez has pedido comida en un restaurante, ya sabes cómo funciona una API. Solo que todavía no lo sabes.» | Arranca con una experiencia universal y promete una revelación | La más fuerte: el espectador se reconoce antes de oír la jerga. El cierre «solo que todavía no lo sabes» suma ironía, pero cuesta ≈ 1,5 s y contradice a «ya sabes» justo cuando la imagen remata. Alta |
| **D′** | **«Si alguna vez pediste comida en un restaurante, ya sabes cómo funciona una API.»** | Igual que D, termina en el remate visual (sello «API») | **Recomendada.** «Pediste» es más natural en Ecuador que «has pedido». Dura ≈ 5 s |

Propuesta: D′ para el video. La ironía de D («todavía no lo sabes») puede ir en la portada o en el copy.

## Guion definitivo (propuesta para aprobación)

Fuente única: `studio/src/compositions/ExplicadoFacil01/narracion.guion.json`. Los tiempos son los reales de la
voz Kokoro `em_alex` a 1,1× (manifiesto `public/voice/ExplicadoFacil01/muestra-em_alex.json`); con otra voz o
proveedor las escenas se reajustan solas.

| # | Tiempo (s) | Voz | Imagen | Sonido |
|---|---|---|---|---|
| 1 Gancho | 0,0–5,1 | Si alguna vez pediste comida en un restaurante, ya sabes cómo funciona una API. | Tipografía cinética palabra a palabra; aparece un encebollado humeante, campana; «API» cae como sello con sacudida | pop, plato, campana, swish, impacto |
| 2 Restaurante | 5,1–9,8 | Tú estás en la mesa. La cocina tiene lo que quieres, pero no puedes entrar. | El encebollado aterriza en la ventanilla de pase; se arman la mesa (TÚ) y la cocina; una flecha intenta cruzar, choca con la pared «SOLO PERSONAL» y rebota (✕) | whoosh, pops, golpe, rebote |
| 3 Mesero | 9,8–12,9 | El mesero lleva tu pedido y te trae la respuesta. | La bandeja con la comanda viaja mesa → cocina → mesa y vuelve con el plato | papel, swish, campana, plato |
| 4 Carta | 12,9–17,0 | Pero solo puedes pedir lo que está en la carta, y como dice la carta. | La carta (encebollado, seco de pollo, jugo de mora); llega la comanda «1 × pizza de encebollado» y recibe el sello «NO DISPONIBLE» | whoosh, golpe del sello |
| 5 Definición | 17,0–23,4 | Eso es una API: las reglas para que una app le pida algo a un servidor, y qué respuesta va a recibir. | La mesa se transforma en celular y la cocina en servidor; «API = el mesero»; pedido → respuesta (JSON) | whoosh, clics, chime |
| 6 Ejemplos | 23,4–26,9 | Así pagas o revisas el clima sin entrar nunca a la cocina. | Callback: celular con «Pago aprobado», «Cuenca 18 °C», «Tu pedido» | pops |
| 7 Propina | 26,9–29,0 | Y no, este mesero no cobra propina. | Una moneda sale disparada de la bandeja | moneda |
| 8 Firma | 29,0–32,7 | Explicado fácil, con EGORA. | Fondo carbón, logotipo oficial, @egora.tech | firma |

**Precisión educativa:** la escena 4 y la definición dicen que la API fija **qué** se puede pedir, **cómo** pedirlo y
**qué** respuesta llega, incluido el rechazo de un pedido que no existe. La analogía tiene un límite que el guion no
oculta: el mesero no es el que cocina.

Pronunciación: la voz lee «a pe í» y «ap» (campo `pronunciacion`); los subtítulos escriben «API» y «app».
