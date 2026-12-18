# Análisis de referencias — nueva dirección creativa (2026-12-13)

Tres grabaciones de pantalla de reels de Instagram, aportadas por el usuario (`Descargas/WhatsApp Video 2026-12-13 …`).
Las tres miden 384×848 y están recomprimidas por WhatsApp. Se ignora la interfaz de Instagram.

- **Hojas de fotogramas con tiempos:** `referencias-2026-12/ref{1,2,3}-*-hoja.png`. Son de terceros: no se versionan
  (`.gitignore`) y solo sirven para análisis interno.
- **Propósito:** estudiar los recursos, no copiarlos. No se reutiliza ningún elemento, texto, marca ni personaje.

**Método**
- Fotogramas cada 0,5 s (cada 1 s en la referencia 2).
- Detección de cambios de imagen a 10 fps, solo en la zona de contenido.
- Medición del audio: sonoridad EBU R128, silencios, tono fundamental (pYIN) y reparto espectral.
- **No puedo escuchar audio.** Timbre, acento, emoción y calidad de la música no se valoran aquí; solo se miden.

Leyenda: **[V]** observación verificable (fotograma o medición) · **[I]** interpretación.

---

## Referencia 1 — «¿Tu web pasaría la ITV?» (12,4 s) → base de **EGORA Motion**

| Aspecto | Observaciones |
|---|---|
| Composición | [V] Un único objeto protagonista centrado: la ilustración de una web dentro de un navegador. Ocupa el tercio medio del cuadro y persiste todo el video; a su alrededor aparecen sellos, chips y anotaciones. [I] Mucho espacio negativo, nada compite con la idea. |
| Dirección artística | [V] Ilustración plana de línea blanca con relleno azul. Pequeños destellos ✦, un «?» que aparece, un sello rojo «MULTA» rotado, galletas para las cookies y anotaciones en monoespaciada con conector punteado («EL PIE DE TU WEB»). [I] Diagrama vivo de bajo detalle: comunica por metáfora (la ITV del auto aplicada a la web). |
| Paleta | [V] Fondo azul noche casi negro con viñeta suave. Azul eléctrico como acento único, blanco para línea y texto, amarillo en el sol, rojo solo para el error (MULTA). [I] Los colores tienen significado: el azul informa y el rojo es error. |
| Tipografía | [V] Subtítulos arriba (no abajo), sans bold blanca de 1–2 líneas, con lo que viene atenuado. Titular grande en mayúsculas en 5–5,5 s («¿PASARÍA LA ITV?», con la palabra clave en azul). Etiquetas en monoespaciada («INSPECCIÓN», «1 · PAPELES») y chips numerados en pastilla azul. |
| Animación | [V] Construcción progresiva del objeto (0–3 s): aparecen el título, los botones y los destellos. Una insignia circular entra con *pop* (5 s). Lista de verificación con casillas que aparecen una a una (6–7 s). El navegador se reencuadra y se despliegan los slots del pie de página (7,5–10,5 s). Sello «MULTA» (11,5 s). |
| Transiciones | [V] No hay cortes duros. Los cambios de imagen fuertes se miden en 4,3, 5,5, 6,8 y 12,0 s, y son reconfiguraciones del mismo lienzo (el objeto sale y entra la lista). [I] Continuidad del objeto como hilo narrativo. |
| Cámara | [V] Fija. [I] El «movimiento de cámara» se simula escalando y recolocando el objeto. |
| Storytelling | [V] Pregunta gancho → metáfora (ITV) → lista de 3 comprobaciones → comprobación 1 con su consecuencia (multa) → «Dos…». [I] Estructura en lista numerada que retiene hasta el final. |
| Subtítulos | [V] Arriba, karaoke con la palabra activa en blanco pleno y el resto atenuado. Sin caja de color. |
| Ritmo | [V] Actividad visual baja entre 0 y 4 s, máxima entre 4 y 7 s, y repuntes en 8–9 y 11 s. Un cambio relevante cada 1–1,5 s. |
| Sonido y narración | [V] −12,6 LUFS integrados; pico verdadero de +0,8 dBTP (saturado tras recomprimir). Hay silencios reales (nivel p10 −59 dB) de 0,1–0,5 s entre frases. Tono mediano ≈ 90 Hz. [I] Voz grave y masculina con pausas naturales; sin música continua o con música muy baja. El léxico («ITV», «multa», «cookies») apunta a España. |
| Complejidad técnica | [V] Baja–media: SVG/2D, un solo lienzo, sin 3D. **Totalmente alcanzable con EGORA Studio hoy.** |

## Referencia 2 — «Véndele esto a un dentista por $3,000» (26,9 s) → base de **EGORA Flow**

