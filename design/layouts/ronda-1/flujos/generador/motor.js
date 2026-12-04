(()=>{
const R=document.documentElement,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const movil=()=>innerWidth<=820;
const ETQ=JSON.parse(document.getElementById('etiquetas').textContent);
const PROY=[...document.querySelectorAll('#registro-proyectos .ficha')].map(a=>({id:a.dataset.p,f:a.dataset.usa.split(' '),el:a,mayor:a.classList.contains('t-xl')}));
const estado={nodo:null,flujo:null,fijo:null};
let off=0;

/* ---------- tema e invertir (V4 Cascada) ---------- */
const sis=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro';
let g=null;try{g=localStorage.getItem('flujos-tema')}catch(e){}
const inv=document.getElementById('invertir');
function fija(t){R.dataset.tema=t;inv.setAttribute('aria-pressed',String(t!==sis));try{localStorage.setItem('flujos-tema',t)}catch(e){}}
fija(new URLSearchParams(location.search).get('tema')||g||sis);
const tok=n=>getComputedStyle(R).getPropertyValue(n).trim();
let ocupado=false;
inv.addEventListener('click',()=>{
  if(ocupado)return;const n=R.dataset.tema==='oscuro'?'claro':'oscuro';
  if(quieto||!document.startViewTransition){fija(n);return}
  ocupado=true;const r=inv.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  const vt=document.startViewTransition(()=>fija(n));
  vt.ready.then(()=>R.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:parseFloat(tok('--v4-duracion'))||900,easing:tok('--v4-pasos')||'steps(14)',pseudoElement:'::view-transition-new(root)'}));
  vt.finished.finally(()=>{ocupado=false});
});
document.querySelectorAll('.modo button').forEach(b=>b.addEventListener('click',()=>{
  R.dataset.invertir=b.dataset.v;document.querySelectorAll('.modo button').forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
}));

