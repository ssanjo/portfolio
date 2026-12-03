(()=>{
const R=document.documentElement,CFG=window.CFG,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sistema=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro';
const CLAVES=['rot','txt','mono','ascii','proy','ind','ida','vuelta','entrada','cursor','vivo'];
const q=new URLSearchParams(location.search);
CLAVES.forEach(k=>R.dataset[k]=q.get(k)||CFG[k]);
const inv=document.getElementById('invertir');
const fijar=t=>{R.dataset.t=t;inv.setAttribute('aria-pressed',String(t!==sistema));document.dispatchEvent(new Event('tema'))};
fijar(q.get('t')||sistema);
const PINCEL='RMIMON·OPENMP·MPI·CUDA·D3.JS·DRAFTY·JWT·ECORIDESHARING·JUNIT·UVASH·';
const FUENTE={u:'900 {}px Unbounded',d:'900 {}px Doto',t:'400 {}px "Tilt Warp"'};
const movil=()=>innerWidth<820;
const cache={};
function celda(el){const cs=getComputedStyle(el),f=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,k=f+cs.lineHeight;
  if(!cache[k]){const s=document.createElement('span');s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font:'+f;s.textContent='M'.repeat(40);document.body.append(s);cache[k]=[s.getBoundingClientRect().width/40,parseFloat(cs.lineHeight)];s.remove()}
  return cache[k]}
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
const fuente=fs=>FUENTE[R.dataset.rot].replace('{}',fs);
const ancho=(t,fs)=>{cx.setTransform(1,0,0,1,0,0);cx.font=fuente(fs);return cx.measureText(t).width};
function raster(lineas,fs,cw,lh,izq){
  cx.setTransform(1,0,0,1,0,0);cx.font=fuente(fs);let w=0,asc=0,des=0;
  lineas.forEach(t=>{const m=cx.measureText(t);w=Math.max(w,m.width);asc=Math.max(asc,m.actualBoundingBoxAscent);des=Math.max(des,m.actualBoundingBoxDescent)});
  const paso=asc+des+fs*.08,cols=Math.ceil(w/cw)+2,filas=Math.ceil(lineas.length*paso/lh)+1,S=3;
  cv.width=cols*S;cv.height=filas*S;cx.setTransform(S/cw,0,0,S/lh,0,0);cx.font=fuente(fs);cx.fillStyle=cx.strokeStyle='#000';cx.lineJoin='round';cx.lineWidth=fs*.1;const doto=R.dataset.rot==='d';
  lineas.forEach((t,i)=>{const X=cw+(izq?0:(w-cx.measureText(t).width)/2),Y=i*paso+asc+lh*.4;cx.fillText(t,X,Y);if(doto)cx.strokeText(t,X,Y)});
  const d=cx.getImageData(0,0,cv.width,cv.height).data,cob=new Float32Array(cols*filas);
  for(let y=0;y<filas;y++)for(let x=0;x<cols;x++){let s=0;for(let j=0;j<S;j++)for(let i=0;i<S;i++)s+=d[((y*S+j)*cv.width+x*S+i)*4+3];cob[y*cols+x]=s/(255*S*S)}
  let mx=0;for(const v of cob)mx=Math.max(mx,v);if(mx>0&&mx<.95)for(let i=0;i<cob.length;i++)cob[i]/=mx;
  return{cols,filas,cob}}
const CAMPO={denso:[.42,'.:-=+*:.'],medio:[.06,'.+.'],trazo:[0,'']};
function caracteres(r,pincel,campo){
  const modo=R.dataset.ascii,{cols,filas,cob}=r,th=.5,den=i=>cob[i]>th;let k=0,h='';
  const [p,set]=CAMPO[modo];
  const neg=modo==='denso';let run=false;
  for(let y=0;y<filas;y++){for(let x=0;x<cols;x++){const i=y*cols+x;let ch='';
    if(den(i)){const borde=x==0||y==0||x==cols-1||y==filas-1||!den(i-1)||!den(i+1)||!den(i-cols)||!den(i+cols);if(modo!=='trazo'||borde)ch=pincel[k++%pincel.length]}
    else if(cob[i]>th*.3&&modo!=='trazo')ch=modo==='denso'?'<b>:</b>':'<b>.</b>';
    const letra=den(i)&&ch&&ch[0]!=='<';if(neg&&letra&&!run){h+='<u>';run=true}else if(run&&!letra){h+='</u>';run=false}
    if(!ch){const hs=((x*73856093)^(y*19349663))>>>0;ch=(hs%1000)/1000<p*campo?'<i>'+set[hs%set.length]+'</i>':' '}
    h+=ch}if(run){h+='</u>';run=false}h+='\n'}
  return h}
/* rótulo del hero */
let vivos=[];
function hero(){
  const el=document.getElementById('rotulo');if(!el)return;el.style.fontSize=el.style.lineHeight=(movil()?5:+(el.dataset.celda||10))+'px';
  const [cw,lh]=celda(el),C=Math.floor(el.parentElement.clientWidth/cw),izq=el.dataset.align==='izq';
  const lineas=el.dataset.lineas.split('|');const w=Math.max(...lineas.map(t=>ancho(t,100)));
  const r=raster(lineas,100*(C-(izq?2:6))*cw/w,cw,lh,izq),F=r.filas+(movil()?4:6),ox=izq?0:Math.floor((C-r.cols)/2),oy=Math.floor((F-r.filas)/2);
  const cob=new Float32Array(C*F);for(let y=0;y<r.filas;y++)for(let x=0;x<r.cols;x++)if(x+ox<C)cob[(y+oy)*C+x+ox]=r.cob[y*r.cols+x];
  el.innerHTML=caracteres({cols:C,filas:F,cob},PINCEL,1);el.style.width=C*cw+'px';vivos=[...el.querySelectorAll('i')];
  const cota=document.getElementById('cota');if(cota){const cc=Math.floor(el.parentElement.clientWidth/6.6),t=` ${C} col × ${F} filas · ${el.dataset.lineas.replace('|',' / ')} `,n=Math.max(0,cc-t.length-4);
  cota.textContent='|<'+'-'.repeat(Math.floor(n/2))+t+'-'.repeat(Math.ceil(n/2))+'>|'}}
/* titulares */
function titulares(){document.querySelectorAll('.titular').forEach(h=>{
  const el=h.querySelector('.ascii'),[cw,lh]=celda(el),max=Math.floor(h.clientWidth/cw)-1,txt=(h.dataset.texto||h.querySelector('.sr').textContent).toUpperCase();
  if(max<6)return;let fs=+(h.dataset.alto||210)*(movil()?.6:1);const lim=(max-2)*cw;
  const lineas=[];txt.split(' ').forEach(p=>{const l=lineas.length?lineas[lineas.length-1]+' '+p:p;if(lineas.length&&ancho(l,fs)<=lim)lineas[lineas.length-1]=l;else lineas.push(p)});
  const w=Math.max(...lineas.map(t=>ancho(t,fs)));if(w>lim)fs*=lim/w;
  const pin=(h.dataset.pincel||'#')+'·';el.innerHTML=caracteres(raster(lineas,fs,cw,lh,h.dataset.align==='izq'),pin,R.dataset.ascii==='denso'?.5:0)})}
/* reglas */
function reglas(){const ind=R.dataset.ind==='si',m=R.dataset.ascii,c=m==='denso'?'=':m==='trazo'?'.':'-';
  document.querySelectorAll('.regla').forEach(el=>{const [cw]=celda(el),cols=Math.floor(el.clientWidth/cw);
    const ini=`+${c}${c} ${el.dataset.etq} `,fin=ind?` ${el.dataset.mod||''} +`:'+';let mid='';
    for(let i=0;i<cols-ini.length-fin.length;i++)mid+=ind?((ini.length+i)%10==0?'|':(ini.length+i)%5==0?"'":c):c;
    el.textContent=ini+mid+fin})}
/* marcos */
function marco(el){let m=el.querySelector(':scope>.marco');if(!m){m=document.createElement('span');m.className='marco';m.setAttribute('aria-hidden','true');el.prepend(m)}
  const [cw,lh]=celda(m),cols=Math.floor(el.clientWidth/cw),filas=Math.floor(el.clientHeight/lh);if(cols<4||filas<2){m.textContent='';return}
  const md=R.dataset.ascii,ind=R.dataset.ind==='si',h=md==='denso'?'=':md==='trazo'?'.':'-',v=md==='denso'?'#':md==='trazo'?':':'|',e=md==='denso'?'#':md==='trazo'?'.':'+';
  const borde=ind?'(+)'+h.repeat(cols-6)+'(+)':e+h.repeat(cols-2)+e,fila=v+' '.repeat(cols-2)+v;
  m.textContent=[borde,...Array(filas-2).fill(fila),borde].join('\n');m.style.left=(el.clientWidth-cols*cw)/2+'px';m.style.top=(el.clientHeight-filas*lh)/2+'px'}
const ro=new ResizeObserver(es=>es.forEach(e=>marco(e.target)));
/* fondo: campo de caracteres de toda la página */
function fondo(){const f=document.getElementById('fondo');if(!f)return;const m=R.dataset.ascii;
  if(m==='trazo'){f.textContent='';return}
  const [cw,lh]=celda(f),W=document.documentElement.clientWidth,H=document.body.scrollHeight,C=Math.ceil(W/cw),F=Math.ceil(H/lh);
  const p=m==='denso'?.5:.05,set=m==='denso'?'.:-=+*/\\|':'.+';let s='';
  for(let y=0;y<F;y++){for(let x=0;x<C;x++){const hs=((x*73856093)^(y*19349663)^(x*y*83492791))>>>0;s+=(hs%1000)/1000<p?set[hs%set.length]:' '}s+='\n'}
  f.textContent=s;f.style.width=W+'px';f.style.height=H+'px'}
/* volcado hexadecimal (si la página lo usa) */
const enc=new TextEncoder();let off0=0;
function volcado(){const xor=R.dataset.t==='oscuro';off0=0;document.querySelectorAll('[data-hex]').forEach(b=>{let g=b.querySelector(':scope>.hex');if(!g)return;
  const src=b.querySelector(":scope>.cont")||b,by=enc.encode(src.innerText.replace(/\s+/g,' ').trim()),filas=Math.max(1,Math.min(Math.floor((b.clientHeight-20)/16),Math.ceil(by.length/8),+(b.dataset.hex||14)));let s='';
  for(let f=0;f<filas;f++){s+=(off0+f*8).toString(16).padStart(8,'0')+'  ';for(let i=0;i<8;i++){const v=by[f*8+i];s+=v===undefined?'   ':((xor?v^255:v).toString(16).padStart(2,'0')+' ')}s+='\n'}
  off0+=by.length;g.textContent=s})}
document.addEventListener('tema',()=>volcado());
/* placa (industrial) */
function placa(){const el=document.getElementById('placa');if(el)el.textContent=[
  'MODELO ........ SSF / PORTFOLIO','FUNCIÓN ....... BUSCA PRÁCTICAS','ORIGEN ........ UVA > FIB-UPC','MÓDULOS ....... 06 PROYECTOS',
  'PIEZA 01 ...... RMIMON · JAVA RMI','PIEZA 02 ...... PARALELA · 29×','ESTADO ........ DISPONIBLE'].join('\n')}
/* entrada */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);revelar(e.target)}}),{threshold:.2});
function revelar(el){if(quieto)return;const m=R.dataset.entrada;
  if(m==='escribe')el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:900,easing:'steps(36)'});
  else if(m==='recarga')el.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:700,easing:'steps(14)'})}
