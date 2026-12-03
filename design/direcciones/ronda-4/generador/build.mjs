// Genera ronda-4/a.html. Uso: node design/direcciones/ronda-4/generador/build.mjs
// El paquete arte-texto-confianza se empaqueta tal cual (sin tocarlo) como IIFE con rolldown y se incrusta.
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const D=new URL('.',import.meta.url),OUT=fileURLToPath(new URL('../',D)),RAIZ=fileURLToPath(new URL('../../../../',D))
const tmp=join(mkdtempSync(join(tmpdir(),'atc-')),'atc.js')
execFileSync(process.platform==='win32'?'npx.cmd':'npx',['rolldown',join(RAIZ,'node_modules/arte-texto-confianza/index.js'),'--format','iife','--name','ATC','-o',tmp],{cwd:RAIZ,stdio:'ignore',shell:process.platform==='win32'})
const ATC=readFileSync(tmp,'utf8'),VERSION=JSON.parse(readFileSync(join(RAIZ,'node_modules/arte-texto-confianza/package.json'),'utf8')).version
const CSS=readFileSync(new URL('estilo.css',D),'utf8'),MOTOR=readFileSync(new URL('motor.js',D),'utf8')
const br=t=>`<span aria-hidden="true">[ </span>${t}<span aria-hidden="true"> ]</span>`
const FUENTES='https://fonts.googleapis.com/css2?family=Unbounded:wght@700;900&family=Familjen+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;700;800&family=Doto:ROND,wght@0..100,100..900&family=Schibsted+Grotesk:wght@400;500;700&family=Azeret+Mono:wght@400;600;700&family=Tilt+Warp&family=Spline+Sans+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap'

const P=[
{id:'rmimon',n:'01',nom:'RMImon',tipo:'reto CTF',tech:'Java 21 · Gradle · Docker',texto:'Reto CTF de dos niveles con Java RMI para una asociación universitaria. Autenticación reto-respuesta y un cliente ofuscado. El fallo está en que el servidor se fía de los objetos serializados que le manda el cliente.',
 alt1:'Un candado abierto con una grieta por la que se escapan bytes',alt2:'La cabecera de un objeto Java serializado, AC ED 00 05, y los dos niveles del reto',g1:'la idea',g2:'el detalle'},
{id:'paralela',n:'02',nom:'Computación paralela',tipo:'HPC',tech:'C · OpenMP · MPI · CUDA',texto:'Simulación de apagones en cascada sobre una red de un millón de estaciones, paralelizada tres veces. Frente a la versión secuencial: 4,1× con OpenMP, 3,7× con MPI y 29× con CUDA.',
 alt1:'Una red de estaciones en rejilla con una zona caída que se extiende en círculo',alt2:'Barras de speedup: secuencial 1×, OpenMP 4,1×, MPI 3,7× y CUDA 29×'},
{id:'movilidad',n:'03',nom:'Movilidad urbana',tipo:'visualización',tech:'D3.js · Python',texto:'Dashboard en D3.js de la movilidad municipal en España entre 2020 y 2021, con cuatro vistas enlazadas: mapa, diagrama de cuerdas, serie temporal y comparación. Pipeline en Python con datos abiertos.',
 alt1:'Un diagrama de cuerdas con flujos entre municipios',alt2:'Serie temporal de viajes de 2020 a 2021 con la caída de la primavera de 2020'},
{id:'drafty',n:'04',nom:'Drafty',tipo:'web',tech:'Java EE · JSP · MariaDB',texto:'Web de competiciones deportivas en equipo. Suya la autenticación con JWT y la capa de datos sobre MariaDB.',
 alt1:'Un balón junto a las letras JWT',alt2:'Un cuadro de eliminatorias de ocho equipos hasta la final'},
{id:'eco',n:'05',nom:'EcoRideSharing',tipo:'modelo',tech:'Java · JUnit',texto:'Modelo de parkings con cargadores y vehículos, muy cubierto por tests JUnit.',alt1:'Un coche enchufado a un cargador'},
{id:'uvash',n:'06',nom:'UVash',tipo:'sistemas',tech:'C · Unix',texto:'Shell de Unix con modo por lotes, redirección y ejecución en paralelo.',alt1:'El prompt de la shell, uvash>, con el cursor'}]

