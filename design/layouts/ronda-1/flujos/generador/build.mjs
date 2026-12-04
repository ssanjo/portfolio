// node build.mjs <perfil.json> <salida.html>
import fs from 'node:fs'
import path from 'node:path'
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const P = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const salida = process.argv[3]
const css = fs.readFileSync(path.join(dir, 'estilo.css'), 'utf8')
const js = fs.readFileSync(path.join(dir, 'motor.js'), 'utf8')
const e = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Tecnologías compartidas (salen de keywords y de los grupos de skills de perfil.json)
const FLUJOS = {
  java: 'Java', seg: 'Seguridad', bld: 'Gradle · Maven', c: 'C', red: 'Redes',
  js: 'JavaScript', pw: 'Playwright', rt: 'React · TS',
}
const TRAY = { form: 'Formación', exp: 'Experiencia', sug: 'Sugus', log: 'Logros' }
const paquete = Object.fromEntries(Object.entries({ ...FLUJOS, ...TRAY }).map(([k, v]) => [k, v.toUpperCase().replace(/ /g, '')]))
const USA = {
  'RMImon': ['java', 'seg', 'bld'], 'Computación paralela': ['c', 'red'], 'Movilidad urbana': ['js', 'red'],
  'Drafty': ['java', 'seg'], 'EcoRideSharing': ['java', 'bld'], 'UVash': ['c'],
  'Arte en texto con confianza': ['pw', 'rt'], 'diseno-con-ia': ['pw', 'js'], 'Portfolio': ['pw', 'rt'],
}
const TAM = ['xl', 'xl', 'md', 'md', 'sm', 'sm', 'md', 'md', 'sm']
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const proy = P.projects.map((p, i) => ({ ...p, id: slug(p.name), n: String(i + 1).padStart(2, '0'), usa: USA[p.name], tam: TAM[i] }))

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const f1 = d => { if (!d) return ''; const [a, m, dd] = d.split('-'); return dd ? `${+dd} ${MES[m - 1]} ${a}` : m ? `${MES[m - 1]} ${a}` : a }
const rango = (a, b) => !a ? '' : !b ? `desde ${f1(a)}` : a === b ? f1(a) : `${f1(a)} – ${f1(b)}`

const MARCO = `<span class="marco" aria-hidden="true"><span class="t">+${'-'.repeat(400)}</span><span class="b">+${'-'.repeat(400)}</span><span class="l">${'|\n'.repeat(400)}</span><span class="r">${'|\n'.repeat(400)}</span></span>`
const regla = (n, t) => `<div class="regla" aria-hidden="true">+== <span class="eof">${n}</span> · ${t} ${'='.repeat(400)}</div>`
const titular = (id, real, txt, alto) => `<h2 class="titular" id="${id}" data-texto="${e(txt)}" data-alto="${alto}"><span class="sr">${e(real)}</span><span class="ascii" aria-hidden="true"></span></h2>`

// Dibujos en caracteres, escritos a mano con los datos de perfil.json
const R = s => `<span class="r">${s}</span>`, D = s => `<span class="d">${s}</span>`
const DIB = {
  rmimon: [`[cliente]──${R('ac ed 00 05')} 73 72──▶[servidor]
    │                            │
    ├ nivel 1: reto-respuesta    │
    │   nonce de un solo uso ────┤
    └ nivel 2: objeto RMI ───────┘
      ${D('el servidor se fía de él')}`, 'Objeto serializado del cliente al servidor (cabecera ac ed 00 05)'],
  'computacion-paralela': [`o──o──o──${R('x')}──o──o
│  │  │  │  │  │
o──o──${R('x')}──${R('x')}──${R('x')}──o
│  │  │  │  │  │
o──o──o──${R('x')}──o──o
${D('1.000.000 estaciones')}

OpenMP ###                     4,1×
MPI    ###                     3,7×
CUDA   ####################### 29×`, 'Apagón en cascada (x = estación caída) y speedup frente a la secuencial'],
  'movilidad-urbana': [`MITMA ─┐
INE   ─┼─▶ Python ─▶ D3.js
IGN   ─┘   ${D('pandas')}     4 vistas
      129 MB ──────▶ 668 KB`, 'Del dato abierto al dashboard'],
  drafty: [`cookie ─▶ JWT
          HttpOnly · SameSite
DAO ─▶ consultas ─▶ MariaDB
######${D('······')} 4.800 / 9.200`, 'Autenticación y capa de datos: líneas suyas sobre el total'],
  ecoridesharing: [`código ##### 2.480
tests  ########## 4.760`, 'Líneas de código y de tests JUnit'],
  uvash: [`uvash> a & b > salida
  ├─ fork() ─ execvp()
  └─ wait()`, 'Ejecución en paralelo y redirección'],
  'arte-en-texto-con-confianza': [`▓▒░ celda ─▶ 95 glifos ─▶ /
SSIM  0,770 «por forma»
      0,750 rampa de grises`, 'Comparación por forma frente a la rampa de grises'],
  'diseno-con-ia': [`1─2─3─4─5─6─7─8
└ un agente aislado por fase`, 'Ocho fases, cada una con su agente'],
  portfolio: [`perfil.json ─┬─▶ web
             └─▶ cv.pdf`, 'Una sola fuente de datos'],
}

