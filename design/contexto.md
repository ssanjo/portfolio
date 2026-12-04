# Contexto del proyecto

Este archivo es lo único que la fase 1 (brief) sabe de mí y de este proyecto. Ningún otro agente lo lee.

## Quién soy y para qué es la web
Samuel San José Faulín. Último curso de Ingeniería Informática en la Universidad de Valladolid, de intercambio SICUE en la FIB-UPC. Busco prácticas por el programa de empresas de la FIB. La web es mi portfolio de una sola página, con un CV imprimible aparte.

## Público
Reclutadores y responsables técnicos de empresas que ofrecen prácticas. Dedican un minuto a cada candidato.

## Contenido que tiene que aparecer
- Presentación breve y forma de contacto.
- Seis proyectos, por orden de importancia: RMImon, Computación paralela, Movilidad urbana, Drafty, EcoRideSharing y la shell UVash de ESO.
- Formación y experiencia.
- Enlace al CV en PDF y a GitHub.

## Archivos que la fase 1 puede leer
- CLAUDE.md
- src/data/perfil.json
- REPOS.md (análisis de los proyectos; no se publica)

## Proyecto técnico (para la fase 7)
- Stack: React + Vite + TypeScript con CSS Modules, sin librerías de UI (reglas completas en CLAUDE.md).
- Dónde están los datos del contenido: src/data/perfil.json (esquema JSON Resume).
- Reglas de los textos: skill estilo-textos.
- Cómo capturar la web: `npm run shot` → screenshots/desktop.png y screenshots/mobile.png.
