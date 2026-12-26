# Registro de decisiones oficiales

Decisiones aprobadas por EGORA Technologies. Prevalecen sobre propuestas técnicas y, en lo que cubren,
sobre discrepancias entre CLAUDE.md y el manual. Añadir nuevas decisiones al final, con fecha.

## 2026-12-09 — Arranque de EGORA Studio

| # | Tema | Decisión |
|---|---|---|
| D1 | Organización | Esta carpeta es el workspace central de EGORA. EGORA Studio (Remotion) vive en `studio/`. Sustituye la estructura de repositorio independiente de `EGORA/CLAUDE.md` §7. |
| D2 | Originales | Los archivos de `EGORA/` se mantienen intactos. Cualquier copia o derivado se genera por script. |
| D3 | Contexto | `CLAUDE.md` en la raíz importa `EGORA/CLAUDE.md` sin moverlo. |
| D4 | Tipografías | Sora (principal) y Montserrat (complementaria), descargadas del repositorio oficial de Google Fonts con su licencia OFL, usadas localmente. |
| D5 | Logotipo | Los SVG del kit v1 son los recursos corporativos **provisionales**. Se autorizan animaciones de revelado y ensamblaje siempre que el resultado final respete los trazados existentes. |
| D6 | Dirección artística | La imagen conceptual 3D (`EGORA/Logotipo futurista EGORA púrpura.png`) es referencia principal de la dirección audiovisual. Estética premium, tecnológica, cinematográfica, geométrica y metálica; no limitarse a animaciones planas de texto y logo. |
| D7 | Degradados | Los degradados del logotipo se conservan dentro del logotipo. No se convierten en colores oficiales de la marca. |
| D8 | Valores | Versión oficial (manual de marca): **Creatividad con propósito · Calidad técnica · Innovación constante · Confianza · Enfoque en el cliente.** |
| D9 | Skills | Ocho skills especializadas + `content-producer` (orquestador). Se reutilizan las skills oficiales de Remotion. |
| D10 | Stack | Remotion + React + TypeScript + Zod. Dependencias mínimas y versiones compatibles. Sin backend, base de datos, servidores ni interfaz propia. |
| D11 | Git | Repositorio local. Sin remoto ni publicación sin autorización. |
| D12 | Primer entregable | `BrandFilm001`: 1080×1920, 30 fps, ≈ 20 s, español; guion y storyboard se aprueban antes de construir la composición definitiva. |

## 2026-12-09 — Replanteamiento de la dirección creativa

| # | Tema | Decisión |
|---|---|---|
| D13 | Registros creativos | Se separa la identidad corporativa de la libertad creativa del contenido para redes. Tres registros: A Corporativo, B Historias, C Educativo (`docs/marca/registros-creativos.md`). Para B y C, sustituye la exigencia de `EGORA/CLAUDE.md` §5 de fondos carbón, materiales metálicos y estética premium en todas las publicaciones. |
| D14 | Estrategia audiovisual | Incorporar storytelling visual, humor inteligente, metáforas visuales, personajes animados, situaciones cotidianas de negocios, ganchos visuales iniciales, animación expresiva, ritmo dinámico, contenido educativo y publicidad indirecta mediante historias. |
| D15 | BrandFilm001 | Se conserva como pieza del registro corporativo. No es referencia obligatoria para futuras producciones. D6 (imagen conceptual 3D como referencia principal) queda acotada al registro A. |
| D16 | Logotipo en redes | No es obligatorio presentar el logotipo en cada pieza (ver «escalera de presencia de marca»). |
| D17 | Mascota | No implementar mascota todavía: concepto y personalidad en exploración. |

## 2026-12-09 — Dirección creativa para redes (aprobación)

