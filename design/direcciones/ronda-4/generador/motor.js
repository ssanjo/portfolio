(()=>{
const R=document.documentElement,CFG=window.CFG,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sistema=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro';
const CLAVES=['rot','txt','mono','dens','neg','luz','entrada','ind','ida','vuelta'];
const q=new URLSearchParams(location.search);
CLAVES.forEach(k=>R.dataset[k]=q.get(k)||CFG[k]);
const movil=()=>innerWidth<820;

/* ============ arte-texto-confianza: la única fuente de arte que sale de una imagen ============ */
const OPC={estilo:'forma-tono',pre:'tramar(fs)>bordes(0.15)'};
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
const medidas={};
/* Deja en blanco las celdas que son todo papel (luminancia ≥ 0,98), como en PruebaAscii.tsx.
   Con «positivo» (fondo term) el papel es el negro: se vacían las celdas todo negras. */
function vaciar(img,res,term){const{C,R:F,cw,chh,y0}=res.rejilla,out=[];
  for(let r=0;r<F;r++){let fila='';for(let c=0;c<C;c++){const x0=Math.floor(c*cw),x1=Math.min(img.w,Math.ceil((c+1)*cw)),ya=Math.max(0,Math.floor(y0+r*chh)),yb=Math.min(img.h,Math.ceil(y0+(r+1)*chh));
    let papel=true;for(let y=ya;y<yb&&papel;y++)for(let x=x0;x<x1;x++){const v=img.lum[y*img.w+x];if(term?v>.02:v<.98){papel=false;break}}
    fila+=papel?' ':res.chars[r*C+c]}out.push(fila.replace(/\s+$/,''))}
  return out.join('\n')}
/* Dibuja en negro sobre blanco y lo convierte. k = píxeles de imagen por ancho de celda. */
function aArte(C,F,k,dibujar,nombre,soloPapel){
  const W=C*k,H=F*2*k;cv.width=W;cv.height=H;cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.fillStyle='#fff';cx.fillRect(0,0,W,H);cx.fillStyle=cx.strokeStyle='#000';
  dibujar(cx,W,H);
  const t0=performance.now(),img=ATC.desdeRGBA(cx.getImageData(0,0,W,H).data,W,H);
  const term=!soloPapel&&R.dataset.t==='oscuro'&&R.dataset.neg==='positivo';
  const res=ATC.convertir(img,{...OPC,cols:C,fondo:term?'term':'paper'});
  const txt=vaciar(img,res,term);
  if(nombre)medidas[nombre]=`${res.rejilla.C}×${res.rejilla.R} · ${(performance.now()-t0).toFixed(1)} ms`;
  return txt}

/* ============ fuentes y utilidades de dibujo ============ */
const FUENTE={u:'900 {}px Unbounded',d:'900 {}px Doto',t:'400 {}px "Tilt Warp"'};
const fRot=px=>FUENTE[R.dataset.rot].replace('{}',px);
const fMono=px=>`800 ${px}px "JetBrains Mono"`;
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const lin=(x,x0,y0,x1,y1,st)=>{const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
const rad=(x,a,b,r0,r1,st)=>{const g=x.createRadialGradient(a,b,r0,a,b,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
/* texto de rótulo: mide, ajusta al ancho y lo pinta con un relleno */
function medir(lineas,font){cx.font=font;let w=0,asc=0,des=0;lineas.forEach(t=>{const m=cx.measureText(t);w=Math.max(w,m.width);asc=Math.max(asc,m.actualBoundingBoxAscent);des=Math.max(des,m.actualBoundingBoxDescent)});return{w,asc,des}}
function pintarLineas(x,lineas,fs,fill,izq,W,top){x.font=fRot(fs);x.fillStyle=fill;x.strokeStyle=fill;x.lineJoin='round';x.lineWidth=fs*.1;
  const m=medir(lineas,fRot(fs)),paso=(m.asc+m.des)*1.06;x.font=fRot(fs);
  lineas.forEach((t,i)=>{const X=izq?W*.01:(W-x.measureText(t).width)/2,Y=top+i*paso+m.asc;x.fillText(t,X,Y);if(R.dataset.rot==='d')x.strokeText(t,X,Y)})}

/* ============ rótulo del hero (con una luz que se mueve) ============ */
const DENS={fina:.75,media:1,gruesa:1.4};
const tam=(esc,mov)=>Math.max(3,Math.round((movil()?mov:esc)*DENS[R.dataset.dens]*2)/2);
let luz=[.22,.25];
function rotulo(el){if(!el)return;const fs=tam(8,4.5),cw=fs*.6,C=Math.floor(el.parentElement.clientWidth/cw),k=3,W=C*k;
  const lineas=el.dataset.lineas.split('|');const m=medir(lineas,fRot(100)),f=100*W*.98/m.w,paso=(m.asc+m.des)*1.06*f/100;
  const H=lineas.length*paso+paso*.18,F=Math.ceil(H/(2*k));
  el.style.setProperty('--fs',fs+'px');
  el.textContent=aArte(C,F,k,(x,W,H)=>{const g=rad(x,W*luz[0],H*luz[1],0,W*.42,[[0,'#6e6e6e'],[.5,'#262626'],[1,'#000']]);
    pintarLineas(x,lineas,f,g,false,W,(H-lineas.length*paso)/2+paso*.03)},'rótulo');
  const cota=document.getElementById('cota');if(cota){const cc=Math.floor(el.parentElement.clientWidth/6.6),t=` ${C} col × ${F} filas · forma-tono · tramar(fs)>bordes(0.15) `,n=Math.max(0,cc-t.length-4);
    cota.textContent='|<'+'-'.repeat(Math.floor(n/2))+t+'-'.repeat(Math.ceil(n/2))+'>|'}}
/* titulares de sección */
function titular(el){const fs=tam(5,3.5),cw=fs*.6,C=Math.floor(el.parentElement.clientWidth/cw),k=3,W=C*k;
  const t=[el.dataset.texto];const m=medir(t,fRot(100));let f=100*W*.98/m.w;const tope=(+el.dataset.alto||170)*(movil()?.5:1)*k/cw;if(f>tope)f=tope;
  const H=(m.asc+m.des)*f/100*1.12,F=Math.ceil(H/(2*k));el.style.setProperty('--fs',fs+'px');
  el.textContent=aArte(C,F,k,(x,W,H)=>pintarLineas(x,t,f,lin(x,0,0,0,H,[[0,'#000'],[.55,'#111'],[1,'#7a7a7a']]),true,W,H*.04),'titular '+el.dataset.texto.toLowerCase())}

/* ============ dibujos de los proyectos (dos lecturas: idea / detalle técnico) ============ */
const DIB={
rmimon1(x,W,H){const r=rng(7),s=H,cxm=W*.36,top=H*.42,bw=s*.52,bh=H*.48;
  // arco del candado, abierto
  x.lineWidth=s*.075;x.strokeStyle='#000';x.lineCap='butt';x.beginPath();const ar=bw*.3,cy=H*.27;
  x.moveTo(cxm-ar,top+4);x.lineTo(cxm-ar,cy);x.arc(cxm,cy,ar,Math.PI,0);x.lineTo(cxm+ar,cy+ar*.35);x.stroke();
  x.fillStyle=lin(x,cxm-bw/2,0,cxm+bw/2,0,[[0,'#000'],[.4,'#1c1c1c'],[.75,'#555'],[1,'#000']]);x.beginPath();x.roundRect(cxm-bw/2,top,bw,bh,s*.04);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(cxm,top+bh*.38,bw*.07,0,7);x.fill();x.fillRect(cxm-bw*.025,top+bh*.38,bw*.05,bh*.3);
  // grieta
  x.strokeStyle='#fff';x.lineWidth=s*.03;x.beginPath();let px=cxm+bw*.5,py=top+bh*.1;x.moveTo(px,py);for(let i=0;i<7;i++){px-=bw*.08;py+=bh*(.07+r()*.08);x.lineTo(px+(i%2?bw*.06:-bw*.02),py)}x.stroke();
  // bytes que escapan por la grieta
  for(let i=0;i<46;i++){const t=r(),bx=cxm+bw*.55+t*W*.52,by=top+bh*.15+(r()-.5)*H*.55*t,z=s*(.018+r()*.05)*(1-t*.5);x.fillStyle=`rgba(0,0,0,${.35+r()*.65})`;x.fillRect(bx,by,z,z)}},
rmimon2(x,W,H){const f=H*.36;x.font=fMono(f);x.fillStyle=lin(x,0,0,W,0,[[0,'#000'],[.6,'#222'],[1,'#777']]);
  x.fillText('AC ED',W*.04,H*.42);x.fillText('00 05',W*.04,H*.82);
  x.font=fMono(H*.08);x.fillStyle='#000';['sr rmimon.Criatura','nivel 01 · reto-respuesta','nivel 02 · cliente ofuscado'].forEach((t,i)=>x.fillText(t,W*.62,H*(.3+i*.17)))},
paralela1(x,W,H){const r=rng(3),n=22,m=11,dx=W/(n+1),dy=H/(m+1),ox=W*.6,oy=H*.55,R0=W*.36;
  x.fillStyle=rad(x,ox,oy,0,R0*1.1,[[0,'rgba(0,0,0,.5)'],[.6,'rgba(0,0,0,.15)'],[1,'rgba(0,0,0,0)']]);x.fillRect(0,0,W,H);
  for(let j=1;j<=m;j++)for(let i=1;i<=n;i++){const X=i*dx,Y=j*dy,d=Math.hypot(X-ox,(Y-oy)*1.6)+r()*dx*2;
    x.beginPath();if(d<R0*.5){x.fillStyle='#000';x.arc(X,Y,dy*.4,0,7);x.fill()}else if(d<R0){x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=dy*.13;x.arc(X,Y,dy*.3,0,7);x.fill();x.stroke()}else{x.fillStyle='#000';x.arc(X,Y,dy*.16,0,7);x.fill()}}},
paralela2(x,W,H){const fil=[['SEC',1],['OMP',4.1],['MPI',3.7],['CUDA',29]],h=H/fil.length;
  fil.forEach(([n,v],i)=>{const y=i*h+h*.18,bh=h*.6;x.font=fMono(bh*.8);x.fillStyle='#000';x.fillText(n,W*.02,y+bh*.82);
    const bw=Math.max(W*.012,W*.6*v/29);x.fillStyle=lin(x,W*.2,0,W*.2+bw,0,[[0,'#000'],[1,i===3?'#555':'#222']]);x.fillRect(W*.2,y,bw,bh);
    x.fillStyle='#000';x.fillText(String(v).replace('.',',')+'×',W*.22+bw,y+bh*.82)})},
movilidad1(x,W,H){const r=rng(11),ox=W*.5,oy=H*.5,Rr=H*.42,n=9;
  for(let i=0;i<n;i++){const a0=i/n*Math.PI*2+.04,a1=(i+1)/n*Math.PI*2-.04;x.strokeStyle=i%3===0?'#000':i%3===1?'#555':'#2a2a2a';x.lineWidth=Rr*.12;x.beginPath();x.arc(ox,oy,Rr,a0,a1);x.stroke()}
  for(let c=0;c<16;c++){const a=r()*Math.PI*2,b=a+.6+r()*(Math.PI*2-1.2),w=Rr*(.015+r()*.07);x.strokeStyle=`rgba(0,0,0,${.35+r()*.55})`;x.lineWidth=w;x.beginPath();
    x.moveTo(ox+Math.cos(a)*Rr*.92,oy+Math.sin(a)*Rr*.92);x.quadraticCurveTo(ox,oy,ox+Math.cos(b)*Rr*.92,oy+Math.sin(b)*Rr*.92);x.stroke()}},
movilidad2(x,W,H){const v=[.72,.7,.2,.08,.22,.45,.62,.66,.58,.6,.5,.56,.6,.58,.62,.68,.7,.74,.8,.78,.72,.7,.68,.74],b=H*.8,t=H*.08;
  x.beginPath();x.moveTo(W*.04,b);v.forEach((y,i)=>x.lineTo(W*.04+i*W*.92/(v.length-1),b-(b-t)*y));x.lineTo(W*.96,b);x.closePath();
  x.fillStyle=lin(x,0,t,0,b,[[0,'#000'],[.5,'#3a3a3a'],[1,'#9a9a9a']]);x.fill();
  x.fillStyle='#000';x.fillRect(W*.04,b,W*.92,H*.015);x.font=fMono(H*.1);x.fillText('2020',W*.04,H*.97);x.fillText('2021',W*.52,H*.97)},
drafty1(x,W,H){const ox=W*.27,oy=H*.48,Rr=H*.38;
  x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(ox+Rr*.15,oy+Rr*1.08,Rr*.9,Rr*.13,0,0,7);x.fill();
  x.fillStyle=rad(x,ox-Rr*.35,oy-Rr*.4,Rr*.05,Rr*1.15,[[0,'#d8d8d8'],[.5,'#555'],[1,'#000']]);x.beginPath();x.arc(ox,oy,Rr,0,7);x.fill();
  x.strokeStyle='#fff';x.lineWidth=Rr*.05;x.beginPath();x.ellipse(ox,oy,Rr*.42,Rr,0,0,7);x.stroke();x.beginPath();x.moveTo(ox-Rr,oy);x.lineTo(ox+Rr,oy);x.stroke();
  x.font=fRot(H*.42);x.fillStyle=lin(x,0,H*.25,0,H*.72,[[0,'#000'],[1,'#666']]);x.fillText('JWT',W*.53,H*.66)},
drafty2(x,W,H){x.strokeStyle='#000';x.fillStyle='#000';const lw=Math.max(2,H*.025);x.lineWidth=lw;const cols=[8,4,2,1],cw=W*.22;
  cols.forEach((n,c)=>{for(let i=0;i<n;i++){const y=(i+.5)*H/n,X=W*.03+c*cw;x.fillRect(X,y-H*.035,cw*.42,H*.07);
    if(c<3&&i%2===0){const y2=(i+1.5)*H/n,Xm=X+cw*.42,Xn=X+cw*.75;x.beginPath();x.moveTo(Xm,y);x.lineTo(Xn,y);x.lineTo(Xn,y2);x.lineTo(Xm,y2);x.moveTo(Xn,(y+y2)/2);x.lineTo(X+cw,(y+y2)/2);x.stroke()}}});
  x.font=fRot(H*.3);x.fillText('?',W*.03+3*cw+cw*.48,H*.62)},
eco(x,W,H){const g=H*.82;x.fillStyle=lin(x,0,g,0,H,[[0,'#777'],[1,'#fff']]);x.fillRect(0,g,W,H-g);
  x.fillStyle=lin(x,W*.08,0,W*.62,0,[[0,'#000'],[.6,'#333'],[1,'#888']]);x.beginPath();x.roundRect(W*.06,H*.42,W*.56,H*.3,H*.08);x.fill();x.beginPath();x.roundRect(W*.18,H*.2,W*.3,H*.28,H*.1);x.fill();
  x.fillStyle='#fff';x.fillRect(W*.22,H*.26,W*.1,H*.14);x.fillRect(W*.34,H*.26,W*.1,H*.14);
  [W*.17,W*.5].forEach(X=>{x.fillStyle='#000';x.beginPath();x.arc(X,H*.74,H*.12,0,7);x.fill();x.fillStyle='#999';x.beginPath();x.arc(X,H*.74,H*.05,0,7);x.fill()});
  x.fillStyle='#000';x.fillRect(W*.82,H*.18,W*.08,H*.64);x.fillStyle='#fff';x.fillRect(W*.835,H*.24,W*.05,H*.14);
  x.strokeStyle='#000';x.lineWidth=H*.03;x.beginPath();x.moveTo(W*.82,H*.5);x.bezierCurveTo(W*.74,H*.95,W*.66,H*.4,W*.62,H*.5);x.stroke()},
uvash(x,W,H){x.font=fMono(H*.6);x.fillStyle=lin(x,0,0,W,0,[[0,'#000'],[1,'#555']]);x.fillText('uvash>',W*.03,H*.72);const w=x.measureText('uvash>').width;
  x.fillStyle='#000';x.fillRect(W*.06+w,H*.24,H*.3,H*.52)},
S(x,W,H){x.font=fRot(H*.9);const m=x.measureText('S');x.fillStyle=lin(x,0,0,0,H,[[0,'#000'],[1,'#555']]);x.fillText('S',(W-m.width)/2,H*.5+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}};
function lamina(el){const fs=tam(+(el.dataset.fs||8),6),cw=fs*.6,C=Math.floor(el.parentElement.clientWidth/cw),k=4;
  const F=Math.max(4,Math.round(C*cw*(+el.dataset.ar)/(fs*1.2))),id=el.dataset.dib+(el.dataset.lados==='2'?el.dataset.lado:'');
  el.style.setProperty('--fs',fs+'px');el.textContent=aArte(C,F,k,DIB[id],id)}

/* ============ fondo: grano de fotocopia (tóner) convertido por el paquete ============ */
function fondo(){const f=document.getElementById('fondo');if(!f)return;const fs=12,cw=fs*.6,lh=fs*1.2,Wp=document.documentElement.clientWidth,Hp=document.body.scrollHeight;
  const C=Math.ceil(Wp/cw),F=Math.ceil(Hp/lh),k=2;
  f.textContent=aArte(C,F,k,(x,W,H)=>{const r=rng(42);
    x.fillStyle=lin(x,0,0,W,0,[[0,'rgba(0,0,0,.35)'],[.012,'rgba(0,0,0,0)'],[.988,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);x.fillRect(0,0,W,H);
    const n=Math.round(C*F*.0035);for(let i=0;i<n;i++){const X=r()*W,Y=r()*H,cl=1+Math.floor(r()*4);for(let j=0;j<cl;j++){x.fillStyle=`rgba(0,0,0,${.3+r()*.6})`;x.beginPath();x.arc(X+(r()-.5)*k*6,Y+(r()-.5)*k*6,k*(.3+r()*1.2),0,7);x.fill()}}
    for(let i=0;i<Math.round(F/40);i++){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,r()*H,W*(.3+r()*.7),k*.7)}},'fondo',true);
  f.style.width=Wp+'px';f.style.height=Hp+'px'}

/* ============ reglas y marcos ============ */
const celda=el=>{const cs=getComputedStyle(el),s=document.createElement('span');s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:'+cs.font;s.textContent='M'.repeat(40);document.body.append(s);const w=s.getBoundingClientRect().width/40;s.remove();return[w,parseFloat(cs.lineHeight)]};
function reglas(){const ind=R.dataset.ind==='si';document.querySelectorAll('.regla').forEach(el=>{const[cw]=celda(el),cols=Math.floor(el.clientWidth/cw);
  const ini=`+-- ${el.dataset.etq} `,fin=ind?` ${el.dataset.mod||''} +`:'+';let mid='';
  for(let i=0;i<cols-ini.length-fin.length;i++)mid+=ind?((ini.length+i)%10==0?'|':(ini.length+i)%5==0?"'":'-'):'-';el.textContent=ini+mid+fin})}
function marco(el){let m=el.querySelector(':scope>.marco');if(!m){m=document.createElement('span');m.className='marco';m.setAttribute('aria-hidden','true');el.prepend(m)}
  const[cw,lh]=celda(m),cols=Math.floor(el.clientWidth/cw),filas=Math.floor(el.clientHeight/lh);if(cols<4||filas<2){m.textContent='';return}
  const ind=R.dataset.ind==='si',borde=ind?'(+)'+'-'.repeat(cols-6)+'(+)':'+'+'-'.repeat(cols-2)+'+',fila='|'+' '.repeat(cols-2)+'|';
  m.textContent=[borde,...Array(filas-2).fill(fila),borde].join('\n');m.style.left=(el.clientWidth-cols*cw)/2+'px';m.style.top=(el.clientHeight-filas*lh)/2+'px'}
const ro=new ResizeObserver(es=>es.forEach(e=>marco(e.target)));

/* ============ pintar todo ============ */
function arteTodo(){rotulo(document.getElementById('rotulo'));document.querySelectorAll('.titular .arte').forEach(titular);document.querySelectorAll('.lam .arte').forEach(lamina);informe()}
function todo(){arteTodo();reglas();document.querySelectorAll('.caja').forEach(marco);requestAnimationFrame(()=>{fondo();informe()})}
function informe(){const el=document.getElementById('medidas');if(el)el.textContent='arte-texto-confianza · forma-tono · tramar(fs)>bordes(0.15) · fondo '+(R.dataset.t==='oscuro'&&R.dataset.neg==='positivo'?'term':'paper')+'\n'+Object.entries(medidas).map(([k,v])=>k.padEnd(18,' ')+v).join('\n')}

/* ============ tema ============ */
const inv=document.getElementById('invertir');
const fijar=t=>{R.dataset.t=t;inv.setAttribute('aria-pressed',String(t!==sistema));if(R.dataset.neg==='positivo'&&listo)arteTodo();informe()};
let listo=false;fijar(q.get('t')||sistema);

/* ============ luz del rótulo: sigue al puntero ============ */
let pend=false,ultLuz=0,costeLuz=30;
document.querySelector('.hero')?.addEventListener('pointermove',e=>{if(quieto||R.dataset.luz!=='raton'||!listo)return;const el=document.getElementById('rotulo'),b=el.getBoundingClientRect();
  luz=[Math.min(1.1,Math.max(-.1,(e.clientX-b.left)/b.width)),Math.min(1.3,Math.max(-.3,(e.clientY-b.top)/b.height))];
  if(pend)return;pend=true;const t=performance.now(),espera=Math.max(0,costeLuz*1.5+40-(t-ultLuz));setTimeout(()=>requestAnimationFrame(()=>{pend=false;ultLuz=performance.now();rotulo(el);costeLuz=performance.now()-ultLuz;informe()}),espera)});

/* ============ girar: la segunda lectura de cada lámina ============ */
document.querySelectorAll('.girar').forEach(b=>b.addEventListener('click',()=>{const lam=document.getElementById(b.getAttribute('aria-controls')),el=lam.querySelector('.arte'),otro=el.dataset.lado==='1'?'2':'1';
  const cambia=()=>{el.dataset.lado=otro;lamina(el);lam.setAttribute('aria-label',lam.dataset['alt'+otro]);b.setAttribute('aria-pressed',String(otro==='2'));informe()};
  if(quieto)return cambia();const P='perspective(900px) ';
  lam.animate([{transform:P+'rotateX(0)'},{transform:P+'rotateX(90deg)'}],{duration:240,easing:'steps(6)'}).onfinish=()=>{cambia();lam.animate([{transform:P+'rotateX(-90deg)'},{transform:P+'rotateX(0)'}],{duration:300,easing:'steps(8)'})}}));

/* ============ entrada: escaneo fila a fila ============ */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(quieto||R.dataset.entrada!=='escaneo')return;
  const filas=Math.max(4,Math.round(e.target.clientHeight/12));e.target.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:Math.min(1400,filas*40),easing:`steps(${filas})`})}}),{threshold:.15});
const observar=()=>document.querySelectorAll('main .arte').forEach(e=>io.observe(e));

/* ============ invertir (catálogo V1-V6) ============ */
const enVista=b=>{const r=b.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const pse=(p,kf,o)=>R.animate(kf,{...o,fill:'forwards',pseudoElement:`::view-transition-${p}(root)`});
function vt(n,clase,anima){if(!document.startViewTransition)return fijar(n);if(clase)R.classList.add(clase);
  const t=document.startViewTransition(()=>fijar(n));t.ready.then(anima).catch(()=>{});t.finished.finally(()=>clase&&R.classList.remove(clase))}
function barrido(n,clase,banda,pasos,dur){const H=innerHeight,o={duration:dur,easing:`steps(${pasos})`};
  vt(n,clase,()=>{pse('new',[{clipPath:`inset(0 0 ${H}px 0)`},{clipPath:'inset(0 0 0 0)'}],o);pse('old',[{clipPath:`inset(${banda}px 0 0 0)`},{clipPath:`inset(${H+banda}px 0 0 0)`}],o)})}
const INV={
  v1(n){const bs=[...document.querySelectorAll('[data-b]')],vis=bs.filter(enVista),P='perspective(1600px) ';
    bs.filter(b=>!vis.includes(b)).forEach(b=>b.dataset.t=n);
    vis.forEach((b,i)=>setTimeout(()=>{b.animate([{transform:P+'rotateY(0)'},{transform:P+'rotateY(90deg)'}],{duration:200,easing:'cubic-bezier(.6,0,1,1)'}).onfinish=()=>{
      b.classList.add('canto');b.dataset.t=n;setTimeout(()=>b.classList.remove('canto'),70);
      b.animate([{transform:P+'rotateY(-90deg)'},{transform:P+'rotateY(0)'}],{duration:260,easing:'cubic-bezier(0,0,.3,1.2)'})}},i*70));
    setTimeout(()=>{fijar(n);bs.forEach(b=>delete b.dataset.t)},vis.length*70+560)},
  v2(n){const c=document.createElement('div');c.className='cortina';const k=innerWidth<600?10:24;let max=0;
    for(let i=0;i<k;i++){const d=document.createElement('div');d.style.background=n==='oscuro'?'#000':'#fff';const dl=Math.random()*260;max=Math.max(max,dl);
      d.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:420,delay:dl,easing:'steps(12)',fill:'forwards'});c.append(d)}
    document.body.append(c);setTimeout(()=>{c.classList.add('llena');fijar(n);c.animate([{opacity:1},{opacity:0}],{duration:160,easing:'steps(3)',fill:'forwards'}).onfinish=()=>c.remove()},max+440)},
  v3(n){const f=Math.ceil(innerHeight/28);barrido(n,'vt-sel',28,f,f*45)},
  v4(n,o){const r=o.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rd=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    vt(n,null,()=>pse('new',[{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${rd}px at ${x}px ${y}px)`}],{duration:900,easing:'steps(14)'}))},
  v5(n){const o=document.createElement('div');o.className='ese';o.setAttribute('aria-hidden','true');const s=document.createElement('span');s.className='arte';o.append(s);document.body.append(o);
    const fs=movil()?6:8,cw=fs*.6,lado=Math.min(innerHeight*.8,innerWidth*.9),C=Math.floor(lado/cw);s.style.setProperty('--fs',fs+'px');s.textContent=aArte(C,Math.floor(lado/(fs*1.2)),4,DIB.S,null,true);
    o.animate([{opacity:0},{opacity:1}],{duration:160,easing:'steps(4)',fill:'forwards'});
    s.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:1100,delay:160,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});
    setTimeout(()=>fijar(n),710);setTimeout(()=>o.animate([{opacity:1},{opacity:0}],{duration:200,easing:'steps(4)',fill:'forwards'}).onfinish=()=>o.remove(),1420)},
  v6(n){barrido(n,'vt-foto',Math.round(innerHeight*.14),24,900)}};
let ocupado=false;
function invertir(origen){if(ocupado)return;const n=R.dataset.t==='claro'?'oscuro':'claro';if(quieto)return fijar(n);
  let a=R.dataset[n==='oscuro'?'ida':'vuelta'];if(a==='azar')a='v'+(1+Math.floor(Math.random()*6));
  ocupado=true;setTimeout(()=>ocupado=false,1700);INV[a](n,origen)}
inv.addEventListener('click',()=>invertir(inv));

/* ============ panel de ajustes ============ */
const V=[['v1','V1 moneda'],['v2','V2 ecualizador'],['v3','V3 selección'],['v4','V4 cascada'],['v5','V5 la S'],['v6','V6 fotocopia'],['azar','al azar']];
const OP={rot:['rótulo',[['u','Unbounded'],['d','Doto'],['t','Tilt Warp']]],txt:['texto',[['fg','Familjen'],['sg','Schibsted'],['ss','Spline']]],mono:['mono (texto)',[['jb','JetBrains'],['az','Azeret'],['ss','Spline']]],
  dens:['densidad',[['fina','fina'],['media','media'],['gruesa','gruesa']]],neg:['arte en oscuro',[['negativo','negativo exacto'],['positivo','se reconvierte']]],
  luz:['luz del rótulo',[['raton','sigue al ratón'],['quieta','quieta']]],entrada:['entrada',[['escaneo','escaneo'],['nada','nada']]],ind:['industrial',[['no','no'],['si','sí']]],
  ida:['invertir: ida',V],vuelta:['invertir: vuelta',V]};
const TRIO={a:{rot:'u',txt:'fg',mono:'jb'},b:{rot:'d',txt:'sg',mono:'az'},c:{rot:'t',txt:'ss',mono:'ss'}};
const panel=document.getElementById('panel'),abre=document.getElementById('ajustes');
let h=`<div class="fila"><span>trío entero</span>${Object.keys(TRIO).map(k=>`<button class="btn" type="button" data-trio="${k}">[${k.toUpperCase()}]</button>`).join('')}</div>`;
for(const k in OP)h+=`<div class="fila" role="group" aria-label="${OP[k][0]}" data-ctl="${k}"><span>${OP[k][0]}</span>${OP[k][1].map(([v,t])=>`<button class="btn" type="button" data-v="${v}">[${t}]</button>`).join('')}</div>`;
h+=`<div class="fila"><button class="btn" type="button" id="probar">[ probar invertir ]</button><button class="btn" type="button" id="reset">[ recomendada ]</button></div><p id="medidas" aria-live="off"></p><p class="etq">La combinación queda en la dirección de la página: copia el enlace para compararla.</p>`;
panel.insertAdjacentHTML('beforeend',h);
function sincroniza(){panel.querySelectorAll('[data-ctl]').forEach(g=>g.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(R.dataset[g.dataset.ctl]===b.dataset.v))));
  panel.querySelectorAll('[data-trio]').forEach(b=>{const t=TRIO[b.dataset.trio];b.setAttribute('aria-pressed',String(Object.keys(t).every(k=>R.dataset[k]===t[k])))});
  const u=new URLSearchParams();CLAVES.forEach(k=>{if(R.dataset[k]!==CFG[k])u.set(k,R.dataset[k])});history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''))}
function cambia(){sincroniza();todo()}
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.v){R.dataset[b.closest('[data-ctl]').dataset.ctl]=b.dataset.v;cambia()}
  else if(b.dataset.trio){Object.assign(R.dataset,TRIO[b.dataset.trio]);cambia()}
  else if(b.id==='reset'){CLAVES.forEach(k=>R.dataset[k]=CFG[k]);cambia()}
  else if(b.id==='probar')invertir(b)});
abre.addEventListener('click',()=>{const a=panel.hidden;panel.hidden=!a;abre.setAttribute('aria-expanded',String(a))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;abre.setAttribute('aria-expanded','false');abre.focus()}});
sincroniza();
Promise.all(['900 40px Unbounded','900 40px Doto','40px "Tilt Warp"','800 16px "JetBrains Mono"','16px "JetBrains Mono"','16px "Azeret Mono"','16px "Spline Sans Mono"'].map(f=>document.fonts.load(f))).then(()=>{listo=true;todo();observar();document.querySelectorAll('.caja').forEach(c=>ro.observe(c));
  new ResizeObserver(()=>{clearTimeout(window.__f);window.__f=setTimeout(fondo,150)}).observe(document.querySelector('main'))});
let rz,w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0)return;w0=innerWidth;clearTimeout(rz);rz=setTimeout(todo,150)});
})();