const otrosDe = (p, f) => proy.filter(q => q !== p && q.usa.includes(f))
const dato = (k, v) => `<div class="dato"><dt>${e(k)}</dt><span class="puntos" aria-hidden="true">${'.'.repeat(120)}</span><dd>${v}</dd></div>`

const fichas = proy.map((p, i) => {
  const [dib, alt] = DIB[p.id] || ['', '']
  const fecha = rango(p.startDate, p.endDate)
  return `<article class="ficha t-${p.tam}" id="p-${p.id}" data-p="${p.id}" data-usa="${p.usa.join(' ')}">
  <div class="ficha-cab"><span class="num">${p.n}</span><h3>${e(p.name)}</h3><span class="luz" aria-hidden="true" style="--desfase:-${(i * 0.37 % 1.6).toFixed(2)}s">●</span></div>
  <div class="ficha-cuerpo">
    <div class="ficha-texto">
      <p class="desc">${e(p.description)}</p>
      <ul class="logros">${p.highlights.map(h => `<li>${e(h)}</li>`).join('')}</ul>
      <dl class="datos">${dato('PAPEL', e(p.roles?.[0]))}${p.entity ? dato('ORIGEN', e(p.entity)) : ''}${fecha ? dato('FECHA', e(fecha)) : ''}${dato('TECNOLOGÍAS', e(p.keywords.join(' · ')))}</dl>
      <ul class="comparte" aria-label="Tecnologías que comparte con otros proyectos">${p.usa.map(f => { const o = otrosDe(p, f); return `<li><span class="fl">${e(FLUJOS[f])}</span> <span class="suave" aria-hidden="true">──▶</span> ${o.length ? o.map(q => `<a href="#p-${q.id}">${q.n} ${e(q.name)}</a>`).join(' · ') : '<span class="suave">solo aquí</span>'}</li>` }).join('')}</ul>
      ${p.url ? `<a class="boton lleno" href="${e(p.url)}"><span aria-hidden="true">[ </span>ver repositorio →<span aria-hidden="true"> ]</span></a>` : ''}
    </div>
    ${dib ? `<figure><pre class="dibujo" aria-hidden="true">${dib}</pre><figcaption>${e(alt)}</figcaption></figure>` : ''}
  </div>
</article>`
}).join('\n')

const nodos = proy.map(p => `<li><a class="nodo${p.tam === 'xl' ? ' mayor' : ''}" href="#p-${p.id}" data-p="${p.id}"><span class="num">${p.n}</span>${e(p.name)}</a></li>`).join('')
const leyenda = Object.entries(FLUJOS).map(([k, v]) => {
  const q = proy.filter(p => p.usa.includes(k))
  return `<li><button class="flujo" type="button" data-f="${k}" aria-pressed="false"><span class="caja-c" aria-hidden="true">[ ]</span><b>${e(v)}</b><span class="quien">${q.map(p => e(p.name)).join(' · ')}</span></button></li>`
}).join('')

