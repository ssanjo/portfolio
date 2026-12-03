import {readFileSync,writeFileSync} from 'node:fs'
const D=new URL('.',import.meta.url),OUT='C:/Users/Ssanj/Documents/clase/proyectos/portfolio/portfolio/design/direcciones/ronda-3/'
const CSS=readFileSync(new URL('base.css',D),'utf8'),MOTOR=readFileSync(new URL('motor.js',D),'utf8')
const br=t=>`<span aria-hidden="true">[ </span>${t}<span aria-hidden="true"> ]</span>`
const FUENTES='https://fonts.googleapis.com/css2?family=Unbounded:wght@700;900&family=Familjen+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;700&family=Doto:ROND,wght@0..100,100..900&family=Schibsted+Grotesk:wght@400;500;700&family=Azeret+Mono:wght@400;600;700&family=Tilt+Warp&family=Spline+Sans+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap'

const ART={
rmimon:`<span class="x">ac ed 00 05</span> 73 72 00 0f  <span class="d">....sr..</span>
72 6d 69 6d 6f 6e 2e 43  <span class="d">rmimon.C</span>
72 69 61 74 75 72 61 02  <span class="d">riatura.</span>

nivel 01  [####......]  reto-respuesta
nivel 02  [##########]  cliente ofuscado`,
paralela:`o---o---o---o---o---o    secuencial |#            1,0×
|   |   |   |   |   |    OpenMP     |####         4,1×
o---o---<span class="x">X</span>---<span class="x">X</span>---o---o    MPI        |####         3,7×
|   |   |   |   |   |    CUDA       |############ 29×
o---<span class="x">X</span>---<span class="x">X</span>---<span class="x">X</span>---o---o
|   |   |   |   |   |    <span class="d">1 000 000 estaciones</span>
o---o---<span class="x">X</span>---o---o---o    <span class="d">una cae y arrastra a sus vecinas</span>`,
movilidad:`<span class="d">viajes entre municipios · 2020-2021</span>
 |                          .:|
 |  :.         .:|:.     .:||||
 |.:||:.    .:|||||||:..:||||||
 |||||||:..:||||||||||||||||||||
 +-------------------------------
 <span class="d">mapa · cuerdas · serie · comparación</span>`,
drafty:`A ---+
     +--- A ---+
B ---+         |
               +--- ?
C ---+         |
     +--- D ---+
D ---+
<span class="d">Authorization: Bearer eyJhbGciOiJIUzI1NiJ9…</span>`,
eco:`[P] [P] [C] [C] [P]   <span class="d">P plaza · C cargador</span>
 |   |   |   |   |
=====================  <span class="d">JUnit: en verde</span>`,
uvash:`uvash&gt; ls -l &gt; lista.txt
uvash&gt; sort lista.txt &amp; wc -l lista.txt &amp;
uvash&gt; ./uvash lote.txt`}

