/* CocoaCacao etapa 3I: alertas configurables, aviso de capacidad de utensilios, varios utensilios iguales y rendimiento final de la receta */
Object.assign(CHK,{etapa3i:()=>typeof alertar});

/* 1. Alertas configurables */
const TRG={cap:'Capacidad de utensilio superada',timer:'Cronómetro cumplido',liq:'Líquido insuficiente al reemplazar',sinpeso:'Ingrediente sin peso (escáner)',ayuda:'Paso que necesita ayuda (tutor)'};
const LV={1:['Aviso','#1C7ED6'],2:['Precaución','#E0A100'],3:['Error','#E03131']};
const AL0=()=>[{id:uid(),k:'cap',msg:'¡Cuidado! {utensilio} se pasa de su capacidad: {uso} de {capacidad}.',lv:3,on:true,vib:true,snd:true},
 {id:uid(),k:'timer',msg:'Tiempo cumplido.',lv:2,on:true,vib:true,snd:true},
 {id:uid(),k:'liq',msg:'Ese líquido no alcanza para el reemplazo.',lv:2,on:true,vib:true,snd:true},
 {id:uid(),k:'sinpeso',msg:'Faltan pesos en: {x}.',lv:1,on:true,vib:false,snd:true},
 {id:uid(),k:'ayuda',msg:'Anotado: este paso necesitó ayuda.',lv:1,on:true,vib:false,snd:false}];
const _m9=migrate;migrate=function(){_m9();if(!S.al)S.al=AL0();
 S.eq=S.eq.filter(e=>!e.a||(syncAlias(e)&&S.rec.some(r=>(r.ut||[]).includes(e.id))))};
function alSound(lv){try{const A=window.AudioContext||window.webkitAudioContext,c=new A(),
 pat=lv==3?[[0,.28,220,'square'],[.34,.28,220,'square'],[.68,.28,196,'square']]:lv==2?[[0,.18,880,'sine'],[.28,.18,880,'sine']]:[[0,.16,660,'sine']];
 pat.forEach(p=>{const o=c.createOscillator(),g=c.createGain();o.type=p[3];o.frequency.value=p[2];g.gain.value=.25;o.connect(g);g.connect(c.destination);o.start(c.currentTime+p[0]);o.stop(c.currentTime+p[0]+p[1])})}catch(e){}}
function alVib(lv){try{if(navigator.vibrate)navigator.vibrate(lv==3?[400,150,400,150,400]:lv==2?[200,100,200]:[120])}catch(e){}}
function alBanner(a,txt){let b=$('#alb');if(b)b.remove();b=document.createElement('div');b.id='alb';
 b.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:60;padding:12px 14px;border-radius:12px;color:#fff;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.5);background:'+LV[a.lv][1];
 b.innerHTML=`<small style="display:block;opacity:.85;font-weight:400">${LV[a.lv][0]}</small>${esc(txt)}`;b.onclick=()=>b.remove();document.body.appendChild(b);
 setTimeout(()=>{if(b.parentNode)b.remove()},a.lv==3?8000:5000)}
function alFire(a,v){const t=String(a.msg).replace(/\{(\w+)\}/g,(m,k)=>v&&v[k]!=null?v[k]:m);alBanner(a,t);if(a.vib)alVib(a.lv);if(a.snd)alSound(a.lv)}
function alertar(k,v){const L=(S.al||[]).filter(a=>a.k==k&&a.on);L.forEach(a=>alFire(a,v||{}));return L.length>0}
const trgO=sel=>Object.keys(TRG).map(k=>`<option value="${k}" ${k==sel?'selected':''}>${TRG[k]}</option>`).join('');
const HINT={cap:'Puedes usar {utensilio}, {uso} y {capacidad}.',sinpeso:'Puedes usar {x} para los nombres.'};
function alCard(){return `<div class="card"><h2>Alertas</h2><p class="m">Cada evento puede mostrar un texto, vibrar y sonar según su grado de precaución: aviso, precaución o error.</p>
 ${(S.al||[]).map(a=>`<div class="card" style="box-shadow:none;margin:8px 0;border-left:8px solid ${LV[a.lv][1]}"><div class="rw"><b>${TRG[a.k]}</b><button class="x" onclick="alDel('${a.id}')">Eliminar</button></div>
 <label>Mensaje<textarea style="min-height:60px" onchange="alSet('${a.id}','msg',this.value)">${esc(a.msg)}</textarea></label>${HINT[a.k]?`<p class="m">${HINT[a.k]}</p>`:''}
 <div class="r2"><label>Grado<select onchange="alSet('${a.id}','lv',this.value)">${[1,2,3].map(n=>`<option value="${n}" ${a.lv==n?'selected':''}>${n}. ${LV[n][0]}</option>`).join('')}</select></label><label>Evento<select onchange="alSet('${a.id}','k',this.value)">${trgO(a.k)}</select></label></div>
 <div class="r3"><button class="x" style="width:100%;${a.on?ON:''}" onclick="alTog('${a.id}','on')">${a.on?'Activa':'Apagada'}</button><button class="x" style="width:100%;${a.vib?ON:''}" onclick="alTog('${a.id}','vib')">Vibrar</button><button class="x" style="width:100%;${a.snd?ON:''}" onclick="alTog('${a.id}','snd')">Sonido</button></div>
 <button style="margin-top:8px" onclick="alTest('${a.id}')">Probar</button></div>`).join('')||'<p class="m">No hay alertas. Agrega una abajo.</p>'}
 <label>Evento nuevo<select id="aln">${trgO('cap')}</select></label><button class="pri" onclick="alAdd()">Agregar alerta</button></div>`}
