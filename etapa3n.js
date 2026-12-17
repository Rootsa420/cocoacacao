/* CocoaCacao etapa 3N: "Producción total del lote", "Cantidad de receta adicional por seguridad" y lotes basados en la producción */
Object.assign(CHK,{etapa3n:()=>typeof lotFromProd});

/* Nombres nuevos (se aplican al final, sin tocar los marcadores internos de otras etapas) */
const ren2=s=>String(s).replace(/Masa adicional de seguridad/g,'Cantidad de receta adicional por seguridad').replace(/Presentaciones a producir/g,'Producción total del lote');
const _px6=popx;popx=function(h){_px6(ren2(h))};
const _ptH=ptH;ptH=function(r){return ren2(_ptH(r))};
const _eh7=editH;editH=function(r){return ren2(_eh7(r))};
const _vh5=viewH;
viewH=function(r){return ren2(_vh5(r).replace('<label>Sobrante real en molde pequeño (g)',()=>'<p class="m">Es la cantidad extra de producto que preparas por si sale menos. Se suma al total del lote y a los ingredientes que pesas; no pertenece a la receta base.</p><label>Sobrante real en molde pequeño (g)'))};
const _xs7=xlsxSheets;
xlsxSheets=function(){const sh=_xs7();sh[1].rows[0]=sh[1].rows[0].map(x=>/Masa adicional/.test(String(x))?'Cantidad de receta adicional por seguridad (g)':x);return sh};

/* Botón en la tarjeta de producción */
const _pc3=presCard;
presCard=function(r){const h=_pc3(r),k=h.lastIndexOf('</div>');
 return h.slice(0,k)+`<button class="pri" style="margin-top:10px" onclick="lotFromProd('${r.id}')">Registrar lote real con esta producción</button><p class="m">Crea el lote con los gramos que debes pesar arriba, incluida la cantidad de receta adicional por seguridad, y el total que debería salir.</p>`+h.slice(k)};

/* Lotes: el estándar es la producción total del lote (no solo la receta base) */
function lotMake(rid,mode,e,d){const r=rec(rid);if(!r)return null;let std,plan,ex=0;
 if(mode=='base'){const k=v=>rnd1(num(v)*e);std={it:r.it.map(x=>({i:x.i,g:k(x.g)})),min:k(r.min),y:k(yieldOf(r))}}
 else{const c=cost(r),ok=c.T>0&&c.k>0,k=ok?c.k:1;
  std={it:r.it.map(x=>({i:x.i,g:rnd1(num(x.g)*k)})),min:rnd1(labMin(r)),y:rnd1(ok?c.T:yieldOf(r))};
  plan=(r.pres||[]).filter(p=>num(p.q)>0&&num(p.w)>0).map(p=>({n:p.n,w:num(p.w),q:num(p.q)}));ex=num(r.ex)}
 return{id:uid(),t:Date.now(),d,r:rid,esc:mode=='base'?e:1,std,plan,ex,u:{},x:[],min:'',y:'',nota:''}}
lotNew=function(){const sel=$('#lb'),mode=sel&&sel.value?sel.value:'prod',l=lotMake($('#lr').value,mode,num($('#le').value)||1,$('#ld').value||tdy());
 if(!l){toast('Elige una receta');return}S.lots.push(l);save();R();lotShow(l.id)};
function lotFromProd(rid){const l=lotMake(rid,'prod',1,tdy());if(!l){toast('Receta no encontrada');return}S.lots.push(l);save();R();lotShow(l.id)}
const _lh=lotH;
lotH=function(){return _lh().replace(/<div class="r2"><label>Fecha<input type="date" id="ld"[^>]*><\/label><label>Escala[\s\S]*?<\/label><\/div>/,
 ()=>`<label>Fecha<input type="date" id="ld" value="${vd}"></label><label>Basar el lote en<select id="lb"><option value="prod">Producción total del lote (incluye la cantidad adicional por seguridad)</option><option value="base">Receta base por una escala</option></select></label><label>Escala (solo si usas la receta base)<input id="le" inputmode="decimal" value="1"></label>`)};
T.ven[1]=venV;
const planP=l=>`<p class="m">${l.d}. Producción total del lote: ${(l.plan||[]).map(p=>`${esc(p.n)} ${f(p.w,0)} g × ${f(p.q,0)}`).join(', ')||'receta base'}${l.ex>0?`. Cantidad de receta adicional por seguridad: ${f(l.ex,0)} g`:''}. Total esperado: ${f(l.std.y,0)} g.</p>`;
const _ls=lotShow;
lotShow=function(id){const l=S.lots.find(x=>x.id==id);if(!l||!l.plan){_ls(id);return}
 const px=popx;popx=function(h){px(h.replace(/<p class="m">[^<]*escala [^<]*<\/p>/,()=>planP(l)))};try{_ls(id)}finally{popx=px}};
R();