const P=[
{id:'rmimon',n:'01',nom:'RMImon',pin:'RMIMON',tipo:'reto CTF',tech:'Java 21 · Gradle · Docker',corta:'Reto CTF con Java RMI: el servidor se fía de los objetos serializados del cliente.',larga:'Reto CTF de dos niveles con Java RMI para una asociación universitaria, con autenticación reto-respuesta y un cliente ofuscado. El fallo está en que el servidor se fía de los objetos serializados que le manda el cliente.',alt:'Volcado de un objeto Java serializado con la cabecera ac ed 00 05 en rojo, y la dificultad de los dos niveles'},
{id:'paralela',n:'02',nom:'Computación paralela',pin:'PARALELA',tipo:'HPC',tech:'C · OpenMP · MPI · CUDA',corta:'Apagones en cascada sobre un millón de estaciones: 4,1×, 3,7× y 29× más rápido.',larga:'Simulación de apagones en cascada sobre una red de un millón de estaciones, paralelizada tres veces: OpenMP, MPI y CUDA. Speedups de 4,1×, 3,7× y 29× frente a la versión secuencial.',alt:'Red de estaciones con nodos caídos en rojo y barras de speedup: OpenMP 4,1, MPI 3,7 y CUDA 29 veces'},
{id:'movilidad',n:'03',nom:'Movilidad urbana',tipo:'visualización',tech:'D3.js · Python',corta:'Dashboard de movilidad municipal en España con cuatro vistas enlazadas.',larga:'Dashboard en D3.js de la movilidad municipal en España entre 2020 y 2021: mapa, diagrama de cuerdas, serie temporal y comparación, enlazados. Pipeline en Python con datos abiertos.',alt:'Serie temporal de viajes entre municipios, 2020 y 2021'},
{id:'drafty',n:'04',nom:'Drafty',tipo:'web',tech:'Java EE · JSP · MariaDB',corta:'Competiciones deportivas en equipo; suya la autenticación JWT y la capa de datos.',larga:'Web de competiciones deportivas en equipo con Java EE, JSP y MariaDB. Suya la autenticación con JWT y la capa de datos.',alt:'Cuadro de eliminatorias y una cabecera de autorización con un token JWT'},
{id:'eco',n:'05',nom:'EcoRideSharing',tipo:'modelo',tech:'Java · JUnit',corta:'Parkings con cargadores y vehículos, muy cubierto por tests.',larga:'Modelo de parkings con cargadores y vehículos en Java, muy cubierto por tests JUnit.',alt:'Fila de plazas y cargadores sobre una barra de tests en verde'},
{id:'uvash',n:'06',nom:'UVash',tipo:'sistemas',tech:'C · Unix',corta:'Shell de Unix con modo por lotes, redirección y ejecución en paralelo.',larga:'Shell de Unix en C con modo por lotes, redirección y ejecución en paralelo.',alt:'Tres órdenes en la shell UVash: redirección, ejecución en paralelo y modo por lotes'}]
const arte=(p,cls='')=>`<pre class="arte ${cls}" role="img" aria-label="${p.alt}">${ART[p.id]}</pre>`
const repo=`<a class="btn" href="#">${br('abrir el repositorio →')}</a>`

/* --- vistas de proyectos --- */
function lista(){return `<ol class="vista v-lista tabla">${P.map((p,i)=>`<li class="${i<2?'grande':''}"><span class="etq">${p.n} / 06</span><h3 class="nom">${p.nom}</h3><p class="desc">${i<4?p.larga:p.corta}</p><span class="techs">${p.tech}</span>${i<2?arte(p):''}</li>`).join('')}</ol>`}
function tarjetas(){const g=P.slice(0,4).map((p,i)=>`<article class="caja ${i>1?'suave ':''}t${i+1}" data-b aria-labelledby="tj-${p.id}">
<p class="etq"><span class="ind-i">MOD-1${i+1} · </span>${p.n} / 06 · ${p.tipo} · ${p.tech}</p>
${i<2?`<h3 id="tj-${p.id}" class="titular" data-pincel="${p.pin}" data-alto="110" data-align="izq" data-texto="${p.pin}"><span class="sr">${p.nom}</span><span class="ascii" aria-hidden="true"></span></h3>`:`<h3 id="tj-${p.id}">${p.nom}</h3>`}
<p>${p.larga}</p>${arte(p)}${i<2?repo:''}</article>`).join('')
const m=P.slice(4).map(p=>`<div class="t${p.n[1]} peq"><b>${p.n} · ${p.nom}</b><span>${p.corta} <span class="techs">${p.tech}</span></span>${arte(p)}</div>`).join('')
return `<div class="vista v-tarjetas"><div class="rejilla">${g}${m}</div></div>`}
function grafo(){const W=74,H=13,g=Array.from({length:H},()=>Array.from({length:W},()=>({c:' ',k:''})));
  const put=(r,c,s,k='',p='')=>{for(let i=0;i<s.length;i++)g[r][c+i]={c:s[i],k,p}}
  const X=[0,22,44],st=x=>x+3,bus=(r,a,b,stems,lab)=>{for(let c=a;c<=b;c++)put(r,c,'-','bus');stems.forEach(s=>put(r,s,'+','bus'));put(r,b+2,lab,'bus')}
  const vert=(r,cs)=>cs.forEach(c=>put(r,c,'|','bus'))
  const nodo=(r,x,p,sub)=>{put(r,x,`[ ${p.n} ${p.nom.toUpperCase().replace('COMPUTACIÓN ','').replace('MOVILIDAD URBANA','MOVILIDAD')} ]`,'nodo',p.id);put(r+1,x+2,sub,'sub')}
  bus(0,0,66,[st(X[0]),st(X[1]),st(X[2])],'java');vert(1,[st(X[0]),st(X[1]),st(X[2])])
  nodo(2,X[0],P[0],'reto CTF · RMI');nodo(2,X[1],P[3],'JWT · MariaDB');nodo(2,X[2],P[4],'parkings · JUnit')
  vert(4,[st(X[0]),st(X[1])]);bus(5,0,st(X[1]),[st(X[0]),st(X[1])],'seguridad')
  nodo(7,X[0],P[1],'OpenMP·MPI·CUDA');nodo(7,X[1],P[2],'D3.js · Python');nodo(7,X[2],P[5],'shell de Unix')
  vert(9,[st(X[0]),st(X[1]),st(X[2])]);bus(10,0,66,[st(X[0]),st(X[2])],'c');put(10,st(X[1]),'|','bus')
  vert(11,[st(X[0]),st(X[1])]);bus(12,0,st(X[1]),[st(X[0]),st(X[1])],'redes')
  return g.map(f=>{let s='',k=null,p='';const cierra=()=>k!==null&&k!==''?'</span>':'';
    f.forEach(c=>{if(c.k!==k||c.p!==p){s+=cierra();k=c.k;p=c.p;if(k)s+=`<span class="${k}"${p?` data-p="${p}"`:''}>`}s+=c.c});return (s+cierra()).replace(/\s+$/,'')}).join('\n')}