function alSet(id,k,v){const a=S.al.find(x=>x.id==id);a[k]=k=='lv'?num(v):v;save();R()}
function alTog(id,k){const a=S.al.find(x=>x.id==id);a[k]=!a[k];save();R()}
function alDel(id){if(!confirm('¿Eliminar esta alerta?'))return;S.al=S.al.filter(x=>x.id!=id);save();R()}
function alAdd(){const k=$('#aln').value;S.al.push({id:uid(),k,msg:k=='cap'?'¡Cuidado! {utensilio} se pasa de su capacidad.':TRG[k]+'.',lv:2,on:true,vib:true,snd:true});save();R()}
function alTest(id){alFire(S.al.find(x=>x.id==id),{utensilio:'Jarra plástica naranja',uso:'2.300 ml',capacidad:'2.000 ml',x:'harina, azúcar'})}
const _cv7=cfgV;cfgV=function(){return _cv7().replace('<div class="card"><h2>Estado de la app</h2>',()=>alCard()+'<div class="card"><h2>Estado de la app</h2>')};T.cfg[1]=cfgV;
const _bp=beep;beep=function(){if(!alertar('timer',{}))_bp()};
const _th=tutHelp;tutHelp=function(){_th();alertar('ayuda',{})};
const _tt=toast;toast=function(m){_tt(m);if(/^Ese líquido no alcanza/.test(m))alertar('liq',{})};
const _sc=sc2Create;sc2Create=function(){const m=[];sc2.secs.forEach(s=>s.rows.forEach(r=>{if(!(r.g>0))m.push(r.n)}));_sc();if(m.length)alertar('sinpeso',{x:m.join(', ')})};

/* 2. Aviso cuando lo que se suma rebasa la capacidad del utensilio */
function capOf(cp){const m=String(cp||'').toLowerCase().replace(',','.').match(/(\d+(?:\.\d+)?)\s*(litros?|lts?|l|ml|cc|kg|kilos?|g|gr)\b/);if(!m)return null;
 const v=parseFloat(m[1]),u=m[2];if(/^(l|lt|litro)/.test(u))return{vol:v*1000};if(/^(ml|cc)/.test(u))return{vol:v};if(/^(kg|kilo)/.test(u))return{mass:v*1000};return{mass:v}}
const volMl=(n,g)=>{const nn=norm(n),c=cupS(nn);return c>0?g/(c/240):g/dOf(nn)};
const fmtU=(v,u)=>f(v,0)+' '+u;
function capCheck(r,keys){const U=keys.filter(k=>k[0]=='t').map(k=>S.eq.find(e=>e.id==k.slice(2))).filter(e=>e&&capOf(e.cp));
 if(!U.length)return null;const c=capOf(U[0].cp);let mass=0,vol=0;
 keys.forEach(k=>{if(k[0]=='t')return;const m=mem(r,k);if(m){mass+=m.g;vol+=volMl(m.n,m.g)}});
 const isV=c.vol!=null,used=isV?vol:mass,lim=isV?c.vol:c.mass,unit=isV?'ml':'g',nm=cap(U[0].n);
 return{over:used>lim*1.0001,used,lim,unit,name:nm,txt:{utensilio:nm,uso:fmtU(used,unit),capacidad:fmtU(lim,unit)}}}
const _sw=sumWin;
sumWin=function(){const r=rec(gd.id),c=capCheck(r,gd.u);if(!c){_sw();return}
 const px=popx;popx=function(h){px(h.replace('<div class="ln t"><span>Suma total</span>',m=>(c.over?`<p class="m up"><b>⚠ Supera la capacidad de ${esc(c.name)}: ${fmtU(c.used,c.unit)} de ${fmtU(c.lim,c.unit)}${c.unit=='ml'?' (volumen estimado)':''}.</b></p>`:`<p class="m">Capacidad de ${esc(c.name)}: ${fmtU(c.used,c.unit)} de ${fmtU(c.lim,c.unit)}.</p>`)+m))};
 try{_sw()}finally{popx=px}
 if(c.over)alertar('cap',c.txt)};