/* ---------- medidas de celda ---------- */
const med={};
function celda(el){const cs=getComputedStyle(el),f=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,k=f+cs.lineHeight;
  if(!med[k]){const s=document.createElement('span');s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:'+f;s.textContent='M'.repeat(60);document.body.append(s);med[k]=[s.getBoundingClientRect().width/60,parseFloat(cs.lineHeight)];s.remove()}
  return med[k]}
const esc=c=>c==='<'?'&lt;':c==='>'?'&gt;':c==='&'?'&amp;':c;
/* pinta una rejilla de [carácter, clase] agrupando clases iguales */
function html(gr,C,F){let h='';for(let y=0;y<F;y++){let cls=null,run='';for(let x=0;x<C;x++){const v=gr[y*C+x],c=v?v[1]:null,ch=v?esc(v[0]):' ';
  if(c!==cls){if(run)h+=cls?`<span class="g-${cls}">${run}</span>`:run;run='';cls=c}run+=ch}
  if(run)h+=cls?`<span class="g-${cls}">${run}</span>`:run;h+='\n'}return h}

/* ---------- campo de fondo ---------- */
const SET='.:-=+*/\\|';
const hc=(x,y)=>{const h=Math.imul(x+1,73856093)^Math.imul(y+1,19349663);const u=(h>>>0)%1000;return u<500?SET[(h>>>11)%SET.length]:' '};
const campo=document.getElementById('campo');let trozos=[],cC=0;
function dibujaCampo(){const[cw,lh]=celda(campo);campo.style.height='0px';const H=document.body.scrollHeight;campo.style.height=H+'px';
  cC=Math.ceil(R.clientWidth/cw)+1;const F=Math.ceil(H/lh);campo.textContent='';trozos=[];
  for(let y0=0;y0<F;y0+=30){const ls=[];for(let y=y0;y<Math.min(F,y0+30);y++){let s='';for(let x=0;x<cC;x++)s+=hc(x,y);ls.push(s)}
    const d=document.createElement('div');d.textContent=ls.join('\n');campo.append(d);trozos.push({d,y0,ls,lh})}}
function campoVivo(){const n=+tok('--campo-vivo-cambios')||0;if(!n)return;const top=scrollY,bot=top+innerHeight;
  const vis=trozos.filter(t=>t.y0*t.lh<bot&&(t.y0+30)*t.lh>top);if(!vis.length)return;
  for(let k=0;k<n;k++){const t=vis[(Math.random()*vis.length)|0],y=(Math.random()*t.ls.length)|0,x=(Math.random()*cC)|0,l=t.ls[y];
    const c=Math.random()<.5?SET[(Math.random()*SET.length)|0]:' ';t.ls[y]=l.slice(0,x)+c+l.slice(x+1);t.sucio=1}
  vis.forEach(t=>{if(t.sucio){t.d.textContent=t.ls.join('\n');t.sucio=0}})}

/* ---------- rasterizar texto con Unbounded ---------- */
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
const FUENTE=fs=>`900 ${fs}px Unbounded`;
const ancho=(t,fs)=>{cx.setTransform(1,0,0,1,0,0);cx.font=FUENTE(fs);return cx.measureText(t).width};
function raster(lineas,fs,cw,lh){
  cx.setTransform(1,0,0,1,0,0);cx.font=FUENTE(fs);let w=0,asc=0,des=0;
  lineas.forEach(t=>{const m=cx.measureText(t);w=Math.max(w,m.width);asc=Math.max(asc,m.actualBoundingBoxAscent);des=Math.max(des,m.actualBoundingBoxDescent)});
  const paso=asc+des+fs*.1,cols=Math.ceil(w/cw)+2,filas=Math.ceil(lineas.length*paso/lh)+1,S=3;
  cv.width=cols*S;cv.height=filas*S;cx.setTransform(S/cw,0,0,S/lh,0,0);cx.font=FUENTE(fs);cx.fillStyle='#000';
  lineas.forEach((t,i)=>cx.fillText(t,cw,i*paso+asc+lh*.3));
  const d=cx.getImageData(0,0,cv.width,cv.height).data,cob=new Float32Array(cols*filas);
  for(let y=0;y<filas;y++)for(let x=0;x<cols;x++){let s=0;for(let j=0;j<S;j++)for(let i=0;i<S;i++)s+=d[((y*S+j)*cv.width+x*S+i)*4+3];cob[y*cols+x]=s/(255*S*S)}
  return{cols,filas,cob}}
/* letras rellenas con el texto que fluye; alrededor, campo */
function letras(r,pincel,neg,desp){const{cols,filas,cob}=r;let h='';const L=pincel.length;
  for(let y=0;y<filas;y++){let run=false;for(let x=0;x<cols;x++){const v=cob[y*cols+x];let ch;
    if(v>.5){const k=((x+y*5-desp)%L+L)%L;ch=esc(pincel[k]);if(neg&&!run){h+='<u>';run=true}}
    else{if(run){h+='</u>';run=false}ch=v>.15?'<i>:</i>':(hc(x+900,y)!==' '&&((x*7+y*13)%2)?'<i>'+esc(hc(x+900,y))+'</i>':' ')}
    h+=ch}if(run)h+='</u>';h+='\n'}return h}
let ROT=null;
function hero(){const el=document.getElementById('rotulo');const[cw,lh]=celda(el);const C=Math.floor(el.parentElement.clientWidth/cw);
  const lineas=(movil()?el.dataset.movil:el.dataset.lineas).split('|');const w=Math.max(...lineas.map(t=>ancho(t,100)));
  const r=raster(lineas,100*(C-4)*cw/w,cw,lh),F=r.filas+3,ox=Math.floor((C-r.cols)/2),oy=1;
  const cob=new Float32Array(C*F);for(let y=0;y<r.filas;y++)for(let x=0;x<r.cols;x++)if(x+ox<C&&x+ox>=0)cob[(y+oy)*C+x+ox]=r.cob[y*r.cols+x];
  ROT={el,r:{cols:C,filas:F,cob},pincel:el.dataset.pincel};pintaRotulo()}
function pintaRotulo(){if(ROT)ROT.el.innerHTML=letras(ROT.r,ROT.pincel,true,off)}
function titulares(){document.querySelectorAll('.titular').forEach(h=>{const el=h.querySelector('.ascii'),[cw,lh]=celda(el),C=Math.floor(h.clientWidth/cw)-1;
  const txt=h.dataset.texto;let fs=+(h.dataset.alto||150)*(movil()?.7:1);const lim=(C-3)*cw;if(ancho(txt,fs)>lim)fs*=lim/ancho(txt,fs);
  el.innerHTML=letras(raster([txt],fs,cw,lh),txt.replace(/ /g,'')+'·',true,0)})}

/* ---------- curvas en celdas ---------- */
function curva(x0,y0,qx,qy,x1,y1,cw,lh,omit){const out=[],vist=new Set();const L=Math.hypot(x1-x0,y1-y0)+Math.hypot(qx-x0,qy-y0);const n=Math.max(20,Math.ceil(L/2));
  for(let i=0;i<=n;i++){const t=i/n,a=1-t,px=a*a*x0+2*a*t*qx+t*t*x1,py=a*a*y0+2*a*t*qy+t*t*y1;
    const dx=2*a*(qx-x0)+2*t*(x1-qx),dy=2*a*(qy-y0)+2*t*(y1-qy);const cx_=Math.floor(px/cw),cy_=Math.floor(py/lh),k=cy_*10000+cx_;
    if(vist.has(k))continue;if(omit&&omit(px,py))continue;vist.add(k);
    const ax=Math.abs(dx),ay=Math.abs(dy);const ch=ay<ax*.36?'-':ax<ay*.36?'|':(dx*dy>0?'\\':'/');out.push([cx_,cy_,ch])}
  return out}

/* ---------- diagrama de cuerdas ---------- */
const cu=document.getElementById('cuerdas'),cuPre=cu.querySelector('pre');let CU=null;
const nodosA=[...cu.querySelectorAll('.nodo')];
function montaCuerdas(){const[cw,lh]=celda(cuPre);const W=cu.clientWidth,C=Math.floor(W/cw),n=PROY.length,m=movil();let F,pos=[],aro=[];
  if(!m){const Rp=Math.min(W/2-225,330),Ry=Rp*1.12;F=Math.ceil(2*(Ry+lh*2.6)/lh);const cxp=C*cw/2,cyp=F*lh/2;
    for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;pos.push({x:cxp+Rp*Math.cos(a),y:cyp+Ry*Math.sin(a),a})}
    for(let k=0;k<720;k++){const a=k/720*2*Math.PI;const x=Math.floor((cxp+Rp*Math.cos(a))/cw),y=Math.floor((cyp+Ry*Math.sin(a))/lh);aro.push([x,y])}
    CU={C,F,cw,lh,pos,aro,centro:[cxp,cyp]}}
  else{const xn=Math.round(W*.38),paso=4;F=n*paso+1;for(let i=0;i<n;i++)pos.push({x:xn,y:(i*paso+1.5)*lh,a:0});
    for(let y=0;y<F;y++)aro.push([Math.floor(xn/cw),y]);CU={C,F,cw,lh,pos,aro,xn}}
  const caminos=[],pares={};
  Object.keys(ETQ.flujos).forEach(f=>{const ps=PROY.map((p,i)=>p.f.includes(f)?i:-1).filter(i=>i>=0);
    for(let a=0;a<ps.length;a++)for(let b=a+1;b<ps.length;b++){const i=ps[a],j=ps[b],k=i+'-'+j,idx=pares[k]=(pares[k]||0)+1;const A=pos[i],B=pos[j];let qx,qy;
      if(!m){const mx=(A.x+B.x)/2,my=(A.y+B.y)/2,[cxp,cyp]=CU.centro,f2=.32+.4*(idx-1);qx=cxp+(mx-cxp)*f2;qy=cyp+(my-cyp)*f2}
      else{const d=Math.abs(B.y-A.y);qx=A.x-Math.min(d*1.1,2*(A.x-cw*2))*(1-.3*(idx-1));qy=(A.y+B.y)/2}
      const omit=(px,py)=>Math.hypot((px-A.x)/1.6,py-A.y)<lh*.9||Math.hypot((px-B.x)/1.6,py-B.y)<lh*.9;
      caminos.push({f,a:PROY[i].id,b:PROY[j].id,cel:curva(A.x,A.y,qx,qy,B.x,B.y,cw,lh,omit)})}});
  CU.caminos=caminos;cuPre.style.height=F*lh+'px';
  nodosA.forEach((el,i)=>{const p=pos[i];let tx;const gap=14;
    el.style.maxWidth=m?(W-p.x-gap-4)+'px':'';if(m){el.style.left=p.x+gap+'px';el.style.top=p.y+'px';tx='translate(0,-50%)'}
    else{const c=Math.cos(p.a),s=Math.sin(p.a);el.style.left=p.x+(c>.2?gap:c<-.2?-gap:0)+'px';el.style.top=p.y+(Math.abs(c)<=.2?(s<0?-gap:gap):0)+'px';
      tx=c>.2?'translate(0,-50%)':c<-.2?'translate(-100%,-50%)':s<0?'translate(-50%,-100%)':'translate(-50%,0)'}
    el.style.transform=tx});
  pintaCuerdas()}
