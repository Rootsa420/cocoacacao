/* CocoaCacao etapa 3K: insumos compuestos y productos para la venta, organizados en árbol (receta base y presentaciones) */
Object.assign(CHK,{etapa3k:()=>typeof prodTree});
CAT.cmp='Insumos compuestos';CAT.vta='Productos para la venta';
const st14=document.createElement('style');
st14.textContent='.c-cmp{--cc:#9C36B5}.c-vta{--cc:#E0A100}.card.c-cmp,.card.c-vta{border-left:10px solid var(--cc)}.ln.c-cmp,.ln.c-vta{border-left:8px solid var(--cc);padding-left:8px}.ac.c-cmp,.ac.c-vta{border-left:8px solid var(--cc)}.tr{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center;padding:6px 8px;margin:6px 0;border:2px solid var(--line);border-left:8px solid var(--cc);border-radius:10px;background:var(--bg)}.tr .m{margin:0;grid-column:1/-1}.tr .x{margin:0}';
document.head.appendChild(st14);
setMc=function(k){mcat=k;Object.keys(CAT).forEach(x=>{const e=$('#mc-'+x);if(e)e.classList.toggle('sel',x==k)})};

/* "Ítem compuesto" pasa a llamarse "insumo compuesto" */
const ren=s=>String(s).replace(/Ítems compuestos/g,'Insumos compuestos').replace(/ítems compuestos/g,'insumos compuestos').replace(/Ítem compuesto/g,'Insumo compuesto').replace(/ítem compuesto/g,'insumo compuesto').replace(/Crear ítem/g,'Crear insumo').replace(/Quitar ítem/g,'Quitar insumo');
const _px5=popx;popx=function(h){_px5(ren(h))};
const _tt2=toast;toast=function(m){_tt2(ren(m))};
const _pc=presCard;presCard=function(r){return ren(_pc(r))};
const _cr2=compRefresh;
compRefresh=function(){const old=new Map(S.ins.filter(i=>i.prod).map(i=>[i.id,[i.p,i.q]]));_cr2();
 S.ins.forEach(i=>{if(i.der||i.mix)i.cat='cmp';else if(i.prod){i.cat=i.prod.k=='vta'?'vta':'cmp';const r=S.rec.find(x=>x.id==i.prod.r);if(r&&!(cost(r).T>0)&&old.has(i.id)){i.p=old.get(i.id)[0];i.q=old.get(i.id)[1]}}})};

/* Insumo compuesto y/o producto para la venta desde cada presentación */
const prodItem2=(rid,pid,k)=>S.ins.find(i=>i.prod&&i.prod.r==rid&&i.prod.p==pid&&(i.prod.k||'ins')==k);
prodWin=function(rid,pid){const r=rec(rid),p=(r.pres||[]).find(x=>x.id==pid);if(!p)return;
 if(num(p.w)<=0){toast('Primero anota el peso de la presentación');return}
 const a=prodItem2(rid,pid,'ins'),b=prodItem2(rid,pid,'vta'),nm=cap(p.base?r.n:p.n);
 pw={rid,pid,ins:!!a,vta:!!b,ni:a?cap(a.n):nm,nv:b?cap(b.n):nm};prodShow()};
function prodShow(){const r=rec(pw.rid),p=(r.pres||[]).find(x=>x.id==pw.pid),u=uCost(cost(r),p,r);
 popx(`<h2>${p.base?'Receta base':esc(p.n)}: insumo compuesto o producto de venta</h2><p class="m">Elige qué será este producto. Un insumo compuesto se usa como ingrediente en otras recetas (por ejemplo, una galleta para un alfajor). Un producto para la venta queda en la lista de materiales con su costo. Se actualizan solos si cambia el costo de la receta. Puedes elegir los dos.</p>
 <div class="r2"><button class="x" style="width:100%;${pw.ins?ON:''}" onclick="pw.ins=!pw.ins;prodShow()">Insumo compuesto</button><button class="x" style="width:100%;${pw.vta?ON:''}" onclick="pw.vta=!pw.vta;prodShow()">Producto para la venta</button></div>
 ${pw.ins?`<label>Nombre del insumo<input value="${esc(pw.ni)}" onchange="pw.ni=this.value"></label>`:''}
 ${pw.vta?`<label>Nombre del producto<input value="${esc(pw.nv)}" onchange="pw.nv=this.value"></label>`:''}
 <div class="ln"><span>Peso por unidad</span><span>${f(p.w,0)} g</span></div><div class="ln t"><span>Costo por unidad</span><span>Bs ${f(u)}</span></div><div class="ln"><span>Costo por gramo</span><span>Bs ${f(u/num(p.w),4)}</span></div>
 <div class="r2"><button class="pri" onclick="prodSave()">Guardar</button><button onclick="clp()">Cancelar</button></div>`)}
