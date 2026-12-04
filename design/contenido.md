# Contenido
Fuente de datos: src/data/perfil.json (esquema JSON Resume)
Reglas de los textos: skill estilo-textos. Privacidad (CLAUDE.md): nada de teléfono ni dirección; el repo es público.

Inventario hecho el 2026-12-04 a partir de design/contexto.md, el brief y perfil.json (que entonces solo tenía el nombre). Punto de paso «contenido real» el 2026-12-04: datos dados por el usuario y pasados a perfil.json. **Aprobado por el usuario el 2026-12-04 (punto de decisión 4).**

| Sección | Pieza | Cantidad | Longitud | Estado | Notas |
|---|---|---|---|---|---|
| Presentación | nombre | 1 | — | lista | `basics.name` |
| Presentación | titular (`basics.label`) | 1 | 4-8 palabras | lista | «Estudiante de Ingeniería Informática» |
| Presentación | trabajos que busca (opcional) | 0 | — | no aparece | el usuario no lo ha pedido |
| Presentación | resumen (`basics.summary`) | 1 | 3 frases | lista | |
| Presentación | ciudad (`basics.location`) | 1 | 1 palabra | lista | Barcelona |
| Contacto | emails (`basics.email`, `basics.emailPersonal`) | 2 | — | lista | UVa como profesional y Gmail como personal; los dos públicos |
| Contacto | GitHub y LinkedIn (`basics.profiles`) | 2 | — | lista | |
| Proyectos | nombre, descripción, viñetas, tecnologías, enlace, papel (`projects`) | 6 | RMImon y Computación paralela: 3 viñetas; Movilidad urbana y Drafty: 2; EcoRideSharing y UVash: 1 | lista | enlaces a GitHub; hoy solo ESO es público y el usuario hará públicos los seis. Sin cifras de uso de RMImon ni puestos en los concursos (no hay datos) |
| Proyectos | Arte en texto con confianza, diseno-con-ia y Portfolio (`projects` 7-9) | 3 | Arte en texto y diseno-con-ia: 3 viñetas; Portfolio: 1 | lista | solo en la web, no en el CV (src/cv/recorte.ts). Portfolio sin enlace hasta que tenga repo; su viñeta se amplía cuando la web esté hecha |
| Formación | UVa 2023-2027 y SICUE en la FIB-UPC 2026-2027 (`education`) | 2 | 1 línea cada una | lista | |
| Experiencia | Playcode, Alcampo, clases particulares y frutería familiar (`work`) | 4 | 1-2 líneas | lista | |
| Asociaciones | Sugus, vocal de actividades (`volunteer`) | 1 | 2 viñetas | lista | en el CV, sección propia «Asociaciones» |
| Logros | Locked Shields, Ada Byron, TPC3 del GDG UVa, CTF de Sugus, olimpiadas y ESTALMAT (`awards`) | 10 | 1 línea cada uno | lista | fechas de las olimpiadas y ESTALMAT calculadas por año de nacimiento y confirmadas por el usuario; TPC3 sale del cartel del torneo (13 de marzo de 2026) |
| Asociaciones | fecha de inicio como vocal en Sugus | 1 | — | lista | desde el curso 25/26 |
| Títulos | Goethe B1 y certificado de Locked Shields (`certificates`) | 2 | 1 línea cada uno | lista | los PDF están en `privado/certificados/`, fuera de git |
| Habilidades | 5 grupos (`skills`) | 5 | una línea por grupo | lista | salen de las tecnologías de los proyectos |
| Idiomas | castellano, inglés B2 y alemán B1 (`languages`) | 3 | — | lista | |
| Intereses | videojuegos competitivos, juegos de mesa y de rol (`interests`) | 2 | 1 línea | lista | |
| Enlaces | CV en PDF | 1 | 1 página | lista | se genera con `npm run cv` desde perfil.json; enlaza a basics.url cuando la web esté publicada |
