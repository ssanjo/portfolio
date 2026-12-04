# Brief de diseño · Portfolio de Samuel San José Faulín

## Propósito
Portfolio de una sola página para conseguir prácticas por el programa de empresas de la FIB-UPC. Tiene que hacer que un reclutador se acuerde de él y quiera abrir sus proyectos o escribirle. El CV imprimible va aparte (cv.html) y no entra en este brief.

## Público
Reclutadores y responsables técnicos de empresas que ofrecen prácticas. Dedican un minuto a cada candidato, así que lo esencial (quién es, qué ha hecho, cómo contactar) tiene que verse sin esfuerzo aunque la web sea llamativa.

## Tono
En 5 segundos, quien entre tiene que pensar: **creativo, genio, único**.
No puede parecer:
- **IA-slop**: plantilla genérica, gradientes morados, tarjetas iguales con iconos, glassmorphism, emojis, frases vacías.
- **Aburrido**: CV pasado a web, lista plana de proyectos.

## Contenido (en este orden de importancia)
1. **Presentación breve** y forma de contacto: nombre, estudiante de último curso de Ingeniería Informática (UVa), de intercambio SICUE en la FIB-UPC. Opcional: una línea con los trabajos que busca (cambio del 2026-12-04: no se habla de prácticas en la web).
2. **Seis proyectos**, por orden de importancia:
   1. **RMImon**: reto CTF de dos niveles con Java RMI para una asociación universitaria; el fallo está en que el servidor se fía de los objetos serializados del cliente. Autenticación reto-respuesta, cliente ofuscado. Java 21, Gradle, Docker.
   2. **Computación paralela**: simulación de apagones en cascada sobre una red de un millón de estaciones, paralelizada con OpenMP, MPI y CUDA. Speedups de 4,1×, 3,7× y 29× frente a la secuencial.
   3. **Movilidad urbana**: dashboard en D3.js de movilidad municipal en España (2020-2021) con cuatro vistas enlazadas (mapa, diagrama de cuerdas, serie temporal, comparación) y pipeline en Python con datos abiertos.
   4. **Drafty**: web de competiciones deportivas en equipo (Java EE, JSP, MariaDB); suya la autenticación JWT y la capa de datos.
   5. **EcoRideSharing**: modelo de parkings con cargadores y vehículos en Java, muy cubierto por tests JUnit.
   6. **UVash**: shell de Unix en C con modo por lotes, redirección y ejecución en paralelo.
   Los dos primeros merecen más protagonismo; los dos últimos pueden ser menciones más pequeñas.
3. **Formación y experiencia**.
4. **Enlaces** al CV en PDF y a GitHub.

## Referencias y qué gusta de cada una
Capturas ya hechas en `design/referencias/`.
- **itsjosie.com**: el diseño y la paleta de colores (fondo oscuro cálido con un azul claro; nombre gigante que mezcla grotesca y cursiva; flechas a mano).
- **jesperlandberg.com**: las animaciones curiosas (galería 3D curvada sobre una rejilla en perspectiva).
- **laurent.fyi**: que es interactivo y creativo (collage de imágenes que se recorre jugando).
- **noth.in**: la tipografía fuerte y el blanco y negro.
- **rauno.me**: el minimalismo.

## Estilos creativos que le gustan (portadas de discos)
Imágenes en `design/inspiracion/`. No hay que copiarlas: se toman como actitud y técnica.

**ULTRASWAN, de ABHIR (2026)**
- `abhir-ultraswan-portada.jpg` y `abhir-ultraswan-portada-girada-180.jpg`: una sola silueta de cisne en negro puro sobre gris muy claro, con textura de fotocopia o umbral a dos tonos (bordes rotos, manchas). Girada 180° es la cabeza de un elefante. Una imagen, dos lecturas.
- `abhir-single-plie-releve.jpg`: unos ojos en grano de fotocopia sobre blanco, flotando en un vacío enorme.
- Qué gusta: el blanco y negro radical, la textura gruesa sin degradados, el espacio vacío y el truco visual que premia mirar dos veces (girar, cambiar de punto de vista).