| Aspecto | Observaciones |
|---|---|
| Composición | [V] Titular enorme fijo arriba (0–4 s), que luego se encoge a una cabecera compacta. Debajo, un **lienzo grande de nodos** (tipo automatizador) que la cámara recorre. A partir de 16 s, chips de paso: «PASO 1 Escucha», «PASO 2 Entiende», «PASO 3 Agenda». |
| Dirección artística | [V] Interfaz oscura estilo app: tarjetas de nodo con borde, íconos de servicio, conectores, una conversación de mensajería con nota de voz y forma de onda, un reloj que avanza (23:47 → 08:12), una agenda con horarios libres u ocupados y la respuesta del agente. [V] Usa logotipos de marcas de terceros (mensajería, modelos de IA, calendario). [I] Simulación de un producto que cuenta una historia de problema y solución con una persona ficticia («Lucía»). |
| Paleta | [V] Carbón casi negro con retícula de puntos. Coral o rojo como acento (precio, palabras clave, chips de paso, borde del nodo activo), blanco y gris, y verde para el éxito (casillas ✔, horario elegido). [I] Codificación narrativa: rojo = tensión o dinero, verde = resuelto. |
| Tipografía | [V] Titular sans extrabold en mayúsculas con la cifra en coral. Subtítulos en pastillas blancas abajo-centro, de 2–3 palabras, con la palabra clave en coral. Texto de interfaz pequeño y realista. |
| Animación | [V] Pan y zoom continuos sobre el lienzo (cámara virtual 2D): del nodo central al flujo completo (4 s), a la conversación (5–15 s) y de vuelta al flujo con cada paso (16–27 s). Los nodos se iluminan y aparecen marcas ✔. Contador de reloj. Grabación de audio con onda animada. |
| Transiciones | [V] Un corte claro (2,8 s) y el resto son movimientos de cámara. [I] La cámara es la transición. |
| Storytelling | [V] Promesa de valor ($3,000) → escena humana (paciente con dolor a las 23:47, clínica cerrada) → consecuencia (se va con otro dentista) → solución paso a paso (escucha, entiende, agenda) → resultado (cita creada). |
| Subtítulos | [V] Abajo-centro, pastillas blancas con texto oscuro y una palabra clave en color. |
| Ritmo | [V] Mucha actividad en 0–3 s (gancho), calma relativa en la conversación (4–14 s) y picos en cada paso (15, 19, 22, 26 s). |
| Sonido y narración | [V] −11,9 LUFS. Silencios reales (p10 −73 dB) de hasta 0,6 s. Tono con rango amplio (≈ 20 semitonos). [I] Narración expresiva, con pausas dramáticas y probablemente sin cama musical continua. |
| Complejidad técnica | [V] Media: todo es 2D (tarjetas, nodos, conectores, cámara virtual). Requiere **componentes de interfaz y cámara 2D** que aún no tenemos. **No hay que usar logotipos de terceros** sin revisar sus normas de marca. |

## Referencia 3 — «Tu wifi, más rápido» (9,2 s) → base de **EGORA Play**

| Aspecto | Observaciones |
|---|---|
| Composición | [V] Titular fijo arriba («Tu wifi, / más rápido», con la segunda línea que cambia de naranja a verde). Escena 3D en el centro e inferior: dos objetos con cara (un cubo naranja con patitas y un router con ojos). Barra segmentada «lento → rápido». A partir de 5 s, una interfaz 2D clara ocupa la mitad superior mientras los personajes 3D reaccionan abajo. |
| Dirección artística | [V] Render 3D estilizado (plástico mate, formas redondeadas), suelo con retícula de líneas rojas, iluminación cálida con luz de borde y ondas wifi como objeto 3D emisivo (rojo → verde). Una factura 3D en papel («+0 €»). [I] Objetos cotidianos antropomorfizados con humor; mezcla 3D y 2D. |
| Paleta | [V] Fondo oscuro cálido; naranja del personaje; rojo = problema (wifi lento) y verde = solución, ambos emisivos; interfaz 2D en crema y blanco con acento terracota. |
| Tipografía | [V] Titular sans extrabold blanco y naranja. Subtítulos arriba, karaoke con la palabra activa en caja. |
| Animación | [V] Actuación de personajes: expresiones, parpadeo, gotas de sudor, estrellas y saltos (0–4 s). Cambio de estado rojo → verde con la barra que se llena (2–2,5 s). Entrada de tarjeta 3D (3 s). Interfaz con cursor que hace clic y texto que se escribe (5–9,5 s). |
| Transiciones | [V] Cambios rápidos: cortes o cambios fuertes en 1,6, 2,3, 3,9, 4,5 y 5,5 s. [I] Edición muy ágil. |
| Cámara | [V] Ligeros reencuadres (acercamiento a la tarjeta 3D a los 3 s); en la parte de interfaz, zoom al cursor y al botón. |
| Storytelling | [V] Problema cotidiano personificado (router triste) → giro (solución sin pagar más) → cómo se hace (abrir la app y escribir una instrucción). |
| Subtítulos | [V] Arriba, karaoke con caja en la palabra activa. |
| Ritmo | [V] La actividad visual más alta de las tres (medianas 8–16 frente a 1–5 de las otras); un cambio cada ≈ 0,7 s. |
| Sonido y narración | [V] −12,5 LUFS, con muy poca variación (LRA 0,9 LU). Silencios breves (≤ 0,19 s) que nunca llegan a cero (p10 −45 dB). [I] Voz rápida sobre una cama de música o efectos continua. El léxico («euro», «operadora», «ordenador») apunta a España. |
| Complejidad técnica | [V] Alta: personajes 3D con expresiones, iluminación y materiales trabajados. [I] Probablemente renderizado en una suite 3D. Con nuestro Three.js + Blender es viable a escala de **objetos simples con cara**, pero requiere tiempo de modelado y de actuación. |

---

## Patrones comunes (lo que hace «de calidad» a las tres)
1. **Un hilo visual continuo:** el objeto o el lienzo persiste y se transforma en lugar de cortar a escenas nuevas.
2. **Cabecera o titular fijo** que dice de qué va el video durante todo el reel.
3. **Subtítulos integrados en el diseño**, con jerarquía (karaoke y palabra clave), arriba o abajo según la composición.
4. **Colores con significado** (rojo = problema o error, verde = solución, azul = información), además del acento de marca.
5. **Ritmo**: un cambio visual cada 0,7–1,5 s y un gancho fuerte en los primeros 3 s.
6. **Mezcla de audio fuerte** (≈ −12 LUFS) y voz con personalidad. Los detalles de la voz no se pueden evaluar aquí.
7. **Ninguna lleva logotipo grande ni cierre corporativo largo.** La autoría la dan el estilo y la cuenta.
