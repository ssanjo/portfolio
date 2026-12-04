# Sistema de diseño · portfolio de caracteres

**La idea:** una hoja blanca hecha de caracteres que se da la vuelta. Un campo gris de caracteres cubre la página; encima, ventanas de papel y bloques negros que pesan más por el gris; el amarillo resalta lo que tocas y el rojo marca los detalles vivos.

No sale de una sola dirección. Junta piezas que el usuario eligió (eleccion.md, «Rondas 3 y 4» y «Confirmaciones antes de la fase 5»):

| Pieza | De dónde sale |
|---|---|
| Colores | ronda-2/c.html (Fijo en decisiones.md) |
| Trío tipográfico A | ronda-2/a.html (Fijo) |
| Campo de caracteres gris como tercera superficie | ronda-3/b.html «Campo» |
| Mapa pequeño de repositorios arriba y fichas grandes debajo | ronda-3/b.html (diagrama de buses) |
| Ficha de datos pregunta-respuesta | ronda-3/a.html (placa industrial) |
| `EOF` al final | ronda-3/c.html |
| Resaltado amarillo al pasar por encima del texto | rondas 2 y 3 |
| Arte de imágenes con arte-texto-confianza | ronda-4/a.html |
| Acabado industrial como opción, ahora con curvas | linea.md, ronda-3/a.html y eleccion.md |
| Animaciones de invertir: V4 favorita, V5 y V3 como opción | decisiones.md, Catálogo y eleccion.md («Revisión del sistema») |
| Hueco para un objeto 3D de caracteres | eleccion.md («Rondas 3 y 4» y «Revisión del sistema») |

Lo que no sale de esos archivos está marcado como **[sistema]**.

Los valores están en `design/tokens.css`. Ningún componente escribe un color, una fuente o una duración a mano.

---

## 1. Color

### Paleta (Fija, sin tocar)

| Token | Papel | Claro | Oscuro |
|---|---|---|---|
| `--color-fondo` | papel, fondo de ventanas | `#FFFFFF` | `#000000` |
| `--color-texto` | tinta: texto, marcos, rótulo, bloques negros | `#000000` | `#FFFFFF` |
| `--color-texto-suave` | gris: etiquetas, tecnologías, notas | `#6B6B6B` | `#949494` |
| `--color-decoracion` | campo de caracteres, reglas, puntos de relleno | `#B8B8B8` | `#474747` |
| `--color-acento` | amarillo: resaltado, hover, foco, selección | `#FFC400` | `#FFC400` |
| `--color-senal` | rojo: detalles vivos | `#D71921` | `#D71921` |
| `--color-sobre-acento` | texto encima del amarillo | `#000000` | `#000000` |
| `--color-sobre-senal` | texto encima del rojo | `#FFFFFF` | `#FFFFFF` |

Los neutros del oscuro son el complemento exacto de los del claro (255 − valor): `6B`↔`94`, `B8`↔`47`. Por eso el oscuro es literalmente el negativo.

### Contraste (fórmula WCAG 2.x, calculado)

| Texto | Fondo | Ratio | Uso permitido |
|---|---|---|---|
| `#000000` | `#FFFFFF` | 21:1 | todo (y su negativo, blanco sobre negro) |
| `#6B6B6B` | `#FFFFFF` | 5,33:1 | texto secundario en claro |
| `#949494` | `#000000` | 6,92:1 | texto secundario en oscuro |
| `#000000` | `#FFC400` | 13,15:1 | resaltado, hover, foco, nodo iluminado, pincel |
| `#FFC400` | `#000000` | 13,15:1 | amarillo como texto, solo sobre bloque negro |
| `#D71921` | `#FFFFFF` | 5,18:1 | rojo como texto pequeño, solo sobre papel blanco |
| `#FFFFFF` | `#D71921` | 5,18:1 | relleno rojo con texto blanco (los dos temas) |
| `#000000` | `#B8B8B8` | 10,59:1 | caracteres de tinta dentro del campo (rótulo en claro) |
| `#FFFFFF` | `#474747` | 9,29:1 | lo mismo en oscuro |

**Combinaciones que no pasan AA y están restringidas (no se cambia ningún color fijo):**

