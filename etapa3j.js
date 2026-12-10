/* CocoaCacao etapa 3J: receta base como primera presentación y mano de obra y equipos por presentación */
Object.assign(CHK,{etapa3j:()=>typeof puBlock});

/* La receta base es siempre la primera presentación */
const yieldOf=r=>num(r.fin)>0?num(r.fin):r.it.reduce((a,x)=>a+num(x.g),0);
const _m11=migrate;migrate=function(){_m11();S.rec.forEach(r=>{r.pres=r.pres||[];let b=r.pres.find(p=>p.base);
 if(!b){b={id:uid(),n:'Receta base',w:0,q:r.pres.length?0:1,base:true};r.pres.unshift(b)}
 else if(r.pres[0]!==b){r.pres.splice(r.pres.indexOf(b),1);r.pres.unshift(b)}
 if(!b.id)b.id=uid();b.n='Receta base';b.w=Math.round(yieldOf(r)*10)/10})};
const _rp=rmP;rmP=function(id,k){const p=pres(id)[k];if(p&&p.base)return;_rp(id,k)};
const _lp=liveP;liveP=function(id,k,c,v){const p=pres(id)[k];if(p&&p.base&&(c=='n'||c=='w'))return;_lp(id,k,c,v)};

/* Mano de obra y energía: cada presentación tiene lo suyo; las activas cuentan por defecto solo la de mayor valor */
const useCost=u=>{const G=S.cfg,pg=G.gBs/(G.gKg*1000);let g=0,e=0;(u||[]).forEach(x=>{const q=S.eq.find(z=>z.id==x.e);if(!q)return;const m=num(x.m);if(x.g)g+=num(q.gh)*m/60*pg;if(x.l)e+=num(q.w)/1000*m/60*(G.kwh??1)});return{g,e}};
const _c8=cost;
cost=function(r){const o=_c8(r),P=r.pres||[];if(!P.length||!(o.T>0))return o;
 const G=S.cfg,rate=G.sueldo/Math.max(1,G.dias*G.hdia*60),act=P.filter(p=>num(p.q)>0);if(!act.length)return o;
 const L=act.map(p=>{const mn=p.base?num(r.min):(p.lm!=null?num(p.lm):num(r.min)),u=useCost(p.base?r.uso:(p.lu!=null?p.lu:r.uso));return{id:p.id,l:mn*rate,g:u.g,e:u.e}});
 const sm=k=>L.reduce((a,x)=>a+x[k],0),mx=k=>Math.max(...L.map(x=>x[k])),m=r.cmode||'max';let l,g,e;
 if(m=='sum'){l=sm('l');g=sm('g');e=sm('e')}
 else if(m!='max'){const x=L.find(y=>y.id==m)||L[0];l=x.l;g=x.g;e=x.e}
 else{l=mx('l');g=mx('g');e=mx('e')}
 const d=(l+g+e)-((o.mo-o.xl)+o.gas+o.ene);
 return Object.assign({},o,{mo:l+o.xl,gas:g,ene:e,total:o.total+d,unit:(o.total+d)/o.por,per:o.per+d/o.T})};

const eqOpts=sel=>'<option value="">Elegir equipo</option>'+S.eq.filter(e=>e.t!='utensilio'&&!e.a).map(e=>`<option value="${e.id}" ${e.id==sel?'selected':''}>${esc(cap(e.n))}</option>`).join('');
function puLm(id,j,v){const p=pres(id)[j];if(String(v).trim()==='')delete p.lm;else p.lm=num(v);save();ptRefresh(id)}
function puAdd(id,j){const p=pres(id)[j];if(p.lu==null){p.lu=JSON.parse(JSON.stringify(rec(id).uso||[]));if(!p.lu.length)p.lu.push({e:'',m:0,g:false,l:false})}else p.lu.push({e:'',m:0,g:false,l:false});save();R()}
function puSet(id,j,k,c,v){pres(id)[j].lu[k][c]=c=='m'?num(v):v;save();R()}
function puTog(id,j,k,c){const u=pres(id)[j].lu[k];u[c]=!u[c];save();R()}
function puDel(id,j,k){pres(id)[j].lu.splice(k,1);save();R()}
function puReset(id,j){const p=pres(id)[j];delete p.lm;delete p.lu;save();R()}
function setCm(id,v){rec(id).cmode=v;save();R()}
function puBlock(r,p,j){
 if(p.base){const u=useCost(r.uso);return `<div class="card" style="box-shadow:none;margin:6px 0"><p class="m"><b>Receta base:</b> usa la mano de obra (${f(r.min,0)} min) y los equipos de la receta (gas Bs ${f(u.g)}, electricidad Bs ${f(u.e)}).</p><button class="x" style="width:100%" onclick="rv.mode='edit';rvRender(1)">Editar mano de obra y equipos de la receta base</button></div>`}
 const own=p.lm!=null||p.lu!=null;
 return `<div class="card" style="box-shadow:none;margin:6px 0"><b>Mano de obra y equipos de «${esc(p.n)}»</b>
 ${own?'':`<p class="m">Usa los de la receta base (${f(r.min,0)} min). Edita para personalizar.</p>`}
 <label>Mano de obra (min)<input inputmode="decimal" placeholder="${f(r.min,0)}" value="${p.lm!=null?p.lm:''}" oninput="puLm('${r.id}',${j},this.value)"></label>
 ${(p.lu||[]).map((u,k)=>`<div class="er"><select onchange="puSet('${r.id}',${j},${k},'e',this.value)">${eqOpts(u.e)}</select><input inputmode="decimal" value="${u.m}" onchange="puSet('${r.id}',${j},${k},'m',this.value)"><button onclick="puTog('${r.id}',${j},${k},'g')">${FIRE(u.g)}</button><button onclick="puTog('${r.id}',${j},${k},'l')">${BOLT(u.l)}</button><button onclick="puDel('${r.id}',${j},${k})">✕</button></div>`).join('')}
 <button onclick="puAdd('${r.id}',${j})">${p.lu?'Agregar equipo':'Personalizar equipos'}</button>
 ${own?`<button class="x" style="width:100%" onclick="puReset('${r.id}',${j})">Volver a usar los de la receta base</button>`:''}</div>`}