const lam=(p,ar,fs=8)=>{const dos=!!p.alt2;return `<div class="lam" id="lam-${p.id}" role="img" aria-label="${p.alt1}" data-alt1="${p.alt1}"${dos?` data-alt2="${p.alt2}"`:''}><span class="arte" data-dib="${p.id}" data-lados="${dos?2:1}" data-lado="1" data-ar="${ar}" data-fs="${fs}"></span></div>`+
  (dos?`<button class="btn girar" type="button" aria-controls="lam-${p.id}" aria-pressed="false">${br('girar · otra lectura ↻')}</button>`:'')}
const etq=(p,mod)=>`<p class="etq"><span class="ind-i">${mod} · </span>${p.n} / 06 · ${p.tipo} · ${p.tech}</p>`
const repo=`<a class="btn" href="#">${br('abrir el repositorio →')}</a>`
const tit=(id,txt,pin,alto)=>`<h2 id="${id}" class="titular"><span class="sr">${txt}</span><span class="arte" data-texto="${pin}"${alto?` data-alto="${alto}"`:''} aria-hidden="true"></span></h2>`
const enlaces=`<a class="btn" href="#">${br('<span class="ind-i">PUERTO 1 · </span>escribirme →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 2 · </span>github →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 3 · </span>cv.pdf →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 4 · </span>linkedin →')}</a>`
const frase='Último curso de Ingeniería Informática en la UVa, de intercambio SICUE en la FIB-UPC. Busco prácticas.'

const grande=(p,i)=>`<article class="pz grande caja${i%2?' der':''}" data-b aria-labelledby="h-${p.id}">
  <div class="fig">${lam(p,.56)}</div>
  <div class="txt">${etq(p,'MOD-1'+(i+1))}<h3 id="h-${p.id}">${p.nom}</h3><p>${p.texto}</p>${repo}</div>
</article>`
const media=(p,i)=>`<article class="pz media caja suave" data-b aria-labelledby="h-${p.id}">${etq(p,'MOD-1'+(i+3))}<h3 id="h-${p.id}">${p.nom}</h3><div class="fig">${lam(p,.5,7)}</div><p>${p.texto}</p></article>`
const peq=(p,i)=>`<article class="pz peq" data-b aria-labelledby="h-${p.id}"><div class="fig">${lam(p,.42,6)}</div><div>${etq(p,'MOD-1'+(i+5))}<h3 id="h-${p.id}">${p.nom}</h3><p>${p.texto}</p></div></article>`

