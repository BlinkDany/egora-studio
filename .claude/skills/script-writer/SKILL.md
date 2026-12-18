---
name: script-writer
description: Escribe el guion en español (Ecuador) y el storyboard temporizado de una pieza audiovisual de EGORA a partir de un brief — historias con personajes y humor, explicaciones educativas con metáforas o piezas corporativas — con escenas en segundos y frames, acciones, texto en pantalla, diálogo o voz opcional. Úsala después del brief o cuando el usuario pida un guion, una historia, un chiste visual o reestructurar escenas.
---

# script-writer — Guionista y storyboard

## Contexto que debes consultar
- `brief.md` de la pieza (obligatorio; si no existe, invoca antes `content-strategist`). Fíjate en el **registro**.
- `docs/marca/registros-creativos.md` — invariantes, ganchos y reglas de humor.
- [references/estructuras.md](references/estructuras.md) — estructuras narrativas por registro.
- `EGORA/CLAUDE.md` §6 (tono, CTA) y `docs/marca/decisiones.md`.

## Reglas de escritura
- Español natural de Ecuador, cercano y claro. Habla como un buen amigo que sabe de tecnología, no como un folleto.
- **Mostrar antes que decir:** la historia se cuenta con acciones visuales; el texto en pantalla apoya, no narra todo.
- Diseñado para verse **sin audio**. Si hay diálogo o voz, va también como texto/subtítulo.
- Texto en pantalla breve: ≤ 7 palabras por línea, ≤ 2 líneas a la vez en B, ≤ 3 en A/C.
- Lectura: ≥ 1,5 s por línea (B puede cortar más rápido la **imagen**, no la lectura).
- Humor: exagera la situación, nunca a la persona. Un remate claro. Sin burlas ni estereotipos.
- Personajes ficticios con nombre y rasgo concreto («Rosa, panadera, responde pedidos a las 11 p. m.»).
  Nunca presentados como clientes reales. Sin mascota de marca.
- Sin jerga innecesaria, sin promesas, sin métricas inventadas. Eslogan literal cuando aparezca.

## Voz y demos (D57, D61)
- Narración: como un creador de contenido que le explica a un amigo algo que le parece genial; ni locutor, ni
  institucional, ni teatral. Frases cortas y naturales.
- En Flow, la historia de problema y solución usa personas ficticias y se rotula como demostración conceptual.

## Pasos
1. Elige la estructura del registro en [references/estructuras.md](references/estructuras.md).
2. Escribe primero la historia en **3 frases** (situación · giro · resolución). Si no funciona en 3 frases, no funcionará en 20 s.
3. Divide en escenas o «beats» (B: 6–10 beats de 1,5–3 s; C: 4–6 bloques; A: 4–6 escenas). Calcula frames a 30 fps
   y verifica la suma, descontando solapamientos de transiciones.
4. Escribe `guion.md` con [templates/guion.md](templates/guion.md): por beat, tiempo, **acción visual**, texto en
   pantalla, diálogo/voz/SFX e intención.
5. Escribe `storyboard.md` con [templates/storyboard.md](templates/storyboard.md). Deja vacías «Dirección artística»
   y «Especificación de movimiento» para `art-director` y `motion-designer`.
6. Marca con **[NUEVO]** las afirmaciones que no estén en CLAUDE.md o el manual.

## Criterios de calidad
- El gancho ocurre antes del segundo 2 y es una **acción**, no un logo ni un título.
- Hay tensión (algo sale mal o intriga) y una resolución satisfactoria. En C, el espectador puede repetir la idea con sus palabras.
- El remate o el momento compartible está identificado.
- La marca aparece según la escalera del brief; en B y C nunca al inicio.

## Recursos faltantes
Si una escena requiere material que no existe (foto, video, voz grabada), reescríbela con animación generada por
código o márcala como placeholder etiquetado.