// Trayectoria: formación, experiencia, Sugus y logros, por fecha
const hitos = []
P.education.forEach(x => hitos.push({ k: x.startDate, carril: 'form', fecha: rango(x.startDate, x.endDate), t: x.institution, sub: `${x.studyType} · ${x.area}`, extra: x.summary }))
P.certificates.forEach(x => hitos.push({ k: x.date, carril: 'form', fecha: f1(x.date), t: x.name, sub: x.issuer }))
P.work.forEach(x => hitos.push({ k: x.startDate || '0', carril: 'exp', fecha: x.startDate ? rango(x.startDate, x.endDate) : '—', t: x.name, sub: x.position, extra: x.summary, lista: x.highlights }))
P.volunteer.forEach(x => hitos.push({ k: x.startDate, carril: 'sug', fecha: rango(x.startDate), t: x.organization, sub: x.position, extra: x.summary, lista: x.highlights, url: x.url }))
P.awards.forEach(x => hitos.push({ k: x.date, carril: 'log', fecha: f1(x.date), t: x.title, sub: x.awarder, extra: x.summary }))
hitos.sort((a, b) => b.k.localeCompare(a.k))
const hitosHTML = hitos.map(h => `<article class="hito" data-usa="${h.carril}">
  <p class="fecha">${e(h.fecha)}</p>
  <div><h3>${h.url ? `<a href="${e(h.url)}">${e(h.t)}</a>` : e(h.t)}</h3>${h.sub ? `<p class="sub">${e(h.sub)}${h.extra ? ` · ${e(h.extra)}` : ''}</p>` : ''}${h.lista ? `<ul class="logros">${h.lista.map(l => `<li>${e(l)}</li>`).join('')}</ul>` : ''}</div>
</article>`).join('\n')

const b = P.basics, gh = b.profiles.find(p => p.network === 'GitHub'), li = b.profiles.find(p => p.network === 'LinkedIn')
const pincel = proy.map(p => p.name.toUpperCase()).join('·') + '·' + [...new Set(proy.flatMap(p => p.keywords))].slice(0, 12).join('·').toUpperCase() + '·'

