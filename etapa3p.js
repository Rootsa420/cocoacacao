/* CocoaCacao etapa 3P: tutor con preparación guiada, pesaje con balanza acumulada, tiempos por etapa e ingredientes dentro del procedimiento */
Object.assign(CHK,{etapa3p:()=>typeof prepSteps});
const _m15=migrate;migrate=function(){_m15();if(!S.cfg.tut)S.cfg.tut={prep:1,peso:1,uno:0}};
const tutOpts=()=>Object.assign({prep:1,peso:1,uno:0},S.cfg.tut||{});
const spg=v=>f(v,1)+' gramos';

/* Bloques de la lista de materia prima, en el mismo orden de «Cantidades para producir» */
function qtyBlocks(r){if(!r.it.length)return[];
 const k=cost(r).k||1,gs=r.gs||[],gk=new Set([].concat(...gs)),hi=r.it.findIndex(x=>/harina/i.test(nmI(x.i))),bi=r.it.findIndex(x=>x.b),base=bi>=0?bi:(hi>=0?hi:0);
 const order=[base].concat(r.it.map((x,j)=>j).filter(j=>j!=base)),done=new Set(),em=new Set(),us=new Set(),B=[];
 const parts=j=>{const x=r.it[j],o=[];(r.sp||[]).forEach((s,a)=>{if(s.i==x.i&&!us.has(a)){us.add(a);const tt=spG(r,s,k);s.parts.forEach(p=>{if(!gk.has('d:'+p.id))o.push({row:1,n:p.n,g:tt*num(p.p)/100,sub:1})})}});return o};
 const grp=gi=>{em.add(gi);return{grp:1,M:gs[gi].map(key=>({key,m:mem(r,key)})).filter(a=>a.m).map(a=>({n:a.m.n,g:a.m.g,ut:a.m.tag=='utensilio',id:a.key[0]=='t'?a.key.slice(2):null}))}};
 order.forEach(j=>{if(done.has(j))return;done.add(j);const key='i:'+r.it[j].u,gi=gs.findIndex(G=>G.includes(key));
  if(gi>=0){if(!em.has(gi)){B.push(grp(gi));gs[gi].filter(kk=>kk[0]=='i').forEach(kk=>{const jj=r.it.findIndex(z=>'i:'+z.u==kk);if(jj>=0){done.add(jj);parts(jj).forEach(p=>B.push(p))}})}}
  else{B.push({row:1,n:nmI(r.it[j].i),g:num(r.it[j].g)*k});parts(j).forEach(p=>B.push(p))}});
 gs.forEach((G,gi)=>{if(!em.has(gi))B.push(grp(gi))});return B}

/* Pasos automáticos: preparación y pesaje */
function prepSteps(r,o){const out=[],eqf=id=>S.eq.find(z=>z.id==id)||{},B=qtyBlocks(r);
 if(o.prep){
  (r.ut||[]).forEach(id=>{const e=eqf(id);if(!e.n)return;out.push({ph:'Preparación',k:'ut',t:'Trae: '+e.n,sp:'Trae '+e.n,sub:e.cp?'Capacidad: '+e.cp:'',img:e.f})});
  const E=[],seen={};[...(r.uso||[]),...(r.pres||[]).filter(p=>num(p.q)>0).flatMap(p=>p.lu||[])].forEach(u=>{if(u.e&&!seen[u.e]){seen[u.e]=1;E.push(u)}});
  E.forEach(u=>{const e=eqf(u.e);if(!e.n)return;const how=[u.g?'usa gas':'',u.l?'usa electricidad':''].filter(Boolean).join(' y ');out.push({ph:'Preparación',k:'eq',t:'Revisa: '+e.n,sp:'Revisa '+e.n,sub:how?cap(how):'',img:e.f})});
  if(E.some(u=>u.g))out.push({ph:'Preparación',k:'gas',t:'Revisa la garrafa de gas',sp:'Revisa la garrafa de gas. Que tenga gas suficiente para toda la receta',sub:'Que tenga gas suficiente'});
  const names=b=>b.grp?b.M.filter(m=>!m.ut).map(m=>m.n):[b.n];
  if(o.uno)B.forEach(b=>names(b).forEach(n=>out.push({ph:'Preparación',k:'ing',t:'Trae: '+n,sp:'Trae '+n})));
  else B.forEach(b=>{const L=names(b);if(L.length)out.push({ph:'Preparación',k:'ing',t:(L.length>1?'Reúne: ':'Trae: ')+L.join(', '),sp:(L.length>1?'Reúne ':'Trae ')+L.join(', ')})})}
 if(o.peso)B.forEach(b=>{
  if(b.grp){let acc=0;const ug=b.M.find(m=>m.ut),img=ug&&ug.id?eqf(ug.id).f:null,n=b.M.length;
   b.M.forEach((m,j)=>{acc+=m.g;const last=j==n-1;
    if(m.ut)out.push({ph:'Pesaje',k:'tare',t:'Coloca en la balanza: '+m.n,sp:'Coloca en la balanza '+m.n,big:f(acc,1)+' g',sub:'La balanza marca '+f(acc,1)+' g: es el peso del utensilio vacío',img:m.id?eqf(m.id).f:null});
    else out.push({ph:'Pesaje',k:'peso',t:'Pesa: '+m.n,sp:'Pesa '+m.n+'. '+spg(m.g)+'. La balanza debe marcar '+spg(acc)+(last&&n>1?'. Es la suma total del grupo':''),big:f(m.g,1)+' g',sub:'La balanza debe marcar '+f(acc,1)+' g'+(last&&n>1?' (suma total del grupo)':''),img})})}
  else out.push({ph:'Pesaje',k:'peso',t:'Pesa: '+b.n,sp:'Pesa '+b.n+'. '+spg(b.g),big:f(b.g,1)+' g',sub:'En un recipiente aparte'})});
 return out}

