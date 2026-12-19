/* CocoaCacao etapa 3O: biblioteca de reemplazos (fórmulas con variantes y factores editables) */
Object.assign(CHK,{etapa3o:()=>typeof libShow});
const LST={ver:'Verificado',ref:'Referencia',cal:'Calculado',prob:'Probado por mí',sin:'Sin verificar'};
const LIBS=()=>[
 {sd:'leche',n:'Leche fluida entera → leche en polvo',on:'Leche',al:['Leche entera','Leche fluida','Leche líquida'],st:'ver',
  src:'Sólidos totales de la leche entera cerca de 12,5 % (guía de lácteos de la Universidad de Wisconsin). Humedad de la leche en polvo de 3 a 4,5 % (ADPI). Agua tibia de 30 a 50 °C.',
  nota:'Mantiene sólidos e hidratación. Si la ficha de tu marca indica otra reconstitución, edita el factor.',
  vars:[{n:'Entera en polvo (humedad 3 %)',lines:[{n:'Leche en polvo',f:0.129},{n:'Agua',rest:1}]},
   {n:'Entera en polvo (ficha 13 %)',lines:[{n:'Leche en polvo',f:0.13},{n:'Agua',rest:1}]},
   {n:'Descremada en polvo + aceite',lines:[{n:'Leche descremada en polvo',f:0.094},{n:'Aceite',f:0.035},{n:'Agua',rest:1}]},
   {n:'Descremada en polvo + mantequilla',lines:[{n:'Leche descremada en polvo',f:0.094},{n:'Mantequilla',f:0.043},{n:'Agua',rest:1}]}]},
 {sd:'limon',n:'Jugo de limón → ácido cítrico + agua',on:'Jugo de limón',al:['Limón','Limones','Jugo de limon','Limón sutil','Zumo de limón'],st:'ref',
  src:'Acidez del jugo de limón y de lima de 4,5 a 6 % como ácido cítrico (análisis publicado en J Endourol, 2008, y estándar de jugo de limón de la USDA).',
  nota:'El valor real depende de la fruta. Ajusta suave, normal e intenso con tu prueba.',
  vars:[{n:'Suave (4,5 %)',lines:[{n:'Ácido cítrico',f:0.045},{n:'Agua',rest:1}]},
   {n:'Normal (5 %)',lines:[{n:'Ácido cítrico',f:0.05},{n:'Agua',rest:1}]},
   {n:'Intenso (6 %)',lines:[{n:'Ácido cítrico',f:0.06},{n:'Agua',rest:1}]},
   {n:'Normal con ácido monohidratado',lines:[{n:'Ácido cítrico monohidratado',f:0.0547},{n:'Agua',rest:1}]}]},
 {sd:'vinagre',n:'Vinagre blanco 5 % → ácido cítrico + agua',on:'Vinagre',al:['Vinagre blanco'],st:'cal',
  src:'Calculado por equivalencia de neutralización: 5 g de ácido acético equivalen a 5,33 g de ácido cítrico anhidro. Sin fuente externa.',
  nota:'El sabor es distinto y en la masa puede neutralizar algo menos. Pruébalo antes de usarlo.',
  vars:[{n:'Vinagre 5 %',lines:[{n:'Ácido cítrico',f:0.0533},{n:'Agua',rest:1}]}]},
 {sd:'repostera',n:'Harina repostera → harina todo uso + maicena',on:'Harina repostera',al:['Harina de repostería','Harina pastelera'],st:'ver',
  src:'King Arthur Baking y America\'s Test Kitchen: unas 7/8 partes de harina todo uso y 1/8 de maicena.',
  nota:'Reduce la proteína de la harina para una miga más suave.',
  vars:[{n:'Estándar (87,5 / 12,5)',lines:[{n:'Harina',f:0.875},{n:'Maicena',f:0.125}]},{n:'Más suave (85 / 15)',lines:[{n:'Harina',f:0.85},{n:'Maicena',f:0.15}]}]}];
