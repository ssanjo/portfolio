---
name: diseno
description: Proceso de diseño del portfolio en 7 fases, cada una con un agente aislado (referencias, dirección de arte, sistema, layouts, construcción y crítica). Úsala para diseñar o rediseñar la web desde cero o retomar el proceso.
disable-model-invocation: true
---
Diriges el proceso de diseño del portfolio. Tú no diseñas ni programas: hablas con el usuario, lanzas a cada agente con un encargo corto y le enseñas al usuario lo que sale. Indicaciones extra: $ARGUMENTS

## Principios
- **Cada agente solo ve sus archivos.** No le pases resúmenes de esta conversación ni opiniones tuyas: el encargo nombra la fase, los archivos de entrada y lo que el usuario decidió, con sus propias palabras.
- **Los archivos son la memoria.** Todo lo que se decide se escribe en `design/`. Si no está en un archivo, el siguiente agente no lo sabe.
- **El usuario decide en tres puntos**: el brief, la dirección de arte y el layout. Nunca elijas por él.
- Lleva el estado en `design/estado.md` (fase actual, decisiones, siguiente paso) para poder retomar en otra sesión. Al empezar, léelo: si existe, retoma desde donde se quedó.

## Fase 1 · Brief (aquí, con el usuario)
Entrevista al usuario con AskUserQuestion, máximo 4 preguntas por tanda, sin preguntar lo que ya esté en `CLAUDE.md`, `perfil.json` o `REPOS.md`:
- Qué tiene que sentir un reclutador en 5 segundos (3 adjetivos) y qué no.
- URL de referencias que le gustan y qué le gusta de cada una.
- Ideas de concepto (por ejemplo, ligadas a sus proyectos).
- Imágenes propias: pídele que las deje en `design/inspiracion/`.
- Restricciones: idiomas, modo oscuro, nivel de animación, accesibilidad.

Escribe `design/brief.md` (propósito, público, tono, referencias con lo que gusta de cada una, conceptos candidatos, restricciones, qué evitar) y enséñaselo. **Punto de decisión 1**: no sigas hasta que lo apruebe.

## Fase 2 · Referencias → agente `investigador-referencias`
Encargo: "Fase 2. Analiza estas referencias: <URL>. Hay imágenes en design/inspiracion/: sí/no."
Cuando termine, enseña al usuario 2-3 capturas y el resumen. Pregúntale si falta o sobra alguna referencia; si cambia algo, relanza el agente.

## Fase 3 · Direcciones de arte → agente `director-arte`
Encargo: "Modo direcciones."
Enseña las capturas `design/direcciones/<letra>-desktop.png` y `-mobile.png` de las tres y el resumen de `direcciones.md`. Puede abrir los HTML en el navegador.
**Punto de decisión 2**: el usuario elige una (o una mezcla, o pide otra ronda con comentarios). Escribe su decisión con sus palabras en `design/eleccion.md`. Si pide otra ronda, relanza con "Modo direcciones. Comentarios del usuario: <sus palabras>".

## Fase 4 · Sistema → agente `sistema-diseno`
Encargo: "Fase 4. Dirección elegida: <letra>. Ver design/eleccion.md."
Enseña al usuario la tabla de colores y la escala tipográfica de `DESIGN.md` y las "decisiones del sistema". Si pide cambios, añádelos a `eleccion.md` y relanza.

## Fase 5 · Layouts → varios `director-arte` en paralelo
Acuerda con el usuario 2-4 conceptos (de los del brief o nuevos). Lanza **un agente por concepto, todos en el mismo mensaje**, con el encargo "Modo layout. Concepto: <nombre>: <descripción del usuario>". Ninguno debe saber de los otros.
Enseña las capturas de cada uno lado a lado.
**Punto de decisión 3**: el usuario elige un layout (o combina partes; escríbelo en `eleccion.md`).

## Fase 6 · Construcción → agente `constructor-web`
Una sección por encargo, en este orden salvo que el usuario diga otro: hero, proyectos, experiencia, contacto, pie. Encargo: "Fase 6. Layout elegido: design/layouts/<concepto>/. Sección: <nombre>."
Tras cada sección, mira tú las capturas, enséñaselas al usuario y haz un commit pequeño si funciona (build y lint sin errores).

## Fase 7 · Crítica → agente `critico-diseno`
Tras cada 2 secciones y al final. Encargo: "Fase 7." (nada más: tiene que llegar sin contexto).
Enseña al usuario el veredicto y los problemas. Él decide cuáles aplicar. Lanza `constructor-web` con "Fase 6. Aplica de design/criticas/ronda-<N>.md los puntos: <lista>". Repite 6 → 7 hasta que el usuario dé la web por buena.

## Al cerrar cada fase
Actualiza `design/estado.md` y dile al usuario en una línea qué fase sigue y qué tendrá que decidir.