/* Ingredientes dentro del procedimiento: {{Harina 000}} se lee con su peso para producir */
function amtMap(r){const m={};qtyBlocks(r).forEach(b=>{(b.grp?b.M.filter(x=>!x.ut):[b]).forEach(x=>{m[norm(x.n)]=x})});return m}
const stRef=(M,n,sp)=>{const x=M[norm(n)];return x?(sp?x.n+', '+f(x.g,1)+' gramos':x.n+' ('+f(x.g,1)+' g)'):n};
const stX=(r,t)=>{const M=amtMap(r);return String(t||'').replace(/\{\{([^}]+)\}\}/g,(m,n)=>stRef(M,n.trim(),0))};
const stXs=(r,t)=>{const M=amtMap(r);return String(t||'').replace(/\{\{([^}]+)\}\}/g,(m,n)=>stRef(M,n.trim(),1))};
function stIns(id,j,n){if(!n)return;const s=stp(id)[j];s.t=(String(s.t||'')+' {{'+n+'}}').trim();save();stShow(id)}
const _ss=stShow;
stShow=function(id){const r=rec(id),opts=[...new Set(r.it.map(x=>nmI(x.i)))].map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join(''),px=popx;
 popx=function(h){px(h.replace(/(<textarea style="min-height:70px" onchange="stSet\('[^']+',(\d+),'t',this\.value\)">[\s\S]*?<\/textarea>)/g,(m,t,j)=>m+`<select onchange="stIns('${id}',${j},this.value);this.selectedIndex=0"><option value="">Insertar un ingrediente con su peso…</option>${opts}</select>`).replace('Un paso por tarjeta.','Un paso por tarjeta. Con «Insertar un ingrediente» el paso muestra y lee el peso para producir.'))};
 try{_ss(id)}finally{popx=px}};
const _vh6=viewH;viewH=function(r){return _vh6(r).replace(/\{\{([^}]+)\}\}/g,(m,n)=>stRef(amtMap(r),n.trim(),0))};
const _fh2=fichaH;fichaH=function(r){const M=amtMap(r);return _fh2(r).replace(/\{\{([^}]+)\}\}/g,(m,n)=>stRef(M,n.trim(),0))};

/* Tutor */
let tuId='';
tutStart=function(id){tuId=id;const r=rec(id),o=tutOpts(),n=prepSteps(r,o),c=k=>n.filter(s=>s.ph==k).length,b=(k,t)=>`<button class="x" style="width:100%;${o[k]?ON:''}" onclick="tutOpt('${k}')">${t}: ${o[k]?'sí':'no'}</button>`;
 popx(`<h2>Iniciar tutor</h2><p class="m">${esc(r.n)}. El tutor te guía desde traer los utensilios hasta el final de la receta y mide el tiempo de cada etapa.</p>
 ${b('prep','Preparación guiada (utensilios, equipos e ingredientes)')}${b('peso','Pesaje guiado con la balanza')}${b('uno','Un paso por cada ingrediente al reunirlos')}
 <div class="ln"><span>Preparación</span><span>${c('Preparación')} pasos</span></div><div class="ln"><span>Pesaje</span><span>${c('Pesaje')} pasos</span></div><div class="ln"><span>Procedimiento</span><span>${(r.steps||[]).length} pasos</span></div>
 <div class="r2"><button class="pri" onclick="tutBegin('${id}')">Comenzar</button><button onclick="clp()">Cancelar</button></div>`)};