**PERDIENDO RASGOS ADOLESCENTES, de AgusFortnite2008, Stiffy y Swaggerboyz (2026)**
- `agusfortnite-stiffy-perdiendo-rasgos-adolescentes-portada.jpg`: collage digital saturado, estética de internet de los 2000. Una cara con corona, tercer ojo luminoso, espiral hipnótica, suelo de ajedrez en perspectiva y un feto dentro de una esfera brillante. Violetas, oro, cian y negro con brillos.
- `stiffy-agus-single-buscando.jpg`: collage de iconografía india sobre rojo y oro, un círculo rosa plano encima de las caras, y letras 3D cromadas y biseladas de WordArt con palabras giradas al revés.
- Qué gusta: el maximalismo kitsch hecho a propósito, las capas superpuestas sin miedo, la tipografía «fea» usada con intención y el texto invertido.

**Lectura conjunta**: los dos discos son extremos opuestos (minimalismo en blanco y negro frente a maximalismo saturado). Lo que comparten es la actitud: imagen con concepto, sorpresa, nada de diseño corporativo. Una dirección puede jugar con ese contraste, por ejemplo una base sobria en blanco y negro que estalla en collage en momentos concretos.

## Conceptos candidatos
Salen de sus propios proyectos. Se eligen 2-4 en la fase de layouts.
1. **Cascada** (Computación paralela): la página es una red de miles de estaciones; el scroll propaga un apagón en cascada y cada proyecto ilumina una zona.
2. **Hilos en paralelo** (Computación paralela): los proyectos son carriles que corren a la vez; el scroll hace fork y join.
3. **Captura la bandera** (RMImon): la web como reto con niveles y una bandera escondida que desbloquea algo (contacto, mensaje).
4. **Flujos** (Movilidad urbana): proyectos como nodos unidos por líneas animadas de las tecnologías que comparten, como un diagrama de cuerdas.
5. **Shell que se transforma** (UVash): arranca como consola y la salida de cada comando se convierte en tipografía grande y tarjetas.
6. **Objeto serializado** (RMImon): un objeto viaja por la página como un mensaje RMI y se abre en cada sección para enseñar un proyecto.
7. **Doble lectura** (de ULTRASWAN): cada imagen o bloque tiene dos lecturas. Al girarlo, pasar el ratón o hacer scroll, la misma forma revela otra cosa: la idea del proyecto se convierte en el detalle técnico, o el portfolio en el CV.

## Esencial
Lo que tiene que estar sí o sí, también en los prototipos.
- **Toda la página dibujada con caracteres ASCII**, ya en los prototipos:
  - rótulos y titulares pintados con caracteres;
  - bordes, separadores, botones y tarjetas con caracteres (`+--+`, `|`, `─`, `┌┐`, `[ ]`);
  - imágenes y diagramas de los proyectos en ASCII;
  - fondos y texturas como campos de caracteres.

  El texto que hay que leer puede ir en mono normal. El texto real sigue en el HTML y el ASCII decorativo va con `aria-hidden`.
- **La página se puede invertir** (claro ↔ negativo) con una animación.

## Restricciones
- **Animación vistosa**: el movimiento forma parte de la identidad. Respetar `prefers-reduced-motion` con una versión estática completa.
- Idioma: solo castellano.
- **Dos temas que son el mismo invertido**: la base de la web es blanco y negro. El tema claro es negro sobre blanco y el oscuro es exactamente su negativo, blanco sobre negro. Al cambiar de tema la web se da la vuelta, igual que el cisne de ULTRASWAN se convierte en elefante: el cambio de tema es parte del concepto, no un ajuste técnico. Por defecto sigue la preferencia del sistema, y hay un control visible para invertirla. Si hay un color de acento o imágenes en collage, tienen que funcionar en las dos versiones.
- Accesibilidad: HTML semántico, contraste AA, alt en imágenes, todo usable con teclado. La interacción nunca puede esconder el contenido esencial.
- Tiene que funcionar bien en móvil.
- Web estática (React + Vite), sin librerías de UI.

## Qué evitar
- Estética IA-slop (ver Tono) y plantillas de portfolio reconocibles.
- Terminal verde sobre negro de cliché, aunque haya guiños a la consola.
- Copiar las portadas de los discos o usar su iconografía religiosa o sus fotos; se toma la técnica (umbral a dos tonos, collage, WordArt irónico), no las imágenes.
- Material de Pokémon u otras marcas (RMImon está ambientado en criaturas, pero es original).
- Que el efecto tape el contenido: el reclutador tiene un minuto.