| Combinación | Ratio | Regla |
|---|---|---|
| Rojo sobre negro | 4,05:1 | Nunca texto de menos de 24 px (o 18,66 px en negrita). En oscuro, el texto rojo pequeño pasa a relleno: `--senal-texto` y `--senal-relleno` lo hacen solos. Como punto o gráfico sí (≥ 3:1). |
| Amarillo sobre blanco | 1,60:1 | Nunca texto ni borde que haya que ver. El amarillo siempre es fondo con texto negro. |
| Gris de texto sobre amarillo | 3,34:1 (`#6B6B6B`) y 1,90:1 (`#949494`) | Al resaltar en amarillo, todo lo que haya dentro pasa a negro, también las tecnologías y las notas. |
| Rojo sobre amarillo | 3,25:1 | Solo si es un gráfico (una `x` de nodo caído). Nunca texto. |
| Decoración sobre papel | 1,98:1 y 2,26:1 | Nunca texto que haya que leer. Solo campo, reglas y relleno, con `aria-hidden`. |
| Gris sobre decoración | 2,69:1 | Nunca. El texto no se pone encima del campo. |
| Rojo sobre decoración | 1,79:1 y 2,61:1 | Nunca un rojo que tenga que verse encima del campo. |

**Rojo y el contraste: un aviso.** La nota de decisiones.md se cumple, pero choca con «más detalles en rojo» en el tema oscuro. Allí el rojo pequeño no puede ir como letra suelta y aparece siempre como pastilla roja con texto blanco. El resultado en oscuro es más «sólido» que en claro. Si el usuario quiere el rojo suelto también en oscuro, tendría que ser a 24 px o más.

### Dónde va el rojo (más protagonismo, en detalles)
El usuario pidió «más detalles en rojo», no más superficie roja. El rojo ocupa poco y aparece en muchos sitios. Lista cerrada:
1. El punto de «disponible para prácticas», que parpadea (todas las rondas).
2. El cursor que parpadea tras el nombre (ronda-2/c).
3. Los nodos caídos del diagrama de Computación paralela (`x` en relleno rojo).
4. La cabecera `ac ed 00 05` del objeto serializado de RMImon.
5. **[sistema]** El número de cada proyecto (`01`, `02`…) en el mapa y en las fichas.
6. **[sistema]** El indicador de la sección activa en la cabecera: un `●` rojo delante.
7. **[sistema]** El centro de los tornillos `(+)` del acabado industrial y una lucecita roja por ficha de proyecto que parpadea a destiempo (la «lucecita» que pidió).
8. **[sistema]** La marca `EOF` de la regla final.
9. **[sistema]** El carácter que va delante de la etiqueta de cada regla de sección (`+== 01 ·`, el `01` en rojo).

**[sistema]** Como mucho, unos 6 detalles rojos a la vez en una pantalla, y nunca un área roja mayor que una línea de texto. El rojo no lleva nunca información sola: siempre hay texto al lado.

### El amarillo
Es el color de la interacción: resaltado al pasar por encima de casi todo el texto (filas, fichas, enlaces, nodos), selección de texto, foco, el pincel y la barra de V3. Siempre `--color-acento` de fondo con `--color-sobre-acento` encima.

---

## 2. Superficies: blanco, gris de caracteres y negro

Tres superficies (confirmado en eleccion.md):

1. **Campo** (la «gris»): la página entera es un campo de caracteres en `--color-decoracion`, con densidad `--campo-densidad` (0,5) y los caracteres `.:-=+*/\|` (ronda-3/b, modo «denso»). No es un gris liso: de lejos se lee como gris, de cerca son caracteres. Con `aria-hidden`, sin `user-select` y con `pointer-events: none`.
2. **Ventana de papel**: recorte de `--color-fondo` encima del campo, con su marco de caracteres. **Todo el texto que hay que leer va en una ventana de papel.**
3. **Bloque negro**: `--color-bloque` con `--color-sobre-bloque`. Rótulo en negativo, botón lleno, nodos del mapa, chips. Es lo que el campo gris hace pesar más, así que se usa poco y en lo importante.

En el tema oscuro las tres se invierten: el campo pasa a `#474747` sobre negro, la ventana es negra y el bloque es blanco.

---

## 3. Tipografía (Fija: trío A)

