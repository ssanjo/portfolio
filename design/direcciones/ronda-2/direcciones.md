# Direcciones de arte · ronda 2

Las tres salen del mismo moodboard (A · Rótulo como imagen + C · Grano y caracteres) y de lo que pidió el usuario tras la ronda 1:

- **El gesto de invertir es el protagonista.** Le gustaron el giro de la S (B de la ronda 1) y la propagación a saltos (C). Cada dirección nueva tiene su propia manera de dar la vuelta a la página: A gira bloques como monedas, B la recarga por columnas como un ecualizador y C la recorre fila a fila con una barra de selección.
- **Casi todo hecho con caracteres.** En el prototipo se ve en el rótulo de A (pintado con los nombres de sus proyectos), en la tipografía de puntos y el anillo de B y en la columna hexadecimal de C, que es el volcado real del texto. En la web final se puede llevar más lejos.
- **Paleta tipo Nothing.** Blanco y negro de base, y como detalles ocultos el amarillo #FFC400 que le gustó más un rojo #D71921. Son los mismos en los dos temas.

Contraste comprobado con la fórmula WCAG: negro sobre blanco 21:1; gris secundario #6B6B6B sobre blanco 5,3:1 y su negativo #949494 sobre negro 6,9:1. Negro sobre amarillo 13,2:1; blanco sobre rojo 5,2:1. El rojo sobre negro da 4,05:1, así que nunca se usa para texto normal sobre fondo negro: solo como relleno con texto blanco, como punto o como gráfico (3:1 basta). Los grises claros (#BDBDBD, #D4D4D4, #B8B8B8 y sus negativos) solo se usan en caracteres de fondo, puntos y reglas decorativas. El foco del teclado es un contorno del color de la tinta con un halo amarillo, para que se vea en los dos temas.

---

## A · Cara y cruz
**Idea:** la página es una moneda hecha de caracteres. Al invertir el tema, cada bloque gira 180° sobre sí mismo, uno detrás de otro, y cae del otro lado en negativo, con un canto amarillo que solo se ve mientras gira.

- **Qué toma del moodboard:** el rótulo negro, pesado y curvo de borde a borde de uncut.wtf, pero pintado en ASCII como maximiliankaspar y ertdfgcvb. Las reglas `+-----+` y los rótulos en mono de la familia C. Del ULTRASWAN, la idea de que dar la vuelta a la imagen es parte del mensaje.
- **En qué se separa:** el ASCII del rótulo no es ruido: los caracteres son los nombres de sus proyectos en bucle (RMIMON·OPENMP·MPI·CUDA·D3.JS…). De lejos se lee SAMUEL / FAULÍN y de cerca se lee su trabajo. Cada proyecto lleva su propio diagrama en ASCII (la red de estaciones con los nodos caídos en rojo, las barras de speedup con `#`).
- **Tipografía:** Unbounded 900 (rótulo y titulares), Familjen Grotesk (texto), JetBrains Mono (ASCII y rótulos).
- **Movimiento:** la vuelta en cadena de bloques (70 ms entre uno y otro, canto amarillo a 90°), el rótulo que se escribe columna a columna al cargar, un pincel amarillo bajo el cursor y un punto rojo de grabación junto a «disponible para prácticas».
- **Riesgos:** el giro de bloques con `rotateY` es vistoso pero, si hay muchos bloques, la vuelta completa dura demasiado: en la web conviene agrupar por secciones. Unbounded es muy ancha y en móvil el rótulo se parte en cuatro líneas (SAM / UEL / FAU / LÍN), lo que lo hace más alto que la pantalla si no se controla. El rótulo en ASCII tiene que llevar el nombre también como texto real (lo lleva, en el `h1`).
- **Público:** la más equilibrada. El reclutador lee nombre, frase y proyectos sin esfuerzo; el que pulsa el botón se lleva la sorpresa. Es la que mejor continúa lo que le gustó de la ronda 1.

## B · Matriz
**Idea:** la web es una pantalla de puntos, como la trasera de un móvil Nothing. Los titulares están hechos de puntos encendidos, el fondo es una rejilla de puntos apagados y al invertir el tema la pantalla se recarga columna a columna, a saltos, como un ecualizador.

