# Flujos · notas del layout (ronda 1)

## La idea
Los proyectos son nodos y las tecnologías que comparten son cuerdas por las que corre texto: el nombre de la tecnología avanza letra a letra por la línea, a saltos. El diagrama de cuerdas sale de Movilidad urbana, pero aquí no se queda en un mapa: las mismas líneas bajan por la página como carriles verticales, con una estación `●──>` en cada ficha. En la trayectoria los carriles son Formación, Experiencia, Sugus y Logros. En el contacto todas las líneas confluyen en un embudo que acaba en un `▼` rojo encima de los enlaces. La página es un solo flujo de arriba abajo.

## Cómo se navega
1. **Hero:** rótulo SAMUEL / SAN JOSÉ FAULÍN rasterizado con Unbounded 900. Las letras son bloques negros rellenos con los nombres de los proyectos y sus tecnologías, y ese texto se desplaza dentro de las letras. Debajo a la derecha, la ventana de papel con el `h1`, el titular, el resumen y los enlaces.
2. **01 · Proyectos:** diagrama de cuerdas con los 9 proyectos (RMImon arriba y Computación paralela a su derecha, más grandes) y una leyenda con las 8 tecnologías.
   - Al pasar por un nodo (o al darle el foco) se iluminan en amarillo sus cuerdas, su ficha y las tecnologías que usa.
   - Al pasar por una tecnología se ilumina ese flujo. Al pulsarla se queda fijado (`aria-pressed`).
   - Los nodos son enlaces a su ficha.
3. **Registro de proyectos:** una ventana con los 9 proyectos uno debajo de otro y los 8 carriles a la izquierda, con su cabecera en escalera.
   - Cada ficha lleva descripción, viñetas, ficha de datos (PAPEL, ORIGEN, FECHA, TECNOLOGÍAS) y «comparte»: Java ──▶ 04 Drafty · 05 EcoRideSharing, con enlaces. También lleva un dibujo ASCII, el botón al repositorio y una lucecita roja con su propio desfase.
   - Al pasar por una ficha se iluminan sus carriles y su nodo.
4. **02 · Trayectoria:** el mismo registro con 4 carriles, ordenado por fecha. Al lado, una ventana con idiomas, «Con qué trabajo» (skills) e intereses.
5. **03 · Contacto:** el embudo, la frase y una ficha de datos con los dos correos, GitHub, LinkedIn, el CV y la ciudad. Acaba con la regla `EOF` en rojo.

En móvil el círculo se desenrolla en un **diagrama de arcos**: los nodos van en columna y las cuerdas son arcos a la izquierda. El código es el mismo y solo cambia la posición de los nodos. Los carriles se juntan a 1 columna por tecnología.

## Tecnologías que forman las cuerdas
Salen de `keywords` y de los grupos de `skills` de perfil.json:
- Java: RMImon, Drafty, EcoRideSharing.
- Seguridad: RMImon, Drafty (Java RMI, JWT, ProGuard en el grupo «Seguridad»).
- Gradle · Maven: RMImon, EcoRideSharing.
- C: Paralela, UVash.
- Redes: Paralela, Movilidad. **Es temática, no una tecnología.** Viene de DESIGN.md, que ya la usaba. El usuario tiene que confirmarla.
- JavaScript: Movilidad, diseno-con-ia (Node.js).
- Playwright: Arte en texto, diseno-con-ia, Portfolio.
- React · TS: Arte en texto, Portfolio.

## Sistema aplicado
- Solo tokens de `design/tokens.css` (enlazado con `../../../tokens.css`): colores, fuentes del trío A, escala, celdas ASCII, espacios y duraciones.
- El campo de caracteres cubre toda la página. Todo el texto que se lee está en ventanas de papel con marco `+---+ |`.
- Los números de proyecto van siempre como pastilla roja con texto blanco (5,18:1 en los dos temas), porque los nodos son bloques negros y el rojo sobre negro no pasa AA.
- El amarillo es siempre fondo con texto negro, también dentro de las fichas resaltadas (el gris pasa a negro).
- **Invertir:** `[ invertir ◐ ]` con V4 Cascada: View Transitions, círculo desde el botón, 900 ms y `steps(14)`. Se usa en la ida y en la vuelta. Sigue a `prefers-color-scheme`, guarda la elección y acepta `?tema=oscuro`. Al lado está el selector `color / negativo` (`data-invertir`).
- **Movimiento reducido:** no corren los paquetes, el rótulo ni el campo vivo, no se escriben los titulares, las lucecitas y el cursor se quedan encendidos y el tema cambia de golpe. Las cuerdas y los carriles se ven completos y quietos.
- Solo se anima lo que está en pantalla (`IntersectionObserver`) y nada con la pestaña oculta. Un único `setInterval` a `--campo-vivo-intervalo` (140 ms).

## Qué haría falta para construirlo (React + Vite)
- `useCeldas(ref)`: mide la celda de JetBrains Mono y redibuja con `ResizeObserver`.
- `<Cuerdas proyectos flujos />`: genera la rejilla de caracteres y pone los nodos como `<a>` absolutos. Es la pieza más cara: hay que memorizar los caminos y repintar solo el `<pre>`.
- `<Registro carriles>` con `<Ficha>` y `<Hito>` como hijos: mide el `offsetTop` de cada hijo para colocar las estaciones. Los datos salen de perfil.json; el reparto de tecnologías en carriles (`USA` en `generador/build.mjs`) debería ir a un archivo propio o calcularse desde `keywords`.
- `<Rotulo>` y `<Titular>`: rasterizan con canvas tras `document.fonts.load`.
- `<Campo>`: en la web final, mejor un `<canvas>` o trozos virtualizados. En el prototipo es texto en bloques de 30 filas.
- Estado compartido (nodo, flujo y flujo fijado) en un contexto pequeño, porque lo leen el diagrama, la leyenda, los carriles y las fichas.
- El prototipo se genera con `generador/build.mjs` desde `src/data/perfil.json` (`node generador/build.mjs src/data/perfil.json index.html`), así que los textos son los reales.

## Pendientes y avisos
- No hay piezas en estado «falta» en contenido.md, así que no hay `data-pendiente`.
- **Dibujos de proyecto:** los dibujos de arte-texto-confianza los aporta el usuario. Mientras tanto, cada ficha lleva un diagrama ASCII hecho a mano con datos de perfil.json: los bytes `ac ed 00 05`, la red con estaciones caídas, las barras de speedup a escala 0,8 carácter por ×, el pipeline de 129 MB a 668 KB y las líneas de código y de tests. Los comandos del dibujo de UVash (`a & b > salida`) son genéricos y no salen del repositorio.
- **Hueco del objeto 3D:** no se ha dibujado. En el hero, el espacio vacío a la izquierda de la ventana es donde iría.
- **Animaciones V5 y V3, acabado industrial, pincel y luz del rótulo:** no están en este layout. Solo V4 y el selector de modo.
- **Modos «color» y «negativo»:** sin imágenes convertidas se ven igual. La diferencia aparece cuando haya arte reconvertido.
- **CV:** el enlace apunta a `cv.pdf` relativo y habrá que ajustarlo al publicar.
- **Portfolio:** no tiene botón de repositorio porque `url` no existe todavía.
- **Frase del contacto** («Todos los flujos acaban aquí. Escríbeme a cualquiera de los dos correos.»): no está en perfil.json, así que hay que pasarla por estilo-textos.
- **Densidad:** en escritorio las cuerdas se cruzan en el centro y las letras de los paquetes se mezclan un poco. Si molesta, se puede bajar la frecuencia de paquetes o mostrarlos solo al resaltar.
