# Hilos en paralelo · notas del layout (ronda 1)

## La idea
La página es un programa paralelo. Hay un hilo `main` (la espina: una columna de caracteres a la izquierda que va del hero hasta el `EOF`). Al llegar a los proyectos hace `fork()`: el hilo se abre en carriles que corren a la vez, uno por proyecto. Al acabar cada grupo hay un `join()` (una barrera) y vuelve a quedar un solo hilo. La web termina en `exit(0)` y la regla `EOF`.

- **Frente de ejecución.** Hay una línea fija al 60 % de la pantalla, marcada con un `●` rojo en el margen izquierdo. Lo que queda por encima de esa línea ya se ha ejecutado y se pinta en tinta con `#` (vertical) y `=` (horizontal). Lo que queda por debajo está pendiente y se pinta en gris con `:` y `.`. El hilo avanza con el scroll, a saltos de una fila.
- **Los carriles llegan juntos a la barrera (escritorio).** Cada ficha baja dentro de su carril en proporción al scroll, también a saltos de una fila. El efecto es que las fichas cortas avanzan más despacio que las largas y todas cruzan el frente a la vez. Las fichas de un mismo grupo empiezan juntas en el `fork` y terminan juntas en el `join`, como hilos sincronizados.
- **Monitor de hilos.** Es el «mapa pequeño» de DESIGN.md: una barra fija bajo la cabecera, como un `htop`. Muestra los hilos 01-08 con su estado (`new`, `run` o `join`), que cambia con el scroll. Debajo están los recursos compartidos (java, seguridad, C, redes). Al pasar por un hilo o por un recurso, sus fichas se resaltan en amarillo, y al revés.

## Estructura y cómo se navega
1. **Cabecera fija:** secciones con un `●` rojo en la activa, modo `color / negativo`, selector discreto de animación (V4 por defecto, V5 y V3) y `[ invertir ◐ ]`.
2. **Hero:** el rótulo SAMUEL / SAN JOSÉ / FAULÍN en caracteres y la ventana de papel con el `h1`, el titular, el resumen y los enlaces. Abajo va el hilo 00 `main`, que es el proyecto Portfolio («Esta web y el CV en PDF, generados desde un único perfil.json.»).
3. **Proyectos**, en tres grupos fork/join:
   - `fork(2)`: RMImon y Computación paralela, en fichas grandes con diagrama, viñetas, ficha de datos y botón lleno;
   - `fork(4)`: Movilidad urbana, Drafty, EcoRideSharing y UVash, con anchos 1,3 / 1,3 / 1 / 1. Las dos últimas son más pequeñas;
   - `fork(2)`: los proyectos personales Arte en texto con confianza y diseno-con-ia.
4. **Trayectoria (`fork(3)`):** formación, experiencia y asociación y logros como tres hilos en paralelo, con una fila por año. Los años cuelgan de la espina. Al final, los idiomas.
5. **Contacto (`exit(0)`):** titular ESCRÍBEME en ASCII y una ventana con los correos, GitHub, LinkedIn y el CV. Termina con la regla `EOF`.

**En móvil (390 px)** los carriles se apilan, pero el paralelismo se sigue viendo: a la izquierda corren N rieles (uno por carril, a 2 caracteres de distancia) y cada ficha cuelga del suyo con una rama `●====`. No hay desplazamiento sincronizado. El monitor pasa a dos filas con solo el número y el estado.

**Todo es usable con teclado:** el monitor son enlaces a cada ficha, los recursos son botones (se resaltan con el foco) y el texto real está en `h1`, `h2`, `h3`, `p`, `dl` y `a`. Todo el ASCII decorativo lleva `aria-hidden`, y los diagramas son `role="img"` con `aria-label`.

## Movimiento
- El hilo y los carriles se ejecutan con el scroll, a saltos (`Math.round` a la altura de fila).
- Al invertir: V4 Cascada por defecto, con V5 y V3 en el selector. El cambio va por tokens (`data-tema`), así que el amarillo y el rojo no cambian.
- Campo vivo alrededor del rótulo (40 caracteres cada 140 ms). El rótulo y los titulares se escriben columna a columna al entrar en pantalla.
- La red de Computación paralela propaga el apagón en vivo (nodos `x` en rojo) mientras está en pantalla.
- Cada ficha tiene su lucecita roja, con un desfase distinto en cada una.
- `prefers-reduced-motion`: los rieles salen ya ejecutados, las fichas no se mueven, no hay campo vivo, cascada ni entrada, y el tema cambia de golpe.

## Qué haría falta para construirlo
- Un componente `<Hilos>` que reciba los grupos desde `perfil.json`. El reparto en grupos (2 + 4 + 2) iría en una pequeña configuración de la web, no en `perfil.json`.
- `<Rieles>`: un canvas o un `<pre>` por grupo que se redibuja con `ResizeObserver`. En la web final conviene usar un canvas para los rieles y el campo, porque en el prototipo el campo es un solo nodo de texto de unos 100 000 caracteres.
- Un hook `useFrente()` con un solo `scroll` pasivo y `requestAnimationFrame`, que calcule `p` por grupo y aplique `transform` solo por encima de 820 px. Cuidado: si una ficha tiene el foco, no debería moverse bajo el cursor. Se puede congelar el grupo mientras tenga `:focus-within`.
- El monitor como `<nav>` fijo con el estado calculado por el mismo hook. Para lectores de pantalla, el estado `new/run/join` no debe anunciarse en directo (no lleva `aria-live`).
- Los dibujos de proyecto ahora son diagramas a mano. Los dibujos de arte-texto-confianza que aporte el usuario cabrían en el mismo `pre.arte`.
- El modo `negativo` solo está como selector (`data-invertir`). Con diagramas hechos a mano se ve igual que `color`. La diferencia aparecerá cuando haya arte convertido.

## Pendiente
- **Frase de contacto** (`data-pendiente`): «[pendiente: frase de contacto, 1 línea]». Ni `contenido.md` ni `perfil.json` la tienen.
- **Objeto 3D:** el hueco (`[data-objeto-3d]`, del tamaño de `--objeto-hueco`) está reservado a la izquierda, bajo el rótulo, y deja ver el campo. En móvil lo he movido **detrás de la ventana del hero**, para que el nombre y el resumen se vean antes. Va en contra del [sistema] de DESIGN.md §6, que lo pone entre el rótulo y la ventana.
- `cv.pdf` está enlazado con una ruta relativa provisional.
- Los repositorios están enlazados tal cual en `perfil.json`; hoy solo `ESO` es público.

## Choques con lo fijado o con DESIGN.md
- DESIGN.md habla del punto rojo de «disponible para prácticas» y de una carpeta `prácticas/` vacía. El brief del 2026-12-04 dice que la web no habla de prácticas, así que el punto rojo de la cabecera es solo «hilo main» y no hay carpeta `prácticas/`.
- En los rieles uso `#`, `=`, `:` y `.` en vez de los caracteres de caja (`│ ─ ┬`). En las capturas, los caracteres de caja salían finos y casi invisibles sobre el campo. No cambia nada de lo fijado.
- Todo usa tokens, salvo las proporciones de columna de los carriles (`1.3fr`…), la anchura de la columna de años (`9ch`) y la posición del frente (60 % de la pantalla). Son decisiones de este layout y deberían pasar a tokens si se elige.
