/* CocoaCacao etapa 3M: lotes reales y variaciones de uso y eficiencia */
Object.assign(CHK,{etapa3m:()=>typeof lotCalc});
TRG.variacion='Variación alta en un lote real';
const _m13=migrate;migrate=function(){_m13();if(!S.lots)S.lots=[];if(S.cfg.tol==null)S.cfg.tol=5;
 if(!S.alv){S.alv=1;S.al=S.al||[];S.al.push({id:uid(),k:'variacion',msg:'¡Atención! El lote de {receta} salió {pct} % más caro que el estándar.',lv:2,on:true,vib:true,snd:true})}};

/* Cálculo: estándar (foto de la receta al registrar el lote) contra lo real */
const lotRate=()=>S.cfg.sueldo/Math.max(1,S.cfg.dias*S.cfg.hdia*60);
const rnd1=v=>Math.round(num(v)*10)/10;
function lotCalc(l){const rate=lotRate(),rows=l.std.it.map(x=>{const i=S.ins.find(z=>z.id==x.i),real=l.u&&l.u[x.i]!=null?num(l.u[x.i]):x.g,pp=i?ppg(i):0;
  return{i:x.i,n:i?cap(i.n):'(material borrado)',std:x.g,real,pp,v:(real-x.g)*pp,extra:false}});
 (l.x||[]).forEach(x=>{const i=S.ins.find(z=>z.id==x.i),pp=i?ppg(i):0;rows.push({i:x.i,n:i?cap(i.n):'(material borrado)',std:0,real:num(x.g),pp,v:num(x.g)*pp,extra:true})});
 const stdMat=rows.reduce((a,x)=>a+x.std*x.pp,0),realMat=rows.reduce((a,x)=>a+x.real*x.pp,0),
  stdMin=l.std.min,realMin=(l.min===''||l.min==null)?stdMin:num(l.min),stdY=l.std.y,realY=(l.y===''||l.y==null)?stdY:num(l.y),
  stdLab=stdMin*rate,realLab=realMin*rate,stdCost=stdMat+stdLab,realCost=realMat+realLab;
 return{rows,stdMat,realMat,vMat:realMat-stdMat,stdMin,realMin,stdLab,realLab,vLab:realLab-stdLab,stdY,realY,stdCost,realCost,v:realCost-stdCost,
  pct:stdCost>0?(realCost-stdCost)/stdCost*100:0,stdG:stdY>0?stdCost/stdY:0,realG:realY>0?realCost/realY:0}}
function lotAlert(l){const c=lotCalc(l),r=rec(l.r);if(c.pct>num(S.cfg.tol))alertar('variacion',{receta:r?cap(r.n):'',pct:f(c.pct,1)})}