function observar(){document.querySelectorAll('.titular .ascii,#rotulo,.arte').forEach(e=>io.observe(e))}
/* cursor pincel */
let ult=0;addEventListener('pointermove',e=>{if(quieto||R.dataset.cursor!=='pincel'||e.pointerType!=='mouse')return;const t=performance.now();if(t-ult<35)return;ult=t;
  const s=document.createElement('span');s.className='chispa';s.setAttribute('aria-hidden','true');s.textContent=PINCEL[Math.floor(t/35)%PINCEL.length];
  s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);s.animate([{opacity:1},{opacity:0}],{duration:600,easing:'steps(4)',fill:'forwards'}).onfinish=()=>s.remove()});
/* campo vivo */
setInterval(()=>{if(quieto||R.dataset.vivo!=='si'||!vivos.length)return;const set='.:-=+*';for(let i=0;i<40;i++){const v=vivos[Math.floor(Math.random()*vivos.length)];v.textContent=set[Math.floor(Math.random()*set.length)]}},140);
function todo(){hero();titulares();reglas();placa();document.querySelectorAll('.caja').forEach(marco);requestAnimationFrame(()=>{fondo();volcado()})}
/* invertir */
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
  v4(n,o){const r=o.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    vt(n,null,()=>pse('new',[{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${rad}px at ${x}px ${y}px)`}],{duration:900,easing:'steps(14)'}))},
  v5(n){const o=document.createElement('div');o.className='ese';o.setAttribute('aria-hidden','true');const s=document.createElement('span');s.className='ascii';o.append(s);document.body.append(o);
    const [cw,lh]=celda(s);s.innerHTML=caracteres(raster(['S'],Math.min(innerHeight*.75,innerWidth*1.1),cw,lh),PINCEL,0);
    o.animate([{opacity:0},{opacity:1}],{duration:160,easing:'steps(4)',fill:'forwards'});
    s.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:1100,delay:160,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});
    setTimeout(()=>fijar(n),710);setTimeout(()=>o.animate([{opacity:1},{opacity:0}],{duration:200,easing:'steps(4)',fill:'forwards'}).onfinish=()=>o.remove(),1420)},
  v6(n){barrido(n,'vt-foto',Math.round(innerHeight*.14),24,900)}};
let ocupado=false;
function invertir(origen){if(ocupado)return;const n=R.dataset.t==='claro'?'oscuro':'claro';if(quieto)return fijar(n);
  let a=R.dataset[n==='oscuro'?'ida':'vuelta'];if(a==='azar')a='v'+(1+Math.floor(Math.random()*6));
  ocupado=true;setTimeout(()=>ocupado=false,1700);INV[a](n,origen)}
inv.addEventListener('click',()=>invertir(inv));
/* panel de ajustes */
const OP={rot:['rótulo',[['u','Unbounded'],['d','Doto'],['t','Tilt Warp']]],txt:['texto',[['fg','Familjen'],['sg','Schibsted'],['ss','Spline']]],mono:['mono',[['jb','JetBrains'],['az','Azeret'],['ss','Spline']]],
  ascii:['ascii',[['denso','denso'],['medio','medio'],['trazo','trazo']]],proy:['proyectos',[['lista','lista'],['tarjetas','tarjetas'],['diagrama','diagrama']]],ind:['industrial',[['no','no'],['si','sí']]],
  ida:['invertir: ida',[['v1','V1 moneda'],['v2','V2 ecualizador'],['v3','V3 selección'],['v4','V4 cascada'],['v5','V5 la S'],['v6','V6 fotocopia'],['azar','al azar']]],
  vuelta:['invertir: vuelta',[['v1','V1 moneda'],['v2','V2 ecualizador'],['v3','V3 selección'],['v4','V4 cascada'],['v5','V5 la S'],['v6','V6 fotocopia'],['azar','al azar']]],
  entrada:['entrada',[['escribe','se escribe'],['recarga','recarga'],['nada','nada']]],cursor:['cursor',[['pincel','pincel'],['nada','nada']]],vivo:['campo vivo',[['si','sí'],['no','no']]]};
const TRIO={a:{rot:'u',txt:'fg',mono:'jb'},b:{rot:'d',txt:'sg',mono:'az'},c:{rot:'t',txt:'ss',mono:'ss'}};
const panel=document.getElementById('panel'),abre=document.getElementById('ajustes');
let h=`<div class="fila"><span>trío entero</span>${Object.keys(TRIO).map(k=>`<button class="btn" type="button" data-trio="${k}">[${k.toUpperCase()}]</button>`).join('')}</div>`;
for(const k in OP)h+=`<div class="fila" role="group" aria-label="${OP[k][0]}" data-ctl="${k}"><span>${OP[k][0]}</span>${OP[k][1].map(([v,t])=>`<button class="btn" type="button" data-v="${v}">[${t}]</button>`).join('')}</div>`;
h+=`<div class="fila"><button class="btn" type="button" id="probar">[ probar invertir ]</button><button class="btn" type="button" id="reset">[ recomendada ]</button></div><p class="etq">La combinación queda en la dirección de la página: copia el enlace para compararla.</p>`;
panel.insertAdjacentHTML('beforeend',h);
function sincroniza(){panel.querySelectorAll('[data-ctl]').forEach(g=>g.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(R.dataset[g.dataset.ctl]===b.dataset.v))));
  panel.querySelectorAll('[data-trio]').forEach(b=>{const t=TRIO[b.dataset.trio];b.setAttribute('aria-pressed',String(Object.keys(t).every(k=>R.dataset[k]===t[k])))});
  const u=new URLSearchParams();CLAVES.forEach(k=>{if(R.dataset[k]!==CFG[k])u.set(k,R.dataset[k])});history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''))}
function cambia(){sincroniza();todo();observar()}
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.v){R.dataset[b.closest('[data-ctl]').dataset.ctl]=b.dataset.v;cambia()}
  else if(b.dataset.trio){Object.assign(R.dataset,TRIO[b.dataset.trio]);cambia()}
  else if(b.id==='reset'){CLAVES.forEach(k=>R.dataset[k]=CFG[k]);cambia()}
  else if(b.id==='probar')invertir(b)});
abre.addEventListener('click',()=>{const a=panel.hidden;panel.hidden=!a;abre.setAttribute('aria-expanded',String(a))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;abre.setAttribute('aria-expanded','false');abre.focus()}});
/* diagrama: nodo y ficha se señalan entre sí */
document.querySelectorAll('[data-p]').forEach(n=>{const on=v=>document.querySelectorAll(`[data-p="${n.dataset.p}"]`).forEach(x=>x.classList.toggle('luz',v));
  n.addEventListener('pointerenter',()=>on(true));n.addEventListener('pointerleave',()=>on(false));n.addEventListener('focusin',()=>on(true));n.addEventListener('focusout',()=>on(false))});
sincroniza();
Promise.all(['900 40px Unbounded','900 40px Doto','40px "Tilt Warp"','16px "JetBrains Mono"','16px "Azeret Mono"','16px "Spline Sans Mono"'].map(f=>document.fonts.load(f))).then(()=>{todo();observar();document.querySelectorAll('.caja').forEach(c=>ro.observe(c));new ResizeObserver(()=>{clearTimeout(window.__f);window.__f=setTimeout(()=>{fondo();volcado()},120)}).observe(document.querySelector('main'))});
let rz,w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0)return;w0=innerWidth;clearTimeout(rz);rz=setTimeout(todo,150)});
})();
