# Doble lectura · notas del layout (ronda 2)

## La idea
Es el truco de ULTRASWAN: la misma forma se lee de dos maneras. Cada proyecto es un **naipe de dos cabezas**. Arriba, derecha, va **la idea** (nombre, descripción y tecnologías). Abajo, del revés, va **el detalle técnico** (viñetas, ficha de datos y repositorio). En medio hay un dibujo ASCII que hace de eje.

Hay tres formas de ver la segunda lectura, que son las tres que pide el brief:

- **Girar.** El botón `[ girar ↻ ]` da media vuelta a la carta (`--duracion-giro`, `--curva-giro`). Al acabar, el dibujo se reescribe a saltos de arriba abajo: es la misma silueta, ya girada, pero ahora está escrita con el detalle técnico en tinta. La silueta en bloque negro es la idea; la forma escrita es la técnica. El huevo de RMImon pasa a ser los bytes `ac ed 00 05 …` del objeto serializado (la cabecera, en rojo). El rayo de Computación paralela pasa a `#pragma omp parallel for · MPI_Isend …`, con `29×` en rojo.
- **Pasar el ratón.** Sobre el dibujo aparece una lupa amarilla que deja ver, dentro de la misma forma, la otra lectura sin girar la carta.
- **Hacer scroll.** El rótulo SAMUEL / SAN JOSÉ / FAULÍN se escribe primero con los proyectos (`RMIMON·OPENMP·MPI·CUDA…`, la lectura portfolio). Al bajar, una línea amarilla lo recorre fila a fila y lo reescribe con el CV (`UVA 2023-2027·FIB-UPC·SICUE·SUGUS·LOCKED SHIELDS…`). La etiqueta pasa de «lectura 1 de 2 · portfolio» a «2 de 2 · currículum» y el enlace al CV en PDF se rellena. El botón `[ leer el rótulo como CV ↓ ]` hace lo mismo sin scroll, con teclado y con movimiento reducido.

**La página entera es un naipe.** Abajo del todo, antes de la regla `EOF`, el rótulo vuelve a salir del revés y escrito con el CV: es la otra cabeza de la página. Detalle: los caracteres del campo (`.:-=+*/\|`) se ven casi igual girados 180°, así que el fondo se lee igual en las dos posiciones.

Las marcas de las esquinas (`+-[01]---…---[01]-+`) son los índices del naipe, en rojo.

## Estructura y cómo se navega
1. **Cabecera:** las secciones, con un `●` rojo en la activa. Debajo, los ajustes: `leer: idea / técnica` (gira todos los naipes en cadena, con `--duracion-instante` de retraso entre uno y otro), `modo: color / negativo`, la animación de invertir (V4 cascada por defecto, V5 la S y V3 selección) y `[ invertir ◐ ]`.
2. **Hero:** el rótulo de doble lectura, el control de lectura, el hueco vacío para el objeto 3D (a la izquierda; en móvil, debajo) y la ventana con el `h1`, el titular, el resumen y los enlaces (escribirme, CV, GitHub y LinkedIn).
3. **Proyectos:** regla 01 y titular PROYECTOS en ASCII. Luego, el mapa pequeño de buses (java, seguridad, c, redes, react·ts y playwright) con la leyenda de los nueve. Al pasar por un nodo, su naipe se pone amarillo, y al revés. Después va el mazo:
   - RMImon y Computación paralela a todo el ancho. En horizontal, la cabeza A va a la izquierda, el dibujo en el centro y la cabeza B a la derecha, del revés. Al girar, los dos lados se cambian de sitio.
   - Movilidad urbana y Drafty, 6 + 6, en vertical.
   - EcoRideSharing (5) y UVash (7), más pequeños.
   - Arte en texto con confianza (7) con dibujo. diseno-con-ia y Portfolio van apilados en las 5 columnas restantes, sin dibujo.
   - Una *container query* decide si el naipe es horizontal (900 px o más) o vertical.
4. **Trayectoria («la lectura CV»):** regla 02 y titular TRAYECTORIA, escrito con palabras del CV. Debajo, una hoja derecha y completa: formación, experiencia, asociaciones, los diez logros, títulos, idiomas y habilidades. Cada fila se pone amarilla al pasar el ratón.
5. **Contacto:** titular ESCRÍBEME, la frase, las vías con puntos de relleno (en móvil se apilan sin relleno) y `[ escribirme → ]`.
6. **Pie:** el rótulo del revés, la regla `EOF` y `[ volver arriba ↑ ]`.

**Accesibilidad.** Girar no esconde nada. Las dos cabezas están siempre en el DOM y en orden de lectura. La que no toca solo se ve del revés, y para el lector de pantalla da igual. Cada `[ girar ]` es un `button` con `aria-pressed` y una etiqueta que dice qué lectura muestra. Cada dibujo es `role="img"` con un `aria-label` que describe las dos lecturas. Todo el ASCII decorativo lleva `aria-hidden`.

**Movimiento reducido.** El giro es instantáneo, no hay entrada, campo vivo, cascada en el rayo ni barrido del rótulo con el scroll (solo cambia con el botón), y el tema cambia de golpe.

## Qué haría falta para construirlo
- Componentes: `Naipe` (props: proyecto de perfil.json, máscara y los dos textos de relleno), `FiguraDoble` (cobertura de la máscara, render A/B y lupa), `RotuloDoble` (raster de Unbounded con dos pinceles y el progreso del scroll), `Regla`, `Marco` (con `ResizeObserver`), `Campo` y `Mapa`.
- Las máscaras son funciones (huevo agrietado, rayo, marcador de mapa, copa, enchufe, concha y ojo) **[layout]**. Son marcadores de posición hasta que el usuario aporte sus dibujos. Con arte-texto-confianza se podría sacar la cobertura de una imagen de dos tonos, a ser posible una diseñada para leerse girada, como el cisne y el elefante.
- Los textos de relleno de la lectura técnica salen de `highlights` y `keywords`. Habría que añadir a perfil.json, o a un archivo de diseño aparte, un campo corto de «palabras de la idea» por proyecto. Ahora están escritas a mano en el prototipo: «RETO·CTF·NIVEL 1», «ORIGEN→DESTINO», «EQUIPO·LIGA», «PARKING·CARGADOR», «SHELL», «ARTE·TEXTO·FORMA».
- La reescritura del rótulo con el scroll regenera el HTML solo cuando cambia de fila. En la web final conviene pasarla a canvas o a filas memorizadas.
- El modo `negativo` está conectado (`data-invertir`), pero aquí se ve igual que `color`, porque no hay imágenes convertidas que se tengan que reconvertir.

## Piezas pendientes y cosas que no salen de contenido.md
- No queda ninguna pieza pendiente: todos los textos son reales y salen de perfil.json.
- La frase del contacto («Correo de la UVa para lo profesional; Gmail para lo personal.») sale de la nota de contenido.md sobre los dos correos. No es una pieza del inventario.
- Portfolio no tiene enlace a su repositorio (todavía no existe).
- El enlace `cv.pdf` es relativo y solo marca el sitio.
- El hueco del objeto 3D está vacío, como pide DESIGN.md.
- El mapa usa dos buses que no están en DESIGN.md, «react·ts» y «playwright». Salen de los `keywords` reales de los proyectos 7-9.
