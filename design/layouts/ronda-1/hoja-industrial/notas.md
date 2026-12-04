# Hoja industrial · notas del layout

Palabras del usuario: «el diseño es parte de una hoja de diseño industrial europeo».

## La idea
La página entera es **un plano**: una hoja de dibujo técnico europea, de las que tienen marco con zonas, lista de piezas, tabla de revisiones, notas generales y cajetín. No es una ficha de producto suelta: es la hoja donde se dibuja el producto, y el producto es Samuel. Cada bloque de un plano real tiene aquí su papel en el portfolio:

| En un plano | En el portfolio |
|---|---|
| Marco con zonas (letras A, B, C… en los lados, números 1-8 arriba y abajo, marcas de centrado ▼ ▲) | Marco de la página. Cada sección y cada ficha sabe en qué zona cae («Detalle 02 · zona E1»), y la navegación lo dice: `B1 proyectos`, `M1 formación`, `Q1 contacto` |
| Vista principal con su cota (`|◀── 123 col × 34 filas ──▶|`) | Hero: el rótulo SAMUEL / SAN JOSÉ / FAULÍN en caracteres, letras en negativo rellenas con los nombres de los proyectos |
| Símbolo del método de proyección (primer diedro, el sistema europeo) | Detalle de la ventana del hero y celda «Sistema» del cajetín, dibujado en ASCII |
| Plano de conjunto con globos de posición `(01)`… | El mapa pequeño de repositorios: buses de tecnologías compartidas (Java, seguridad, C, redes, React·TS, Playwright) que bajan hasta los globos de cada pieza |
| Lista de piezas (pos., denominación, función, material) | La tabla de los nueve proyectos. «Material» son las tecnologías |
| Detalles a otra escala (`DETALLE 01 · ESC 2:1`, `CORTE A-A`) | Una ficha por proyecto con su dibujo, viñetas y la ficha de datos pregunta-respuesta (MODELO, ORIGEN, AUTORÍA, FECHA, MÓDULOS) |
| Tabla de revisiones (A, B, C…) | Formación y experiencia, de la más reciente (G) a la más antigua (A) |
| Especificación de materiales | Habilidades en sus cinco grupos |
| Notas generales numeradas | Los diez logros |
| Cajetín (título, dibujado por, escala, hoja, sistema, revisión) | **El contacto**: correos, GitHub, LinkedIn y CV dentro del cajetín, abajo del todo, donde siempre está en un plano |
| Fin del plano | La regla `+== EOF ====+` con EOF en rojo |

Va con el acabado industrial encendido (`data-industrial="si"`): marcos con esquinas redondas `╭─╮`, tornillos `(+)` con el `+` rojo, etiqueta del detalle en el borde superior y botones entre paréntesis `( escribirme → )`. Las curvas que pidió están en las esquinas, los globos, el símbolo del diedro, el diagrama de cuerdas y la esfera.

## Cómo se navega
- **Cabecera fija:** `SSF · hoja 1/1 · esc. 1:1 · sistema europeo`, tres enlaces con su zona y un `●` rojo delante de la sección activa, el selector discreto de modo (`color / negativo`) y de animación (`V4 / V5 / V3`, V4 activa) y el botón lleno `( invertir ◐ )`.
- **Primera pantalla (escritorio):** el rótulo a la izquierda (7 columnas) y la ventana de la vista principal a la derecha (5) con el `h1`, el titular, el resumen, el punto rojo de Barcelona y los cuatro enlaces. Quién es y cómo escribirle están sin hacer scroll.
- **Proyectos:** primero el plano de conjunto (buses + lista de piezas, en una ventana), después los detalles. RMImon y Computación paralela ocupan el ancho (5 + 7, la segunda en espejo); Movilidad y Drafty 6 + 6; EcoRideSharing y UVash 5 + 7, más pequeñas; Arte en texto y diseno-con-ia 7 + 5; Portfolio es una tira de una línea («esta hoja»). Al pasar por una fila de la lista, por un globo o por una ficha se pone en amarillo la misma pieza en los tres sitios (también con el foco del teclado).
- **Formación y experiencia:** tabla de revisiones (8 columnas) con materiales y datos complementarios al lado (4), y debajo las notas generales a dos columnas.
- **Contacto:** titular ESCRÍBEME en caracteres, la frase (pendiente) y el cajetín. Luego la regla EOF, el pie y la tira inferior del marco.
- **Móvil (390 px):** una columna. Las tablas pasan a filas apiladas, el plano de conjunto usa etiquetas cortas (`SEG.`, `R+TS`, `PW`) y globos sin paréntesis, las zonas pasan a 4 columnas y las tiras laterales se estrechan. Todos los dibujos caben en 37 columnas.