- **Qué toma del moodboard:** el carácter como pincel de la familia C, llevado al punto mínimo (un solo carácter, el punto). Del rótulo de la familia A, la masa: Doto a peso 900 es pesada y redonda, y llena el ancho. Las pastillas redondeadas de uncut.wtf para enlaces, muestras y filas.
- **En qué se separa:** es la que más se acerca a la referencia Nothing que pidió el usuario: tipografía de matriz de puntos, paneles redondeados tipo widget, punto rojo de grabación. Cambia la grotesca neutra por una tipografía con más personalidad en todos los titulares, no solo en el nombre.
- **Tipografía:** Doto 900 con el eje ROND al máximo (rótulo y titulares), Schibsted Grotesk (texto), Azeret Mono (rótulos en mayúsculas).
- **Movimiento:** la recarga por columnas con `steps()` y retrasos al azar, el anillo de seis segmentos del hero (uno por proyecto, que se encienden con el scroll y se ponen amarillos al pasar el cursor), los titulares que se redondean punto a punto al entrar (eje ROND de 0 a 100), y la bandera roja de RMImon que solo aparece si la pides.
- **Riesgos:** Doto es ilegible por debajo de unos 28 px, así que solo vale para titulares y cifras; todo lo que haya que leer va en Schibsted. Se puede leer como homenaje directo a Nothing, y eso es bueno solo si se nota que es intencionado. La rejilla de puntos del fondo tiene que quedarse muy clara para no ensuciar el texto (va siempre sobre caja de papel).
- **Público:** empresas de producto y de hardware, y gente de diseño, que reconocen la referencia. Es la más «de marca» y la más fácil de recordar visualmente.

## C · Volcado (la arriesgada)
**Idea:** la página entera es el volcado hexadecimal de sí misma: offset a la izquierda, los bytes reales de cada texto en medio y la columna legible a la derecha. El tema oscuro es literal: XOR 0xFF, todos los bits al revés.

- **Qué toma del moodboard:** la columna de caracteres de ertdfgcvb y la rejilla fina con texto grande encima de maximiliankaspar. El rótulo pesado y curvo de la familia A, en Tilt Warp. El blanco y negro con minimalismo negro.
- **En qué se separa, y por qué es la arriesgada:** abandona la idea de imagen y convierte la estructura de la página en el concepto. Los bytes no son decoración: son el UTF-8 real del texto de cada fila (`53 61 6d 75 65 6c` es «Samuel») y al invertir se cambian por su complemento. RMImon se presenta con un objeto Java serializado de verdad cuya cabecera `ac ed 00 05` se marca en rojo: el fallo del reto se ve en los propios bytes. Es la que más habla de ingeniería y la que menos se parece a un portfolio.
- **Tipografía:** Tilt Warp (rótulo y titulares), Spline Sans Mono en todo lo demás, con su cursiva para las notas.
- **Movimiento:** una barra de selección amarilla baja fila a fila al invertir (45 ms por fila) y deja cada fila en negativo con los bytes complementados; la columna hexadecimal se escribe al cargar como si la página se leyera de disco; un cursor rojo parpadea tras el nombre; seleccionar texto lo pinta de amarillo.
- **Riesgos:** puede leerse como estética «hacker» de cliché si se cuela un verde o un prompt; aquí no hay ninguno de los dos y debe seguir así. La columna hexadecimal es ruido para quien no la entiende: se queda en gris claro, oculta a lectores de pantalla y en móvil se reduce a dos líneas bajo el texto. Todo en mono cansa en textos largos (formación y experiencia), y Tilt Warp tiene que aguantar el contraste de carácter frente a la mono.
- **Público:** equipos técnicos, sobre todo de seguridad, sistemas y backend, que van a reconocer el volcado, la cabecera de serialización y el XOR. Es la más memorable para ese público y la que más se juega con el resto.

---

## Resumen
| | Concepto | Cómo se invierte | Caracteres | Riesgo |
|---|---|---|---|---|
| A | Cara y cruz | cada bloque gira como una moneda, canto amarillo | rótulo pintado con los nombres de sus proyectos, diagramas ASCII | bajo |
| B | Matriz | la pantalla se recarga por columnas, a saltos | tipografía y anillo de puntos | medio |
| C | Volcado | barra de selección fila a fila, XOR 0xFF | la columna hexadecimal es el texto real | alto |