function activos(){const nd=estado.nodo,fl=estado.flujo||estado.fijo;if(!CU)return null;
  if(nd)return new Set(CU.caminos.map((c,i)=>c.a===nd||c.b===nd?i:-1).filter(i=>i>=0));
  if(fl)return new Set(CU.caminos.map((c,i)=>c.f===fl?i:-1).filter(i=>i>=0));return null}
function pintaCuerdas(){if(!CU)return;const{C,F,caminos,aro,pos,cw,lh}=CU,gr=new Array(C*F).fill(null);
  const put=(x,y,ch,c)=>{if(x>=0&&y>=0&&x<C&&y<F)gr[y*C+x]=[ch,c]};
  aro.forEach(([x,y])=>put(x,y,movil()?':':'.','d'));
  const act=activos(),ord=caminos.map((c,i)=>i).sort((a,b)=>(act&&act.has(a)?1:0)-(act&&act.has(b)?1:0));
  ord.forEach(i=>{const c=caminos[i],on=act&&act.has(i),base=act?(on?'on':'d'):'s',L=ETQ.paquete[c.f],per=L.length+22;
    c.cel.forEach(([x,y,ch],k)=>{const mm=((k-off)%per+per)%per;if(mm<L.length&&(!act||on))put(x,y,L[mm],on?'on':'t');else put(x,y,ch,base)})});
  pos.forEach(p=>put(Math.floor(p.x/cw),Math.floor(p.y/lh),'●','t'));
  cuPre.innerHTML=html(gr,C,F)}

