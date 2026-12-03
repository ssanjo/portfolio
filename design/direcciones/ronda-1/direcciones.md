# Direcciones de arte · ronda 1

Las tres salen del moodboard elegido (mezcla de A · Rótulo como imagen y C · Grano y caracteres): blanco y negro, ASCII como pincel en toda la web y el color solo como detalle oculto. Las tres tienen el tema oscuro como negativo exacto del claro y un control visible para invertirlo. Lo que cambia entre ellas es el concepto, la composición, la jerarquía tipográfica y el movimiento.

Contraste comprobado con la fórmula WCAG: negro sobre blanco 21:1; gris secundario #767676 sobre blanco 4,54:1 y su negativo #898989 sobre negro 6:1. Los acentos solo llevan texto negro encima: rosa 6,9:1, oro 13,2:1 y rojo 5,9:1. Los grises más claros (#B3B3B3, #D9D9D9 y sus negativos) solo se usan en caracteres de fondo y líneas decorativas.

---

## A · Rótulo de caracteres
**Idea:** un rótulo negro, pesado y curvo de borde a borde, como el de uncut.wtf, pero pintado con caracteres ASCII. De lejos se lee una palabra («samuel») y de cerca es código.

- **Qué toma del moodboard:** el rótulo como imagen de la familia A (uncut.wtf, noth.in), las filas redondeadas con su pastilla de uncut.wtf y el tamaño que baja con la importancia de cctype. De la familia C toma la rampa de caracteres de ertdfgcvb y maximiliankaspar.
- **En qué se separa:** el rótulo no es una fuente sólida, es una textura viva. Los bordes cambian de carácter como el grano de una fotocopia y el cursor los revuelve. El color oculto es un rosa plano (el círculo de «Buscando») que solo aparece bajo el cursor y al pasar por un proyecto.
- **Tipografía:** Gasoek One (rótulo y titulares), Host Grotesk (texto) y Geist Mono (rótulos y caracteres).
- **Movimiento:** grano vivo en los bordes, pincel bajo el cursor y el cambio de tema como una franja de fotocopiadora que baja a saltos y deja la página en negativo.
- **Riesgos:** en móvil el rótulo en ASCII pierde detalle, así que se parte en dos líneas («sam / uel»). Gasoek One es muy reconocible y puede cansar si se usa en todos los titulares. El repintado continuo del ASCII necesita cuidar el rendimiento, por ejemplo pausándolo fuera de pantalla.
- **Público:** es la más directa. El reclutador lee el nombre, la frase y los proyectos en orden de importancia sin tener que interpretar nada, y el truco del ASCII se descubre al acercarse. Es la más segura para un minuto de atención.

## B · Doble lectura
**Idea:** una sola forma de grano en un vacío enorme, como el cisne de ULTRASWAN. Cada pieza tiene dos caras y la página entera se da la vuelta al invertirla.

- **Qué toma del moodboard:** el vacío y la forma única en umbral de ULTRASWAN y de «Plié relevé». La rejilla de columnas finas y el texto grande y ligero encima del ASCII de maximiliankaspar. Las acotaciones en cursiva serif de softglossary.
- **En qué se separa:** la tipografía remarcada no está en el texto, sino en una sola letra: una S de Bagel Fat One pintada en ASCII a dos tonos. Al invertir el tema la S gira 180° y sigue siendo una S («me das la vuelta y sigo siendo yo»). Los proyectos son piezas de dos caras: delante la idea en una frase, detrás lo técnico sobre oro, que es el color oculto.
- **Tipografía:** Hanken Grotesk 300/500 (texto y titulares grandes), Instrument Serif cursiva (acotaciones), DM Mono (rótulos) y Bagel Fat One (solo como forma en ASCII).
- **Movimiento:** pocas cosas, lentas y pesadas: el giro de 180° al invertir, el grano que respira cada medio segundo y el volteo de las piezas. Sin parallax.
- **Riesgos:** es la más sobria y puede quedarse corta en lo de «genio» si el giro no se descubre. Las piezas de dos caras exigen que lo técnico también se vea sin girar (con reduced-motion se apilan las dos caras). El texto encima del ASCII necesita un halo del color del papel para leerse.
- **Público:** responsables técnicos y estudios con sensibilidad de diseño, que valoran la idea y el vacío. Es la más «de autor».

## C · Cascada (la arriesgada)
**Idea:** toda la página es una red de estaciones hechas de caracteres. Cada pocos segundos una cae y arrastra a sus vecinas, como en su simulación de apagones. El nombre y los proyectos son lo único que nunca se apaga.

- **Qué toma del moodboard:** la página entera como campo de caracteres de ertdfgcvb, el ASCII como pincel llevado a todo (el matiz 2 del usuario) y el blanco y negro con minimalismo negro.
- **En qué se separa, y por qué es la arriesgada:** estira el moodboard hacia lo generativo y deja la grotesca. Todo va en una sola mono variable (Martian Mono), y la tipografía remarcada sale de estirarla a peso 800 y ancho 112,5. El color oculto es un rojo de chispa que solo aparece en el frente de la cascada. Es la que más se aleja de la familia A y la que menos se parece a un portfolio.
- **Tipografía:** Martian Mono de 300 a 800 y de ancho 75 a 112,5. La jerarquía sale del peso y del ancho.
- **Movimiento:** la red cae sola cada 3-4 s y se recupera, un clic provoca un fallo en ese punto, cada zona de proyecto se ilumina al llegar con el scroll y el cambio de tema se propaga en círculo desde el botón, a saltos.
- **Riesgos:** todo en mono cansa en textos largos (formación y experiencia). El fondo en movimiento continuo puede distraer al reclutador, así que hay que dejar el texto siempre sobre caja de papel y bajar la frecuencia de los fallos. Se acerca a la estética de terminal, y hay que vigilar que no caiga en el cliché verde sobre negro (aquí no hay verde ni prompt). Es la más cara de construir bien: rejilla, rendimiento y versión estática.
- **Público:** equipos técnicos (HPC, sistemas, seguridad, datos) que van a reconocer la simulación y el gráfico de speedups. Es la más memorable si funciona y la que más se juega.

---

## Resumen
| | Concepto | Protagonista | Movimiento | Riesgo |
|---|---|---|---|---|
| A | Rótulo de caracteres | el nombre en ASCII de borde a borde | grano vivo y pincel con el cursor | bajo |
| B | Doble lectura | una S en umbral en el vacío | giro de 180° y piezas de dos caras | medio |
| C | Cascada | la red de estaciones que se apaga | cascada generativa continua | alto |