const html = `<!doctype html>
<html lang="es" data-invertir="color">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(b.name)} · Flujos</title>
<link rel="stylesheet" href="../../../tokens.css">
<style>
${css}
</style>
</head>
<body>
<div id="campo" aria-hidden="true"></div>
<header class="cab">
  <div class="cab-in">
    <a class="firma" href="#inicio">${e(b.name)}</a>
    <nav aria-label="Secciones"><ul><li><a href="#proyectos">proyectos</a></li><li><a href="#trayectoria">trayectoria</a></li><li><a href="#contacto">contacto</a></li></ul></nav>
    <div class="modo" role="group" aria-label="Modo de invertir"><button type="button" data-v="color" aria-pressed="true">color</button><span aria-hidden="true">/</span><button type="button" data-v="negativo" aria-pressed="false">negativo</button></div>
    <button id="invertir" type="button" aria-pressed="false">[ invertir ◐ ]</button>
  </div>
  <div class="linea" aria-hidden="true">${'─'.repeat(400)}</div>
</header>
<main class="pagina" id="inicio">
  <section class="hero" aria-labelledby="nombre">
    <pre id="rotulo" class="ascii" aria-hidden="true" data-lineas="SAMUEL|SAN JOSÉ FAULÍN" data-movil="SAMUEL|SAN JOSÉ|FAULÍN" data-pincel="${e(pincel)}"></pre>
    <div class="hero-rejilla">
      <div class="ventana">${MARCO}
        <p class="etiqueta">${e(b.location.city)} · ${proy.length} proyectos · ${Object.keys(FLUJOS).length} tecnologías que los unen</p>
        <h1 id="nombre">${e(b.name)}<span class="cursor" aria-hidden="true">█</span></h1>
        <p class="frase">${e(b.label)}</p>
        <p>${e(b.summary)}</p>
        <div class="botones">
          <a class="boton lleno" href="#proyectos"><span aria-hidden="true">[ </span>ver los flujos ↓<span aria-hidden="true"> ]</span></a>
          <a class="boton" href="mailto:${e(b.email)}"><span aria-hidden="true">[ </span>escribirme →<span aria-hidden="true"> ]</span></a>
          <a class="boton" href="${e(gh.url)}"><span aria-hidden="true">[ </span>GitHub<span aria-hidden="true"> ]</span></a>
          <a class="boton" href="cv.pdf"><span aria-hidden="true">[ </span>CV en PDF<span aria-hidden="true"> ]</span></a>
        </div>
      </div>
    </div>
  </section>

  <section id="proyectos" aria-labelledby="t-proyectos">
    ${regla('01', 'proyectos')}
    ${titular('t-proyectos', 'Proyectos', 'PROYECTOS', 150)}
    <div class="mapa">
      <div class="ventana diagrama">${MARCO}
        <div class="cuerdas" id="cuerdas">
          <pre class="rejilla" aria-hidden="true"></pre>
          <ol class="nodos" aria-label="Proyectos del mapa">${nodos}</ol>
        </div>
      </div>
      <div class="ventana leyenda">${MARCO}
        <h3>Lo que comparten</h3>
        <p>Cada cuerda es una tecnología que une dos proyectos. Pasa por un nodo o elige una tecnología para seguir su flujo.</p>
        <ul class="flujos">${leyenda}</ul>
      </div>
    </div>
    <div class="ventana registro" id="registro-proyectos" data-carriles="${Object.keys(FLUJOS).join(' ')}">${MARCO}
      <pre class="rejilla carril" aria-hidden="true"></pre>
      ${fichas}
    </div>
  </section>

  <section id="trayectoria" aria-labelledby="t-tray">
    ${regla('02', 'trayectoria')}
    ${titular('t-tray', 'Formación y experiencia', 'TRAYECTORIA', 150)}
    <div class="tray">
      <div class="ventana registro" data-carriles="${Object.keys(TRAY).join(' ')}">${MARCO}
        <pre class="rejilla carril" aria-hidden="true"></pre>
        ${hitosHTML}
      </div>
      <aside class="ventana lateral" aria-label="Idiomas, herramientas e intereses">${MARCO}
        <h3>Idiomas</h3>
        <dl class="datos">${P.languages.map(l => dato(l.language.toUpperCase(), e(l.fluency))).join('')}</dl>
        <h3>Con qué trabajo</h3>
        <ul>${P.skills.map(s => `<li><span class="suave">${e(s.name)}</span>${e(s.keywords.join(' · '))}</li>`).join('')}</ul>
        <h3>Fuera del teclado</h3>
        <ul>${P.interests.map(x => `<li>${e(x.name)}${x.keywords ? `<span class="suave">${e(x.keywords.join(' · '))}</span>` : ''}</li>`).join('')}</ul>
      </aside>
    </div>
  </section>

  <section id="contacto" class="contacto" aria-labelledby="t-contacto">
    ${regla('03', 'contacto')}
    ${titular('t-contacto', 'Contacto', 'ESCRÍBEME', 150)}
    <div class="ventana">${MARCO}
      <pre id="embudo" class="rejilla embudo" aria-hidden="true"></pre>
      <p class="frase">Todos los flujos acaban aquí. Escríbeme a cualquiera de los dos correos.</p>
      <dl class="datos enlaces">
        ${dato('CORREO UVA', `<a href="mailto:${e(b.email)}">${e(b.email)}</a>`)}
        ${dato('CORREO PERSONAL', `<a href="mailto:${e(b.emailPersonal)}">${e(b.emailPersonal)}</a>`)}
        ${dato('GITHUB', `<a href="${e(gh.url)}">${e(gh.username)}</a>`)}
        ${dato('LINKEDIN', `<a href="${e(li.url)}">${e(b.name)}</a>`)}
        ${dato('CV', `<a href="cv.pdf">[ descargar PDF ↓ ]</a>`)}
        ${dato('CIUDAD', e(b.location.city))}
      </dl>
    </div>
  </section>
  <div class="regla" aria-hidden="true">+== <span class="eof">EOF</span> ${'='.repeat(400)}</div>
  <p class="pie">${e(b.name)} · ${new Date().getFullYear()}</p>
</main>
<script type="application/json" id="etiquetas">${JSON.stringify({ flujos: { ...FLUJOS, ...TRAY }, paquete })}</script>
<script>
${js}
</script>
</body>
</html>
`
fs.writeFileSync(salida, html)
console.log('ok', salida, html.length)
