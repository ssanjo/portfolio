# Ronda 3 · páginas completas (fase 4b)

Tres páginas enteras (hero, proyectos, formación y experiencia, contacto) que siguen la línea: colores fijos, solo las ocho familias, toda la página hecha con caracteres y la página que se invierte. Las tres son una mezcla de A, B y C de la ronda 2, como pidió el usuario. Se diferencian en la composición y en la combinación recomendada de lo que sigue abierto.

## Lo común: el panel «ajustes»
Abajo a la derecha, cada página tiene un botón discreto `[ ajustes · probar combinaciones ]`. Abre un panel que no forma parte de la web final y cambia en directo:

| Control | Opciones |
|---|---|
| trío entero | A, B, C (pone las tres fuentes de golpe) |
| rótulo / texto / mono | Unbounded, Doto, Tilt Warp · Familjen, Schibsted, Spline · JetBrains, Azeret, Spline (se mezclan entre tríos; el rótulo ASCII se vuelve a pintar con la fuente elegida) |
| ascii | denso (campo de caracteres por toda la página y letras en negativo), medio, trazo (solo el contorno de las letras y nada de campo) |
| proyectos | lista, tarjetas dibujadas en ASCII, diagrama protagonista |
| industrial | no / sí |
| invertir: ida / vuelta | V1-V6 del catálogo o «al azar». La ida (claro → negativo) y la vuelta pueden ser animaciones distintas: es la forma de **mezclar animaciones** que pidió el usuario |
| entrada | el rótulo y los titulares se escriben columna a columna, se recargan fila a fila o no se mueven |
| cursor | pincel (deja caracteres del pincel sobre amarillo al mover el ratón) o nada |
| campo vivo | el campo de caracteres del hero se mueve o se queda quieto |

La combinación queda en la dirección de la página (por ejemplo `b.html?rot=d&ascii=medio&ida=v1`), así que se puede copiar el enlace para comparar. El botón `[ recomendada ]` vuelve a lo que propongo para esa página. Con `prefers-reduced-motion` no se mueve nada: el tema cambia de golpe, no hay entrada, pincel ni campo vivo, y el punto rojo deja de parpadear.

## El acabado industrial (opción, no fijo)
Inspirado en cómo se presenta un producto de diseño industrial, sin copiar a ninguna marca: nada de su tipografía, sus glifos ni su logotipo. Lo que se toma es la actitud de ficha técnica y de objeto montado:
- placa de datos en ASCII (modelo, función, origen, módulos, estado) y número de serie en la cabecera y el pie;
- cota encima del rótulo con su tamaño en columnas × filas;
- reglas graduadas con una marca cada 5 y 10 caracteres y código de módulo (MOD-01…);
- tornillos `(+)` en las esquinas de todos los marcos;
- etiquetas en mayúsculas espaciadas y códigos de pieza en las tarjetas (MOD-11…);
- los enlaces de contacto como puertos (PUERTO 1 · escribirme…) y, en A, un conector dibujado `( o )------( o )`.

En A está activado por defecto; en B y C, desactivado. Se enciende en cualquiera desde el panel.

---

## A · Ficha técnica
**Idea:** el portfolio como la ficha de un producto: un rótulo enorme con su cota encima, una placa de datos al lado del nombre y los proyectos como módulos atornillados de distintos tamaños.

- **Recomendada:** Doto (rótulo) + Schibsted Grotesk (texto) + JetBrains Mono · ascii medio · tarjetas · industrial sí · ida V1 moneda, vuelta V2 ecualizador · entrada «recarga».
- **Composición:** rejilla de módulos de 12 columnas: RMImon (7) y Computación paralela (5) con titular en ASCII, diagrama y botón al repositorio; Movilidad y Drafty (6 y 6) con su dibujo; EcoRideSharing y UVash como menciones con su miniatura. Formación como un diagrama de recorrido (UVa → SICUE → prácticas) junto a un módulo de experiencia.
- **Del moodboard:** la masa del rótulo (ronda 2 A), la matriz de puntos de Doto y las reglas `+--+` (B y C). La moneda que gira bloque a bloque encaja con los módulos.
- **Riesgos:** Doto se pinta en ASCII fundiendo sus puntos (si no, el nombre no se lee); en «medio» el rótulo se lee bien en escritorio y justo en móvil. Las tarjetas son las que más se parecen a un portfolio normal, aunque no hay tres iguales en fila. El acabado industrial puede cansar si se activa todo a la vez: las cotas y la placa suman ruido a lo que el reclutador necesita leer.
- **Público:** empresas de producto y hardware, y equipos que valoran el orden. La más clara para leer en un minuto.

## B · Campo
**Idea:** la página entera es un campo de caracteres y el contenido son ventanas de papel recortadas en él. El nombre en tres líneas ocupa la pantalla, con las letras en negativo y los nombres de los proyectos escritos dentro.