| Familia | Token | Pesos | Para qué |
|---|---|---|---|
| Unbounded | `--fuente-rotulo` | 900 y 700 | Se rasteriza para el rótulo y los titulares en ASCII. Como texto real solo en titulares grandes |
| Familjen Grotesk | `--fuente-texto` | 400 y 500 | Todo lo que se lee: párrafos, frase del hero, fichas |
| JetBrains Mono | `--fuente-mono` | 400 y 700 | Etiquetas, botones, navegación, fichas de datos, marcos, reglas y **todo el arte ASCII** |

Ninguna otra fuente. El arte de arte-texto-confianza se midió con JetBrains Mono, así que el arte va siempre en JetBrains Mono.

### Escala (base 18 px, razón 1,5, de ronda-2/a.html; los `clamp()` son [sistema])

| Token | Móvil → escritorio | Familia y peso | Cuándo |
|---|---|---|---|
| `--texto-xs` | 11 → 12 px | mono 400 | etiquetas de sección, notas, pie |
| `--texto-sm` | 12 → 13 px | mono 400/700 | navegación, botones, tecnologías, fichas de datos |
| `--texto-base` | 16 → 18 px | Familjen 400 | párrafos y descripciones |
| `--texto-md` | 20 → 26 px | Familjen 500 | subtítulos, frase del contacto |
| `--texto-lg` | 22 → 32 px | Familjen 500 | frase del hero |
| `--texto-xl` | 32 → 48 px | Unbounded 700 | nombre del proyecto en las fichas grandes |
| `--texto-2xl` | 40 → 72 px | Unbounded 900 | titulares si no van en ASCII (reducción de datos, fallo del canvas) |
| `--texto-display` | 64 → 112 px | Unbounded 900 | rótulo como texto real si no va en ASCII |

Interlineados: rótulo 0,9 · titular 1,05 · frase 1,2 · subtítulo 1,3 · mono 1,5 · texto 1,55. Medida: párrafos 60ch, fichas 52ch, frase del hero 26ch.

### Tamaños de celda ASCII

| Pieza | Escritorio | Móvil |
|---|---|---|
| Rótulo del hero | 10 px | 5 px |
| Titulares de sección | 7 px | 4,5 px |
| Campo de fondo | 12 / 14 px | igual |
| Marcos | 14 / 18 px | igual |
| Reglas | 13 / 20 px | igual |
| Dibujos y diagramas | 13 px / 1,35 | 11 px |

---

## 4. Layout

- **Contenedor:** hasta `--ancho-max` (1500 px), margen lateral de 12 a 28 px. El campo ocupa el ancho completo de la ventana del navegador, por detrás.
- **Rejilla:** 12 columnas con 18 px de hueco en escritorio y una sola columna por debajo de 820 px.
- **Entre secciones:** 90 px (60 en móvil). Cada sección abre con una regla `+== 0N · etiqueta ====…+` y un titular en ASCII sobre el campo.
- **Orden:** cabecera → hero → proyectos → formación y experiencia → contacto → regla `EOF`.

**Hero.** El rótulo SAMUEL / SAN JOSÉ / FAULÍN ocupa el ancho, pintado en caracteres sobre el campo. La ventana de papel con el `h1`, la frase y los enlaces se monta abajo a la derecha (`--ancho-ventana`, 640 px). El `h1` real está en el HTML.

**Proyectos** (ronda-3/b, con el cambio que pidió):
1. Arriba, un **mapa pequeño** de los seis repositorios unidos por lo que comparten: Java (RMImon, Drafty, EcoRideSharing), seguridad (RMImon, Drafty), C (Paralela, UVash) y redes (Paralela, Movilidad). Los nodos son bloques negros con el número en rojo.
2. Debajo, **una ficha grande por repositorio**. RMImon y Computación paralela ocupan el ancho (o 7 + 5 columnas) con dibujo, diagrama, ficha de datos y botón al repositorio. Movilidad y Drafty, 6 + 6 con dibujo. EcoRideSharing y UVash, más pequeñas. Al pasar por un nodo se resalta su ficha en amarillo, y al revés.
3. Cada ficha lleva una **ficha de datos** pregunta-respuesta con puntos de relleno (`MODELO ...... RMIMON`, `FUNCIÓN`, `ORIGEN`, `MÓDULOS`, `ESTADO`), de ronda-3/a.

**Formación y experiencia:** árbol de carpetas con `prácticas/` vacía (ronda-3/b), junto al texto en una ventana.

**Contacto:** titular ESCRÍBEME en ASCII, frase en `--texto-md` y los enlaces entre corchetes. Después, el pie con la regla final `+== EOF ======… +`.

