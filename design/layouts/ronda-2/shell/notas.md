# Shell que se transforma · notas del layout (ronda 2)

## La idea
La web es una sesión de UVash en modo por lotes (`portfolio.sh`). Cada bloque de la página empieza con una orden (`uvash> ls -l proyectos/`). Al llegar a él, la orden se teclea, su salida se imprime **en crudo** (el mismo texto, sin formato, como un LEEME en Markdown: `# RMImon`, `- Diseñé…`), y una barra amarilla de escáner baja a saltos y convierte cada línea cruda en su forma final: tipografía grande, tarjetas, diagramas ASCII. Las líneas crudas se reparten a la altura de la ficha, así que cada una se convierte más o menos donde va a quedar.

Las órdenes usan lo que UVash sabe hacer:
- **Redirección:** `whoami > rotulo`. La salida de `whoami` se redirige al rótulo gigante SAMUEL / SAN JOSÉ / FAULÍN.
- **Ejecución en paralelo:** `cat rmimon/LEEME & cat paralela/LEEME &` imprime las dos fichas grandes **a la vez**, con `[1] 4012 [2] 4013` antes y `[1]- Hecho` después. Las salidas secuenciales (`cat movilidad drafty`) se imprimen una detrás de otra.
- **Salida corta:** `head -n 4` para EcoRideSharing y UVash, que son menciones más pequeñas (marco gris, nombre en mono).
- `wc -l logros.txt` da el **10** gigante de los logros, `mail samuel < mensaje.txt` abre el contacto y `exit` cierra con `+== EOF ==+` y `[proceso terminado · código 0]`.

## Cómo se navega
- **Arranque:** la página abre como consola: la ventana de sesión con un prompt real (`uvash> escribe help, ls o cat rmimon`). Luego `whoami > rotulo` escribe el rótulo columna a columna y `cat presentacion.txt` convierte la ventana con el `h1`, el titular, el resumen, «Barcelona · FIB-UPC, curso 26/27» con la lucecita roja y los enlaces. Todo en unos 1,3 s.
- **Consola de verdad:** el campo del hero acepta `help`, `whoami`, `ls`, `cat <proyecto>` (rmimon, paralela, movilidad, drafty, eco, uvash), `history`, `mail`, `invertir`, `cv`, `clear` y `exit`. Cada orden lleva a su sección y vuelve a lanzar la transformación. Con `cat` además resalta la ficha en amarillo. La respuesta se anuncia con `aria-live`. La tecla `/` lleva al prompt.
- **Cada orden es un botón** `[ repetir ]`: vuelve a lanzar la transformación de ese bloque.
- **Cabecera:** el nombre y las secciones escritas como órdenes (`$ whoami`, `$ ls proyectos`, `$ history`, `$ mail`), con `●` rojo en la activa; el selector `color / negativo` y `[ invertir ◐ ]`.
- **01 · Proyectos:** titular PROYECTOS en ASCII. `ls -l proyectos/` es el **mapa pequeño**: una tabla con permisos, número en rojo, nombre en Unbounded 700, tecnologías, año y papel. Al pasar por una fila se resalta su ficha y al revés. Después van las fichas: RMImon (7) y Computación paralela (5) en paralelo; Movilidad y Drafty (6 + 6); EcoRideSharing y UVash, más pequeñas; y `cat ~/personal/*/LEEME` con los tres proyectos personales en lista. Cada ficha lleva su diagrama ASCII (`ac ed 00 05` y nodos `x` en rojo, barras de speedup, pipeline de datos, JWT, tests, fork/execvp/wait), las viñetas, la ficha de datos con puntos de relleno y el botón al repositorio.
- **02 · Formación y experiencia** (titular HISTORY): `cat formacion.txt` y `cat sugus.txt experiencia.txt` con los años en Unbounded, a la izquierda; `wc -l logros.txt` a la derecha; y una franja con habilidades, idiomas, títulos e intereses.
- **03 · Contacto:** ESCRÍBEME en ASCII y la ventana con los dos correos, GitHub, LinkedIn y el CV.