function diagrama(){return `<div class="vista v-diagrama"><div data-b><pre class="grafo" role="img" aria-label="Diagrama: los seis proyectos unidos por lo que comparten. Java une RMImon, Drafty y EcoRideSharing; seguridad une RMImon y Drafty; C une Computación paralela y UVash; redes une Computación paralela y Movilidad urbana.">${grafo()}</pre>
<ol class="fichas">${P.map((p,i)=>`<li data-p="${p.id}" tabindex="0"><b>${p.n} · ${p.nom}</b><p>${i<2?p.larga:p.corta}</p><span class="techs">${p.tech}</span>${i<2?arte(p):''}</li>`).join('')}</ol></div></div>`}
const PROY=()=>lista()+tarjetas()+diagrama()

const cabecera=(quien)=>`<header class="cabecera" data-b>
<span class="quien">${quien}</span>
<nav aria-label="Secciones"><a class="btn" href="#proyectos">${br('proyectos')}</a><a class="btn" href="#formacion">${br('formación')}</a><a class="btn" href="#contacto">${br('contacto')}</a></nav>
<button class="btn lleno" type="button" id="invertir" aria-pressed="false">${br('invertir ◐')}</button>
</header>`
const panel=`<button class="btn" type="button" id="ajustes" aria-expanded="false" aria-controls="panel">${br('ajustes · probar combinaciones')}</button>
<div id="panel" role="region" aria-label="Probar combinaciones" hidden><h2>Probar combinaciones · no es parte de la web final</h2></div>`
const tit=(id,txt,pin,extra='')=>`<h2 id="${id}" class="titular" data-pincel="${pin}"${extra}><span class="sr">${txt}</span><span class="ascii" aria-hidden="true"></span></h2>`
const enlaces=`<a class="btn" href="#">${br('<span class="ind-i">PUERTO 1 · </span>escribirme →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 2 · </span>github →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 3 · </span>cv.pdf →')}</a><a class="btn" href="#">${br('<span class="ind-i">PUERTO 4 · </span>linkedin →')}</a>`
const frase='Último curso de Ingeniería Informática en la UVa, de intercambio SICUE en la FIB-UPC. Busco prácticas.'
const pagina=(letra,titulo,cfg,css,cuerpo)=>`<!doctype html>
<html lang="es" data-t="claro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Samuel San José Faulín · ${titulo} · ronda 3 ${letra}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FUENTES}" rel="stylesheet">
<script>window.CFG=${JSON.stringify(cfg)};(function(R){for(var k in CFG)R.dataset[k]=CFG[k];var q=new URLSearchParams(location.search);q.forEach(function(v,k){R.dataset[k]=v})})(document.documentElement)</script>
<style>
${CSS}
/* ---- propio de esta página ---- */
${css}
</style>
</head>
<body>
<a class="btn sr" href="#proyectos">Saltar a los proyectos</a>
<span id="fondo" aria-hidden="true"></span>
${cuerpo}
${panel}
<script>
${MOTOR}
</script>
</body>
</html>
`

