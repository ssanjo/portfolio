# Captura la bandera · notas del layout

## La idea
La web es un CTF con cuatro niveles, como RMImon. Cada sección es un nivel (`0 · reconocimiento`, `1 · proyectos`, `2 · formación y experiencia`, `3 · contacto`). Hay una bandera, `flag{mira_dos_veces}`, partida en tres trozos escondidos en la propia página. Con los tres se «envía» la bandera en el nivel 3 y se abre un premio: un mensaje y un botón para escribirle con la bandera en el asunto.

Los tres trozos salen del concepto y de lo Esencial:
1. **Dar la vuelta a la página.** El primer trozo se consigue al pulsar `[ invertir ◐ ]`. La animación de invertir (V4 Cascada) pasa a ser parte del juego, y la pista «mira dos veces» viene de ULTRASWAN.
2. **Deserializar el objeto de RMImon.** Un volcado hexadecimal que empieza por `ac ed 00 05` (en rojo). Al pulsar `[ deserializar ]`, la columna de texto se imprime fila a fila y aparece `dos_` en amarillo. Es el fallo del reto contado con un gesto: el servidor se fía de lo que trae el objeto.
3. **Provocar el apagón.** La red de estaciones de Computación paralela, en caracteres. Al pulsar, el fallo se propaga a saltos con nodos `x` rojos. Cuando la cascada se para, sale `veces}`.

**El reto nunca tapa nada.** El contenido completo se lee sin jugar, y la ventana del hero lo dice: «Toda la web se lee sin jugar». Para el reclutador con prisa está `[ tengo prisa: ver la solución ]`, que resuelve los tres retos y rellena la bandera. También funciona con `?solucion` en la URL. Todo el contacto está siempre a la vista: la bandera solo abre un extra.

## Cómo se navega
- **Cabecera fija:** el nombre, los cuatro niveles (`[ 0 · inicio ]`… con `●` rojo en el activo), el **marcador** de banderas (`░░░ 0/3`, cada trozo pasa a `█` rojo) y `[ invertir ◐ ]`. En móvil los niveles se quedan en el número y el marcador pierde la palabra (la conserva para lectores de pantalla).
- **Nivel 0:** el rótulo SAMUEL / SAN JOSÉ / FAULÍN rasterizado en Unbounded 900, con las letras en bloque negro rellenas de `RMIMON·OPENMP·MPI·CUDA…` y el campo al 0,42 alrededor. Abajo a la derecha, la ventana de papel con el `h1`, el titular, el resumen, los enlaces y la lista de los tres retos con su estado `[ ]` / `[x]`. A la izquierda queda el hueco del objeto 3D (`--objeto-hueco`), vacío, como pide DESIGN.md.
- **Nivel 1:** titular PROYECTOS en ASCII y un **tablero** de retos en forma de tabla (sustituye al mapa pequeño de repositorios: es la versión CTF de ese mapa). Las filas se resaltan en amarillo y llevan a su ficha. Debajo van las fichas: RMImon (7 + 5) y Computación paralela (5 + 7, al revés) a todo el ancho con la ficha de datos y la prueba interactiva; Movilidad y Drafty, 6 + 6 con diagrama; EcoRideSharing y UVash, 6 + 6 más pequeñas y con marco gris; y los tres proyectos personales en una lista «fuera de concurso».
- **Nivel 2:** titular TRAYECTORIA. A la izquierda, el árbol `~/` de formación, la lista de formación y la experiencia (Sugus primero). A la derecha, los diez logros como **«banderas ya capturadas»** (`[x] 2026 …`) y un «inventario» con habilidades, idiomas, títulos e intereses.
- **Nivel 3:** titular ESCRÍBEME. A la izquierda, los canales (los dos emails, GitHub, LinkedIn y el CV). A la derecha, el formulario «enviar la bandera». Con la bandera correcta se abre el premio: una bandera en caracteres con relleno rojo, «ACCESO CONCEDIDO» y el enlace `mailto:` con la bandera en el asunto.
- Pie con la regla `+== EOF ===…+`.

