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