/* ================= A · Ficha técnica ================= */
const A=pagina('a','Ficha técnica',{rot:'d',txt:'sg',mono:'jb',ascii:'medio',proy:'tarjetas',ind:'si',ida:'v1',vuelta:'v2',entrada:'recarga',cursor:'nada',vivo:'no'},`
.env{max-width:1440px;margin:0 auto;padding:0 28px}
.hero{padding:18px 0 40px}
.hero-pie{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:28px;align-items:end;margin-top:18px}
.hero h1{font:700 14px/1.3 var(--f-mono);margin-bottom:10px}
.frase{font:500 clamp(22px,2.4vw,34px)/1.2 var(--f-txt);letter-spacing:-.01em;max-width:26ch}
.enlaces{display:grid;justify-items:end;gap:2px;font-family:var(--f-mono)}
.enlaces .disp{font-size:14px;padding:9px 4px}
.sec{padding:64px 0}
.cab{display:grid;gap:16px;margin-bottom:26px}
.dos{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px}
.linea-t{font:400 15px/1.6 var(--f-mono);white-space:pre;overflow-x:auto}
.linea-t b{font-weight:700}
.exp{display:grid;gap:14px}
.exp li{display:grid;gap:2px;padding-top:12px;border-top:1px dashed var(--deco)}
.exp li:first-child{border:0;padding-top:0}
.exp b{font:700 15px/1.3 var(--f-mono)}
.contacto{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center}
.contacto p{font:500 clamp(20px,2vw,28px)/1.25 var(--f-txt);max-width:30ch}
.contacto nav{display:grid;justify-items:end}
.contacto .btn{font-size:16px}
.conector{font:400 12px/1.25 var(--f-mono);white-space:pre;overflow-x:auto;color:var(--gris);margin-top:16px}
footer{padding:20px 0 90px}
.serie{font:400 12px/1.5 var(--f-mono);color:var(--gris);margin-top:8px}
@media (max-width:820px){.env{padding:0 14px}.hero-pie,.dos,.contacto{grid-template-columns:minmax(0,1fr)}.enlaces,.contacto nav{justify-items:start}.cabecera nav{order:3;width:100%}}
`,`${cabecera('samuel san josé faulín <span class="ind-i">· SSF-01 · REV. 2027</span>')}
<main class="env">
<section class="hero" data-b aria-labelledby="nombre">
  <span class="cota ind" id="cota" aria-hidden="true"></span>
  <span class="ascii" id="rotulo" data-lineas="SAMUEL|FAULÍN" aria-hidden="true"></span>
  <div class="hero-pie">
    <div><h1 id="nombre">Samuel San José Faulín</h1><p class="frase">${frase}</p></div>
    <div class="placa caja ind" aria-hidden="true"><span class="ascii" id="placa"></span></div>
    <div class="enlaces"><span class="disp"><span class="rec" aria-hidden="true">●</span> disponible para prácticas</span>${enlaces}</div>
  </div>
</section>
<section class="sec" id="proyectos" aria-labelledby="s1">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="01 · proyectos · seis piezas" data-mod="MOD-01"></span>${tit('s1','Proyectos','PROYECTOS')}</div>
  ${PROY()}
</section>
<section class="sec" id="formacion" aria-labelledby="s2">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="02 · formación y experiencia" data-mod="MOD-02"></span>${tit('s2','Formación y experiencia','FORMACION')}</div>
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
      <ul class="exp" style="margin-top:12px">
        <li><b>RMImon · asociación universitaria</b><span>Diseño de un reto CTF de dos niveles, desde el fallo hasta el cliente ofuscado y su despliegue con Docker.</span></li>
        <li><b>Drafty · trabajo en equipo</b><span>Responsable de la autenticación con JWT y de la capa de datos sobre MariaDB.</span></li>
        <li><b>Primera empresa</b><span>Es lo que busco: prácticas por el programa de empresas de la FIB.</span></li>
      </ul></div>
  </div>
</section>
<section class="sec" id="contacto" aria-labelledby="s3">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="03 · contacto" data-mod="MOD-03"></span>${tit('s3','Contacto','ESCRIBEME','  data-texto="ESCRÍBEME"')}</div>
  <div class="caja" data-b><div class="contacto"><p>Si tu equipo busca a alguien en prácticas que disfrute rompiendo y arreglando sistemas, escríbeme.</p><nav aria-label="Contacto">${enlaces}</nav></div>
<pre class="conector ind" aria-hidden="true">  ( o )------( o )------( o )------( o )
  correo     github     cv.pdf     linkedin      E/S · 4 PUERTOS · SIN CABLES SUELTOS</pre></div>
</section>
</main>
<footer class="env" data-b><span class="regla" aria-hidden="true" data-etq="fin" data-mod="SSF-01"></span><p class="serie">Samuel San José Faulín · Valladolid › Barcelona <span class="ind-i">· S/N SSF-2027-FIB · MONTADO A MANO CON CARACTERES</span></p></footer>`)

