---
name: analizar-repos
description: Analiza mis repos de GitHub y propone los mejores para el portfolio y el CV
disable-model-invocation: true
---
Objetivo: elegir 3-5 proyectos para portfolio y CV de prácticas. Indicaciones extra: $ARGUMENTS

1. Lista mis repos, incluidos aquellos en los que soy colaborador o miembro de una organización: gh api "user/repos?affiliation=owner,collaborator,organization_member&per_page=100" --paginate --jq '.[] | {full_name, owner: .owner.login, description, language, private, fork, archived, pushed_at, size}'. Marca cuáles son míos y cuáles de equipo (los que tienen otro owner o más de un autor).
2. Primer filtro solo con esos datos: descarta forks, vacíos y repos triviales. Enséñame la lista de candidatos (máximo 15) y espera mi OK antes de clonar.
3. Para cada candidato, un subagente que lo clone en ~/repos-analisis/ (gh repo clone) y lea README, estructura, tests e historial. En los repos de equipo, que identifique mis commits con git log --author (mi usuario de GitHub y mi nombre; mira antes git shortlog -sne para ver con qué nombres y correos aparezco) y calcule qué parte del código es mía (commits, líneas con git log --author --numstat, archivos que toqué). Que devuelva solo un resumen corto, separando lo que hice yo de lo que hizo el equipo.
4. Puntúa de 0 a 10: terminado y funciona (25%), decisiones propias (20%), relevancia para prácticas (20%), calidad de código (15%), se puede enseñar (10%), historia contable (10%). En los repos de equipo, puntúa sobre todo mi parte: decisiones propias, calidad de código e historia contable se valoran solo con mis commits, y en la tabla se indica qué porcentaje aproximado hice yo.
5. Riesgos antes de hacerlo público: busca secretos en todo el historial (git log -p, buscando claves, tokens, .env) y si parece una práctica de asignatura.
6. Escribe REPOS.md (está en .gitignore) con una tabla ordenada por nota (repo, nota, por qué en una frase, riesgos). Para los 5 mejores, añade una descripción con la fórmula XYZ y qué le falta para estar listo (README, demo, capturas).
No modifiques ningún repo ni cambies su visibilidad.