**Marcos.** Se dibujan con caracteres sobre la ventana de papel y se redibujan con `ResizeObserver`:
- Normal: `+---+` y `|`.
- Industrial: esquinas redondas `╭─╮ │ ╰─╯` con tornillos `(+)`, ver §7.

---

## 5. Lo Esencial: cómo se dibuja todo con caracteres

| Elemento | Técnica |
|---|---|
| Rótulo y titulares | El texto se rasteriza en un canvas con Unbounded 900 y cada celda se rellena con caracteres. En el rótulo, los nombres de los proyectos en bucle (`RMIMON·OPENMP·MPI·CUDA·D3.JS…`) y las letras en negativo (bloque negro). En los titulares, su propia palabra (`PROYECTOS·`). El ASCII va en `<span aria-hidden="true">` y el `h1` o `h2` real va en el HTML, oculto visualmente. |
| Campo de fondo | Bloque de texto generado con un hash fijo por celda (siempre el mismo dibujo) en `--color-decoracion`. En la web final, por secciones o en canvas para no crear cientos de miles de nodos. |
| Marcos, reglas, separadores | Texto mono calculado al ancho de la caja. Reglas con etiqueta: `+== 01 · proyectos ====+`. |
| Botones y enlaces | `[ escribirme → ]`: los corchetes van con `aria-hidden`; el texto del enlace es real. Botón lleno = bloque negro. |
| Dibujos de proyectos | Imágenes convertidas con arte-texto-confianza (`estilo: 'forma-tono'`, `pre: 'tramar(fs)>bordes(0.15)'`, `fondo: 'paper'`, celdas de papel vacías si la luminancia es ≥ 0,98), pregeneradas en el build a 390, 820 y 1440 px. Los dibujos los aporta el usuario. Contenedor `role="img"` con `aria-label`. |
| Diagramas | Escritos a mano en caracteres: la red con nodos `x` en rojo, las barras de speedup con `#` y los bytes `ac ed 00 05`. |
| Objeto 3D en movimiento | Ver §6: hueco reservado; se genera en tiempo real, no es una imagen. La forma la da el usuario. |

---

## 6. Movimiento

El movimiento va casi siempre **a saltos** (`steps()`), como una impresora o un escáner. Nada se desliza suave salvo los giros.

### Invertir (Esencial): dos modos, una favorita y dos opciones
El control `[ invertir ◐ ]` está siempre visible en la cabecera. Por defecto se sigue `prefers-color-scheme` y la elección se guarda. El tema va en `data-tema="claro|oscuro"` en `<html>`; sin el atributo, `tokens.css` sigue al sistema.

**Dos modos** (eleccion.md, «Confirmaciones»), con `data-invertir` en `<html>`:
- **`color`**: cambio de tema normal, de blanco a negro o al revés. Cambian los tokens neutros; los acentos se quedan. El arte de las imágenes se **vuelve a convertir** para el fondo nuevo (opción «se reconvierte» de ronda-4), así que el dibujo se sigue leyendo como el mismo objeto.
- **`negativo`**: la página se ve en negativo exacto, empezando desde el blanco o desde el negro. Los mismos caracteres en el mismo sitio, con los colores al revés, también en el arte (opción «negativo exacto» de ronda-4).
- En los dos modos el amarillo y el rojo **no** se invierten, porque Fijo dice «iguales en los dos temas» (confirmado por el usuario el 2026-12-04). Por eso se hace con tokens y no con `filter: invert()`. Si se invirtieran, el rojo pasaría a cian `#28E6DE` (1,56:1 sobre blanco) y el rojo sobre negro dejaría de ser legible.

**Animaciones** (Catálogo completo en §9). La favorita del usuario es **V4 Cascada**, «la onda expansiva» (eleccion.md, «Revisión del sistema»). V5 y V3 se dejan listas como opción:

| | Qué hace | Valores |
|---|---|---|
| **V4 · Cascada** (favorita, por defecto) | El negativo se propaga en círculo desde el botón, a saltos, como una onda expansiva | View Transitions con `clip-path: circle()`, 900 ms, `steps(14)` |
| V5 · La S que gira (opción) | Una S de caracteres llena la pantalla, gira 180° y sigue siendo la misma. El tema cambia a mitad del giro | aparece en 160 ms `steps(4)`, gira 1100 ms `--curva-giro`, cambio a 710 ms |
| V3 · Selección (opción) | Una barra amarilla baja fila a fila y deja cada fila invertida | View Transitions, filas de 28 px, 45 ms por fila |