| # | Tema | Decisión |
|---|---|---|
| D18 | Registros | Se aprueba la separación A Corporativo · B Historias · C Educativo. Marca profesional y a la vez cercana, entretenida, creativa y reconocible. |
| D19 | Paleta creativa secundaria (provisional) | Lavanda suave `#DCD9FA` · Crema `#F5F1E9` · Durazno `#F2B77B` · Verde salvia `#B9D5C5`. La paleta corporativa no cambia. Tonos de piel naturales y diversos cuando haya personajes humanos (propuesta en `registros-creativos.md`). |
| D20 | Estilo B/C | Explorar combinación de objetos con vida, personajes estilizados y elementos tridimensionales. Expresividad, personalidad, profundidad, humor visual, movimiento orgánico, composiciones interesantes. Evitar estética de presentación escolar, plantillas de Canva o animación corporativa genérica. |
| D21 | Audio | Los videos de entretenimiento llevan música y SFX como parte de la narrativa. Los educativos pueden llevar voz en off natural en español latinoamericano. Sin contrataciones ni gastos sin autorización. |
| D22 | Series (nombres provisionales) | «Así no se puede» · «Tecnología sin vueltas» · «Antes del código» · «EGORA POV». |
| D23 | Pilotos | «Inventario_FINAL_final_v3_ahorasí.xlsx» (primero), «¿Qué es una API?», «Antes del código». La dirección artística se aprueba antes de producir el video completo. |

## 2026-12-10 — Dirección artística del piloto y 3D

| # | Tema | Decisión |
|---|---|---|
| D24 | Estética | Se elige **Diorama de juguete** para el piloto. **No** se aprueban todavía el diseño de personajes ni el acabado gráfico: se busca una evolución visual profunda (calidad de pequeño cortometraje animado), amigable, divertida y profesional. |
| D25 | Audio | Se empieza con alternativas **gratuitas** que permitan uso comercial (ver `docs/estrategia/audio-y-voz.md`). |
| D26 | Recursos externos | La arquitectura debe importar personajes, ilustraciones, modelos GLB/GLTF, texturas y recursos creados externamente. No todos los personajes tienen que dibujarse por código (`studio/public/assets/README.md`). |
| D27 | Three.js | Autorizada una prueba técnica de 3 s con Three.js + `@remotion/three`. El piloto completo espera la aprobación de la prueba. |

## 2026-12-10 — Infraestructura 3D aprobada

| # | Tema | Decisión |
|---|---|---|
| D28 | Infraestructura | Se **aprueba** la prueba técnica Three.js + Remotion (Diorama3DTest) y la infraestructura 3D. EGORA Studio evoluciona hacia una **infraestructura reutilizable de producción audiovisual** (personajes, escenarios, objetos, materiales, animaciones, expresiones, iluminación, cámaras y audio), no hacia videos aislados. Arquitectura: `docs/estrategia/arquitectura-3d.md`. |
| D29 | Dirección artística | El diseño de personajes y escenarios sigue **pendiente** y se trabaja por separado. Observaciones del usuario sobre la prueba 1: el personaje parece una calculadora más que un archivo de Excel; escenarios demasiado geométricos y repetitivos; dominante marrón excesiva; materiales pobres; la profundidad de campo desenfoca al protagonista; composición que desaprovecha la vertical; falta una identidad visual distintiva y reconocible. No diseñar mascota definitiva. |
| D30 | Personajes externos | Personajes articulados desde GLB (esqueleto, clips, morph targets) con ficha `CharacterDef`. Flujo documentado en `docs/estrategia/flujo-personajes-3d.md`. Recursos gratuitos solo con licencia comercial verificada (CC0 preferente; CC BY con atribución). Sin contratar servicios ni generar gastos. |
| D31 | Git | Autorizado el commit local de los cambios hasta la prueba técnica 3D (`4a88204`). El repositorio no se publica. |

## 2026-12-12 — EGORA Mascot

| # | Tema | Decisión |
|---|---|---|
| D32 | Personaje articulado | Se **aprueban** la prueba técnica RiggedCharacterTest y la infraestructura 3D reutilizable. Commit local autorizado (`78fc3e2`); el repositorio no se publica. |
| D33 | Fase EGORA Mascot | El usuario abre la fase de la **mascota de EGORA Technologies**, con un diseño conceptual **ya seleccionado**: la imagen original es la referencia artística principal y la ficha es complementaria. Sustituye a D17 en lo que respecta a iniciar la mascota. Sin nombre ni historia definitivos. Concepto: una idea que cobra vida, inteligencia digital amigable, curiosa, ingeniosa, expresiva, creativa y ligeramente traviesa. Tres estados: compañero, núcleo y transformación. Los colores complementarios de la ficha son propuestas, no paleta oficial. En esta fase no se construye el modelo definitivo, no se modifica el diseño, no se le pone nombre ni se produce el primer cortometraje. Propuesta técnica: `docs/personajes/nova/` (**pendiente de aprobación**). |

## 2026-12-12 — NOVA

