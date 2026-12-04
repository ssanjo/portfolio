# Portfolio y CV de Samuel San José Faulín
Estudiante de último curso de Ingeniería Informática en la Universidad de Valladolid (UVa), de intercambio SICUE en la FIB-UPC. Objetivo: conseguir prácticas por el programa de empresas de la FIB; el acuerdo académico se firma con la UVa. Responde siempre en castellano.

## Stack y comandos
- React + Vite + TypeScript. index.html = web de una sola página con secciones; cv.html = CV imprimible. CSS Modules, sin librerías de UI salvo que se indique. Node LTS.
- npm run dev · npm run build · npm run lint
- npm run shot → capturas con Playwright en screenshots/ (escritorio y móvil)
- npm run cv → cv.pdf con Playwright
- Diseño: plugin diseno-con-ia (repo aparte, github.com/ssanjo/diseno-con-ia, declarado en .claude/settings.json), comando /diseno-con-ia:diseno. Para recibir una versión nueva: `claude plugin marketplace update diseno-con-ia` y `claude plugin update diseno-con-ia@diseno-con-ia --scope project`. Contexto para el brief en design/contexto.md.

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