prodSave=function(){const r=rec(pw.rid),p=(r.pres||[]).find(x=>x.id==pw.pid);if(!p)return;
 const ni=cap(pw.ni||''),nv0=cap(pw.nv||''),nv=(pw.ins&&pw.vta&&norm(ni)==norm(nv0))?nv0+' (venta)':nv0;
 [['ins',pw.ins,ni,'cmp'],['vta',pw.vta,nv,'vta']].forEach(a=>{const k=a[0],on=a[1],cat=a[3];let n=a[2],it=prodItem2(pw.rid,pw.pid,k);
  if(!on){if(it)S.ins=S.ins.filter(x=>x!==it);return}
  if(!n)n=cap(p.base?r.n:p.n);
  if(!it){it={id:uid(),n:'',p:0,q:0,u:'g',auto:true,prod:{r:pw.rid,p:pw.pid,k}};S.ins.push(it)}
  it.n=n;it.cat=cat;it.t=Date.now()});
 save();clp();R();toast('Listo: revisa Materiales y suministros')};

/* Árbol en la lista de materiales: receta base como raíz y presentaciones como ramas */
let treeDone={};
function prodTree(rid){const r=S.rec.find(x=>x.id==rid),pi=id=>Math.max(0,((r&&r.pres)||[]).findIndex(p=>p.id==id)),
 L=S.ins.filter(x=>x.prod&&x.prod.r==rid&&(!catF||dc(x)==catF)).sort((a,b)=>pi(a.prod.p)-pi(b.prod.p)||(a.prod.k=='vta'?1:0)-(b.prod.k=='vta'?1:0));
 return `<div class="card" style="border-left:10px solid #9C36B5"><div class="rw"><b>${esc(r?cap(r.n):'(receta borrada)')}</b><span class="m">Receta</span></div>
 ${L.map(it=>{const p=r&&(r.pres||[]).find(x=>x.id==it.prod.p),base=p&&p.base,vta=it.prod.k=='vta';
  return `<div class="tr c-${dc(it)}" style="margin-left:${base?0:22}px"><span><b>${base?'● ':'└ '}${esc(cap(it.n))}</b></span><button class="x" onclick="del('ins','${it.id}')">Quitar</button><span class="m">${vta?'Producto para la venta':'Insumo compuesto'}, ${base?'receta base':esc(p?p.n:'')}: ${f(it.q,0)} g, Bs ${f(ppg(it),4)} por g</span></div>`}).join('')}</div>`}
const _it4=itemH;itemH=function(i){if(!i.prod)return _it4(i);if(treeDone[i.prod.r])return '';treeDone[i.prod.r]=1;return prodTree(i.prod.r)};
const _iv5=insV;insV=function(){treeDone={};return ren(_iv5())};T.ins[1]=insV;

/* Excel y ficha técnica con las categorías nuevas */
const _xs5=xlsxSheets;
xlsxSheets=function(){const sh=_xs5(),m=sh[0].rows;
 S.ins.forEach((i,k)=>{const r=m[k+1];if(!r)return;r[1]=CAT[dc(i)]||'';if(i.prod)r[6]=i.prod.k=='vta'?'Producto para la venta':'Insumo compuesto de receta'});
 let n=1;S.rec.forEach(r=>r.it.forEach(x=>{const i=S.ins.find(z=>z.id==x.i),row=sh[2].rows[n++];if(row)row[3]=i?(CAT[dc(i)]||''):''}));return sh};
const _fh=fichaH;fichaH=function(r){return _fh(r).replace(/<td>undefined<\/td>/g,'<td>Insumo compuesto</td>')};
R();
