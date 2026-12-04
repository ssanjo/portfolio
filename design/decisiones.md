# Decisiones fijas

Lo escribe solo el director del proceso, por indicación del usuario. Ningún agente cambia lo que hay en **Fijo**: si algo da problemas, lo dice en su respuesta y no lo toca. Lo del **Catálogo** no es obligatorio, pero no se pierde.

## Fijo

### Colores (fijado el 2026-12-02)
Los de la dirección C de la ronda 2 (`design/direcciones/ronda-2/c.html`), tal cual.

| Papel | Claro | Oscuro (negativo) |
|---|---|---|
| Papel (fondo) | `#FFFFFF` | `#000000` |
| Tinta (texto) | `#000000` | `#FFFFFF` |
| Gris (texto secundario) | `#6B6B6B` | `#949494` |
| Decoración (caracteres de fondo, reglas) | `#B8B8B8` | `#474747` |

- Acentos ocultos, iguales en los dos temas: **amarillo `#FFC400`** y **rojo `#D71921`**.
- Palabras del usuario: «El color es un detalle oculto: la base es blanco y negro.»
- Nota de contraste (de `design/direcciones/ronda-2/direcciones.md`): el rojo sobre negro da 4,05:1, así que no se usa para texto normal sobre fondo negro; solo como relleno con texto blanco, punto o gráfico. La decoración nunca lleva texto que haya que leer.

### Tipografías (fijado el 2026-12-02)
Palabras del usuario: «me gustan las de las tres direcciones de la ronda 2. Se pueden combinar entre ellas, pero no se añaden fuentes nuevas.»

| Trío | Rótulo y titulares | Texto | Mono | Prototipo |
|---|---|---|---|---|
| A | Unbounded 900 y 700 | Familjen Grotesk | JetBrains Mono | `design/direcciones/ronda-2/a.html` |
| B | Doto 900 con eje ROND | Schibsted Grotesk | Azeret Mono | `design/direcciones/ronda-2/b.html` |
| C | Tilt Warp | — | Spline Sans Mono | `design/direcciones/ronda-2/c.html` |

- Solo estas ocho familias. Se pueden mezclar entre tríos.
- **Elegido el 2026-12-04: el trío A** (juego 1 «Bloque» de `design/tipografia/index.html`): **Unbounded 900 y 700** para el rótulo y los titulares, **Familjen Grotesk** para el texto y **JetBrains Mono** para el mono y el arte ASCII. Palabras del usuario: «Me gusta la ronda 2A.» Las otras cinco familias ya no se usan.

## Catálogo

### Animaciones para invertir el tema (claro ↔ negativo)
El usuario quiere conservarlas todas para compararlas. ~~Favoritas (2026-12-04): V5, V4 y V3.~~ **Desde la revisión del sistema (2026-12-04): V4 Cascada es la favorita y la animación por defecto; V5 y V3 quedan como opción.** Palabras del usuario: «A mí la que más me gustaba era la onda expansiva, la animación.» Además quiere dos modos de invertir: cambiar el tema de blanco a negro, o ver la página en negativo, partiendo del blanco o del negro (ver `eleccion.md`, «Confirmaciones antes de la fase 5»).

| | Nombre | Qué hace | De dónde sale |
|---|---|---|---|
| V1 | Moneda | Cada bloque gira 180° en cadena, con canto amarillo a 90°. | `design/direcciones/ronda-2/a.html` |
| V2 | Ecualizador | La página se recarga por columnas, a saltos. | `design/direcciones/ronda-2/b.html` |
| V3 | Selección | Una barra amarilla baja fila a fila y deja cada fila en negativo. | `design/direcciones/ronda-2/c.html` |
| V4 | Cascada | El negativo se propaga en círculo desde el botón, a saltos. | `design/direcciones/ronda-1/c.html` |
| V5 | La S que gira | Una letra gira 180° y sigue siendo la misma. | `design/direcciones/ronda-1/b.html` |
| V6 | Fotocopiadora | Una franja baja a saltos dejando el negativo. | `design/direcciones/ronda-1/a.html` |