## Lo esencial, cómo está hecho aquí
- **Todo con caracteres:** rótulo y titulares rasterizados en canvas con Unbounded 900 y pintados con JetBrains Mono; campo de fondo con hash fijo (`--campo-caracteres`, densidad 0,5 y 0,42 en el hero); marcos, reglas graduadas `----+----|`, líneas de tablas y del cajetín, tiras de zonas, botones `( … )`, puntos de relleno y dibujos, todo en caracteres y con `aria-hidden`. El texto real está en `h1`, `h2` (ocultos visualmente bajo su titular ASCII), `h3`, tablas, listas y enlaces.
- **Invertir:** V4 Cascada por defecto (View Transitions con `circle()` a `steps(14)`, desde el botón, en ida y vuelta); V5 (una S de caracteres gira 180° y el tema cambia a mitad) y V3 (la página nueva baja fila a fila) en el selector. Con `prefers-reduced-motion` cambia de golpe. El tema se guarda en `localStorage`; sin elección sigue al sistema.
- **Movimiento de identidad:** campo vivo solo en el hero y solo si se ve; rótulo y titulares que se escriben columna a columna al entrar; lucecita roja en cada ficha con desfase; resaltado amarillo de golpe.

## Qué haría falta para construirlo
- **Fuente de caja.** El subconjunto latino de JetBrains Mono que sirve Google Fonts **no trae los caracteres de caja** (`─ │ ╭ ┼ ▶ ●`): caen en otra fuente con otro ancho y desalinean cualquier dibujo por celdas. En este prototipo: los marcos, reglas y tiras se hacen con rellenos flexibles que se recortan (no importa el ancho del carácter) y los dibujos por celdas usan solo ASCII (`+ - | o @ > <`). En la web final conviene autoalojar JetBrains Mono completa (es OFL) para poder usar `─│╭╮` también en los dibujos. No es una fuente nueva, es la misma familia completa.
- **Ligaduras:** JetBrains Mono convierte `-->` en una flecha. Hay que poner `font-variant-ligatures: none` en todo lo que sea arte.
- Componentes: `Hoja` (marco + tiras de zonas con `ResizeObserver`, que publica la zona de cada `id`), `Marco`, `Regla`, `TitularAscii`/`Rotulo` (raster en canvas, cacheado), `Campo` (mejor en canvas o por trozos), `PlanoConjunto` (generado desde `perfil.json`: los buses salen de las `keywords` compartidas), `ListaPiezas`, `Detalle`, `TablaRevisiones`, `Cajetin`, `Invertir`.
- Los buses del plano de conjunto se escriben a mano en el prototipo («Java», «seguridad», «C», «redes» vienen de DESIGN.md; «React·TS» y «Playwright» son keywords reales compartidas por 07, 08 y 09). En la web final se pueden calcular desde `projects[].keywords`, salvo «seguridad» y «redes», que son temas y no keywords.
- La V3 no lleva la barra amarilla: dentro de una View Transition no se puede pintar una capa encima del pseudo-elemento sin darle su propio `view-transition-name`. En la web final, la barra iría como elemento con nombre propio.
- El modo `negativo` solo cambia el atributo `data-invertir`: con dibujos ASCII escritos a mano los dos modos se ven igual. La diferencia aparece cuando haya imágenes convertidas con arte-texto-confianza (reconvertir o invertir).

## Pendientes (`data-pendiente` o huecos)
- **Frase de contacto** junto al cajetín: `[pendiente: frase de contacto, 1-2 líneas]`. `contenido.md` no tiene ninguna frase de contacto aprobada.
- **Hueco del objeto 3D** (`data-objeto`): en el hero, debajo del rótulo, sin nada propio (se ve el campo). La forma la da el usuario. En móvil ocupa 240 px entre el rótulo y la ventana, como pide DESIGN.md; mientras no haya objeto, ese hueco retrasa la ventana del nombre.
- **Dibujos de los proyectos:** los de este prototipo son diagramas escritos a mano con datos reales (bytes de serialización, speedups, 129 MB → 668 KB, 4.800/9.200 líneas, 2.480/4.760 líneas, SSIM 0,770/0,750). Las imágenes convertidas con arte-texto-confianza siguen pendientes de que el usuario las busque. Las órdenes de UVash (`ls -l > lista.txt`…) son ilustrativas.
- **cv.pdf:** el enlace apunta a `cv.pdf`; la ruta real se decide al publicar.
- Portfolio no tiene botón de repositorio (no tiene `url` en perfil.json).

## Choques con lo fijado o con DESIGN.md
- **«Disponible para prácticas»:** DESIGN.md pone el punto rojo junto a ese texto y el árbol de formación con `prácticas/` vacía, pero el brief (cambio del 2026-12-04) dice que la web no habla de prácticas. Aquí el punto rojo acompaña a «Barcelona · curso 2026-27» y la formación no tiene carpeta de prácticas.
- **Hero:** DESIGN.md pide el rótulo a todo el ancho y la ventana superpuesta abajo a la derecha. Con el rótulo a todo el ancho, la ventana tapaba la última letra o quedaba bajo el pliegue a 1440 × 900. Aquí el rótulo ocupa 7 columnas y la ventana 5, al lado, para que nombre y contacto se vean sin scroll.
- **Acabado industrial:** DESIGN.md lo tiene desactivado por defecto; en este concepto va encendido porque es el concepto.
- **Los cuatro proyectos de más** (Arte en texto, diseno-con-ia, Portfolio) no están en el brief, que habla de seis; están en `contenido.md` como «lista» y solo para la web, así que entran como piezas 07-09.
- Ningún color, fuente ni duración se ha cambiado. Las únicas cadenas propias del CSS son los caracteres de línea (`--linea-h`, `--linea-v`), que son contenido y no valores de diseño. El canvas del rasterizador pinta en blanco sobre transparente como máscara interna, que no se ve.