const libF=id=>S.rpl.find(x=>x.id==id);
const libMat=l=>S.ins.find(z=>z.id==l.i)||S.ins.find(z=>norm(z.n)==norm(l.n));
function libSeedAdd(){let n=0;LIBS().forEach(s=>{if(S.rpl.some(x=>x.sd==s.sd))return;n++;
 S.rpl.push({id:uid(),sd:s.sd,n:s.n,on:s.on,al:s.al,st:s.st,src:s.src,nota:s.nota,vars:s.vars.map(v=>({id:uid(),n:v.n,lines:v.lines.map(l=>({n:l.n,f:l.f||0,rest:!!l.rest}))}))})});return n}
const _m14=migrate;migrate=function(){_m14();if(!S.rpl)S.rpl=[];if(!S.rplv){S.rplv=1;libSeedAdd()}
 S.rec.forEach(r=>{r.lg=r.lg||{};(r.it||[]).forEach(x=>{if(x.rg&&!r.lg[x.rg])delete x.rg});const alive=g=>(r.it||[]).some(z=>z.rg==g)||Object.keys(r.lg).some(k=>r.lg[k].par==g&&alive(k));Object.keys(r.lg).filter(g=>!alive(g)).forEach(g=>delete r.lg[g])})};
function libMatch(F,mid){const b=norm(nmI(mid));return F.o==mid||[F.on].concat(F.al||[]).some(s=>s&&norm(s)==b)}
const libFor=mid=>S.rpl.filter(F=>libMatch(F,mid));
function libLines(F,V,g){const sum=V.lines.filter(l=>!l.rest).reduce((a,l)=>a+num(l.f),0);
 return V.lines.map(l=>{const f=l.rest?Math.max(0,1-sum):num(l.f);return{n:l.n,i:l.i,f,g:Math.round(g*f*1000)/1000}})}
const libG=v=>f(v,v<1?2:1);
function libPrev(F,V,g){const L=libLines(F,V,g),tot=L.reduce((a,l)=>a+l.g,0);
 return L.map(l=>`<div class="ln"><span>${esc(cap(l.n||'(sin elegir)'))}${libMat(l)?'':' <small>(se creará)</small>'}<br><small>factor ${f(l.f,4)}</small></span><span>${libG(l.g)} g</span></div>`).join('')+`<div class="ln t"><span>Total</span><span>${f(tot,2)} g</span></div>`}

/* Ventana de reemplazo: tercera opción "Fórmulas" */
function modeBtns(){const k=rw.kind,b=(on,m,t)=>`<button class="x" style="width:100%;${on?ON:''}" onclick="rwMode('${m}')">${t}</button>`;
 return `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0">${b(k!='int'&&k!='lib','tec','Técnico')}${b(k=='int','int','Intensidad')}${b(k=='lib','lib','Fórmulas')}</div>`}
function libInit(){const x=rec(rw.id).it[rw.j],L=libFor(x.i),F=L[0]||S.rpl[0];rw.fid=F?F.id:'';rw.vid=F&&F.vars[0]?F.vars[0].id:''}
rwMode=function(m){const x=rec(rw.id).it[rw.j];
 if(m=='int'||m=='lib'){if(rw.kind!='int'&&rw.kind!='lib')rw.kind0=rw.kind;rw.kind=m;
  if(m=='int'){rw.ia=num((matI(x.i)||{}).int)||1;rw.ib=num((matI(rw.tg)||{}).int)||1}else libInit()}
 else rw.kind=(rw.kind0&&rw.kind0!='int'&&rw.kind0!='lib')?rw.kind0:repKind(nmI(x.i));
 repShow()};
const _rw3=repWin;
repWin=function(id,j){_rw3(id,j);const x=rec(id).it[j];
 if(rw.kind!='int'&&(libFor(x.i).length||x.rg)){if(rw.kind0==null)rw.kind0=rw.kind;rw.kind='lib';libInit();repShow()}};