## El contenido nunca depende de la animación
- La salida final está siempre en el DOM y es lo que se ve por defecto. La versión cruda es una capa con `aria-hidden` que solo existe durante la transformación (unos 1,7 s) y luego se quita.
- Los bloques que no han entrado en pantalla se ven ya transformados; la animación se lanza una vez al entrar (o al repetirla).
- Con `prefers-reduced-motion` no hay arranque, ni tecleo, ni escáner, ni campo vivo: todo está en su forma final y el tema cambia de golpe.
- Sin JS se ven las ventanas sin marco y el rótulo en Unbounded 900 como texto (`.sin-js`).

## Tokens y lo Esencial
- Solo `design/tokens.css` (`../../../tokens.css`): colores, trío A, escala, celdas ASCII, espacios, duraciones y pasos. Ningún hex en el CSS. En el JS solo están `white`/`black` del canvas de máscara del rótulo, que no se ve.
- Todo con caracteres: campo de fondo vivo, rótulo y titulares rasterizados, marcos `+--+ |` redibujados con `ResizeObserver` (ahora sin `scaleY`: el número de filas se calcula y se ajusta el interlineado), reglas `+== 0N ·`, botones `[ ]`, puntos de relleno y diagramas.
- **Invertir:** V4 Cascada (View Transitions, círculo desde el botón, `--v4-duracion`, `--v4-pasos`) en ida y vuelta. Sigue a `prefers-color-scheme`, guarda la elección y acepta `?tema=oscuro`. La orden `invertir` de la consola hace lo mismo.
- El escáner usa el amarillo (barra sin texto). Los números de proyecto son pastilla roja con texto blanco en los dos temas (5,18:1), para que sigan pasando AA al resaltar en amarillo. El rojo del resto: cursor, `●` activo, lucecitas con desfase, `ac ed 00 05`, nodos `x`, cifras de las reglas y `EOF`.
- Contraste: solo combinaciones de la tabla de DESIGN.md.

## Qué haría falta para construirlo
- Componentes: `Cabecera`, `BotonInvertir`, `Consola` (prompt y tabla de órdenes), `Bloque` (orden + salidas, con `useTransformar()` que gestiona `IntersectionObserver` y el estado), `Salida` (render y capa cruda), `RotuloAscii`, `Marco`, `Regla`, `Listado`, `FichaProyecto`, `ListaAnios`, `Logros`, `Canales`.
- La capa cruda se genera desde los mismos datos de `perfil.json` (aquí se saca del DOM). En React es mejor un `aLeeme(proyecto)` que devuelva las líneas en Markdown.
- Las órdenes (`cat rmimon/LEEME`…) y los PID son texto de decoración; conviene tenerlos en un `ordenes.ts` junto a la tabla de órdenes de la consola.
- Campo: en la web final, en canvas o por tramos.
- Falta dejar preparadas V5 y V3 y la diferencia real del modo `negativo` (aquí no hay imágenes convertidas, así que los dos modos se ven igual; el selector ya pone `data-invertir`).
- El hueco del objeto 3D está reservado a la izquierda de la ventana del hero (`--objeto-hueco`), vacío como pide DESIGN.md.
- En las capturas de Windows los `|` de los marcos salen con flecos de color (suavizado ClearType); es del sistema, no del diseño.
- En móvil el diagrama de RMImon es más ancho que la ficha y se desplaza en horizontal dentro de su caja; en la web final se puede dar una versión de 40 columnas.

## Pendientes (`data-pendiente`)
- **Frase de contacto**, 1-2 líneas. No está en `contenido.md`.
- El enlace al CV apunta a `cv.pdf` provisional, hasta que la web esté publicada.
- DESIGN.md pide en formación un árbol con `prácticas/` vacía. No lo he puesto porque desde el 2026-12-04 la web no habla de prácticas; los años grandes hacen ese papel.