- Por defecto, la ida es V4 (decisión del usuario).
- **[sistema]** La vuelta también es V4: la onda sale otra vez desde el botón y crece (no es un círculo que se encoge). Así el gesto es el mismo en los dos sentidos y la onda siempre trae el tema nuevo. La ida y la vuelta se siguen configurando por separado, así que V5 y V3 se pueden poner en cualquiera de las dos.
- Sin View Transitions, el tema cambia de golpe.
- Durante la animación, el amarillo y el rojo no cambian de tono (por eso no hay capas en modo diferencia).

### Movimiento de identidad
- **Campo vivo:** cada 140 ms cambian 40 caracteres del campo. Solo alrededor del rótulo y en la pantalla visible.
- **Lucecitas:** el punto rojo de «disponible» y la lucecita de cada ficha parpadean con `steps(1)` a 1,6 s; **[sistema]** cada una con un desfase distinto, para que no vayan a la vez.
- **Entrada:** el rótulo y los titulares se escriben columna a columna (900 ms, `steps(36)`) la primera vez que entran en pantalla.
- **Resaltado:** al pasar por encima de una fila, ficha, nodo o enlace, el fondo pasa a amarillo de golpe, sin transición.
- **Hueco para un objeto 3D de caracteres (eleccion.md, «Rondas 3 y 4» y «Revisión del sistema»):** la página reserva un hueco para un objeto 3D que se mueve y se calcula fotograma a fotograma en caracteres, para que se vea que el ASCII se genera en vivo. **La forma está pendiente:** la dará el usuario más adelante (un dibujo y cómo gira) y el sistema no elige ninguna. El constructor deja el componente preparado para recibir esa forma, sin ningún objeto de ejemplo.
  - Reglas técnicas: como mucho `--objeto-fps` (24) fotogramas por segundo; se para fuera de pantalla (`IntersectionObserver`) y con la pestaña oculta; lleva `aria-hidden="true"`; va en JetBrains Mono a `--ascii-arte`; con movimiento reducido se queda en un fotograma fijo.
  - **[sistema]** Posición: en el hero, a la izquierda de la ventana de papel (que va abajo a la derecha), encima del campo y debajo del rótulo. En móvil va entre el rótulo y la ventana.
  - **[sistema]** Tamaño: un cuadrado de `--objeto-hueco` (`clamp(240px, 32vw, 460px)`), lo bastante grande para leerse como objeto sin competir con el rótulo.
  - **[sistema]** Mientras no haya forma, el hueco no muestra nada propio y se ve el campo de caracteres de detrás. En la web publicada no hay marco, texto de «pendiente» ni objeto provisional.
- **Pincel (opción):** el cursor deja caracteres sobre amarillo que se apagan en 600 ms, `steps(4)`. Solo con ratón.
- **Luz del rótulo (opción, ronda-4):** una luz radial que sigue al puntero y aclara los caracteres del rótulo. El usuario la guarda «como posible opción»; desactivada por defecto.

### Qué nunca se anima
- El texto que hay que leer: ni párrafos ni enlaces se mueven, tiemblan o cambian de carácter.
- Nada parpadea más de 3 veces por segundo.
- El campo nunca cambia detrás del texto de una ventana.
- Nada se anima en bucle si no se ve.

### `prefers-reduced-motion: reduce`
Versión estática completa: el tema cambia de golpe (sin V1-V6), no hay entrada, ni campo vivo, ni pincel, ni luz. El objeto se queda en un fotograma fijo y las lucecitas, encendidas sin parpadear. Los tokens de duración pasan a `0ms` y el JS además lo comprueba con `matchMedia`.

---

## 7. Acabado industrial (opción: activable, no fijo)