Se usa entero con teclado: los retos son `<button>`, el formulario es un `<form>` con `<label>`, y los resultados se anuncian con `aria-live`. El ASCII decorativo lleva `aria-hidden`, los titulares reales son `h2` ocultos y los diagramas que dan información (speedup, barras de tests, JWT, UVash) son `role="img"` con `aria-label`.

## Tokens y lo Esencial
- Solo tokens de `design/tokens.css` (enlazado con `../../../tokens.css`): colores, fuentes, tamaños de celda, duraciones, pasos y foco. No hay ningún hex en el HTML.
- Todo con caracteres: campo de fondo, rótulo y titulares rasterizados, marcos `+--+ |` redibujados con `ResizeObserver`, reglas `+== 0N ·`, botones `[ ]`, diagramas y volcado hexadecimal.
- Invertir: V4 Cascada con View Transitions y `clip-path: circle()` desde el botón, `--v4-pasos`. Sin View Transitions o con movimiento reducido, el cambio es de golpe. Se guarda en `localStorage` y, sin elección, se sigue el sistema.
- Rojo, en la lista cerrada de DESIGN.md: números de proyecto, `●` del nivel activo, cursor del nombre, lucecitas, `ac ed 00 05`, nodos `x`, la cifra de las reglas y `EOF`. Además, **[nuevo]** los trozos capturados del marcador y el relleno de la bandera del premio (siempre como gráfico, nunca como texto suelto sobre negro).
- Contraste: solo combinaciones de la tabla de DESIGN.md (21:1, 5,33:1, 6,92:1, 13,15:1, 5,18:1). El amarillo solo es fondo con texto negro.

## Qué haría falta para construirlo
- Componentes: `Cabecera` (niveles, `Marcador`, `BotonInvertir`), `RotuloAscii` (canvas → celdas, ya escrito en el prototipo), `Ventana` con `Marco`, `Regla`, `Tablero`, `FichaProyecto`, `RetoDeserializar`, `RetoApagon`, `EnviarBandera` y `Premio`. Un `useBanderas()` con contexto y `sessionStorage` para el estado de los tres trozos.
- Los datos salen de `perfil.json`. Hay que añadir, fuera de `perfil.json` o en un `retos.ts`, la bandera, los trozos y las pistas. La bandera no es un secreto: está en el JS del cliente, y está bien así (quien la saque del código también ha jugado).
- Campo: en la web final, por tramos o en canvas (aquí son bloques de 40 filas, y el campo vivo solo toca los que están en pantalla).
- El volcado hexadecimal es una aproximación a un objeto Java serializado (cabecera, clase `rmimon.Criatura`, campo `flag2`), no un volcado real. Si Samuel quiere, se puede sacar un objeto real serializado de RMImon.
- La red del apagón es una simulación de juguete (BFS con probabilidad fija y semilla), no el código del proyecto.
- Falta aplicar el modo `negativo` y el selector de modo (`color / negativo`) y las opciones V5 y V3, que DESIGN.md pide dejar preparadas. Aquí solo está V4 en los dos sentidos.
- Los marcos verticales se ven con flecos de color en las capturas de Windows (suavizado ClearType sobre `│` escalado). En la web final conviene dibujar los lados sin `scaleY`, con el número exacto de filas.

## Pendientes (`data-pendiente`)
- **Frase de contacto** (nivel 3), 1-2 líneas. No está en `contenido.md` y la de rondas anteriores hablaba de prácticas, que ya no se nombran en la web.
- **Mensaje del premio** al capturar la bandera, 2-3 líneas. Es lo que «desbloquea» el reto, así que lo tiene que escribir Samuel.
- El punto rojo de «disponible para prácticas» de DESIGN.md pasa a «Barcelona · curso 26/27», porque la web ya no habla de prácticas.
