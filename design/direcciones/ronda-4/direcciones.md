# Ronda 4 · prueba de técnica con arte-texto-confianza (fase 4b)

Una sola página, `a.html`, que reutiliza la estructura de la ronda 3 A (hero, seis proyectos, formación y experiencia, contacto) para probar el paquete **arte-texto-confianza 0.0.1-provisional** en una web completa. Todo el arte que sale de una imagen se dibuja en un canvas en negro sobre blanco y se convierte con el paquete, con la configuración que eligió el usuario: `estilo: 'forma-tono'`, `pre: 'tramar(fs)>bordes(0.15)'`, `fondo: 'paper'`. Después, las celdas que son todo papel (luminancia ≥ 0,98) se dejan vacías, igual que `vaciarBlanco` en `src/prueba-ascii/PruebaAscii.tsx`, para que el blanco no lleve ningún carácter. El paquete no se toca: el generador lo empaqueta tal cual con rolldown (IIFE `ATC`) y lo incrusta en la página para que funcione abriéndola como archivo.

## Concepto: Fotocopia
El tramado de Floyd-Steinberg con bordes da al ASCII un grano de fotocopia, el del ULTRASWAN. La página lo usa como idea: todo es una fotocopia hecha con caracteres.
- **Rótulo** SAMUEL / FAULÍN en la fuente de rótulo, relleno con una luz radial: cerca de la luz las letras se aclaran y el paquete las trama con caracteres más finos. La luz sigue al puntero (el rótulo se vuelve a convertir en vivo).
- **Titulares** PROYECTOS, FORMACIÓN y ESCRÍBEME con un degradado de arriba abajo, como el tóner que se gasta.
- **Imágenes de los proyectos**, dibujadas con formas y tonos (no texto a mano): candado abierto con bytes que se escapan (RMImon), red de estaciones con el apagón en círculo (paralela), diagrama de cuerdas (movilidad), balón y JWT (Drafty), coche con cargador (EcoRideSharing) y el prompt `uvash>` (UVash).
- **Doble lectura**: los cuatro proyectos principales tienen un botón `[ girar · otra lectura ↻ ]`. La lámina gira sobre su eje y vuelve con el detalle técnico: la cabecera `AC ED 00 05` del objeto serializado, las barras de speedup, la serie temporal 2020-2021 y el cuadro de eliminatorias. El `aria-label` cambia con la lectura.
- **Fondo**: grano de tóner (motas y alguna raya de escáner, y la sombra del borde del papel) convertido por el paquete y pintado en el gris de decoración.
- **Marcos, reglas y botones** siguen dibujados a mano con `+--+`, `|` y `[ ]`: no salen de una imagen.

## Lo que varía (propuesto por mí): ejes de la técnica
Como es una sola página, los ejes de variación están en el panel `[ ajustes · probar combinaciones ]`, con la recomendada activa:

| Control | Opciones | Recomendada | Para qué |
|---|---|---|---|
| densidad | fina, media, gruesa (tamaño de la celda: 0,75×, 1×, 1,4×) | media | Cuánto detalle frente a cuánto se reconoce el carácter. En fina el rótulo parece una foto; en gruesa se leen las letras sueltas. |
| arte en oscuro | negativo exacto, se reconvierte | negativo exacto | **Negativo exacto**: los mismos caracteres con los colores cambiados, que es lo que pide el brief (la página entera es el negativo). **Se reconvierte**: en oscuro se vuelve a convertir con `fondo: 'term'` y se vacían las celdas todo negras; el papel se llena de caracteres y las letras quedan huecas. Es otra lectura de la misma imagen, muy llamativa, pero rompe la regla de que el oscuro sea exactamente el negativo. |
| luz del rótulo | sigue al ratón, quieta | sigue al ratón | El movimiento de identidad de esta prueba. |
| entrada | escaneo, nada | escaneo | Cada lámina aparece fila a fila, como un escáner. |
| trío, rótulo, texto, mono | los de la ronda 3 | Unbounded + Schibsted Grotesk + JetBrains Mono | El rótulo y los titulares se vuelven a convertir con la fuente elegida. El arte del paquete va siempre en JetBrains Mono (la fuente con la que se midieron los glifos), sea cual sea el mono del texto. |
| industrial | no, sí | no | Cota del rótulo con columnas, filas y configuración del paquete; tornillos `(+)`, reglas graduadas, puertos. |
| invertir: ida / vuelta | V1-V6 del catálogo o al azar | V4 cascada / V6 fotocopiadora | La fotocopiadora es la vuelta natural de este concepto. La V5 dibuja su S con el paquete. |