| # | Tema | Decisión |
|---|---|---|
| D34 | Identidad del personaje | Nombre **NOVA** (inspirado en la nova astronómica: el nacimiento de una nueva luz). Marca: EGORA Technologies. Naturaleza: entidad de inteligencia digital modular. Concepto: una idea que cobra vida. Primeras palabras: «Hello, World!». **Disponibilidad comercial del nombre pendiente de verificación.** Historia de origen, voz y personalidad detallada en desarrollo (no definitivas). Título provisional del primer cortometraje: «Hello, World!» (no se produce todavía). |
| D35 | Propuesta técnica | Se aprueban la propuesta técnica de EGORA Mascot (enfoque híbrido: forma en Blender, comportamiento en código), la instalación de Blender vía winget (paquete oficial, sin servicios de pago) y la creación de las skills `character-designer` y `character-animator`. |
| D36 | Referencias de NOVA | Prioridad artística: `nova-concept-original.png` (1) y `nova-character-sheet-v1.png` (2, complementaria). Ambas generadas con ChatGPT bajo la dirección creativa de EGORA. Se conservan intactas y **no se suben a servicios externos**. |
| D37 | Fase de modelado 1 | Solo blockout (silueta y proporciones) con renders frontal, lateral, posterior y de tres cuartos comparados con las referencias. No se avanza al modelado detallado sin aprobación. Toda desviación del diseño original se documenta. |
| D38 | Universo de personajes | La infraestructura de personajes es común y no se acopla a NOVA (`docs/personajes/README.md`). |
| D39 | AGENTS.md y .agents/ | No se eliminan, modifican ni sobrescriben, y quedan fuera de los commits hasta que el usuario confirme su procedencia y finalidad. |
| D40 | Comunicación de NOVA | **Híbrida**: expresiones faciales digitales, lenguaje corporal, sonidos electrónicos y voz. Identidad vocal **digital amigable**, voz **masculina**. Referencias conceptuales: la naturalidad de E.D.I.T.H. y la sofisticación de J.A.R.V.I.S., **sin imitar sus voces ni usar recursos protegidos de Marvel**. Pendientes: timbre exacto, acento, síntesis de voz, personalidad definitiva e historia de origen. El sistema vocal no se implementa todavía. |
| D41 | Organización | La carpeta `docs/personajes/mascota-egora/` pasa a `docs/personajes/nova/`; los originales se conservan intactos (huellas verificadas). |
| D42 | Blockout v1 de NOVA | Se aprueban el avance técnico, la infraestructura reproducible, el despiece y la metodología. **No** se aprueba como base del modelado detallado: se abre el **blockout v2**, centrado en la fidelidad artística (la imagen conceptual sigue siendo la referencia principal). El v1 se conserva como historial. |
| D43 | Resolución de discrepancias de NOVA | **Cuerpo híbrido único**: núcleo cúbico o cristalino (concepto), placas envolventes geométricas y separación modular torso–núcleo–propulsor (ficha); sin implementar transformaciones. **Rostro**: sin boca física permanente; ojos digitales como recurso principal; rubor dinámico, no permanente; boca digital temporal o animación de voz como posibilidad futura. **Escala**: 45 cm sin contar la levitación. **Materiales**: lavanda corporativo #8585D9 como base, plata satinada #C5C7CE, carbón #111216 para visor y articulaciones, violeta luminoso como acento energético (hex confirmado en D48: #B78CFF). Fragmentos flotantes y anillos orbitales: recursos dinámicos de actuación, no permanentes. |
| D44 | Personalidad de NOVA | Inteligencia digital autónoma con tres facetas: explorador, inventor y compañero. Contradicción: inteligencia extraordinaria y experiencia de vida limitada. Puede complicar lo sencillo, equivocarse, distraerse y sobreestimarse. Humor ingenioso, cercano y ligeramente sarcástico. Detalle en `docs/personajes/nova/canon.md`. |
| D45 | Origen de NOVA | En el universo ficticio de EGORA, un entorno digital experimental para transformar ideas en soluciones; una idea adquirió conciencia, exploró y reunió componentes para construir su cuerpo. «EGORA creó el entorno. NOVA se creó a sí mismo.» Primeras palabras: «Hello, World!». |
| D46 | Habilidades y limitaciones de NOVA | Levitación, reconfiguración modular, proyección holográfica, materialización temporal de objetos digitales y modo núcleo. Limitaciones: sin materia permanente de la nada, gasto de energía, no construye bien lo que no comprende, materializaciones temporales, no duplica su núcleo ni genera componentes ilimitados, descubre capacidades por experimentación. Pendientes: niveles de energía, duraciones, costes, universo narrativo y escenarios permanentes. |
| D47 | Blockout v2 de NOVA | **No** se aprueba como base artística definitiva. Se autoriza el **blockout v3** (solo fidelidad visual y refinamiento de formas) con ajuste manual de superficies duras: desde el v3, el archivo .blend es la fuente de verdad, con un proceso reproducible de validación, renderizado y exportación. El v2 se conserva como historial. |
| D48 | Color energético de NOVA | **#B78CFF** es el color energético oficial de NOVA: ojos, núcleo, levitación, iluminación y habilidades. Es una extensión de identidad propia del personaje; **no sustituye** al lavanda corporativo #8585D9. |
| D49 | NOVA en pausa | El blockout v3 **no** se aprueba como modelo definitivo y **no** se abre un v4 por ahora. Se conservan modelos, referencias, scripts, documentación, canon y decisiones. Pendientes para retomar: `docs/personajes/nova/README.md`. NOVA se integrará más adelante como presentador, protagonista y recurso narrativo, pero **no es una dependencia** para producir contenido. |

