/* CocoaCacao etapa 3L: capacidad práctica del taller, tasa fija por hora, capacidad ociosa y utilidad operativa */
Object.assign(CHK,{etapa3l:()=>typeof capMes});
const _m12=migrate;migrate=function(){_m12();if(S.cfg.cap==null)S.cfg.cap=80;if(!S.hrs)S.hrs={}};

/* Capacidad y tasa fija */
const capMinTeo=()=>num(S.cfg.dias)*num(S.cfg.hdia)*60;
const capMinPra=()=>capMinTeo()*(num(S.cfg.cap)||80)/100;
const fijosMes=()=>num(S.cfg.fijos)+num(S.cfg.mkt);
const tasaMin=()=>fijosMes()/Math.max(1,capMinPra());
function labMin(r){const P=r.pres||[],act=P.filter(p=>num(p.q)>0);if(!act.length)return num(r.min);
 const L=act.map(p=>({id:p.id,m:p.base?num(r.min):(p.lm!=null?num(p.lm):num(r.min))})),m=r.cmode||'max';
 if(m=='sum')return L.reduce((a,x)=>a+x.m,0);
 if(m!='max'){const x=L.find(y=>y.id==m);return x?x.m:L[0].m}
 return Math.max(...L.map(x=>x.m))}
const _c9=cost;
cost=function(r){const o=_c9(r);if(S.cfg.rep!='cap')return o;
 const x=tasaMin()*labMin(r),d=x-o.ind;
 return Object.assign({},o,{ind:x,total:o.total+d,unit:(o.total+d)/o.por,per:o.T>0?o.per+d/o.T:o.per})};

/* Ajustes */
const capCfg=()=>{const G=S.cfg;return `<div class="card"><h2>Capacidad del taller</h2>
 <p class="m">Los gastos fijos se reparten según las horas de trabajo de cada lote, usando la capacidad práctica del taller y no lo que produjiste ese mes. Las horas que no uses no se suman al costo de tus recetas: se muestran aparte, como capacidad ociosa, en Reportes.</p>
 <div class="ln"><span>Horas teóricas al mes (días × horas por día)</span><span>${f(capMinTeo()/60,1)} h</span></div>
 ${cf('cap','Capacidad práctica (% de la teórica)')}
 <p class="m">80 % es la regla práctica habitual para personas (Kaplan y Anderson, Harvard Business Review, 2004): descuenta limpieza, descansos y tiempos muertos.</p>
 <div class="ln"><span>Horas prácticas al mes</span><span>${f(capMinPra()/60,1)} h</span></div>
 <div class="ln"><span>Gastos fijos + marketing al mes</span><span>Bs ${f(fijosMes())}</span></div>
 <div class="ln t"><span>Tasa fija por hora de trabajo</span><span>Bs ${f(tasaMin()*60)}</span></div>
 <p class="m">Para usarla, elige «Por capacidad práctica» en Reparto de gastos indirectos. ${G.rep=='cap'?'Ahora está activa.':'Ahora no está activa: tus precios siguen igual.'}</p></div>`};
const _cv8=cfgV;
cfgV=function(){return _cv8().replace('<div class="card"><h2>Reparto de gastos indirectos</h2>',()=>capCfg()+'<div class="card"><h2>Reparto de gastos indirectos</h2>')
 .replace('Por minutos de trabajo</option></select>',()=>`Por minutos de trabajo</option><option value="cap" ${S.cfg.rep=='cap'?'selected':''}>Por capacidad práctica (recomendado)</option></select>`)};
T.cfg[1]=cfgV;

/* Horas de taller de cada día (Ventas) */
function setHrs(v){if(String(v).trim()==='')delete S.hrs[vd];else S.hrs[vd]=num(v);save();R()}
const _dh=diaH;
diaH=function(){return _dh()+`<div class="card"><label>Horas trabajadas en el taller este día (opcional)<input inputmode="decimal" value="${S.hrs[vd]!=null?S.hrs[vd]:''}" onchange="setHrs(this.value)"></label><p class="m">Alimenta el reporte de capacidad. Si la dejas vacía, se estima con lo producido.</p></div>`};

/* Reportes: capacidad ociosa y utilidad operativa */
const noFix=fn=>{const a=S.cfg.fijos,b=S.cfg.mkt;S.cfg.fijos=0;S.cfg.mkt=0;try{return fn()}finally{S.cfg.fijos=a;S.cfg.mkt=b}};
const varU=k=>{const a=String(k).split('|'),r=S.rec.find(z=>z.id==a[0]);if(!r)return 0;
 return noFix(()=>{const c=cost(r),p=(r.pres||[]).find(z=>z.id==a[1]);return p?uCost(c,p,r):c.unit})};