function tutOpt(k){S.cfg.tut=tutOpts();S.cfg.tut[k]=S.cfg.tut[k]?0:1;save();tutStart(tuId)}
function tutBuild(r,o){let prev='';const L=prepSteps(r,o).concat((r.steps||[]).map((s,j)=>({ph:'Procedimiento',real:s,pn:j+1,t:stX(r,s.t),sp:stXs(r,s.t),m:s.m,c:s.c})));
 L.forEach(s=>{s.first=s.ph!=prev;prev=s.ph});return L}
function tutBegin(id){const r=rec(id),L=tutBuild(r,tutOpts());if(!L.length){toast('Agrega pasos al procedimiento o activa la preparación guiada');return}
 clp();if(tu)tutEnd();tu={id,i:0,S:L,t0:Date.now(),left:0,end:0,run:false,auto:true,voice:false,rc:null,wl:null,iv:setInterval(tutTick,250)};tutStep();
 try{navigator.wakeLock.request('screen').then(l=>{if(tu)tu.wl=l}).catch(()=>{})}catch(e){}}
tutStep=function(){const s=tu.S[tu.i];tu.t0=Date.now();tu.run=false;tu.left=num(s.m)*60;tutDraw();if(tu.auto)tutSay()};
tutSay=function(){const s=tu.S[tu.i],intro=s.first?({'Preparación':'Empezamos con la preparación. ','Pesaje':'Ahora, el pesaje. ','Procedimiento':'Ahora, el procedimiento. '}[s.ph]||''):'';
 say(intro+(s.ph=='Procedimiento'?'Paso '+s.pn+'. '+s.sp:(s.sp||s.t))+(s.c?'. Horno a '+Math.round(s.c)+' grados.':'')+(s.m?'. Cronómetro de '+s.m+' minutos.':''))};
tutDraw=function(){let o=$('#tu');if(!o){o=document.createElement('div');o.id='tu';document.body.appendChild(o)}
 o.style.cssText='position:fixed;inset:0;z-index:18;background:var(--bg);overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px))';
 const r=rec(tu.id),n=tu.S.length,s=tu.S[tu.i];
 o.innerHTML=`<div class="rw"><b>${esc(r.n)}</b><button class="x" onclick="tutEnd()">Salir</button></div><p class="m"><b>${s.ph}</b>. Paso ${tu.i+1} de ${n}</p>
 <div class="card">${s.img?`<img src="${s.img}" alt="" style="width:100%;max-height:32vh;object-fit:contain;border-radius:12px;margin-bottom:10px">`:''}<div style="font-size:24px;line-height:1.4">${esc(s.t)}</div>
 ${s.big?`<p class="big" style="font-size:40px;margin:10px 0 0;text-align:center">${esc(s.big)}</p>`:''}${s.sub?`<p class="m" style="font-size:18px;margin-top:6px">${esc(s.sub)}</p>`:''}${s.c?`<p class="big" style="margin-top:10px">Horno: ${f(s.c,0)} °C</p>`:''}</div>
 ${num(s.m)>0?`<div class="card"><div class="big" id="tu-t" style="font-size:44px;text-align:center">${mmss(tu.left)}</div><div class="r3"><button onclick="tutT('go')" ${tu.run?'style="opacity:.5"':''}>Iniciar</button><button onclick="tutT('pause')">Pausa</button><button onclick="tutT('reset')">Reiniciar</button></div></div>`:''}
 <p class="m">Tiempo en este paso: <b id="tu-r">00:00</b></p>
 <div class="r3"><button onclick="tutGo(-1)">Anterior</button><button onclick="tutSay()">Leer</button><button class="pri" onclick="tutGo(1)">${tu.i==n-1?'Terminar':'Siguiente'}</button></div>
 <div class="r2"><button onclick="tutHelp()">Necesito ayuda</button><button onclick="tutQty()">Ver cantidades</button></div>
 <div class="r2"><button onclick="tu.auto=!tu.auto;tutDraw()">Lectura automática: ${tu.auto?'sí':'no'}</button><button onclick="tutVoice()">Órdenes por voz: ${tu.voice?'sí':'no'}</button></div>
 ${tu.voice?'<p class="m">Di: siguiente, anterior, repite, inicia cronómetro, pausa, ayuda, cantidades.</p>':''}`};