/* ---------- carriles (registro con líneas de flujo) ---------- */
const registros=[...document.querySelectorAll('.registro')].map(reg=>({reg,pre:reg.querySelector('.carril'),ids:reg.dataset.carriles.split(' '),hover:null}));
function montaCarril(o){const{reg,pre,ids}=o,[cw,lh]=celda(pre),paso=movil()?1:2,nL=ids.length,h0=2,xFin=(nL-1)*paso+3;
  reg.style.setProperty('--carril-ancho',(xFin+1)*cw+'px');reg.style.setProperty('--carril-cab',(nL+1)*lh+'px');
  const F=Math.floor(reg.clientHeight/lh)-1,labMax=Math.max(...ids.map(i=>ETQ.flujos[i].length));const C=xFin+3+labMax;
  const items=[...reg.querySelectorAll('[data-usa]')].map(it=>({it,id:it.dataset.p||null,usa:it.dataset.usa.split(' '),r:Math.floor((it.offsetTop+Math.min(26,it.offsetHeight/2))/lh)}));
  const fin=ids.map(f=>Math.max(h0,...items.filter(t=>t.usa.includes(f)).map(t=>t.r)));
  Object.assign(o,{C,F,cw,lh,paso,nL,h0,xFin,items,fin});pre.style.height=F*lh+'px';pintaCarril(o)}
