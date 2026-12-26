/* CocoaCacao etapa 3Q: el rendimiento de la receta base y el de la producción son datos separados */
Object.assign(CHK,{etapa3q:()=>typeof prodFin});

/* Rendimiento de la producción: porcentaje propio (r.rp). Vacío = el mismo porcentaje de la receta base (r.fin) */
function withProd(r,fn){if(!(r.rp>0))return fn();const bp=r.it.reduce((a,x)=>a+num(x.g),0),old=r.fin;r.fin=bp*r.rp;
 try{return fn()}finally{if(old===undefined)delete r.fin;else r.fin=old}}
const _c11=cost;cost=function(r){return withProd(r,()=>_c11(r))};
const _q7=qtyH;qtyH=function(r){return withProd(r,()=>_q7(r)).replace('<span>Rendimiento final</span>','<span>Rendimiento final de la producción</span>')};

function lotRatio(rid){const L=S.lots.filter(l=>l.r==rid&&l.y!==''&&num(l.y)>0).sort((a,b)=>b.t-a.t)[0];if(!L)return 0;
 const mats=lotCalc(L).rows.reduce((a,x)=>a+x.real,0);return mats>0?num(L.y)/mats:0}
function prodFin(id,v){const r=rec(id);
 if(String(v).trim()==='')delete r.rp;else{const p=num(v);if(!(p>0&&p<=200)){toast('Escribe un porcentaje entre 1 y 200');return}r.rp=p/100}
 save();R();try{rvRender(1)}catch(e){}}
function prodFinBlock(r){const bp=r.it.reduce((a,x)=>a+num(x.g),0),auto=bp>0&&num(r.fin)>0?num(r.fin)/bp*100:100,lot=lotRatio(r.id);
 return `<label style="margin-top:10px">Rendimiento de esta producción (% de los materiales)<input inputmode="decimal" placeholder="${f(auto,1)}" value="${r.rp>0?Math.round(r.rp*1000)/10:''}" onchange="prodFin('${r.id}',this.value)"></label><p class="m">Vacío = igual al de la receta base (${f(auto,1)} %). Anota otro valor si al producir esta cantidad pierdes más o menos que en la receta base. La receta base no cambia.</p>${lot>0?`<button onclick="prodFin('${r.id}','${(lot*100).toFixed(2)}')">Usar el del último lote real (${f(lot*100,1)} %)</button>`:''}`}
const _vh7=viewH;
viewH=function(r){return _vh7(r).replace(/<label style="margin-top:10px">Rendimiento final de la receta \(g\)[\s\S]*?<\/p>/,()=>prodFinBlock(r))};

/* Receta base: su rendimiento se anota solo en Editar receta */
const _eh8=editH;
editH=function(r){return _eh8(r).replace('<h2>Rendimiento final de la receta</h2><label>Rendimiento final (g)','<h2>Rendimiento final de la receta base</h2><label>Rendimiento final de la receta base (g)').replace('Vacío = igual a la suma.</p>','Vacío = igual a la suma. Es solo de la receta base: el de cada producción se anota en Cantidades para producir.</p>')};
const _xs9=xlsxSheets;
xlsxSheets=function(){const sh=_xs9(),rr=sh[1].rows;rr[0]=rr[0].map(x=>x=='Rendimiento final (g)'?'Rendimiento final de la receta base (g)':x);rr[0].push('Rendimiento de la producción (%)');
 S.rec.forEach((r,k)=>{if(rr[k+1])rr[k+1].push(r.rp>0?Math.round(r.rp*1000)/10:'')});return sh};
R();