const css=`
.env{max-width:1440px;margin:0 auto;padding:0 28px}
.hero{padding:8px 0 30px;position:relative}
.hero .cota{margin-bottom:6px}
.hero-pie{display:grid;grid-template-columns:minmax(0,1.4fr) auto;gap:28px;align-items:end;margin-top:10px;padding:22px 26px}
.hero h1{font:700 14px/1.3 var(--f-mono);margin-bottom:10px}
.frase{font:500 clamp(22px,2.4vw,34px)/1.2 var(--f-txt);letter-spacing:-.01em;max-width:28ch}
.enlaces{display:grid;justify-items:end;gap:2px;font-family:var(--f-mono)}
.disp{font:400 14px/1 var(--f-mono);padding:9px 4px}
.sec{padding:80px 0 0}
.cab{display:grid;gap:12px;margin-bottom:26px;padding:14px 0}
.titular{display:block}
.proy{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.pz h3{font:var(--w-rot) clamp(26px,3vw,44px)/1.02 var(--f-rot);font-variation-settings:var(--fvs);letter-spacing:var(--ls-rot);margin:6px 0 12px}
.pz p{max-width:54ch}
.pz.grande{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:34px;align-items:center}
.pz.grande.der .fig{order:2}
.pz.grande .txt .btn{margin-top:14px}
.pz.media{display:grid;gap:4px;align-content:start}
.pz.media .fig{margin:6px 0 14px}
.pz.media h3{font-size:clamp(24px,2.4vw,34px)}
.pz.peq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px;align-items:center;padding:18px 0;border-top:1px dashed var(--deco)}
.pz.peq h3{font-size:24px;margin:4px 0 6px}
.pz.peq p{font-size:16px}
.fig{display:grid;justify-items:start;gap:4px}
.lam{width:100%;transform-origin:50% 50%}
.girar{font-weight:400;font-size:12px;color:var(--gris)}
.dos{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px}
.linea-t{font:400 15px/1.6 var(--f-mono);white-space:pre;overflow-x:auto}
.linea-t b{font-weight:700}
.exp{display:grid;gap:14px;margin-top:12px}
.exp li{display:grid;gap:2px;padding-top:12px;border-top:1px dashed var(--deco)}
.exp li:first-child{border:0;padding-top:0}
.exp b{font:700 15px/1.3 var(--f-mono)}
.contacto{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center}
.contacto p{font:500 clamp(20px,2vw,28px)/1.25 var(--f-txt);max-width:30ch}
.contacto nav{display:grid;justify-items:end}
.contacto .btn{font-size:16px}
footer{padding:40px 0 90px}
.serie{font:400 12px/1.5 var(--f-mono);color:var(--gris);margin-top:8px;display:inline-block;background:var(--papel);padding:2px 6px}
@media (max-width:820px){
  .env{padding:0 14px}
  .hero-pie,.dos,.contacto,.proy,.pz.grande,.pz.peq{grid-template-columns:minmax(0,1fr)}
  .hero-pie{padding:18px 16px;gap:16px}
  .pz.grande.der .fig{order:0}
  .pz.grande{gap:14px}
  .enlaces,.contacto nav{justify-items:start}
  .sec{padding-top:56px}
  .linea-t{font-size:11px}
}`