function carrilActivo(o){if(o.reg.id==='registro-proyectos'){const nd=estado.nodo,fl=estado.flujo||estado.fijo;
    if(nd){const p=PROY.find(p=>p.id===nd);return p?new Set(p.f):null}if(fl)return new Set([fl]);return null}
  return o.hover?new Set(o.hover):null}
function pintaCarril(o){if(!o.C)return;const{C,F,ids,paso,nL,h0,xFin,items,fin}=o,gr=new Array(C*F).fill(null),act=carrilActivo(o);
  const put=(x,y,ch,c)=>{if(x>=0&&y>=0&&x<C&&y<F)gr[y*C+x]=[ch,c]};
  const cls=f=>act?(act.has(f)?'on':'d'):'s';
  ids.forEach((f,j)=>{const x=1+j*paso,y=h0+j,c=act?(act.has(f)?'on':'d'):'t';put(x,y,'┌',cls(f));for(let k=x+1;k<xFin;k++)put(k,y,'─',cls(f));
    const lab=' '+ETQ.flujos[f];for(let k=0;k<lab.length;k++)put(xFin+k,y,lab[k],c);
    const L=ETQ.paquete[f],per=L.length+34;
    for(let r=y+1;r<=fin[j];r++){const mm=((r-off+j*11)%per+per)%per;if(mm<L.length&&(!act||act.has(f)))put(x,r,L[mm],act&&act.has(f)?'on':'t');else put(x,r,'│',cls(f))}
    put(x,fin[j],'┴',cls(f))});
  items.forEach(t=>{const js=t.usa.map(f=>ids.indexOf(f)).filter(j=>j>=0);if(!js.length)return;const x0=1+Math.min(...js)*paso,on=act&&t.usa.some(f=>act.has(f));
    for(let x=x0;x<=xFin;x++){const j=(x-1)/paso;let ch='─';if(Number.isInteger(j)&&j<nL){if(t.usa.includes(ids[j]))ch='●';else if(t.r>h0+j&&t.r<fin[j])ch='┼'}
      put(x,t.r,x===xFin?'>':ch,ch==='●'?(act?(act.has(ids[j])?'on':'d'):'t'):(on?'on':act?'d':'s'))}});
  o.pre.innerHTML=html(gr,C,F)}

/* ---------- embudo del contacto ---------- */
const emb=document.getElementById('embudo');let EM=null;
function montaEmbudo(){const[cw,lh]=celda(emb),W=emb.parentElement.clientWidth,C=Math.floor(W/cw),F=movil()?7:9,ids=Object.keys(ETQ.flujos),n=ids.length;
  const bx=C*cw/2,by=(F-.5)*lh;const cam=ids.map((f,i)=>{const x0=(i+.5)/n*C*cw;return{f,cel:curva(x0,0,x0,by*.55,bx,by,cw,lh)}});
  EM={C,F,cam,bx:Math.floor(bx/cw)};emb.style.height=F*lh+'px';pintaEmbudo()}
function pintaEmbudo(){if(!EM)return;const{C,F,cam}=EM,gr=new Array(C*F).fill(null),put=(x,y,ch,c)=>{if(x>=0&&y>=0&&x<C&&y<F)gr[y*C+x]=[ch,c]};
  cam.forEach(c=>{const L=ETQ.paquete[c.f],per=L.length+16;c.cel.forEach(([x,y,ch],k)=>{const mm=((k-off)%per+per)%per;put(x,y,mm<L.length?L[mm]:ch,mm<L.length?'t':'s')})});
  put(EM.bx,F-1,'▼','r');emb.innerHTML=html(gr,C,F)}

