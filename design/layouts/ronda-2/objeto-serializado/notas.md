# Objeto serializado · notas del layout

## La idea
La página es una llamada RMI. El cliente (el hero) serializa un objeto `samuel.ser` y lo manda por un cable de caracteres hasta el servidor (el contacto). Por el camino, cada proyecto es un objeto del flujo que se abre al llegar: `readObject()`. RMImon trata justo de eso (un servidor que se fía de los objetos que le llegan), así que el concepto sale del proyecto principal.

Cómo se ve:
- **El cable y el paquete** (escritorio): una columna de 190 px a la izquierda con un cable `│` dibujado a mano. En cada objeto sale una derivación `├──────>` con su handle (`0x7e0001`…). El paquete es una caja ASCII pegajosa que baja con el scroll. Muestra la cabecera `ac ed 00 05` en rojo, el objeto que se está leyendo, su handle y una barra `[####......]` con los bytes leídos. Al pasar por un proyecto, la tapa de la caja se levanta a saltos y pone `readObject()`.
- **El volcado hexadecimal**: cada ficha lleva a la izquierda (RMImon y Paralela) o arriba (el resto) el volcado de sus propios bytes: `0000  ac ed 00 05 73 72 …  ....sr..`. Los bytes son reales: salen de serializar en el navegador el nombre, la descripción, las viñetas y las tecnologías de la ficha, con una cabecera al estilo de Java (`TC_OBJECT`, `TC_CLASSDESC`, `TC_STRING`). Cuando la ficha entra en pantalla, una barra amarilla baja fila a fila y los bytes pasan de gris de decoración a gris de texto: el objeto «se lee». El tamaño (`488 B`) de la cabecera de cada ficha es el real.
- **El rótulo** SAMUEL / SAN JOSÉ FAULÍN está relleno con los bytes en hexadecimal del objeto `Samuel`, con las letras en negativo (bloque negro), sobre el campo de caracteres. En escritorio va en dos líneas para que la ventana del hero quede en la primera pantalla. En móvil va en tres.
- **Grafo de objetos**: el mapa pequeño de repositorios (DESIGN.md) es aquí el grafo que serializa Java. Los nodos son bloques negros con el número en rojo, y las aristas, lo que comparten (java, seguridad, c, redes, react, playwright). Al pasar por un nodo se resalta el nombre de su ficha, y al revés.
- **Proyectos 07-09** van juntos como `TC_ARRAY Proyecto[3]`: una sola ventana con tres filas separadas por una regla, no tres tarjetas.
- **Trayectoria** es `class Samuel implements Serializable`, un árbol con `├─ └─` para formación, experiencia y asociaciones. Al lado, logros, títulos, idiomas, habilidades e intereses.
- **Contacto** es el servidor. Tiene el titular ESCRÍBEME en ASCII, los «puertos» de contacto y una ventana de respuesta (aria-hidden) que cuenta los objetos leídos (`7 / 7`) y los bytes, con `gadgets ...... 0`. Termina con la regla `+== EOF ==…+`.

## Cómo se navega
- Cabecera fija: `[ proyectos ] [ trayectoria ] [ contacto ]`, con un `●` rojo en la sección activa, `[ ajustes ]` (modo color/negativo y animación V4/V5/V3) y la pastilla `invertir ◐`.
- En móvil no hay columna de cable. El paquete pasa a una línea de la cabecera: `0x7e0002 abierto · Computación paralela [####.....] 34%`.
- Todo el texto real está en HTML semántico (`h1`, `h2` ocultos tras los titulares ASCII, `h3` por proyecto, listas, `dl`). El cable, el paquete, los volcados, el rótulo, los titulares, los marcos y la ventana de respuesta llevan `aria-hidden`. Los dibujos de cada proyecto son `role="img"` con `aria-label`.
- Invertir: V4 Cascada por defecto (círculo a saltos desde el botón, con View Transitions). Desde `ajustes` se prueban V5 (la S de caracteres que gira y cambia de tema a mitad) y V3 (la barra amarilla que baja fila a fila). La elección se guarda en `localStorage`.
- `prefers-reduced-motion`: el tema cambia de golpe, no se escribe el rótulo, el campo no cambia, los volcados aparecen ya leídos y las lucecitas se quedan encendidas.

## Qué haría falta para construirlo
- **Componentes**: `Cable` (pinta la columna a partir de las posiciones de los `[data-nodo]` con un `ResizeObserver`), `Paquete` (sticky, se actualiza con el scroll), `Volcado` (recibe los bytes y anima la lectura con un `IntersectionObserver`), `Rotulo` y `Titular` (rasterizan Unbounded 900 en un canvas), `Campo` (canvas fijo) y `Marco`.
- **Bytes**: en la web final conviene calcularlos en el build a partir de `perfil.json`, para que el volcado sea estable y no cueste nada en el navegador. Si se quiere un flujo Java de verdad, se puede generar en el build con `ObjectOutputStream` sobre una clase `Proyecto`. El prototipo imita el formato: cabecera, descriptor de clase y cadenas, sin campos tipados.
- **Cable**: en el prototipo es un `<pre>` alto. En la web final iría mejor en un canvas o por tramos, como el campo.
- **El objeto 3D**: el hueco está en el hero, entre el rótulo y la ventana (marcado solo con cuatro esquinas de decoración para el prototipo; en la web publicada no hay marcas). Idea para cuando el usuario dé la forma: que el objeto 3D sea el propio paquete, que «viaja» por el cable.
- **Modo negativo**: aquí da el mismo resultado que el modo color, porque no hay imágenes convertidas. La diferencia (reconvertir el arte o invertirlo tal cual) aparecerá con los dibujos del usuario.
- **Catálogo**: solo están V4, V5 y V3. V1, V2 y V6 se pueden añadir al selector con los tokens que ya existen.

## Piezas pendientes
- **Frase de contacto** (1 línea): no está en `perfil.json`. Va como `[pendiente: frase de contacto, 1 línea]` con `data-pendiente`.
- **Enlace del CV**: apunta a `cv.pdf`, que se genera con `npm run cv`.
- **Dibujos de los proyectos**: los diagramas ASCII están hechos a mano con cifras reales de `perfil.json` (speedups, 129 MB → 668 KB, 4.800/9.200 líneas, 2.480/4.760 líneas). Los dibujos convertidos con arte-texto-confianza los aporta el usuario.

## Choques con lo fijado o con DESIGN.md
- El brief (cambio del 2026-12-04) dice que **no se habla de prácticas en la web**, pero DESIGN.md mantiene el punto rojo de «disponible para prácticas» y la carpeta vacía `prácticas/` del árbol. He seguido el brief: el punto rojo dice «conexión abierta» y el árbol no tiene `prácticas/`. DESIGN.md habría que actualizarlo.
- El campo vivo cambia caracteres en toda la pantalla visible, no solo alrededor del rótulo como dice DESIGN.md §6. Nunca cambia detrás del texto, porque las ventanas de papel lo tapan.
- El rótulo en dos líneas en escritorio (`SAMUEL` / `SAN JOSÉ FAULÍN`) es decisión del layout para que el hero quepa en la primera pantalla. DESIGN.md no fija las líneas.