const cuerpo=`<header class="cabecera" data-b>
<span class="quien">samuel san josé faulín <span class="ind-i">· SSF-01 · REV. 2027</span></span>
<nav aria-label="Secciones"><a class="btn" href="#proyectos">${br('proyectos')}</a><a class="btn" href="#formacion">${br('formación')}</a><a class="btn" href="#contacto">${br('contacto')}</a></nav>
<button class="btn lleno" type="button" id="invertir" aria-pressed="false">${br('invertir ◐')}</button>
</header>
<main class="env">
<section class="hero" aria-labelledby="nombre">
  <span class="cota ind" id="cota" aria-hidden="true"></span>
  <span class="arte" id="rotulo" data-lineas="SAMUEL|FAULÍN" aria-hidden="true"></span>
  <div class="hero-pie caja" data-b>
    <div><h1 id="nombre">Samuel San José Faulín</h1><p class="frase">${frase}</p></div>
    <div class="enlaces"><span class="disp"><span class="rec" aria-hidden="true">●</span> disponible para prácticas</span>${enlaces}</div>
  </div>
</section>
<section class="sec" id="proyectos" aria-labelledby="s1">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="01 · proyectos · seis piezas, dos lecturas" data-mod="MOD-01"></span>${tit('s1','Proyectos','PROYECTOS')}</div>
  <div class="proy">
    ${grande(P[0],0)}
    ${grande(P[1],1)}
    ${media(P[2],0)}
    ${media(P[3],1)}
    ${peq(P[4],0)}
    ${peq(P[5],1)}
  </div>
</section>
<section class="sec" id="formacion" aria-labelledby="s2">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="02 · formación y experiencia" data-mod="MOD-02"></span>${tit('s2','Formación y experiencia','FORMACIÓN')}</div>
  <div class="dos">
    <div class="caja" data-b><p class="etq"><span class="ind-i">MOD-21 · </span>formación</p>
<pre class="linea-t" role="img" aria-label="Recorrido: Ingeniería Informática en la UVa, intercambio SICUE en la FIB-UPC en 2026-27 y, después, prácticas en empresa">
  UVa ──────●──────────●──────────○
            │          │          │
            │          │          └─ <b>prácticas</b>
            │          │             programa de empresas FIB
            │          └─ <b>SICUE · FIB-UPC</b>
            │             Barcelona · 2026-27
            └─ <b>Ingeniería Informática</b>
               Valladolid · último curso</pre>
      <p style="margin-top:14px;max-width:52ch">Grado en Ingeniería Informática en la Universidad de Valladolid, en el último curso. Este año, de intercambio SICUE en la Facultat d'Informàtica de Barcelona. El acuerdo de prácticas se firma con la UVa.</p></div>
    <div class="caja suave" data-b><p class="etq"><span class="ind-i">MOD-22 · </span>experiencia</p>
      <ul class="exp">
        <li><b>RMImon · asociación universitaria</b><span>Diseño de un reto CTF de dos niveles, desde el fallo hasta el cliente ofuscado y su despliegue con Docker.</span></li>
        <li><b>Drafty · trabajo en equipo</b><span>Responsable de la autenticación con JWT y de la capa de datos sobre MariaDB.</span></li>
        <li><b>Primera empresa</b><span>Es lo que busco: prácticas por el programa de empresas de la FIB.</span></li>
      </ul></div>
  </div>
</section>
<section class="sec" id="contacto" aria-labelledby="s3">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="03 · contacto" data-mod="MOD-03"></span>${tit('s3','Contacto','ESCRÍBEME')}</div>
  <div class="caja" data-b><div class="contacto"><p>Si tu equipo busca a alguien en prácticas que disfrute rompiendo y arreglando sistemas, escríbeme.</p><nav aria-label="Contacto">${enlaces}</nav></div></div>
</section>
</main>
<footer class="env" data-b><span class="regla" aria-hidden="true" data-etq="fin" data-mod="SSF-01"></span><p class="serie">Samuel San José Faulín · Valladolid › Barcelona · dibujado con arte-texto-confianza ${VERSION}</p></footer>`

const cfg={rot:'u',txt:'sg',mono:'jb',dens:'media',neg:'negativo',luz:'raton',entrada:'escaneo',ind:'no',ida:'v4',vuelta:'v6'}
const html=`<!doctype html>
<html lang="es" data-t="claro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Samuel San José Faulín · Fotocopia · ronda 4 a</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FUENTES}" rel="stylesheet">
<script>window.CFG=${JSON.stringify(cfg)};(function(R){for(var k in CFG)R.dataset[k]=CFG[k];new URLSearchParams(location.search).forEach(function(v,k){R.dataset[k]=v})})(document.documentElement)</script>
<style>
${CSS}
/* ---- propio de esta página ---- */
${css}
</style>
</head>
<body>
<a class="btn sr" href="#proyectos">Saltar a los proyectos</a>
<span class="arte" id="fondo" aria-hidden="true"></span>
${cuerpo}
<button class="btn" type="button" id="ajustes" aria-expanded="false" aria-controls="panel">${br('ajustes · probar combinaciones')}</button>
<div id="panel" role="region" aria-label="Probar combinaciones" hidden><h2>Probar combinaciones · no es parte de la web final</h2></div>
<script>
/* arte-texto-confianza ${VERSION}, empaquetado sin cambios desde node_modules */
${ATC}
</script>
<script>
${MOTOR}
</script>
</body>
</html>
`
writeFileSync(join(OUT,'a.html'),html);console.log('ok',join(OUT,'a.html'))