const _q5=qtyH;
qtyH=function(r){const h=_q5(r),W=[];(r.gs||[]).forEach(G=>{const c=capCheck(r,G);if(c&&c.over)W.push(`<div class="ln q up"><span>⚠ ${esc(c.name)} se pasa de su capacidad</span><span>${fmtU(c.used,c.unit)} de ${fmtU(c.lim,c.unit)}</span></div>`)});return W.join('')+h};
const capSeen={};
function capWatch(r){(r.gs||[]).forEach((G,gi)=>{const c=capCheck(r,G),k=r.id+':'+gi;if(c&&c.over){if(!capSeen[k]){capSeen[k]=1;alertar('cap',c.txt)}}else delete capSeen[k]})}
const _pr=ptRefresh;ptRefresh=function(id){_pr(id);const r=rec(id);if(r)capWatch(r)};

/* 3. Varias unidades del mismo utensilio en una receta */
function syncAlias(a){const o=S.eq.find(e=>e.id==a.a&&!e.a);if(!o)return false;a.n=o.n+' ('+a.k+')';a.t=o.t;a.p=o.p;a.cp=o.cp;a.f=o.f;a.w=0;a.gh=0;return true}
const utCount=(r,eid)=>(r.ut||[]).filter(x=>x==eid||(S.eq.find(e=>e.id==x)||{}).a==eid).length;
function utWin(id){const r=rec(id),U=S.eq.filter(e=>e.t=='utensilio'&&!e.a);
 popx(`<h2>Agregar utensilios</h2><p class="m">Usa + y − para indicar cuántos de cada utensilio usa la receta (por ejemplo, varias jarras).</p>${U.map(u=>`<div class="rw"><span>${esc(cap(u.n))}${u.cp?` <small>(${esc(u.cp)})</small>`:''}</span><span style="white-space:nowrap;text-align:right"><button class="x" onclick="utQty('${id}','${u.id}',-1)">−</button> <b>${utCount(r,u.id)}</b> <button class="x" onclick="utQty('${id}','${u.id}',1)">+</button></span></div>`).join('')||'<p class="m">Aún no hay utensilios. Crea uno aquí abajo o en la pestaña Equipos.</p>'}
 <label>Nuevo utensilio<input id="un" placeholder="Bowl grande"></label><button onclick="utNew('${id}')">Crear y agregar</button><button onclick="clp()">Cerrar</button>`)}
function utQty(id,eid,d){const r=rec(id);r.ut=r.ut||[];const ins=r.ut.filter(x=>x==eid||(S.eq.find(e=>e.id==x)||{}).a==eid);
 if(d>0){if(!ins.length)r.ut.push(eid);else{const k=Math.max(1,...S.eq.filter(e=>e.a==eid).map(e=>e.k||2))+1,a={id:uid(),a:eid,k,t:'utensilio',n:'',p:0,w:0,gh:0};syncAlias(a);S.eq.push(a);r.ut.push(a.id)}}
 else if(ins.length){r.ut.splice(r.ut.lastIndexOf(ins[ins.length-1]),1)}
 save();R();utWin(id)}
const _el=eqList;eqList=function(a,b){const all=S.eq;S.eq=all.filter(e=>!e.a);try{return _el(a,b)}finally{S.eq=all}};
const _ei=eqInfo;eqInfo=function(id){const e=S.eq.find(x=>x.id==id);_ei(e&&e.a?e.a:id)};
const _dl=del;del=function(t,id){_dl(t,id);if(t=='eq'&&!S.eq.some(e=>e.id==id)){S.eq=S.eq.filter(e=>e.a!=id);S.rec.forEach(r=>{r.ut=(r.ut||[]).filter(x=>S.eq.some(e=>e.id==x))});save();R()}};

/* 4. Rendimiento final de la receta (también en la receta base) */
const _vh4=viewH;viewH=function(r){return _vh4(r).replace('Cantidad final de la receta (g)','Rendimiento final de la receta (g)')};
const _q6=qtyH;qtyH=function(r){return _q6(r).replace('<span>Cantidad final</span>','<span>Rendimiento final</span>')};
const _eh6=editH;
editH=function(r){const bp=r.it.reduce((a,x)=>a+num(x.g),0),M='<div class="card"><h2>Consumo energético de los equipos utilizados en receta</h2>';
 return _eh6(r).replace(M,()=>`<div class="card"><h2>Rendimiento final de la receta</h2><label>Rendimiento final (g)<input inputmode="decimal" placeholder="${f(bp,0)}" value="${r.fin||''}" onchange="updR('${r.id}','fin',this.value)"></label><p class="m">Suma de los materiales de la receta base: ${f(bp,1)} g. Si pierde peso al cocinarse, anota cuánto queda. Vacío = igual a la suma.</p></div>`+M)};
const _xs4=xlsxSheets;
xlsxSheets=function(){const sh=_xs4(),q=sh[6].rows;sh[6].rows=[q[0]].concat(q.slice(1).filter((_,k)=>!(S.eq[k]&&S.eq[k].a)));
 sh[1].rows[0]=sh[1].rows[0].map(x=>x=='Cantidad final obtenida (g)'?'Rendimiento final (g)':x);return sh};
R();
