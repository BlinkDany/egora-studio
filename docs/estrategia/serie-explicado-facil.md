# Serie «Explicado fácil» — identidad mínima (propuesta)

Solo lo necesario para que los episodios se reconozcan entre sí. Registro C (educativo). Lo demás es libre en cada
episodio.

## 1. Tipografía
- Sora 800 para palabras clave y sellos; Sora 700 para el texto cinético; Sora 600 para etiquetas.
- El término técnico de cada episodio aparece **una vez** como sello: bloque lavanda #8585D9, borde y sombra dura
  carbón, texto blanco. Ejemplo: «API».
- Texto cinético: entra palabra a palabra al ritmo de la voz, con caída breve y un leve sobreimpulso. Lo ya dicho se
  atenúa y sube; lo nuevo manda.

## 2. Movimiento
- Resortes amables (rebote leve permitido) para entradas; aceleración para salidas.
- Cada acción tiene **anticipación → acción → reacción**: retroceder antes de lanzar, choque con sacudida, rebote.
- Las escenas no se cortan: un objeto viaja de una a otra. En el episodio 01 es el encebollado y la bandeja.
- La imagen llega 8 frames antes que la voz que la explica.

## 3. Subtítulos
- Grupos de hasta 4 palabras en pastillas blancas; la palabra activa va en lavanda con texto blanco.
- Posición y = 1440 (zona segura inferior). No se muestran durante el gancho, que ya es texto, ni durante la firma.
- Se generan del manifiesto de voz y se exportan también como `.srt`.

## 4. Tratamiento de conceptos técnicos
- Primero la experiencia cotidiana, después el nombre técnico, después un ejemplo real del celular.
- Una sola metáfora por episodio, sostenida de principio a fin, y su límite dicho sin rodeos.
- La definición debe ser correcta aunque se simplifique. En el 01: una API define qué se puede pedir, cómo y qué
  respuesta llega.
- Humor sutil y local (comida, Cuenca, situaciones diarias); nunca a costa del espectador.

## 5. Firma EGORA
- Marco de serie arriba: «EXPLICADO FÁCIL • <pregunta>» en pastilla carbón.
- Cierre de unos 2 s: fondo carbón, logotipo oficial, @egora.tech y la voz «Explicado fácil, con EGORA», con el SFX
  propio «firma».
- Paleta del episodio: fondo blanco a lavanda suave, tinta carbón, acento lavanda y tonos creativos solo en las
  ilustraciones.

## 6. Sonido
- Voz cercana y enérgica, con proveedor intercambiable (`studio/tools/voice/`). SFX propios de `npm run sfx` en
  momentos de acción. Música electrónica ligera con ducking bajo la voz.