/* Presentaciones: la receta base va primero y no se puede borrar */
const prodOn=(rid,pid)=>S.ins.some(i=>i.prod&&i.prod.r==rid&&i.prod.p==pid);
presCard=function(r){const P=r.pres||[],
 ico=on=>`<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="${on?'#16A05B':'currentColor'}" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 7l9 5 9-5M12 12v10" fill="none" stroke="${on?'#16A05B':'currentColor'}" stroke-width="1.8"/></svg>`;
 return `<div class="card"><h2>Presentaciones a producir</h2><p class="m">La receta base va primero: sus datos son la referencia de las demás. Cada presentación tiene su cantidad, su envase, sus minutos extra y su propia mano de obra y equipos. A la derecha, el botón que convierte el producto en insumo compuesto.</p>
 ${P.map((p,j)=>`<div class="ir" style="grid-template-columns:1fr 70px 56px 44px"><input value="${esc(p.n)}" ${p.base?'readonly style="opacity:.7"':''} oninput="liveP('${r.id}',${j},'n',this.value)"><input inputmode="decimal" value="${p.w}" ${p.base?'readonly style="opacity:.7"':''} oninput="liveP('${r.id}',${j},'w',this.value)"><input inputmode="decimal" value="${p.q}" oninput="liveP('${r.id}',${j},'q',this.value)">${p.base?'<span></span>':`<button class="x" onclick="rmP('${r.id}',${j})">✕</button>`}</div>
 <div style="display:grid;grid-template-columns:1fr 1fr 44px;gap:8px;align-items:end;margin-bottom:6px"><label style="margin:0">Envase (Bs por unidad)<input inputmode="decimal" placeholder="${num(r.env)}" value="${p.e??''}" oninput="liveP('${r.id}',${j},'e',this.value)"></label><label style="margin:0">Min. extra por unidad<input inputmode="decimal" value="${p.m||0}" oninput="liveP('${r.id}',${j},'m',this.value)"></label><button class="x" style="width:44px;min-height:46px;padding:0;margin:0" title="Convertir en insumo compuesto" onclick="prodWin('${r.id}','${p.id||''}')">${ico(prodOn(r.id,p.id))}</button></div>${puBlock(r,p,j)}<div style="height:8px"></div>`).join('')}
 <button onclick="addP('${r.id}')">Agregar presentación</button>
 ${P.length>1?`<label>Mano de obra y energía cuando hay varias presentaciones activas<select onchange="setCm('${r.id}',this.value)"><option value="max" ${(r.cmode||'max')=='max'?'selected':''}>Solo la de mayor valor (predeterminado)</option><option value="sum" ${r.cmode=='sum'?'selected':''}>Sumar todas las activas</option>${P.map(p=>`<option value="${p.id}" ${r.cmode==p.id?'selected':''}>Solo la de «${esc(p.n)}»</option>`).join('')}</select></label>`:''}
 <label>Masa adicional de seguridad (g)<input inputmode="decimal" value="${r.ex||0}" oninput="liveR('${r.id}','ex',this.value)"></label>
 <label>Sobrante real en molde pequeño (g)<input inputmode="decimal" value="${r.sob||''}" oninput="liveR('${r.id}','sob',this.value)"></label>
 <div id="pt">${ptH(r)}</div></div>`};
R();