## 2026-12-12 — Reorientación estratégica: producción de contenido

| # | Tema | Decisión |
|---|---|---|
| D50 | Prioridad | EGORA Studio pasa a producir contenido real para Instagram, TikTok y otras redes, reutilizando y ampliando la infraestructura existente según las necesidades reales de cada pieza (sin infraestructura nueva por video ni pruebas técnicas aisladas salvo bloqueo real). |
| D51 | Pilares iniciales (flexibles) | Educación tecnológica 40 % · entretenimiento y humor 30 % · promoción de EGORA y servicios 20 % · detrás de cámaras 10 %. Público: personas interesadas en tecnología y emprendedores o dueños de negocios; evitar jerga cuando el público no sea desarrollador. |
| D52 | Dirección creativa | Entretenido, amigable, dinámico, visualmente atractivo, inteligente, fácil de entender, con personalidad propia y profesional sin ser excesivamente corporativo. No todos los videos son anuncios ni comparten plantilla, animación o estructura. Técnicas combinables según la idea (2D, tipografía cinética, objetos, 3D, dioramas, ilustración, diagramas, interfaces, narración y subtítulos); Three.js solo si comunica mejor. Sin personajes personalizados nuevos sin autorización expresa; recursos gratuitos con licencia comercial y procedencia registrada. |
| D53 | Referencias | Principal para redes: reel de Instagram indicado por el usuario. Secundaria (futuras presentaciones de producto): video de TikTok indicado por el usuario. Se estudia su lenguaje, no se copian. Ver `docs/estrategia/reorientacion-2026-12.md` (no se pudieron reproducir). |
| D54 | Primer video | Serie «Explicado fácil», episodio «¿Qué es una API?» con la analogía del restaurante: 9:16, 1080×1920, 30 fps, 20–35 s, MP4 H.264, narración en español latinoamericano, subtítulos sincronizados, diseño sonoro y cierre breve con la identidad de EGORA. Requiere aprobación de la propuesta creativa antes de producir. |

## 2026-12-12 — Explicado fácil 01: refinamientos

| # | Tema | Decisión |
|---|---|---|
| D55 | Identidad audiovisual flexible | La paleta corporativa (carbón, lavanda, plata, blanco) no cambia y es la única del logotipo, la firma y los cierres. Las series audiovisuales pueden tener paletas secundarias propias según su personalidad y temática. Se implementan como tokens por función visual (`studio/src/theme/series.tsx`, `usePalette()`), sin duplicar composiciones. |
| D56 | Explicado fácil 01 | Se aprueban la dirección de la animación, el movimiento, la técnica audiovisual y la estructura narrativa de la previsualización. No se rehace. Se rechazan las voces de Kokoro `ef_dora` y `em_alex`. Están pendientes la elección de voz y de paleta (A Soft Creative, B Modern Editorial, C Playful Intelligence, D EGORA Signature). |

## 2026-12-13 — Nueva dirección creativa (lenguajes audiovisuales)