tutTick=function(){if(!tu)return;const s=tu.S[tu.i],e=$('#tu-r');if(e)e.textContent=mmss((Date.now()-tu.t0)/1000);
 if(tu.run){tu.left=Math.max(0,(tu.end-Date.now())/1000);const t=$('#tu-t');if(t)t.textContent=mmss(tu.left);
  if(tu.left<=0){tu.run=false;beep();say('Tiempo cumplido. '+s.t);tutDraw()}}};
tutT=function(a){const s=tu.S[tu.i];
 if(a=='go'){if(num(s.m)<=0){toast('Este paso no tiene cronómetro');return}if(tu.left<=0)tu.left=num(s.m)*60;tu.end=Date.now()+tu.left*1000;tu.run=true}
 else if(a=='pause'){tu.run=false}
 else{tu.left=num(s.m)*60;tu.run=false}
 tutDraw()};
tutGo=function(d){if(d>0){const s=tu.S[tu.i];s.a=Math.round((Date.now()-tu.t0)/6000)/10;if(s.real){s.real.a=s.a;save()}}
 const j=tu.i+d;if(j<0)return;if(j>=tu.S.length){tutDone();return}tu.i=j;tutStep()};
tutHelp=function(){const s=tu.S[tu.i];s.h=(s.h||0)+1;if(s.real){s.real.h=s.h;save()}toast('Anotado: este paso necesitó ayuda')};
const phMin=k=>tu.S.filter(s=>s.ph==k).reduce((a,s)=>a+num(s.a),0);
tutDone=function(){const r=rec(tu.id),p={prep:phMin('Preparación'),peso:phMin('Pesaje'),proc:phMin('Procedimiento')},tot=p.prep+p.peso+p.proc;
 r.runs=r.runs||[];const prev=r.runs[r.runs.length-1];
 r.runs.push({d:tdy(),prep:p.prep,peso:p.peso,proc:p.proc,tot,st:tu.S.map(s=>({k:s.k||'p',t:String(s.t).slice(0,50),a:num(s.a)}))});if(r.runs.length>15)r.runs.shift();save();
 const dl=(a,b)=>prev?` <small style="color:${a-b>0.05?'#E03131':a-b<-0.05?'#2F9E44':'inherit'}">(${a-b>=0?'+':''}${f(a-b,1)} contra la vez anterior)</small>`:'',
 fl=tu.S.map((s,j)=>({s,j})).filter(o=>o.s.h>0||(o.s.m>0&&num(o.s.a)>o.s.m*1.25)||(prev&&prev.st[o.j]&&prev.st[o.j].t==String(o.s.t).slice(0,50)&&num(o.s.a)>prev.st[o.j].a*1.25&&num(o.s.a)-prev.st[o.j].a>0.5));
 popx(`<h2>Receta terminada</h2>
 <div class="ln"><span>Preparación</span><span>${f(p.prep,1)} min${dl(p.prep,prev?prev.prep:0)}</span></div><div class="ln"><span>Pesaje</span><span>${f(p.peso,1)} min${dl(p.peso,prev?prev.peso:0)}</span></div><div class="ln"><span>Procedimiento</span><span>${f(p.proc,1)} min${dl(p.proc,prev?prev.proc:0)}</span></div>
 <div class="ln t"><span>Tiempo real total</span><span>${f(tot,1)} min${dl(tot,prev?prev.tot:0)}</span></div><div class="ln"><span>Mano de obra anotada</span><span>${f(r.min,0)} min</span></div>
 ${fl.length?'<p class="m"><b>Etapas que necesitaron ayuda o tardaron más de lo previsto:</b></p>'+fl.map(o=>`<div class="ln"><span>${o.s.ph}: ${esc(String(o.s.t).slice(0,60))}</span><span>${f(o.s.a,1)} min</span></div>`).join(''):'<p class="m">Ninguna etapa necesitó ayuda ni tardó más de lo previsto.</p>'}
 <button class="pri" onclick="tutUse()">Usar como mano de obra</button><button onclick="tutEnd();clp()">Cerrar tutor</button>`)};
tutUse=function(){const r=rec(tu.id);r.min=Math.round(tu.S.reduce((a,s)=>a+num(s.a),0));save();R();toast('Mano de obra: '+r.min+' min')};
R();
