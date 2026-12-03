# Línea de diseño · punto de paso (fase 4)

Resumen de lo fijado en `design/decisiones.md` y lo esencial del brief. La página `index.html` lo enseña en una sola guía y trae una barra para probar combinaciones de lo que sigue abierto. La barra no forma parte de la web final.

## 1. Paleta (fija)
| Papel | Claro | Oscuro (negativo) | Uso y contraste |
|---|---|---|---|
| Papel · fondo | `#FFFFFF` | `#000000` | Fondo de toda la página |
| Tinta · texto | `#000000` | `#FFFFFF` | Texto, rótulo, marcos · 21:1 |
| Gris · secundario | `#6B6B6B` | `#949494` | Etiquetas y notas · 5,3:1 sobre blanco, 6,9:1 sobre negro |
| Decoración | `#B8B8B8` | `#474747` | Campos de caracteres y reglas; nunca texto que haya que leer |
| Amarillo (acento oculto) | `#FFC400` | `#FFC400` | Hover, foco, selección · negro encima 13,2:1 |
| Rojo (acento oculto) | `#D71921` | `#D71921` | Punto de «disponible», nodos caídos · blanco encima 5,2:1; sobre negro 4,05:1, nunca como texto normal |

## 2. Tipografías (fijas: ocho familias, sin añadir ninguna)
- **Trío A:** Unbounded 900 y 700 · Familjen Grotesk · JetBrains Mono.
- **Trío B:** Doto 900 con eje ROND · Schibsted Grotesk · Azeret Mono.
- **Trío C:** Tilt Warp · Spline Sans Mono (hace de texto y de mono; su cursiva, para notas).
- Se pueden mezclar entre tríos. Qué trío manda sigue abierto.

## 3. Lo esencial, aplicado
- **Rótulo y titulares con caracteres.** El nombre (SAMUEL / FAULÍN) se rasteriza con la fuente de rótulo del trío activo y se rellena con los nombres de sus proyectos en bucle. Cada titular de sección se pinta con su propia palabra (PALETA·PALETA…). El texto real va en el HTML (`h1`, `h2` con texto oculto visualmente) y el ASCII lleva `aria-hidden`.
- **Bordes, separadores, botones y tarjetas.** Reglas `+-- 01 · paleta -----+` que se rellenan al ancho, marcos `+--+ |` alrededor de las tarjetas (se redibujan con un ResizeObserver) y botones y enlaces entre corchetes `[ escribirme → ]` (los corchetes van con `aria-hidden`).
- **Diagramas en ASCII.** La tarjeta de Computación paralela lleva la red con nodos caídos en rojo y las barras de speedup; la de RMImon, el volcado del objeto serializado con `ac ed 00 05` en rojo.
- **Fondos como campos de caracteres.** Campo de caracteres en gris de decoración alrededor del nombre.
- **La página se invierte.** Entra con la preferencia del sistema; el botón `[ invertir ◐ ]` le da la vuelta con la animación elegida del catálogo. Con `prefers-reduced-motion` el cambio es inmediato y nada parpadea.

## 4. Catálogo: animaciones para invertir
Cada una tiene un botón «probar» en la sección 05; al pulsarlo queda como la animación del botón principal.

| | Nombre | Qué hace | Cómo está hecho aquí |
|---|---|---|---|
| V1 | Moneda | Cada bloque gira 180° en cadena, canto amarillo a 90° | `rotateY` por bloque visible, 70 ms entre bloques |
| V2 | Ecualizador | Recarga por columnas, a saltos | Cortina de columnas de puntos con `steps(12)` y retrasos al azar |
| V3 | Selección | Barra amarilla fila a fila | View Transitions: lo nuevo se recorta de arriba abajo en filas de 28 px (45 ms por fila) y el hueco entre lo viejo y lo nuevo es amarillo |
| V4 | Cascada | Círculo desde el botón, a saltos | View Transitions con `clip-path: circle()` en 14 pasos, desde el botón pulsado |
| V5 | La S que gira | Una letra gira 180° y sigue igual | Una S en ASCII ocupa la pantalla, gira 180° y el tema cambia a mitad del giro |
| V6 | Fotocopiadora | Franja que baja a saltos | Como V3, con una franja de rayas grises del 14 % de la pantalla en 24 pasos |

V3, V4 y V6 usan View Transitions para que el amarillo y el rojo no cambien de tono durante la animación (con una capa en modo diferencia se volverían azules un instante). Sin soporte, el tema cambia de golpe.

## 5. Opciones para probar (no fijas)
- **trío:** A, B o C cambian rótulo, texto y mono de toda la página (el rótulo ASCII se vuelve a pintar).
- **ascii:** *denso* (campo cargado, reglas `=`, marcos `#`), *medio* y *trazo* (solo el contorno de las letras, sin campo, reglas de puntos y más blanco entre secciones).
- **industrial (sí/no):** opción pedida por el usuario, inspirada en el diseño industrial de producto sin copiarlo: placa de datos en ASCII bajo el nombre (modelo, función, origen, módulos, estado), cota con el tamaño del rótulo en columnas y filas, reglas graduadas con marcas cada 5 y 10 caracteres y código de módulo (MOD-01…), tornillos `(+)` en las esquinas de los marcos y etiquetas en mayúsculas espaciadas.
- **proyectos:** lista, tarjetas dibujadas en ASCII (dos grandes, cuatro menores) o diagrama protagonista (los seis unidos por lo que comparten).
- Se pueden fijar por URL para comparar: `index.html?trio=b&ascii=trazo&ind=si&proy=diagrama&t=oscuro`.

## 6. Sigue abierto
- Qué trío manda y cómo se mezclan las ocho familias.
- Cuánto ASCII: denso, medio o trazo.
- Cómo se presentan los proyectos: lista, tarjetas ASCII o diagrama.
- Si entra el acabado industrial y hasta dónde.
- Qué animación de invertir se queda, o si se combinan dos.
- Los movimientos de identidad aparte de invertir (rótulo que se escribe al cargar, pincel amarillo, anillo de proyectos…): ninguno está fijado.
- Dónde aparecen exactamente el amarillo y el rojo (aquí, provisional: hover, foco, selección, punto de «disponible» y nodos caídos).
- Escala tipográfica y tamaño del rótulo en móvil.
- El concepto de layout (2-4 de los siete del brief) y el contenido de formación y experiencia.