| # | Tema | Decisión |
|---|---|---|
| D57 | Lenguajes audiovisuales | Se aprueban **EGORA Motion** (2D explicativo), **EGORA Flow** (interfaces, flujos y demos conceptuales) y **EGORA Play** (3D con objetos cotidianos y humor) como nombres provisionales de uso interno. Son independientes de los registros A, B y C y **no son excluyentes**: una producción puede combinarlos. Ver `docs/estrategia/lenguajes-egora.md` y `docs/estrategia/referencias-2026-12.md`. |
| D58 | Principios creativos | Continuidad visual, claridad, curiosidad, personalidad, naturalidad, variedad, identidad y calidad audiovisual. La cabecera fija, los subtítulos karaoke, los intervalos entre cambios y los movimientos de cámara son **recursos**, no obligaciones. El ritmo responde a la narración y a la intención de cada escena. Se evita una plantilla única. |
| D59 | Identidad cromática | Tres capas: marca, narrativa y temática. El lavanda corporativo **no es obligatorio** en cada escena ni en cada video. Los colores narrativos son coherentes dentro de cada producción sin limitar la libertad artística. Logotipo intacto, firma discreta, sin introducciones ni cierres corporativos largos. Familias visuales (Midnight, Editorial, Neon, Pastel, Cinematic, Product) solo como exploración, no como infraestructura. |
| D60 | Infraestructura incremental | No se construyen Camera2D, el kit de interfaces ni el kit de objetos 3D hasta que una producción concreta los necesite. Se reutilizan componentes, herramientas y skills existentes, con ajustes mínimos a las skills (aplicados el 2026-12-13). NOVA sigue en pausa. |
| D61 | Prioridad y voz | Prioridad: terminar Explicado fácil 01. Después, un primer video Flow y luego un primer video Play. Voz: se evalúan ElevenLabs y Gemini **solo en niveles gratuitos**, sin pagos ni suscripciones. Referencia de interpretación: creador de contenido que le explica algo interesante a otra persona; ni robótico, ni institucional, ni publicitario, ni teatral. Kokoro y Chatterbox quedan descartados para la serie. |

## 2026-12-13 — Explicado fácil 01: producción definitiva

| # | Tema | Decisión |
|---|---|---|
| D62 | Explicado fácil 01 | Se aprueban la dirección artística definitiva, la composición, las animaciones y la estructura narrativa. Voz: **Gemini TTS «Achird»** (muestra 04, `gemini-3.8-flash-tts`, nivel gratuito). Paleta: **MC, oscuro expresivo**. Se autoriza el render definitivo con música y efectos que no compitan con la voz. Sin gastos ni publicación automática; NOVA sigue en pausa. La publicación queda pendiente de la revisión final del video. |

## 2026-12-25 — Sincronización con el contexto maestro

| # | Tema | Decisión |
|---|---|---|
| D63 | Contexto maestro | `EGORA_MASTER_CONTEXT.md` (raíz de este repositorio, v1.1) es la referencia central para sincronizar el trabajo entre ChatGPT, Claude y Esteban. El estado verificado por área vive en `docs/PROJECT_STATUS.md`. Este registro (`decisiones.md`) sigue siendo la fuente oficial de decisiones; los IDs DEC-M del contexto maestro solo las resumen. La v1.0 original se conserva sin cambios fuera del repositorio. |
| D64 | Stack web | Las webs de clientes (empezando por la landing de construcción) y el sitio oficial de EGORA se construyen con **Next.js + TypeScript + Tailwind CSS**, como sitios estáticos y **sin backend** por ahora. Viven en repositorios separados de EGORA Studio (D10 sigue vigente para `studio/`). Sin despliegue, dominio ni servicios externos sin autorización. |
| D65 | NOVA | Se reconfirma la pausa de D49. Podría retomarse más adelante en una sesión paralela, solo con autorización expresa. No bloquea contenido ni webs. |
| D66 | Git y GitHub | Sustituye a D11 y a D31: el repositorio se publica en GitHub (`origin`). La rama `main` **no contiene** los archivos de NOVA (modelos `.blend`, hoja de modelo, referencias, canon y scripts de Blender del personaje). NOVA vive en la rama `nova`, creada a partir de `main`. El historial local anterior se conserva en la rama local `respaldo/main-local-2026-12-17` (no publicada). Commits y push solo con autorización expresa del fundador. |
