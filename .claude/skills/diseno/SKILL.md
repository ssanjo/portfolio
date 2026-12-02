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
- **Nada se sobrescribe.** Las fases que generan propuestas guardan cada ronda en su carpeta: `design/direcciones/ronda-<N>/` y `design/layouts/ronda-<N>/<concepto>/`. Al lanzar un agente, dile siempre la carpeta de salida (la siguiente ronda libre).
- **Commit al cerrar cada fase** con los archivos de `design/` y `src/styles/tokens.css` (las capturas quedan fuera por `.gitignore`). Así cualquier versión anterior de `brief.md`, `DESIGN.md` o `tokens.css` se puede recuperar.
- Lleva el estado en `design/estado.md` para poder retomar en otra sesión. Al empezar, léelo: si existe, dile al usuario en qué fase está y qué tiene pendiente, y retoma desde ahí. Formato:

```
# Estado del diseño
Fase actual: <N> · <nombre>
Siguiente paso: <qué toca y qué tendrá que decidir el usuario>

| Fase | Estado | Ronda vigente | Decisión |
| 1 Brief | hecha / pendiente / desfasada | — | aprobado el <fecha> |
| 2 Referencias | … | — | … |
| 3 Dirección | … | ronda-2 | B con tipografía de A |
| 4 Sistema | … | — | … |
| 5 Layouts | … | ronda-1 | flujos |
| 6 Construcción | … | — | secciones hechas: hero, proyectos |
| 7 Crítica | … | ronda-3 | aplicados 1, 2, 4 |
```

- El usuario puede **cerrar el chat cuando quiera**. Al terminar las fases 3 y 5, y cada 2 secciones de la fase 6, recuérdale en una línea que puede hacer `/clear` o abrir un chat nuevo y escribir `/diseno` para seguir con la sesión limpia.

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
Encargo: "Modo direcciones. Carpeta de salida: design/direcciones/ronda-<N>/."
Enseña las capturas `<letra>-desktop.png` y `-mobile.png` de las tres y el resumen de `direcciones.md`. Puede abrir los HTML en el navegador.
**Punto de decisión 2**: el usuario elige una (o una mezcla, o pide otra ronda con comentarios). Escribe su decisión con sus palabras en `design/eleccion.md`, indicando la ronda. Si pide otra ronda, relanza con "Modo direcciones. Carpeta de salida: design/direcciones/ronda-<N+1>/. Comentarios del usuario: <sus palabras>". Puede elegir una propuesta de cualquier ronda anterior.

## Fase 4 · Sistema → agente `sistema-diseno`
Encargo: "Fase 4. Dirección elegida: design/direcciones/ronda-<N>/<letra>.html. Ver design/eleccion.md."
Enseña al usuario la tabla de colores y la escala tipográfica de `DESIGN.md` y las "decisiones del sistema". Si pide cambios, añádelos a `eleccion.md` y relanza.

## Fase 5 · Layouts → varios `director-arte` en paralelo
Acuerda con el usuario 2-4 conceptos (de los del brief o nuevos). Lanza **un agente por concepto, todos en el mismo mensaje**, con el encargo "Modo layout. Concepto: <nombre>: <descripción del usuario>. Carpeta de salida: design/layouts/ronda-<N>/<concepto>/". Ninguno debe saber de los otros.
Enseña las capturas de cada uno lado a lado.
**Punto de decisión 3**: el usuario elige un layout (o combina partes; escríbelo en `eleccion.md`).

## Fase 6 · Construcción → agente `constructor-web`
Una sección por encargo, en este orden salvo que el usuario diga otro: hero, proyectos, experiencia, contacto, pie. Encargo: "Fase 6. Layout elegido: design/layouts/ronda-<N>/<concepto>/. Sección: <nombre>."
Tras cada sección, mira tú las capturas, enséñaselas al usuario y haz un commit pequeño si funciona (build y lint sin errores).

## Fase 7 · Crítica → agente `critico-diseno`
Tras cada 2 secciones y al final. Encargo: "Fase 7." (nada más: tiene que llegar sin contexto).
Enseña al usuario el veredicto y los problemas. Él decide cuáles aplicar. Lanza `constructor-web` con "Fase 6. Aplica de design/criticas/ronda-<N>.md los puntos: <lista>". Repite 6 → 7 hasta que el usuario dé la web por buena.

## Volver a una fase anterior
El usuario puede pedirlo en cualquier momento ("vuelve a la fase 3", "quiero cambiar la dirección"). Antes de rehacer nada:

1. Dile qué fases quedarían desfasadas según esta tabla y pregúntale si sigue adelante:

| Cambia… | Queda desfasado |
|---|---|
| Brief | Fases 3 a 7. La 2 solo si cambian las referencias |
| Referencias | Fases 3 a 7 |
| Dirección de arte | Fases 4 a 7 |
| Sistema: retoques (un color, un tamaño, una duración) | Nada que rehacer: el constructor solo usa tokens, la web se actualiza sola. Lanza una ronda de crítica |
| Sistema: cambios de estructura (fuentes, escala, rejilla) | Fases 5 a 7 |
| Layout | Las secciones afectadas de la fase 6, y la 7 |
| Una sección construida | Solo esa sección, y la 7 |

2. Si confirma, añade su nueva decisión a `eleccion.md` debajo de las anteriores (no borres nada) y marca esas fases como "desfasada" en `estado.md`.
3. Repite la fase en una ronda nueva, si genera propuestas. Al pasarle el encargo al agente, nombra lo que cambia con las palabras del usuario.
4. Recorre las fases desfasadas en orden. En cada una pregunta si hay que rehacerla entera o basta con ajustar: por ejemplo, tras un cambio de dirección quizá el mismo concepto de layout siga valiendo con los nuevos tokens.

Para recuperar algo anterior: una propuesta de otra ronda está en su carpeta; un `brief.md`, `DESIGN.md` o `tokens.css` anterior, en el historial de git (`git log -- <archivo>`). Enséñale las opciones antes de restaurar nada.

## Al cerrar cada fase
Actualiza `design/estado.md`, haz el commit de la fase y dile al usuario en una línea qué fase sigue y qué tendrá que decidir.
