# Contenido
Fuente de datos: src/data/perfil.json (esquema JSON Resume)
Reglas de los textos: skill estilo-textos. Privacidad (CLAUDE.md): nada de teléfono ni dirección; el repo es público.

Inventario hecho el 2026-12-04 a partir de design/contexto.md, el brief y perfil.json (que solo tiene el nombre).

| Sección | Pieza | Cantidad | Longitud | Estado | Notas |
|---|---|---|---|---|---|
| Presentación | nombre | 1 | — | lista | `basics.name` |
| Presentación | titular (`basics.label`) | 1 | 4-8 palabras | falta | qué es y hace (por ejemplo, «Ingeniero informático»), sin hablar de prácticas |
| Presentación | trabajos que busca (opcional) | 0-1 | 1 línea | falta | solo si el usuario quiere; si no, no aparece |
| Presentación | resumen (`basics.summary`) | 1 | 2-3 frases | falta | se puede redactar del brief; el enfoque lo decide el usuario |
| Presentación | ciudad (`basics.location`) | 1 | 1 palabra | falta | solo ciudad |
| Contacto | email público (`basics.email`) | 1 | — | falta | lo da el usuario; repo público |
| Contacto | GitHub y LinkedIn (`basics.profiles`) | 2 | — | falta | usuario y URL |
| Proyectos | nombre, descripción, tecnologías, enlace, papel (`projects`) | 6 | RMImon y Computación paralela: 3-4 líneas; Movilidad urbana, Drafty y EcoRideSharing: 2-3; UVash: 1-2 | falta | borradores posibles desde REPOS.md y el brief; enlaces y fechas los confirma el usuario |
| Formación | Ingeniería Informática UVa + intercambio SICUE FIB-UPC (`education`) | 2 | 1 línea cada una | falta | fechas de inicio y fin las da el usuario |
| Experiencia | trabajos, voluntariado, asociaciones (`work`, `volunteer`) | 0-3 | 1-2 líneas | falta | ¿hay? (por ejemplo, la asociación del CTF de RMImon) |
| Logros | premios, concursos, CTF, becas, matrículas de honor (`awards`) | 0-4 | 1 línea cada uno | falta | los da el usuario, con fecha y quién lo otorga |
| Títulos | certificados y cursos con título (`certificates`) | 0-4 | 1 línea cada uno | falta | nombre, entidad, fecha y enlace de verificación si lo hay; los idiomas oficiales van también en Idiomas |
| Habilidades | lenguajes y tecnologías agrupados (`skills`) | 3-5 grupos | una línea por grupo | falta | borrador desde las tecnologías de los proyectos |
| Idiomas | idioma y nivel (`languages`) | 2-3 | — | falta | lo da el usuario |
| Enlaces | CV en PDF | 1 | — | falta | sale de `npm run cv` cuando perfil.json esté completo |