function estMin(x){const a=String(x.k).split('|'),r=S.rec.find(z=>z.id==a[0]);if(!r||!(num(x.prod)>0))return 0;
 const p=(r.pres||[]).find(z=>z.id==a[1]);if(!p)return 0;
 const g=num(x.prod)*num(p.w),own=!p.base&&p.lm!=null,mn=own?num(p.lm):num(r.min),batch=own?num(p.w)*Math.max(1,num(p.q)):yieldOf(r);
 return batch>0?g/batch*mn:0}
let vmo=0;
function capMes(off){const t=tdy(),Y=+t.slice(0,4),M0=+t.slice(5,7);let y=Y,m=M0+off;if(m<1){m+=12;y--}
 const dim=new Date(y,m,0).getDate(),last=off==0?+t.slice(8,10):dim,ym=y+'-'+String(m).padStart(2,'0');
 let ing=0,vc=0,com=0,mr=0,me=0;
 for(let d=1;d<=last;d++){const ds=ym+'-'+String(d).padStart(2,'0'),D=S.sales[ds]||[];let em=0;
  D.forEach(x=>{em+=estMin(x);if(x.fin===''||x.fin==null)return;const v=num(x.ini)+num(x.prod)-num(x.fin);if(v<=0)return;
   ing+=v*num(x.pr);vc+=v*varU(x.k);com+=v*num(x.u)*num(S.cfg.com)/100});
  if(S.hrs[ds]!=null)mr+=num(S.hrs[ds])*60;else me+=em}
 const used=mr+me,prac=capMinPra()*last/dim,fijo=fijosMes()*last/dim,tasa=tasaMin(),abs=tasa*used,ocio=Math.max(0,prac-used)*tasa,cm=ing-vc-com;
 return{last,dim,ing,vc,com,cm,mr,me,used,prac,fijo,abs,ocio,util:cm-fijo,tasa}}
function capCard(){if(fijosMes()<=0)return `<div class="card"><h2>Capacidad y utilidad operativa</h2><p class="m">Anota tus gastos fijos y de marketing en Ajustes para ver la capacidad ociosa y la utilidad operativa.</p></div>`;
 const c=capMes(vmo),h=m=>f(m/60,1)+' h';
 return `<div class="card"><h2>Capacidad y utilidad operativa</h2><label>Mes<select onchange="vmo=+this.value;R()"><option value="0" ${vmo==0?'selected':''}>Mes actual (${c.last} de ${c.dim} días)</option><option value="-1" ${vmo==-1?'selected':''}>Mes anterior</option></select></label>
 <div class="ln"><span>Horas prácticas disponibles</span><span>${h(c.prac)}</span></div>
 <div class="ln"><span>Horas usadas</span><span>${h(c.used)}</span></div>
 <p class="m">Anotadas: ${h(c.mr)}. Estimadas con lo producido: ${h(c.me)}.</p>
 <div class="ln"><span>Uso de la capacidad</span><span>${f(c.prac>0?c.used/c.prac*100:0,0)} %</span></div>
 <div class="ln"><span>Tasa fija por hora</span><span>Bs ${f(c.tasa*60)}</span></div>
 <div class="ln"><span>Fijos absorbidos por lo producido</span><span>Bs ${f(c.abs)}</span></div>
 <div class="ln t"><span>Costo de capacidad ociosa</span><span style="color:#E03131">Bs ${f(c.ocio)}</span></div>
 <p class="m">Es lo que te cuesta tener el taller sin usar. No se suma al costo de tus recetas.</p>
 <h2 style="margin-top:14px">Dos vistas del resultado</h2>
 <div class="ln"><span>Ingresos</span><span>Bs ${f(c.ing)}</span></div>
 <div class="ln"><span>Costos variables (materiales, envases, mano de obra, energía)</span><span>Bs ${f(c.vc)}</span></div>
 <div class="ln"><span>Comisiones</span><span>Bs ${f(c.com)}</span></div>
 <div class="ln t"><span>Margen de contribución</span><span>Bs ${f(c.cm)} (${f(c.ing>0?c.cm/c.ing*100:0,1)} %)</span></div>
 <div class="ln"><span>Gastos fijos y marketing del período</span><span>Bs ${f(c.fijo)}</span></div>
 <div class="ln t"><span>Utilidad operativa</span><span style="color:${c.util<0?'#E03131':'#2F9E44'}">Bs ${f(c.util)}</span></div>
 <p class="m">El margen de contribución sirve para decidir rápido (cuánto deja cada venta). La utilidad operativa descuenta los fijos del período. Los costos variables usan el costo actual de tus recetas.</p></div>`}
const _rh=repH;repH=function(){return _rh()+capCard()};
R();