const _rs3=repShow;repShow=function(){if(rw.kind=='lib')return libShow();_rs3()};
const _ra3=repApply;repApply=function(){if(rw.kind=='lib')return libApply();_ra3()};
const _ru=repUndo;
repUndo=function(){const r=rec(rw.id),x=r.it[rw.j];if(x&&x.rg){libUndo(r,x.rg);return}_ru()};
function libShow(){const r=rec(rw.id),x=r.it[rw.j],mine=libFor(x.i),others=S.rpl.filter(F=>!mine.includes(F));let F=libF(rw.fid);
 if(!F){libInit();F=libF(rw.fid)}
 const V=F?(F.vars.find(v=>v.id==rw.vid)||F.vars[0]):null,opt=a=>a.map(z=>`<option value="${z.id}" ${F&&z.id==F.id?'selected':''}>${esc(z.n)}</option>`).join('');
 const undo=x.rg,LG=undo&&r.lg&&r.lg[undo];
 popx(`<h2>Reemplazar «${esc(cap(nmI(x.i)))}»</h2>${modeBtns()}
 ${undo?`<p class="m">Este ingrediente viene de una fórmula${LG?': '+esc(LG.f):''}.</p><button onclick="repUndo()">Deshacer la fórmula</button>`:''}
 ${F&&V?`<label>Fórmula<select onchange="libPick(this.value)">${mine.length?`<optgroup label="Para este ingrediente">${opt(mine)}</optgroup>`:''}${others.length?`<optgroup label="Otras fórmulas">${opt(others)}</optgroup>`:''}</select></label>
 ${F.vars.length>1?`<b>Variante</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${F.vars.map(v=>`<button class="x" style="${v.id==V.id?ON:''}" onclick="libVar('${v.id}')">${esc(v.n)}</button>`).join('')}</div>`:''}
 <p class="m"><b>${LST[F.st]||''}</b>${F.src?'. '+esc(F.src):''}${F.nota?' '+esc(F.nota):''}</p>
 <div class="ln"><span>Antes</span><span>${esc(cap(nmI(x.i)))} ${libG(num(x.g))} g</span></div>
 ${libPrev(F,V,num(x.g))}`
 :'<p class="m">Todavía no hay fórmulas para este ingrediente. Crea la primera.</p>'}
 <div class="r2"><button class="pri" onclick="repApply()">Aplicar</button><button onclick="clp()">Cancelar</button></div>
 <div class="r2"><button onclick="libEdit('${F?F.id:''}','rep')" ${F?'':'disabled'}>Editar fórmula</button><button onclick="libNew('${esc(nmI(x.i))}','rep')">Nueva fórmula</button></div>`)}
function libPick(fid){rw.fid=fid;const F=libF(fid);rw.vid=F&&F.vars[0]?F.vars[0].id:'';libShow()}
function libVar(vid){rw.vid=vid;libShow()}
function libApply(){const r=rec(rw.id),j=rw.j,x=r.it[j],F=libF(rw.fid),V=F&&F.vars.find(v=>v.id==rw.vid);
 if(!F||!V){toast('Elige una fórmula');return}
 if(x.rp){toast('Primero deshaz el reemplazo anterior');return}
 const lines=libLines(F,V,num(x.g)).filter(l=>l.f>0&&l.n);if(!lines.length){toast('La fórmula no tiene líneas');return}
 const nuevos=[],mats=lines.map(l=>{let m=libMat(l);if(!m){m={id:uid(),n:cap(l.n),p:0,q:0,u:'g',cat:'mp',t:Date.now()};S.ins.push(m);nuevos.push(m.n)}return m});
 const gid=uid(),oldKey='i:'+x.u,rows=lines.map((l,k)=>({i:mats[k].id,g:l.g,rg:gid,u:uid()}));
 r.lg=r.lg||{};r.lg[gid]={orig:JSON.parse(JSON.stringify(x)),f:F.n,par:x.rg||null};
 r.it.splice(j,1,...rows);
 (r.gs||[]).forEach(G=>{const p=G.indexOf(oldKey);if(p>=0)G.splice(p,1,...rows.map(e=>'i:'+e.u))});
 save();clp();R();toast(nuevos.length?'Se crearon sin precio: '+nuevos.join(', ')+'. Ponles su precio en Materiales.':'Fórmula aplicada')}
function libUndo(r,gid){const L=r.lg&&r.lg[gid];if(!L){toast('No se encontró la fórmula');return}
 if(Object.keys(r.lg).some(g=>r.lg[g].par==gid)){toast('Primero deshaz los reemplazos de los ingredientes de esta fórmula');return}
 const idx=r.it.findIndex(z=>z.rg==gid),keys=r.it.filter(z=>z.rg==gid).map(z=>'i:'+z.u);
 r.it=r.it.filter(z=>z.rg!=gid);if(idx<0)r.it.push(L.orig);else r.it.splice(idx,0,L.orig);
 (r.gs||[]).forEach((G,k)=>{const p=G.findIndex(q=>keys.includes(q));if(p>=0){const n=G.filter(q=>!keys.includes(q));n.splice(p,0,'i:'+L.orig.u);r.gs[k]=n}});
 delete r.lg[gid];save();clp();R();toast('Fórmula deshecha')}