/* ================= B · Campo ================= */
const B=pagina('b','Campo',{rot:'u',txt:'fg',mono:'az',ascii:'denso',proy:'diagrama',ind:'no',ida:'v4',vuelta:'v5',entrada:'escribe',cursor:'pincel',vivo:'si'},`
.env{max-width:1500px;margin:0 auto;padding:0 28px}
.cabecera{margin:0 auto}
.hero{padding:28px 0 0;position:relative}
.ventana{width:min(640px,100%);margin:-40px 0 0 auto;position:relative;display:grid;gap:14px}
.ventana h1{font:700 14px/1.3 var(--f-mono)}
.frase{font:500 clamp(22px,2.4vw,32px)/1.2 var(--f-txt);letter-spacing:-.01em}
.enl{display:flex;flex-wrap:wrap;gap:2px 10px;font-family:var(--f-mono);align-items:center}
.disp{font:400 14px/1 var(--f-mono)}
.sec{padding:90px 0 0}
.cab{display:grid;gap:14px;padding:18px 22px;margin-bottom:28px;width:fit-content;max-width:100%;min-width:min(820px,100%)}
.v-diagrama>div{padding:26px 26px 30px}
.v-lista .tabla,.v-tarjetas .rejilla{}
.v-lista{background:var(--papel);padding:10px 22px}
.arbol{font:400 16px/1.65 var(--f-mono);white-space:pre;overflow-x:auto}
.arbol b{font-weight:700}
.arbol .d{color:var(--gris)}
.form{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:28px;padding:28px}
.form p{max-width:46ch}
.gran{padding:22px}
.gran .enl .btn{font-size:16px}
.gran p{font:500 clamp(20px,2vw,28px)/1.25 var(--f-txt);max-width:34ch;margin:10px 0 16px}
footer{padding:90px 0 90px}
footer p{display:inline-block;padding:8px 12px;font:400 12px/1.5 var(--f-mono);color:var(--gris)}
@media (max-width:820px){.env{padding:0 12px}.ventana{margin-top:-10px}.form{grid-template-columns:minmax(0,1fr);padding:20px}.arbol{font-size:10.5px}.cab{min-width:0;width:auto;padding:14px}.v-diagrama>div{padding:16px}.sec{padding-top:60px}.cabecera nav{order:3;width:100%}}
`,`<div class="env">${cabecera('samuel san josé faulín')}</div>
<main class="env">
<section class="hero" aria-labelledby="nombre">
  <span class="cota ind" id="cota" aria-hidden="true" data-b></span>
  <span class="ascii" id="rotulo" data-lineas="SAMUEL|SAN JOSÉ|FAULÍN" data-align="izq" aria-hidden="true"></span>
  <div class="ventana caja" data-b>
    <h1 id="nombre">Samuel San José Faulín</h1>
    <p class="frase">${frase}</p>
    <div class="placa ind" aria-hidden="true"><span class="ascii" id="placa"></span></div>
    <div class="enl"><span class="disp"><span class="rec" aria-hidden="true">●</span> disponible</span>${enlaces}</div>
  </div>
</section>
<section class="sec" id="proyectos" aria-labelledby="s1">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="01 · seis proyectos y lo que comparten" data-mod="MOD-01"></span>${tit('s1','Proyectos','PROYECTOS',' data-align="izq"')}</div>
  ${PROY()}
</section>
<section class="sec" id="formacion" aria-labelledby="s2">
  <div class="cab" data-b><span class="regla" aria-hidden="true" data-etq="02 · formación y experiencia" data-mod="MOD-02"></span>${tit('s2','Formación','FORMACION',' data-align="izq"')}</div>
  <div class="form caja" data-b>
<pre class="arbol" role="img" aria-label="Árbol: formación con Ingeniería Informática en la UVa e intercambio SICUE en la FIB-UPC; experiencia con RMImon para una asociación universitaria y Drafty en equipo; y prácticas, por llegar">formación/
├── <b>ingeniería-informática/</b>   <span class="d">UVa · último curso</span>
└── <b>sicue/</b>                    <span class="d">FIB-UPC · 2026-27</span>
experiencia/
├── <b>rmimon/</b>                   <span class="d">reto CTF · asociación</span>
├── <b>drafty/</b>                   <span class="d">JWT y datos · en equipo</span>
└── <b>prácticas/</b>                <span class="d">vacío · por escribir</span></pre>
    <div><p>Último curso del Grado en Ingeniería Informática en la Universidad de Valladolid. Este año, de intercambio SICUE en la Facultat d'Informàtica de Barcelona (FIB-UPC).</p><p style="margin-top:12px">Experiencia: el reto RMImon para una asociación universitaria y la autenticación y los datos de Drafty, en equipo. La carpeta de prácticas está vacía: busco llenarla por el programa de empresas de la FIB.</p></div>
  </div>
</section>
<section class="sec" id="contacto" aria-labelledby="s3">
  <div class="gran caja" data-b>
    <span class="regla" aria-hidden="true" data-etq="03 · contacto" data-mod="MOD-03"></span>
    ${tit('s3','Contacto','ESCRIBEME',' data-texto="ESCRÍBEME" data-alto="150" data-align="izq"')}
    <p>Un minuto basta: el correo, el código y el CV están aquí.</p>
    <nav class="enl" aria-label="Contacto">${enlaces}</nav>
  </div>
</section>
</main>
<footer class="env"><p data-b>Samuel San José Faulín · hecho con caracteres <span class="ind-i">· S/N SSF-2027-FIB</span></p></footer>`)