/* Ventas: tercera pestaña "Lotes" */
const lotBar=()=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px"><button class="${vm=='dia'?'pri':''}" onclick="vm='dia';R()">Registro diario</button><button class="${vm=='rep'?'pri':''}" onclick="vm='rep';R()">Reportes</button><button class="${vm=='lot'?'pri':''}" onclick="vm='lot';R()">Lotes</button></div>`;
venV=function(){return lotBar()+(vm=='lot'?lotH():vm=='dia'?diaH():repH())};T.ven[1]=venV;
const clr=v=>v>0.005?'#E03131':v<-0.005?'#2F9E44':'inherit';
function lotH(){const L=[...S.lots].sort((a,b)=>b.d.localeCompare(a.d)||b.t-a.t),from=addD(tdy(),-29),C=L.filter(l=>l.d>=from).map(l=>lotCalc(l)),byI={};
 C.forEach(c=>c.rows.forEach(r=>{const b=byI[r.n]=byI[r.n]||{n:r.n,v:0};b.v+=r.v}));
 const tM=C.reduce((a,c)=>a+c.vMat,0),tL=C.reduce((a,c)=>a+c.vLab,0),top=Object.values(byI).filter(b=>b.v>0.005).sort((a,b)=>b.v-a.v).slice(0,5).map(b=>({n:b.n,v:-b.v}));
 return `<div class="card"><h2>Registrar un lote real</h2>
 <label>Receta<select id="lr">${S.rec.map(r=>`<option value="${r.id}">${esc(cap(r.n))}</option>`).join('')}</select></label>
 <div class="r2"><label>Fecha<input type="date" id="ld" value="${vd}"></label><label>Escala (1 = receta base)<input id="le" inputmode="decimal" value="1"></label></div>
 <button class="pri" onclick="lotNew()">Registrar y abrir</button>
 <p class="m">Crea el lote con las cantidades estándar de la receta. Luego anota lo que realmente usaste: gramos, minutos de trabajo y rendimiento obtenido.</p></div>
 <div class="card"><h2>Últimos 30 días</h2>
 <div class="ln"><span>Lotes registrados</span><span>${C.length}</span></div>
 <div class="ln"><span>Variación en materiales</span><span style="color:${clr(tM)}">Bs ${f(tM)}</span></div>
 <div class="ln"><span>Variación en mano de obra</span><span style="color:${clr(tL)}">Bs ${f(tL)}</span></div>
 <div class="ln t"><span>Variación total</span><span style="color:${clr(tM+tL)}">Bs ${f(tM+tL)}</span></div>
 <p class="m">Positivo = gastaste más que lo estándar. Negativo = ahorraste.</p>
 ${top.length?`<b>Dónde se te va más de lo estándar</b>${hbars(top)}`:''}
 ${cf('tol','Avisar si un lote cuesta más del estándar (%)')}</div>
 ${L.map(l=>{const c=lotCalc(l),r=rec(l.r);return `<div class="card"><div class="rw"><b>${esc(r?cap(r.n):'Receta borrada')}</b><span class="m">${l.d}</span></div>
 <div class="ln"><span>Costo por gramo (real contra estándar)</span><span>${f(c.realG,4)} / ${f(c.stdG,4)}</span></div>
 <div class="ln t"><span>Variación</span><span style="color:${clr(c.v)}">Bs ${f(c.v)} (${f(c.pct,1)} %)</span></div>
 <button onclick="lotShow('${l.id}')">Abrir</button></div>`}).join('')||'<p class="m">Aún no hay lotes. Registra el primero arriba.</p>'}`}
function lotNew(){const rid=$('#lr').value,r=rec(rid);if(!r){toast('Elige una receta');return}
 const e=num($('#le').value)||1,k=v=>rnd1(num(v)*e),
  l={id:uid(),t:Date.now(),d:$('#ld').value||tdy(),r:rid,esc:e,std:{it:r.it.map(x=>({i:x.i,g:k(x.g)})),min:k(r.min),y:k(yieldOf(r))},u:{},x:[],min:'',y:'',nota:''};
 S.lots.push(l);save();R();lotShow(l.id)}