El panel enseña también, para cada pieza, las columnas × filas y los milisegundos que tardó el paquete.

## Del moodboard y en qué se separa
- Toma del ULTRASWAN el grano de fotocopia, el blanco y negro radical y la imagen con dos lecturas (aquí, girar la lámina). De la ronda 3 A, la composición en módulos.
- Se separa de la ronda 3 en que las letras ya no se rellenan con los nombres de los proyectos en bucle: el carácter lo elige el paquete por la forma y el tono, así que el rótulo tiene volumen y luz en vez de ser una silueta plana.

## Riesgos
- **Legibilidad del rótulo**: con forma-tono las zonas iluminadas salen con letras y signos (`zzIzz`, `:;`), que de cerca parecen texto. Con la luz quieta y en negro sólido se lee mejor.
- **Detalles pequeños**: los textos dentro de los dibujos (etiquetas de las barras, `nivel 01`) quedan en 2-3 filas y no se leen; los datos están en el texto real. Los dibujos funcionan cuando son formas grandes y tonos.
- **Rendimiento**: el paquete es síncrono. En escritorio, el rótulo (288 × 59) tarda unos 170 ms, cada titular (461 columnas) unos 110 ms, cada lámina 40-75 ms y el fondo (201 × 296) unos 200 ms: más de un segundo de hilo principal al cargar. La luz que sigue al ratón se adapta al coste (como mucho unas 4 veces por segundo en escritorio).
- **Doto** se trama fatal si no se funden sus puntos: se pinta con trazo encima para unirlos.

## Público
Equipos de producto y estudios con cultura visual; también técnicos, por la doble lectura con datos reales (cabecera de serialización, speedups).

## Contraste
Los mismos colores fijos de la ronda 3, todos AA: tinta sobre papel 21:1; gris #6B6B6B sobre blanco 5,3:1 y #949494 sobre negro 6,9:1; negro sobre amarillo 13,2:1 en hover y foco. El rojo solo en el punto de «disponible». El fondo de tóner va en el gris de decoración, sin texto que haya que leer y con `aria-hidden`. Las láminas son `role="img"` con su `aria-label`; el rótulo y los titulares ASCII llevan `aria-hidden` y el texto real está en `h1` y `h2`.

## Qué falta y cómo se haría en la web final
- **Pregenerar en el build**: rótulo, titulares, láminas y fondo no dependen del usuario. Se pueden generar en Node a varios anchos (por ejemplo 390, 820 y 1440) con el mismo código de dibujo sobre un canvas de servidor y `desdeRGBA`, y guardar el texto. En el navegador solo quedaría la luz del rótulo, mejor en un Web Worker. Así la página pinta al instante.
- **«Se reconvierte» en oscuro** necesita una segunda conversión por pieza; si se elige, también se pregenera.
- El fondo de toda la página es un único bloque de texto; en la web final, mejor por secciones.
- V3, V4 y V6 usan View Transitions; sin soporte, el tema cambia de golpe. Con `prefers-reduced-motion`: sin luz en vivo, sin escaneo, girar es inmediato y el tema cambia de golpe.
- Datos por confirmar (los mismos que en la ronda 3): curso del intercambio (2026-27) y los enlaces reales, que van con `#`.

## Cómo regenerarla
`node design/direcciones/ronda-4/generador/build.mjs` (usa el rolldown que trae Vite en `node_modules` para empaquetar el paquete sin tocarlo). Los dibujos están en `generador/motor.js`, objeto `DIB`.
