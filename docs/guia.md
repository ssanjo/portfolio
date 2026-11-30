# Guía: portfolio y CV con Claude Code

Nov 30, 2026 · @Sanjo

## Respuesta corta

No hay que elegir entre skill, prompt o CLAUDE.md: lo que mejor funciona es combinarlos, y cada uno tiene su papel. El **CLAUDE.md** recoge las reglas fijas del proyecto (stack, comandos, estilo) y debe ser corto. Las **skills** son tus tareas repetibles: `/analizar-repos` para puntuar tus proyectos y `/cv` para generar el PDF. El **plan mode** sirve para que Claude piense antes de tocar código.

La clave para que los resultados sean consistentes es un único archivo de datos, `src/data/perfil.json`, del que salen tanto la web como el CV, y darle a Claude una forma de comprobar su trabajo (build, capturas).

## CLAUDE.md, skill, comando o prompt

La documentación oficial lo resume así: el CLAUDE.md es para lo que Claude debe saber **siempre**, y una skill para lo que necesita **a veces** o para un flujo que lanzas tú con `/nombre` ([Extend Claude Code](https://code.claude.com/docs/en/features-overview)). Los antiguos "slash commands" (`.claude/commands/`) ya están integrados en el modelo de skills.

| Herramienta | Cuándo se carga | Para qué la usarías aquí |
| --- | --- | --- |
| `CLAUDE.md` | En cada sesión, entero | Stack (React + Vite), comandos (`npm run dev`, `npm run build`), "los datos salen de src/`data/perfil.json`", tono de los textos, "nunca subas tokens" |
| Skill con `/nombre` | Cuando escribes /nombre, o sola cuando Claude ve que encaja con la tarea | `/analizar-repos` (revisar y puntuar repos), `/cv` (generar el PDF) |
| Subagente | Contexto aparte, devuelve un resumen | Leer 20 repos sin llenar la conversación principal |
| Hook | Siempre, de forma automática | Opcional: ejecutar el build o el linter tras cada edición |
| Prompt suelto | Una vez | Encargos puntuales ("cambia el color del header") |

Reglas prácticas de la documentación:

- Mantén el CLAUDE.md por debajo de 200 líneas. Si crece demasiado, Claude empieza a ignorar reglas.
- Si escribes el mismo prompt por tercera vez, conviértelo en skill.
- Si Claude se equivoca dos veces en lo mismo, añade una línea al CLAUDE.md.

### ¿Puede Claude lanzar las skills solo?

Sí, y es lo que pasa por defecto. Claude ve el nombre y la descripción de cada skill en todas las sesiones y carga la skill entera cuando tu petición encaja con esa descripción. Lo que decide si acierta es la `description`: tiene que decir claramente **cuándo** usarla. Si es vaga o se parece a la de otra skill, Claude puede cargar la que no toca o no cargar ninguna.

La línea `disable-model-invocation: true` hace lo contrario: oculta la skill a Claude y solo se ejecuta cuando escribes `/nombre`. La documentación la recomienda para skills con efectos secundarios. En tu proyecto:

| Skill | Modo | Por qué |
| --- | --- | --- |
| `/cv` | Automática | Si dices "he añadido un proyecto, actualiza el CV", Claude la usa sola. No tiene riesgo |
| `/analizar-repos` | Solo manual | Clona tus repos privados y tarda bastante: mejor que se ejecute solo cuando tú lo pidas |
| `estilo-textos` (opcional) | Automática | Una skill de referencia con tu tono y ejemplos de descripciones; Claude la consulta cada vez que redacta textos de la web o el CV |

Y si en algún momento quieres asegurarte de que use una skill concreta, escribe `/nombre` y listo.

## Cómo conseguir resultados consistentes

La mayoría de los resultados irregulares vienen de dos cosas: el contexto se llena y Claude no puede comprobar su trabajo. Así lo explican las [buenas prácticas oficiales](https://code.claude.com/docs/en/best-practices).

1. **Que te entreviste antes de programar.** Escribe tu idea en una línea y pide que te entreviste y lo resuma todo en un `SPEC.md`. Luego abre una sesión nueva para construir a partir de ese spec.
2. **Explorar, planificar, programar y confirmar.** Pulsa `Shift+Tab` hasta ver "plan mode": Claude lee y propone un plan sin tocar nada. Con `Ctrl+G` puedes editar el plan. Cuando lo apruebas, se pone a programar.
3. **Dale una forma de verificar.** Por ejemplo: "ejecuta `npm run build`, haz una captura de la página y compárala con el diseño; arregla las diferencias". Sin una comprobación así, el único que verifica eres tú.
4. **Pide pruebas, no promesas.** Que te enseñe la salida del build o una captura en vez de decir "ya está".
5. **Una tarea por sesión.** Usa `/clear` entre tareas que no tengan que ver. Si has corregido lo mismo dos veces, limpia y empieza con un prompt mejor.
6. **Usa git desde el principio.** Haz un commit después de cada paso que funcione, así puedes volver atrás sin miedo (`Esc Esc` o `/rewind` también ayudan).
7. **Pide una revisión con ojos nuevos.** Al final, pide que un subagente revise el resultado contra el `SPEC.md` y señale solo los fallos reales.

## Acceso a tus repos privados (sin pegar tokens)

No necesitas sacar ningún token a mano. Instala la [GitHub CLI](https://cli.github.com/manual/gh_auth_login) y ejecuta `gh auth login` en tu terminal. Por defecto inicia sesión con el navegador y guarda la credencial de forma segura. Claude Code usa `gh` directamente, y la documentación oficial lo recomienda para trabajar con GitHub.

```bash
gh auth login           # elige GitHub.com y navegador
gh auth status          # comprueba cuenta y permisos
gh repo list --limit 100 --json name,description,primaryLanguage,isPrivate,pushedAt,stargazerCount
```

Con [`gh repo list`](https://cli.github.com/manual/gh_repo_list) se listan todos tus repos, también los privados. Para analizarlos en detalle, que Claude los clone en una carpeta aparte (por ejemplo `~/repos-analisis/`), nunca dentro del proyecto del portfolio.

Normas de seguridad para tu CLAUDE.md:

- No pegues nunca un token en el chat ni en un archivo. Si ya lo hiciste, revócalo en GitHub → Settings → Developer settings.
- No ejecutes `gh auth token` ni `--show-token` dentro de Claude.

**Ojo: los repos privados no los ve nadie.** Si un proyecto va al portfolio, el reclutador tiene que poder ver el código o una demo. Antes de hacerlo público, revisa dos cosas:

1. **Secretos**: claves, `.env` o contraseñas en el historial de git. Pídele a Claude que lo revise, porque borrar el archivo no basta si sigue en commits antiguos.
2. **Prácticas de la FIB**: publicar soluciones de asignaturas puede ir contra la normativa de la asignatura, sobre todo si la práctica se repite cada curso. Consúltalo con el profesor. Si no se puede, enséñalo con una demo o un vídeo en vez del código.

## Cómo elegir los mejores proyectos

Las fuentes coinciden en que importa más la calidad que la cantidad: entre **3 y 5 proyectos terminados**, documentados y con demo ([Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired), [MentorCruise](https://mentorcruise.com/blog/how-to-turn-github-into-proof-of-your-engineering-skills/), [SOLTECH](https://soltech.net/?p=25244)). Esta es la rúbrica que puede usar la skill `/analizar-repos`:

| Criterio | Qué mira Claude | Peso |
| --- | --- | --- |
| Terminado y funciona | Que compile o arranque, sin TODOs críticos | 25 % |
| Decisiones propias | Que no sea un tutorial calcado; que haya diseño o arquitectura tuya | 20 % |
| Relevancia para prácticas | Tecnologías que piden las ofertas de la Borsa de la FIB | 20 % |
| Calidad de código | Estructura, tests, nombres, commits con sentido | 15 % |
| Se puede enseñar | Se puede hacer público y tiene demo, capturas o vídeo | 10 % |
| Historia contable | Problema, solución y resultado explicables en 2 frases | 10 % |

Los pesos son una propuesta mía; ajústalos a tu gusto. Pide a Claude que saque una tabla con la puntuación y una frase de justificación por repo, y **elige tú** al final. Sus notas son un punto de partida, no un veredicto.

## Stack del portfolio y despliegue

Usa **React con Vite**, mejor en TypeScript. Ya conoces React, es lo que más se pide en las ofertas de frontend y el propio portfolio sirve como prueba de que sabes usarlo. Vite crea el proyecto en un minuto (`npm create vite@latest`, plantilla `react-ts`) y genera una web estática que se publica gratis en GitHub Pages.

| Opción | Ventaja | Cuándo elegirla |
| --- | --- | --- |
| Vite + React + TypeScript | Simple, rápido y es el React que ya conoces | Recomendada para ti |
| Next.js (exportación estática) | Muy usado en empresas; aprendes rutas y renderizado en servidor | Si quieres añadir otra tecnología al CV |
| Astro con componentes React | Web más ligera; React solo donde hace falta | Si la velocidad de carga es lo que más te importa |

Consejos para GitHub Pages con Vite ([guía oficial](https://vite.dev/guide/static-deploy)):

- Haz la web de **una sola página** con secciones (inicio, proyectos, sobre mí, contacto). Así evitas problemas de rutas en GitHub Pages.
- Si el repo se llama `<usuario>.github.io`, la web queda en la raíz y no hay que tocar `base`. Si tiene otro nombre, pon `base: '/<repo>/'` en `vite.config.ts`.
- Despliega con GitHub Actions (`.github/workflows/deploy.yml`) y en GitHub → Settings → Pages elige "GitHub Actions" como origen.

## El CV a partir de los mismos datos

Guarda tus datos (estudios, proyectos, habilidades, idiomas) **en un solo archivo** con el formato estándar [JSON Resume](https://docs.jsonresume.org/cli). La web y el CV leen de ahí, así que nunca se contradicen: cambias un proyecto en el JSON y se actualizan los dos.

Hay dos formas de sacar el PDF:

1. **Una segunda página `cv.html` en tu proyecto Vite con estilos de impresión**, que un script de Playwright exporta a PDF (`npm run cv`). Es la que recomiendo: todo vive en el mismo proyecto, la web principal sigue siendo de una sola página y Claude puede verificar el PDF.
2. **La herramienta [`resumed`](https://github.com/rbardini/resumed)**, que exporta el JSON a PDF con Puppeteer y un tema. El `resume-cli` original [ya no se mantiene](https://www.npmjs.com/package/resume-cli).

### Estructura del CV

El formato es el **estilo Harvard adaptado a perfiles técnicos**: una columna, orden cronológico inverso, sin foto ni gráficos y con una sección de proyectos. El "CV Oxford" es un formato académico, pensado para investigación y doctorados, y no encaja para prácticas en empresa.

1. **Cabecera**: nombre, email, teléfono, ciudad, LinkedIn, GitHub y portfolio.
2. **Resumen** (opcional, 1–2 líneas): por ejemplo, "Estudiante de 3.º de Ingeniería Informática (FIB-UPC), especialidad en Ingeniería del Software. Busco prácticas en desarrollo web."
3. **Formación**: grado, especialidad, fecha prevista de fin, asignaturas relevantes y nota media si es buena.
4. **Experiencia**: solo si la tienes. Si no, va después de proyectos.
5. **Proyectos** (2–4): nombre con enlace, tecnologías y una o dos líneas con la fórmula XYZ.
6. **Habilidades técnicas**, agrupadas: lenguajes | frameworks | bases de datos | herramientas.
7. **Idiomas**: castellano, catalán e inglés con nivel o certificado.
8. **Otros**: hackathons, asociaciones (JEDI, HackUPC), premios.

Formato: una página A4, PDF con texto seleccionable, fuente estándar de 10 pt o más, sin cabeceras ni pies de página, títulos de sección sin símbolos y sin barras de nivel. Así lo leen bien los filtros automáticos (ATS) y las personas ([Tech Interview Handbook](https://techinterviewhandbook.org/resume)).

**Privacidad.** La web y el repo serán públicos. En `perfil.json` pon solo el email y la ciudad. El teléfono añádelo únicamente al PDF que envías tú, y no subas ese PDF al repo: añádelo al `.gitignore`.

Si quieres, prepara dos versiones, CV en castellano y en inglés, con `perfil.es.json` y `perfil.en.json`.

## Plan paso a paso, con archivos para copiar

1. **Prepara el entorno.** Instala Node.js LTS, git, la GitHub CLI y Claude Code ([instalación oficial](https://code.claude.com/docs)). Después ejecuta `gh auth login`.
2. **Crea el proyecto.** Ejecuta `npm create vite@latest portfolio -- --template react-ts`, luego `cd portfolio`, `npm install` y `git init`.
3. **Lleva esta guía al proyecto.** Expórtala a Markdown (menú Exportar del doc) y guárdala como `docs/guia.md`.
4. **Primera sesión: montaje.** Ejecuta `claude`, activa plan mode (`Shift+Tab`) y pega el prompt de montaje (abajo). Claude crea el CLAUDE.md, las tres skills, el `.gitignore` y los scripts. Revísalo todo y haz el primer commit.
5. **Analiza tus repos.** Haz `/clear` y ejecuta `/analizar-repos`. Revisa REPOS.md y elige 3–5 proyectos.
6. **Entrevista y spec.** Haz `/clear` y usa el prompt de entrevista. El resultado queda en `SPEC.md`.
7. **Construye la web.** Haz `/clear` y, en plan mode, pide: "Lee SPEC.md y propón un plan por fases". Ejecuta una fase por sesión, con capturas y un commit en cada una.
8. **Saca el CV.** Pídelo con `/cv` (o díselo con palabras). Revisa el PDF.
9. **Revisa y publica.** Pide: "Usa un subagente para revisar la web y el CV contra SPEC.md; señala solo fallos reales". Corrige lo que salga, crea el repo en GitHub, haz push y activa Pages.

### Prompt de montaje (paso 4)

```text
Lee @docs/guia.md. Es la guía de este proyecto: un portfolio en React + Vite + TypeScript y un CV en PDF a partir de los mismos datos.
Sin programar aún la web, prepara la base:
1. CLAUDE.md a partir de la plantilla de la guía.
2. Las skills analizar-repos, cv y estilo-textos en .claude/skills/<nombre>/SKILL.md, copiadas tal cual de la guía.
3. .gitignore con node_modules, dist, REPOS.md, cv.pdf y screenshots/.
4. Playwright como dependencia de desarrollo, con los scripts npm run shot (capturas de escritorio y móvil) y npm run cv (cv.html a PDF A4). Vite configurado con dos entradas: index.html y cv.html.
5. src/data/perfil.json vacío con el esquema JSON Resume.
Primero enséñame el plan. Cuando lo apruebe, hazlo y comprueba que npm run build y npm run shot funcionan.
```

No metas la guía entera en el CLAUDE.md: se cargaría en cada sesión y llenaría el contexto. Queda en `docs/` para consultarla cuando haga falta.

### Plantilla de CLAUDE.md

```markdown
# Portfolio y CV de [Tu nombre]
Estudiante de Ingeniería Informática (FIB-UPC). Objetivo: conseguir prácticas. Responde siempre en castellano.

## Stack y comandos
- React + Vite + TypeScript. index.html = web de una sola página con secciones; cv.html = CV imprimible. CSS Modules, sin librerías de UI salvo que se indique. Node LTS.
- npm run dev · npm run build · npm run lint
- npm run shot → capturas con Playwright en screenshots/ (escritorio y móvil)
- npm run cv → cv.pdf con Playwright

## Reglas
- Fuente única de datos: src/data/perfil.json (esquema JSON Resume). Nunca escribir datos personales a mano en componentes.
- Componentes funcionales pequeños, uno por archivo, props tipadas.
- Al terminar cada cambio: build y lint sin errores, npm run shot y mirar las capturas antes de decir que está hecho.
- Textos: seguir la skill estilo-textos.
- Accesibilidad: HTML semántico, contraste AA, alt en imágenes.
- Commit pequeño tras cada paso que funcione.

## Privacidad (el repo es público)
- IMPORTANT: nunca leer, imprimir ni guardar tokens o credenciales (no gh auth token).
- REPOS.md, cv.pdf y screenshots/ van en .gitignore. Nada de teléfono ni dirección en perfil.json.
- Repos para analizar: clonar en ~/repos-analisis/, nunca dentro de este proyecto.
```

### Skill `/analizar-repos`

Guárdala en `.claude/skills/analizar-repos/SKILL.md`:

```markdown
---
name: analizar-repos
description: Analiza mis repos de GitHub y propone los mejores para el portfolio y el CV
disable-model-invocation: true
---
Objetivo: elegir 3-5 proyectos para portfolio y CV de prácticas. Indicaciones extra: $ARGUMENTS

1. Lista mis repos: gh repo list --limit 200 --json name,description,primaryLanguage,isPrivate,isFork,isArchived,pushedAt,diskUsage
2. Primer filtro solo con esos datos: descarta forks, vacíos y repos triviales. Enséñame la lista de candidatos (máximo 15) y espera mi OK antes de clonar.
3. Para cada candidato, un subagente que lo clone en ~/repos-analisis/ (gh repo clone) y lea README, estructura, tests e historial. Que devuelva solo un resumen corto.
4. Puntúa de 0 a 10: terminado y funciona (25%), decisiones propias (20%), relevancia para prácticas (20%), calidad de código (15%), se puede enseñar (10%), historia contable (10%).
5. Riesgos antes de hacerlo público: busca secretos en todo el historial (git log -p, buscando claves, tokens, .env) y si parece una práctica de asignatura.
6. Escribe REPOS.md (está en .gitignore) con una tabla ordenada por nota (repo, nota, por qué en una frase, riesgos). Para los 5 mejores, añade una descripción con la fórmula XYZ y qué le falta para estar listo (README, demo, capturas).
No modifiques ningún repo ni cambies su visibilidad.
```

### Skill `/cv`

Guárdala en `.claude/skills/cv/SKILL.md`:

```markdown
---
name: cv
description: Genera o actualiza el CV en PDF desde src/data/perfil.json. Úsala cuando cambien mis datos, proyectos o experiencia, o cuando pida el CV.
---
1. Valida src/data/perfil.json contra el esquema JSON Resume.
2. Actualiza cv.html y sus componentes. Estructura (estilo Harvard técnico): cabecera, resumen opcional, formación, experiencia (si hay), proyectos con enlace, habilidades agrupadas, idiomas, otros.
3. Formato: A4, una columna, fuente estándar de 10 pt o más, sin iconos ni barras de nivel, texto seleccionable, sin cabecera ni pie.
4. Redacta siguiendo la skill estilo-textos.
5. Ejecuta npm run cv y comprueba que cv.pdf tiene exactamente 1 página. Enséñame una captura.
6. Si se pasa de una página, recorta texto (no reduzcas la letra) y dime qué has quitado.
```

### Skill `estilo-textos` (de referencia, automática)

Guárdala en `.claude/skills/estilo-textos/SKILL.md`:

```markdown
---
name: estilo-textos
description: Guía de estilo para cualquier texto del portfolio o del CV (descripciones de proyectos, resumen, sobre mí). Úsala siempre que redactes o edites esos textos.
---
- Tono profesional y directo, en primera persona implícita ("Desarrollé", no "Yo desarrollé"). Sin adjetivos vacíos ("apasionado", "proactivo").
- Proyectos con la fórmula XYZ: qué conseguí, cómo se mide y cómo lo hice. Si no hay métrica real, usa un hecho concreto (usuarios, tamaño de datos, tiempo de respuesta). Nunca inventes cifras: si falta un dato, pregúntame.
- Empieza cada viñeta con un verbo de acción en pasado.
- Nombra las tecnologías tal como aparecen en las ofertas (React, PostgreSQL, Docker).
- En la web, frases cortas. En el CV, 1-2 líneas por viñeta.

Ejemplos de mi estilo:
- [pega aquí 2-3 frases tuyas que te gusten]
```

### Prompt de entrevista (paso 3)

```text
Quiero un portfolio web personal en React + Vite + TypeScript para buscar prácticas de informática, con los proyectos de REPOS.md y un CV en PDF desde el mismo JSON. Entrevístame en detalle con AskUserQuestion: secciones, estilo visual, público objetivo, idiomas, qué contar de cada proyecto y casos límite. No hagas preguntas obvias. Cuando lo tengamos todo, escribe SPEC.md con alcance, lo que queda fuera y cómo verificar que funciona.
```

## Consenso, discrepancias y lagunas

**En qué coinciden las fuentes:** CLAUDE.md corto y skills para tareas repetibles. Planificar antes de programar y dar a Claude una forma de verificar. En el portfolio, pocos proyectos, terminados y bien documentados.

**Dónde discrepan:**

- Hay artículos que separan "slash commands" y "skills", pero la documentación actual los ha unificado: una skill con `disable-model-invocation: true` es un comando.
- Algunos desarrolladores dicen que los reclutadores [casi nunca abren la web del portfolio](https://dev.to/dev_tips/recruiters-arent-clicking-your-portfoliotheyre-looking-here-instead-2jah) y miran directamente GitHub y el CV. Por eso la prioridad está en el CV y los READMEs, y la web va por detrás.

**Lo que no he podido confirmar:**

- La norma concreta de la FIB sobre publicar prácticas de asignaturas. Depende de cada asignatura, así que pregunta al profesor.
- Los pesos de la rúbrica son una propuesta mía, no salen de un estudio.

## Fuentes

- [Extend Claude Code (docs oficiales)](https://code.claude.com/docs/en/features-overview)
- [Best practices for Claude Code (docs oficiales)](https://code.claude.com/docs/en/best-practices)
- [Steering Claude Code: CLAUDE.md, skills, hooks, subagents (blog de Claude)](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more)
- [gh auth login](https://cli.github.com/manual/gh_auth_login) y [gh repo list](https://cli.github.com/manual/gh_repo_list)
- [Vite: Deploying a static site (GitHub Pages)](https://vite.dev/guide/static-deploy)
- [JSON Resume CLI](https://docs.jsonresume.org/cli) y [resumed](https://github.com/rbardini/resumed)
- [Scrimba: portfolio que consigue entrevistas](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired)
- [MentorCruise: GitHub como prueba de habilidades](https://mentorcruise.com/blog/how-to-turn-github-into-proof-of-your-engineering-skills/)