- **Recomendada:** Unbounded 900 + Familjen Grotesk + Azeret Mono · ascii denso · diagrama · industrial no · ida V4 cascada, vuelta V5 la S · entrada «se escribe» · cursor pincel · campo vivo.
- **Composición:** el hero es solo rótulo; la ventana con la frase y los enlaces se superpone abajo a la derecha. Los proyectos se presentan con un **diagrama de buses** como un circuito: Java une RMImon, Drafty y EcoRideSharing; seguridad, RMImon y Drafty; C, Computación paralela y UVash; redes, Computación paralela y Movilidad. Debajo van las seis fichas (las dos primeras con su dibujo); al pasar por un nodo se ilumina su ficha en amarillo y al revés. La formación es un árbol de carpetas con `prácticas/` vacía, que es el mensaje.
- **Del moodboard:** el carácter como pincel y la textura de fotocopia hecha con caracteres (C de la ronda 1), la masa de Unbounded (A de la ronda 2). Es la que más cumple «toda la página dibujada con ASCII».
- **Riesgos:** la más cargada. El campo de fondo nunca lleva texto que haya que leer y todo lo legible va sobre papel, pero en móvil el diagrama queda muy pequeño (ahí mandan las fichas de debajo). La S que gira tapa la pantalla un segundo. Puede parecer ruido a un reclutador con prisa si el campo vivo y el pincel están encendidos a la vez.
- **Público:** estudios creativos, equipos de producto con cultura de diseño, gente que recuerda la web por la sensación. La más memorable. **Es la que estira el moodboard hacia lo arriesgado.**

## C · Volcado en blanco
**Idea:** mucho blanco y caracteres solo como trazo: el nombre dibujado con el contorno de sus letras y, a la izquierda de cada bloque, el volcado hexadecimal real de su texto, que al invertir se convierte en su complemento (XOR 0xFF).

- **Recomendada:** Tilt Warp + Spline Sans Mono (texto y mono) · ascii trazo · lista · industrial no · ida V3 selección, vuelta V6 fotocopiadora · entrada «se escribe».
- **Composición:** dos columnas en escritorio (volcado | contenido) con 150 px de aire entre secciones. Proyectos en lista, con dibujo solo en los dos primeros. Formación en filas fechadas. El contacto es un índice con puntos de relleno (`correo ........ [ escribirme → ]`). Un cursor rojo parpadea tras el nombre.
- **Del moodboard:** el volcado de la ronda 2 C, el minimalismo de rauno.me y el blanco y negro de noth.in. Del ULTRASWAN, el vacío.
- **Riesgos:** el trazo es lo más fino: en titulares pequeños o en móvil cuesta leer la palabra dibujada (el texto real está en el HTML, pero el efecto se pierde). Todo en mono cansa en textos largos. La columna hexadecimal solo tiene sentido para quien la entiende; en móvil se reduce a dos líneas.
- **Público:** equipos técnicos de backend, sistemas y seguridad. La más sobria y la que menos distrae.

---

## Resumen
| | Concepto | Trío recomendado | ASCII | Proyectos | Invertir (ida / vuelta) | Industrial |
|---|---|---|---|---|---|---|
| A | Ficha técnica | Doto + Schibsted + JetBrains | medio | tarjetas | V1 moneda / V2 ecualizador | sí |
| B | Campo | Unbounded + Familjen + Azeret | denso | diagrama | V4 cascada / V5 la S | no |
| C | Volcado en blanco | Tilt Warp + Spline Sans Mono | trazo | lista | V3 selección / V6 fotocopiadora | no |

## Contraste
Comprobado con la fórmula WCAG sobre los colores fijos: tinta sobre papel 21:1; gris #6B6B6B sobre blanco 5,3:1 y #949494 sobre negro 6,9:1; negro sobre amarillo 13,2:1 (hover, foco, nodo iluminado, pincel); blanco sobre rojo 5,2:1 (cabecera `ac ed 00 05`, nodos caídos). El rojo nunca va como texto sobre negro: solo como relleno, punto o cursor. La decoración (#B8B8B8 / #474747) solo se usa en el campo de fondo, en las reglas, en los puntos de relleno y en el volcado hexadecimal, todo con `aria-hidden`. En el negativo de C, el volcado pasa a #6B6B6B (decorativo).

## Qué falta y cómo se haría en la web final
- El rótulo y los titulares se rasterizan en un canvas y se convierten en caracteres con JavaScript al cargar y al cambiar el tamaño. En React iría en un componente que lo calcule una vez por tamaño (o se pregenere en build para el primer pintado) y se vuelva a pintar con ResizeObserver.
- El campo de fondo de B es un único bloque de texto del alto de la página. En la web final conviene pintarlo en canvas o por secciones para no generar cientos de miles de caracteres.
- V3, V4 y V6 usan View Transitions. Sin soporte, el tema cambia de golpe.
- Datos que hay que confirmar: el curso del intercambio (puse 2026-27), si Drafty y RMImon cuentan como «experiencia» y los enlaces reales (correo, GitHub, LinkedIn, cv.pdf), que aquí van con `#`.