/* ---------- estado e interacción ---------- */
function aplica(){const nd=estado.nodo,fl=estado.flujo||estado.fijo;
  nodosA.forEach(a=>{const p=PROY.find(p=>p.id===a.dataset.p);a.classList.toggle('on',nd?p.id===nd:fl?p.f.includes(fl):false)});
  PROY.forEach(p=>p.el.classList.toggle('on',nd?p.id===nd:fl?p.f.includes(fl):false));
  document.querySelectorAll('.flujo').forEach(b=>{const p=nd&&PROY.find(p=>p.id===nd);b.classList.toggle('on',p?p.f.includes(b.dataset.f):b.dataset.f===estado.flujo)});
  pintaCuerdas();registros.forEach(pintaCarril)}
nodosA.forEach(a=>{const on=()=>{estado.nodo=a.dataset.p;aplica()},off_=()=>{estado.nodo=null;aplica()};
  a.addEventListener('mouseenter',on);a.addEventListener('focus',on);a.addEventListener('mouseleave',off_);a.addEventListener('blur',off_)});
PROY.forEach(p=>{p.el.addEventListener('mouseenter',()=>{estado.nodo=p.id;aplica()});p.el.addEventListener('mouseleave',()=>{estado.nodo=null;aplica()})});
document.querySelectorAll('.flujo').forEach(b=>{const f=b.dataset.f;
  b.addEventListener('mouseenter',()=>{estado.flujo=f;aplica()});b.addEventListener('mouseleave',()=>{estado.flujo=null;aplica()});
  b.addEventListener('focus',()=>{estado.flujo=f;aplica()});b.addEventListener('blur',()=>{estado.flujo=null;aplica()});
  b.addEventListener('click',()=>{estado.fijo=estado.fijo===f?null:f;document.querySelectorAll('.flujo').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.f===estado.fijo)));aplica()})});
registros.forEach(o=>{if(o.reg.id==='registro-proyectos')return;o.reg.querySelectorAll('[data-usa]').forEach(it=>{
  it.addEventListener('mouseenter',()=>{o.hover=it.dataset.usa.split(' ');it.classList.add('on');pintaCarril(o)});
  it.addEventListener('mouseleave',()=>{o.hover=null;it.classList.remove('on');pintaCarril(o)})})});

/* sección activa en la cabecera */
const navA=[...document.querySelectorAll('.cab nav a')];
const ioNav=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+e.target.id)))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>ioNav.observe(s));

/* visibilidad: solo se anima lo que se ve */
const visible=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}));
const vistos=new WeakSet(),ioEsc=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!vistos.has(e.target)){vistos.add(e.target);
  if(!quieto&&e.intersectionRatio<.5&&e.boundingClientRect.top>innerHeight*.3){e.target.classList.remove('escribe');void e.target.offsetWidth;e.target.classList.add('escribe')}}}));

function todo(){hero();titulares();montaCuerdas();registros.forEach(montaCarril);montaEmbudo();requestAnimationFrame(()=>{registros.forEach(montaCarril);dibujaCampo()})}
function tick(){if(document.hidden)return;off++;
  if(visible.has(ROT&&ROT.el))pintaRotulo();if(visible.has(cu))pintaCuerdas();registros.forEach(o=>{if(visible.has(o.reg))pintaCarril(o)});if(visible.has(emb))pintaEmbudo();campoVivo()}
let espera;addEventListener('resize',()=>{clearTimeout(espera);espera=setTimeout(todo,150)});
Promise.all([document.fonts.load('900 100px Unbounded'),document.fonts.load('700 13px "JetBrains Mono"'),document.fonts.load('400 13px "JetBrains Mono"'),document.fonts.ready]).catch(()=>{}).then(()=>{
  todo();[document.getElementById('rotulo'),cu,emb,...registros.map(o=>o.reg)].forEach(e=>io.observe(e));
  document.querySelectorAll('.titular .ascii').forEach(e=>ioEsc.observe(e));
  if(!quieto)setInterval(tick,parseFloat(tok('--campo-vivo-intervalo'))||140)});
})();