/* Editor de fórmulas */
let libFrom='cfg';
function libNew(name,from){const F={id:uid(),n:name?'Reemplazo de '+name:'Nueva fórmula',on:name||'',al:[],st:'prob',src:'',nota:'',vars:[{id:uid(),n:'Normal',lines:[{n:'',f:0,rest:false}]}]};
 S.rpl.push(F);save();libEdit(F.id,from||'cfg')}
function libBack(){if(libFrom=='rep'&&rw&&rw.id&&rec(rw.id)&&rw.kind=='lib'){libInit2();repShow()}else{clp();R()}}
function libInit2(){const F=libF(rw.fid);if(!F){libInit();return}if(!F.vars.some(v=>v.id==rw.vid))rw.vid=F.vars[0]?F.vars[0].id:''}
function libEdit(fid,from){const F=libF(fid);if(!F)return;if(from)libFrom=from;
 popx(`<h2>${esc(F.n)}</h2>
 <label>Nombre<input value="${esc(F.n)}" onchange="libSet('${fid}','n',this.value)"></label>
 <label>Ingrediente original<input list="dl-lib" value="${esc(F.on)}" onchange="libSet('${fid}','on',this.value)"></label>
 <label>También se aplica a (separados por coma)<input value="${esc((F.al||[]).join(', '))}" onchange="libSet('${fid}','al',this.value)"></label>
 <div class="r2"><label>Estado<select onchange="libSet('${fid}','st',this.value)">${Object.keys(LST).map(k=>`<option value="${k}" ${F.st==k?'selected':''}>${LST[k]}</option>`).join('')}</select></label><label>Fuente<input value="${esc(F.src||'')}" onchange="libSet('${fid}','src',this.value)"></label></div>
 <label>Nota<textarea style="min-height:60px" onchange="libSet('${fid}','nota',this.value)">${esc(F.nota||'')}</textarea></label>
 <datalist id="dl-lib">${S.ins.map(z=>`<option value="${esc(cap(z.n))}">`).join('')}</datalist>
 ${F.vars.map(V=>`<div class="card" style="box-shadow:none;margin:8px 0"><label>Variante<input value="${esc(V.n)}" onchange="libVSet('${fid}','${V.id}',this.value)"></label>
 ${V.lines.map((l,k)=>`<div style="display:grid;grid-template-columns:1fr 84px 44px 44px;gap:6px;align-items:end;margin-bottom:6px"><label style="margin:0">Se usa<input list="dl-lib" value="${esc(l.n)}" onchange="libLine('${fid}','${V.id}',${k},'n',this.value)"></label><label style="margin:0">Factor<input inputmode="decimal" ${l.rest?'disabled style="opacity:.5"':''} value="${l.rest?f(libLines(F,V,1)[k].f,4):l.f}" onchange="libLine('${fid}','${V.id}',${k},'f',this.value)"></label><button class="x" style="margin:0;min-height:46px;padding:0;${l.rest?ON:''}" title="Completar hasta 1" onclick="libLine('${fid}','${V.id}',${k},'rest',${!l.rest})">Resto</button><button class="x" style="margin:0;min-height:46px;padding:0" onclick="libLineDel('${fid}','${V.id}',${k})">✕</button></div>`).join('')}
 <button onclick="libLineAdd('${fid}','${V.id}')">Agregar línea</button>
 <p class="m">Por cada 100 g del original:</p>${libPrev(F,V,100)}
 <div class="r2"><button onclick="libVarDup('${fid}','${V.id}')">Duplicar variante</button>${F.vars.length>1?`<button onclick="libVarDel('${fid}','${V.id}')">Eliminar variante</button>`:'<span></span>'}</div></div>`).join('')}
 <button onclick="libVarAdd('${fid}')">Agregar variante</button>
 <p class="m">Factor = gramos del material por cada gramo del original. «Resto» completa hasta 1 (por ejemplo, el agua).</p>
 <div class="r2"><button class="pri" onclick="libBack()">Listo</button><button onclick="libDel('${fid}')">Eliminar fórmula</button></div>`)}