function lotShow(id){const l=S.lots.find(x=>x.id==id);if(!l)return;const r=rec(l.r),c=lotCalc(l);
 popx(`<h2>${esc(r?cap(r.n):'Receta borrada')}</h2><p class="m">${l.d}, escala ${f(l.esc,2)}</p>
 <div class="r2"><label>Minutos reales de mano de obra<input inputmode="decimal" placeholder="${f(c.stdMin,0)}" value="${l.min}" onchange="lotSet('${id}','min',this.value)"></label><label>Rendimiento real (g)<input inputmode="decimal" placeholder="${f(c.stdY,0)}" value="${l.y}" onchange="lotSet('${id}','y',this.value)"></label></div>
 <p class="m">Estándar: ${f(c.stdMin,0)} min y ${f(c.stdY,0)} g. Si dejas un campo vacío, se toma el estándar.</p>
 <b>Ingredientes: anota lo que realmente usaste</b>
 ${c.rows.map(x=>`<div class="ln"><span>${esc(x.n)}${x.extra?' (extra)':''}<br><small>estándar ${f(x.std,1)} g</small></span><span style="text-align:right"><input inputmode="decimal" style="width:92px" value="${rnd1(x.real)}" onchange="lotU('${id}','${x.i}',this.value,${x.extra?1:0})"><br><small style="color:${clr(x.v)}">Bs ${f(x.v)}</small></span></div>`).join('')}
 <label>Agregar un ingrediente extra<input list="dl-lot" placeholder="Escribe el nombre" onchange="lotAdd('${id}',this.value)"></label><datalist id="dl-lot">${S.ins.map(z=>`<option value="${esc(cap(z.n))}">`).join('')}</datalist>
 <div class="ln"><span>Materiales (estándar / real)</span><span>Bs ${f(c.stdMat)} / ${f(c.realMat)}</span></div>
 <div class="ln"><span>Variación de uso de materiales</span><span style="color:${clr(c.vMat)}">Bs ${f(c.vMat)}</span></div>
 <div class="ln"><span>Mano de obra (estándar / real)</span><span>Bs ${f(c.stdLab)} / ${f(c.realLab)}</span></div>
 <div class="ln"><span>Variación de eficiencia</span><span style="color:${clr(c.vLab)}">Bs ${f(c.vLab)}</span></div>
 <div class="ln"><span>Costo por gramo (estándar / real)</span><span>${f(c.stdG,4)} / ${f(c.realG,4)}</span></div>
 <div class="ln t"><span>Variación total</span><span style="color:${clr(c.v)}">Bs ${f(c.v)} (${f(c.pct,1)} %)</span></div>
 <p class="m">El costo por gramo incluye el efecto del rendimiento: si rindió menos de lo estándar, sube aunque hayas usado lo mismo.</p>
 <label>Nota<input value="${esc(l.nota||'')}" onchange="lotSet('${id}','nota',this.value)"></label>
 <div class="r2"><button class="pri" onclick="clp()">Cerrar</button><button onclick="lotDel('${id}')">Borrar lote</button></div>`)}
function lotSet(id,k,v){const l=S.lots.find(x=>x.id==id);l[k]=(k=='nota')?v:(String(v).trim()===''?'':num(v));save();R();lotShow(id);lotAlert(l)}
function lotU(id,iid,v,ex){const l=S.lots.find(x=>x.id==id);if(ex){const x=l.x.find(z=>z.i==iid);if(x)x.g=num(v)}else l.u[iid]=num(v);save();R();lotShow(id);lotAlert(l)}
function lotAdd(id,name){const l=S.lots.find(x=>x.id==id),p=byName(name);if(!p){toast('Ese material no existe');return}
 if(!l.x.some(z=>z.i==p.id)&&!l.std.it.some(z=>z.i==p.id))l.x.push({i:p.id,g:0});save();R();lotShow(id)}
function lotDel(id){if(!confirm('¿Borrar este lote?'))return;S.lots=S.lots.filter(x=>x.id!=id);save();clp();R()}
const _xs6=xlsxSheets;
xlsxSheets=function(){const sh=_xs6(),n2=v=>Math.round(num(v)*100)/100,n4=v=>Math.round(num(v)*10000)/10000,
 rows=[['Fecha','Receta','Escala','Costo estándar (Bs)','Costo real (Bs)','Variación (Bs)','Variación (%)','Variación materiales (Bs)','Variación mano de obra (Bs)','Rendimiento estándar (g)','Rendimiento real (g)','Costo por g estándar','Costo por g real','Nota']];
 S.lots.forEach(l=>{const c=lotCalc(l),r=rec(l.r);rows.push([l.d,r?r.n:'(borrada)',l.esc,n2(c.stdCost),n2(c.realCost),n2(c.v),n2(c.pct),n2(c.vMat),n2(c.vLab),n2(c.stdY),n2(c.realY),n4(c.stdG),n4(c.realG),l.nota||''])});
 sh.push({name:'Lotes',rows});return sh};
R();