`data-industrial="si"` en `<html>`. Inspirado en la ficha de producto de diseño industrial, sin copiar a ninguna marca. Cambio que pidió el usuario: **«faltan más curvas, círculos, no tanta recta»**.
- Marcos con esquinas redondas `╭──╮ │ ╰──╯` y el papel de debajo con `--radio-industrial`.
- Tornillos `(+)` en las esquinas, con el `+` en rojo.
- **[sistema]** Órbitas: círculos y arcos de caracteres alrededor del rótulo y de los dibujos de proyecto («esos círculos, curvas alrededor del producto»), rasterizados como el rótulo, en `--color-decoracion`.
- **[sistema]** Puertos de contacto como conectores redondos `( o )──( o )` y botones con paréntesis `( escribirme → )` en vez de corchetes.
- Cota del rótulo (`|<--- 230 col × 73 filas --->|`), número de serie en cabecera y pie, códigos `MOD-01` y etiquetas en mayúsculas espaciadas (`--tracking-etiqueta-industrial`).
- Las reglas graduadas (marca cada 5 y 10 caracteres) se mantienen, pero **[sistema]** solo en las reglas de sección, no en las cajas, para que dominen las curvas.

---

## 8. Sí / No

**Sí**
1. Todo el texto que hay que leer va sobre una ventana de papel, nunca directamente sobre el campo.
2. Todo lo decorativo en ASCII (rótulo, titulares, campo, marcos, corchetes, órbitas, objeto) lleva `aria-hidden="true"`, y el texto real está en `h1`, `h2`, `a` y `p`.
3. Todos los colores, fuentes, tamaños y duraciones salen de `tokens.css`.
4. El arte de imágenes va en JetBrains Mono y se pregenera en el build. En el navegador solo se genera en vivo lo que se mueve (campo vivo, objeto, luz).
5. Al resaltar en amarillo, todo lo que hay dentro pasa a `--color-sobre-acento`, gris incluido.
6. El rojo pequeño se pinta con `--senal-texto` y `--senal-relleno`, que en oscuro lo convierten solo en una pastilla roja con texto blanco.
7. El foco es siempre `--foco-contorno` más `--foco-halo`, en todo lo que se puede pulsar.
8. Los dos modos de invertir funcionan con V4 Cascada (la favorita, por defecto en ida y vuelta) y con las opciones V5 y V3, desde blanco y desde negro. Las V1, V2 y V6 se quedan en el código como opción del catálogo.
9. Hay al menos un detalle rojo en cada pantalla, y en cada ficha de proyecto hay algo que se mueve (lucecita, diagrama o campo), para que no se sienta vacía.
10. La página termina con la regla `EOF`.

**No**
1. Nada de rojo como texto pequeño sobre negro, ni de amarillo como texto sobre blanco.
2. No se añaden fuentes ni colores, ni grises intermedios, transparencias de color, gradientes, sombras difusas o glassmorphism.
3. Nada de verde de terminal ni de prompt verde sobre negro.
4. No se usa `filter: invert()` ni `mix-blend-mode: difference` para invertir, porque los acentos cambiarían de tono.
5. No hay superficies rojas grandes: el rojo es punto, cursor, cifra o pastilla.
6. No hay tres tarjetas iguales en fila ni iconos genéricos.

---

## 9. Catálogo que sigue abierto (el constructor lo deja preparado)

Cada opción se controla con un atributo `data-*` en `<html>` y se puede fijar por URL, como en las rondas 3 y 4. **[sistema]** El panel de ajustes de las rondas no va en la web final. Solo quedan a la vista `[ invertir ◐ ]` y, **[sistema]**, un selector discreto de modo (`color / negativo`) junto a él.

| Opción | Valores | Por defecto |
|---|---|---|
| Animación de ida | V1 Moneda · V2 Ecualizador · V3 Selección · **V4 Cascada (favorita)** · V5 La S · V6 Fotocopiadora · al azar | V4 |
| Animación de vuelta | igual | V4 [sistema] |
| Forma del objeto 3D | pendiente: la da el usuario | ninguna, hueco vacío [sistema] |
| Modo de invertir | color · negativo | color [sistema] |
| Acabado industrial | no · sí (con curvas) | no |
| Luz del rótulo | quieta · sigue al ratón | quieta [sistema] |
| Pincel del cursor | no · sí | no [sistema] |
| Campo vivo | no · sí | sí |
| Entrada | se escribe · recarga · nada | se escribe |

V5 La S y V3 Selección se quedan como opciones elegibles. V1 Moneda (bloques que giran 180° en cadena, canto amarillo), V2 Ecualizador (cortina por columnas a saltos) y V6 Fotocopiadora (franja de rayas grises a saltos) no son favoritas, pero no se pierden: sus valores están en `tokens.css` (`--v1-*`, `--v2-*`, `--v6-*`).