function libSet(fid,k,v){const F=libF(fid);if(k=='al')F.al=String(v).split(',').map(s=>s.trim()).filter(Boolean);else{F[k]=v;if(k=='on'){const m=S.ins.find(z=>norm(z.n)==norm(v));F.o=m?m.id:undefined}}save();libEdit(fid)}
function libVSet(fid,vid,v){libF(fid).vars.find(x=>x.id==vid).n=v;save();libEdit(fid)}
function libLine(fid,vid,k,c,v){const V=libF(fid).vars.find(x=>x.id==vid),l=V.lines[k];
 if(c=='n'){l.n=v;const m=S.ins.find(z=>norm(z.n)==norm(v));l.i=m?m.id:undefined}
 else if(c=='f')l.f=num(v);
 else if(c=='rest'){V.lines.forEach(z=>z.rest=false);l.rest=!!v}
 save();libEdit(fid)}
function libLineAdd(fid,vid){libF(fid).vars.find(x=>x.id==vid).lines.push({n:'',f:0,rest:false});save();libEdit(fid)}
function libLineDel(fid,vid,k){libF(fid).vars.find(x=>x.id==vid).lines.splice(k,1);save();libEdit(fid)}
function libVarAdd(fid){libF(fid).vars.push({id:uid(),n:'Nueva variante',lines:[{n:'',f:0,rest:false}]});save();libEdit(fid)}
function libVarDup(fid,vid){const F=libF(fid),V=F.vars.find(x=>x.id==vid);F.vars.push({id:uid(),n:V.n+' (copia)',lines:V.lines.map(l=>Object.assign({},l))});save();libEdit(fid)}
function libVarDel(fid,vid){const F=libF(fid);if(F.vars.length<2||!confirm('¿Eliminar esta variante?'))return;F.vars=F.vars.filter(x=>x.id!=vid);save();libEdit(fid)}
function libDel(fid){if(!confirm('¿Eliminar esta fórmula?'))return;S.rpl=S.rpl.filter(x=>x.id!=fid);save();libBackAfterDel()}
function libBackAfterDel(){if(libFrom=='rep'&&rw&&rw.id&&rec(rw.id)){libInit();repShow()}else{clp();R()}}

/* Ajustes y Excel */
function libCard(){return `<div class="card"><h2>Biblioteca de reemplazos</h2><p class="m">Fórmulas para cambiar un ingrediente por otro u otros, con factores en gramos por gramo del original. Cada fórmula tiene variantes que tú nombras (suave, normal, intenso...). Todo se puede editar, y se usan desde el botón de reemplazo de cada ingrediente.</p>
 ${S.rpl.map(F=>`<div class="ln"><span><b>${esc(F.n)}</b><br><small>Original: ${esc(F.on||'sin elegir')}. ${F.vars.length} variante${F.vars.length==1?'':'s'}. ${LST[F.st]||''}</small></span><button class="x" onclick="libEdit('${F.id}','cfg')">Editar</button></div>`).join('')||'<p class="m">No hay fórmulas.</p>'}
 <button class="pri" onclick="libNew('','cfg')">Nueva fórmula</button><button onclick="libSeedBtn()">Restaurar fórmulas de ejemplo</button></div>`}
function libSeedBtn(){const n=libSeedAdd();save();R();toast(n?'Se agregaron '+n+' fórmulas de ejemplo':'Ya tienes todas las fórmulas de ejemplo')}
const _cv9=cfgV;cfgV=function(){return _cv9().replace('<div class="card"><h2>Alertas</h2>',()=>libCard()+'<div class="card"><h2>Alertas</h2>')};T.cfg[1]=cfgV;
const _xs8=xlsxSheets;
xlsxSheets=function(){const sh=_xs8(),rows=[['Fórmula','Ingrediente original','Variante','Material','Factor (g por g)','Completa hasta 1','Estado','Fuente','Nota']];
 S.rpl.forEach(F=>F.vars.forEach(V=>libLines(F,V,1).forEach((l,k)=>rows.push([F.n,F.on,V.n,l.n,Math.round(l.f*10000)/10000,V.lines[k].rest?'Sí':'',LST[F.st]||'',F.src||'',F.nota||'']))));
 sh.push({name:'Reemplazos',rows});return sh};
R();