/* ================= C · Volcado en blanco ================= */
const C=pagina('c','Volcado en blanco',{rot:'t',txt:'ss',mono:'ss',ascii:'trazo',proy:'lista',ind:'no',ida:'v3',vuelta:'v6',entrada:'escribe',cursor:'nada',vivo:'no'},`
.env{max-width:1440px;margin:0 auto;padding:0 28px}
.cabecera{border-bottom:1px solid var(--tinta)}
.blq{display:grid;grid-template-columns:300px minmax(0,1fr);gap:40px;padding:28px 0}
.hex{font:400 11px/16px var(--f-mono);color:var(--deco);white-space:pre;overflow:hidden;user-select:none}
[data-t=oscuro] .hex{color:#6B6B6B}
.hero{padding:40px 0 0}
.hero h1{font:700 14px/1.3 var(--f-mono);margin:18px 0 10px}
.frase{font:500 clamp(22px,2.3vw,32px)/1.25 var(--f-txt);max-width:30ch}
.cursor{display:inline-block;width:.55em;height:1em;background:var(--rojo);vertical-align:-.12em;margin-left:.1em;animation:rec 1.2s steps(1) infinite}
.enl{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:22px;align-items:center}
.disp{font:400 14px/1 var(--f-mono)}
.sec{padding-top:150px}
.cab{display:grid;gap:14px}
.filas li{display:grid;grid-template-columns:120px minmax(0,1fr);gap:20px;padding:18px 0;border-top:1px dotted var(--deco)}
.filas b{font:var(--w-rot) 24px/1.1 var(--f-rot);font-variation-settings:var(--fvs)}
.filas .etq{font-size:13px}
.filas p{max-width:60ch;margin-top:4px}
.lineas li{display:flex;align-items:baseline;gap:10px;padding:14px 0;border-top:1px dotted var(--deco);font-family:var(--f-mono)}
.lineas .pt{flex:1;min-width:0;overflow:hidden;white-space:nowrap;color:var(--deco)}
.lineas .pt::before{content:"........................................................................................................................................................"}
.lineas .btn{font-size:16px}
.contacto p{font:500 clamp(20px,2vw,28px)/1.3 var(--f-txt);max-width:34ch;margin-bottom:18px}
footer{padding:120px 0 90px}
@media (prefers-reduced-motion:reduce){.cursor{animation:none}}
@media (max-width:820px){.env{padding:0 14px}.blq{grid-template-columns:minmax(0,1fr);gap:6px;padding:20px 0}.hex{max-height:32px}.sec{padding-top:80px}.filas li{grid-template-columns:minmax(0,1fr);gap:4px}.cabecera nav{order:3;width:100%}}
`,`${cabecera('samuel san josé faulín · <span class="mono">00000000</span>')}
<main class="env">
<section class="hero blq" data-b data-hex aria-labelledby="nombre"><span class="hex" aria-hidden="true"></span><div class="cont">
  <span class="cota ind" id="cota" aria-hidden="true"></span>
  <span class="ascii" id="rotulo" data-lineas="SAMUEL|FAULÍN" data-align="izq" data-celda="11" aria-hidden="true"></span>
  <h1 id="nombre">Samuel San José Faulín<span class="cursor" aria-hidden="true"></span></h1>
  <p class="frase">${frase}</p>
  <div class="placa ind" aria-hidden="true" style="margin-top:20px"><span class="ascii" id="placa"></span></div>
  <div class="enl"><span class="disp"><span class="rec" aria-hidden="true">●</span> disponible para prácticas</span>${enlaces}</div>
</div></section>
<section class="sec" id="proyectos" aria-labelledby="s1">
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><div class="cont cab"><span class="regla" aria-hidden="true" data-etq="01 · proyectos" data-mod="MOD-01"></span>${tit('s1','Proyectos','PROYECTOS',' data-align="izq" data-alto="90"')}</div></div>
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><div class="cont">${PROY()}</div></div>
</section>
<section class="sec" id="formacion" aria-labelledby="s2">
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><div class="cont cab"><span class="regla" aria-hidden="true" data-etq="02 · formación y experiencia" data-mod="MOD-02"></span>${tit('s2','Formación','FORMACION',' data-align="izq" data-alto="90"')}</div></div>
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><ol class="cont filas">
    <li><span class="etq">en curso</span><div><b>Ingeniería Informática</b><p>Universidad de Valladolid (UVa). Último curso del grado.</p></div></li>
    <li><span class="etq">2026-27</span><div><b>Intercambio SICUE</b><p>Facultat d'Informàtica de Barcelona (FIB-UPC). Desde aquí busco las prácticas; el acuerdo se firma con la UVa.</p></div></li>
    <li><span class="etq">experiencia</span><div><b>RMImon y Drafty</b><p>Un reto CTF diseñado para una asociación universitaria y, en equipo, la autenticación JWT y la capa de datos de Drafty.</p></div></li>
    <li><span class="etq">siguiente</span><div><b>Prácticas en empresa</b><p>Por el programa de empresas de la FIB.</p></div></li>
  </ol></div>
</section>
<section class="sec" id="contacto" aria-labelledby="s3">
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><div class="cont cab"><span class="regla" aria-hidden="true" data-etq="03 · contacto" data-mod="MOD-03"></span>${tit('s3','Contacto','ESCRIBEME',' data-texto="ESCRÍBEME" data-align="izq" data-alto="90"')}</div></div>
  <div class="blq" data-b data-hex><span class="hex" aria-hidden="true"></span><div class="cont contacto"><p>Respondo rápido. Si hay un sistema que romper o que arreglar, mejor.</p>
  <ul class="lineas"><li>correo<span class="pt" aria-hidden="true"></span><a class="btn" href="#">${br('escribirme →')}</a></li><li>código<span class="pt" aria-hidden="true"></span><a class="btn" href="#">${br('github →')}</a></li><li>currículum<span class="pt" aria-hidden="true"></span><a class="btn" href="#">${br('cv.pdf →')}</a></li><li>perfil<span class="pt" aria-hidden="true"></span><a class="btn" href="#">${br('linkedin →')}</a></li></ul></div></div>
</section>
</main>
<footer class="env" data-b><span class="regla" aria-hidden="true" data-etq="EOF" data-mod="SSF-01"></span></footer>`)

writeFileSync(OUT+'a.html',A);writeFileSync(OUT+'b.html',B);writeFileSync(OUT+'c.html',C);console.log('ok')
