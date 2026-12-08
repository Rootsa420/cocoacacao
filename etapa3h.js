/* CocoaCacao etapa 3H: suma acumulada al tocar el peso de un ingrediente agrupado y pestaña Equipos con buscador, capacidad, foto y ficha */
Object.assign(CHK,{etapa3h:()=>typeof accTap});
const st13=document.createElement('style');
st13.textContent='.grp .ln.q:not(.sm)>span:last-child{cursor:pointer;border-bottom:1px dotted var(--mut)}#accb{position:fixed;z-index:40;background:var(--ink);color:var(--bg);padding:6px 10px;border-radius:10px;font-size:13px;line-height:1.25;box-shadow:0 2px 8px rgba(0,0,0,.4);max-width:240px;pointer-events:none}#accb small{display:block;opacity:.75;font-size:11px}.eql{cursor:pointer}';
document.head.appendChild(st13);

/* 1. Suma acumulada en los grupos: toca el peso de un ingrediente */
const pnum=s=>parseFloat(String(s).replace(/[^\d,.-]/g,'').replace(/\./g,'').replace(',','.'))||0;
let accT=null;
function accHide(){const b=$('#accb');if(b)b.remove();clearTimeout(accT)}
function accShow(l1,l2,ev){accHide();const b=document.createElement('div');b.id='accb';
 b.innerHTML=l1+'<small>'+esc(l2)+'</small>';document.body.appendChild(b);
 const x=Math.max(8,Math.min((ev.clientX||0)-70,(window.innerWidth||360)-250)),y=(ev.clientY||0)>90?(ev.clientY||0)-62:(ev.clientY||0)+26;
 b.style.left=x+'px';b.style.top=y+'px';accT=setTimeout(accHide,4500)}
function accTap(span,ev){const row=span.parentNode,grp=row&&row.parentNode;if(!grp||!/\bgrp\b/.test(grp.className))return false;
 const rows=[...grp.children].filter(x=>/\bq\b/.test(x.className)&&!/\bsm\b/.test(x.className)),k=rows.indexOf(row);if(k<0)return false;
 if(k==rows.length-1){accHide();return true}
 let s=0;const nm=[];
 for(let i=0;i<=k;i++){s+=pnum(rows[i].lastElementChild.textContent);nm.push(rows[i].firstElementChild.textContent.replace(/^[★↳\s]+/,'').replace(/\s*\(utensilio\)/,''))}
 accShow('Balanza: '+f(s,1)+' g',nm.join(' + '),ev);return true}
document.addEventListener('click',e=>{const t=e.target;
 if(t&&t.matches&&t.matches('.grp .ln.q:not(.sm)>span:last-child')){accTap(t,e);return}
 accHide();
 const q=t&&t.closest?t.closest('[data-eq]'):null;if(q)eqInfo(q.dataset.eq)});

/* 2. Pestaña Equipos */
let eqImg='';
const eqPrev=()=>eqImg?`<img class="pv" style="margin:0;aspect-ratio:1/1;object-fit:cover" src="${eqImg}" alt="">`:'<p class="m">Sin foto</p>';
const tpO=v=>`<option value="equipo" ${v=='equipo'?'selected':''}>Equipo</option><option value="utensilio" ${v=='utensilio'?'selected':''}>Utensilio</option>`;
function eqCard(e){const u=e.t=='utensilio',dis=u?'disabled style="opacity:.45"':'';
 return `<div class="card"><div class="rw"><b class="eql" data-eq="${e.id}" style="text-decoration:underline dotted">${esc(cap(e.n))}</b><span>${u?'':FIRE(num(e.gh)>0)+BOLT(num(e.w)>0)}</span><button class="x" onclick="del('eq','${e.id}')">Borrar</button></div>
 ${e.f?`<img class="pv" src="${e.f}" alt="">`:''}
 <div class="r2"><label class="btn" style="margin:8px 0 0">${e.f?'Cambiar foto':'Tomar foto'}<input type="file" accept="image/*" capture="environment" hidden onchange="foto('${e.id}',this.files[0])"></label>${e.f?`<button style="margin:8px 0 0" onclick="delFoto('${e.id}')">Quitar foto</button>`:'<span></span>'}</div>
 <div class="r2"><label>Tipo<select onchange="updE('${e.id}','t',this.value,1)">${tpO(e.t)}</select></label><label>Capacidad o medida<input value="${esc(e.cp||'')}" onchange="updE('${e.id}','cp',this.value,1)"></label></div>
 <div class="r2"><label>Peso vacío (g)<input inputmode="decimal" value="${e.p||0}" onchange="updE('${e.id}','p',this.value)"></label><label>Potencia (W)<input inputmode="decimal" ${dis} value="${e.w||0}" onchange="updE('${e.id}','w',this.value)"></label></div>
 <div class="r2"><label>Gas (g/h)<input inputmode="decimal" ${dis} value="${e.gh||0}" onchange="updE('${e.id}','gh',this.value)"></label><span></span></div>
 <label>Lectura de la balanza con el ${u?'utensilio':'equipo'} (g)<input inputmode="decimal" oninput="this.parentNode.nextElementSibling.firstElementChild.textContent=f(Math.max(0,num(this.value)-${num(e.p)}),1)+' g'"></label>
 <p class="m">Peso neto del contenido: <b>0 g</b></p></div>`}
function eqList(nq,cq){const a=norm(nq),c=norm(cq),L=S.eq.filter(e=>(!a||norm(e.n).includes(a))&&(!c||norm(e.cp||'').includes(c)||norm(e.n).includes(c))).sort((x,y)=>cap(x.n).localeCompare(cap(y.n),'es'));
 return L.map(eqCard).join('')||'<p class="m">Sin coincidencias.</p>'}
function eqFilt(){const l=$('#eql');if(l)l.innerHTML=eqList($('#en')?$('#en').value:'',$('#ec')?$('#ec').value:'')}
function eqType(v){const u=v=='utensilio';['#ew','#eg'].forEach(s=>{const e=$(s);if(!e)return;e.disabled=u;if(u)e.value='';e.style.opacity=u?'.45':'1'})}
function eqNewPhoto(file){if(file)shrink(file,d=>{eqImg=d;const e=$('#eqp');if(e)e.innerHTML=eqPrev();toast('Foto lista: toca Guardar')})}
function delFoto(id){delete eq(id).f;save();R()}
eqV=function(){
 return `<div class="card"><h2>Nuevo equipo o utensilio</h2>
 <label>Nombre (al escribir se filtra la lista)<input id="en" placeholder="Batidora de pedestal" oninput="eqFilt()" autocomplete="off"></label>
 <div class="r2"><label>Tipo<select id="et" onchange="eqType(this.value)">${tpO('equipo')}</select></label><label>Capacidad o medida<input id="ec" placeholder="5 kg, 2 L, 50x24 cm" oninput="eqFilt()" autocomplete="off"></label></div>
 <div class="r2"><label>Peso vacío (g)<input id="ep" inputmode="decimal"></label><label>Potencia eléctrica (W)<input id="ew" inputmode="decimal"></label></div>
 <div class="r2"><label>Consumo de gas (g/h)<input id="eg" inputmode="decimal"></label><div id="eqp">${eqPrev()}</div></div>
 <label class="btn">Tomar foto<input type="file" accept="image/*" capture="environment" hidden onchange="eqNewPhoto(this.files[0])"></label>
 <button class="pri" onclick="addE()">Guardar</button>
 <p class="m">Al escribir el nombre o la medida solo se muestran las coincidencias. Si es utensilio no usa electricidad ni gas.</p></div><div id="eql">${eqList('','')}</div>`};
T.eq[1]=eqV;
addE=function(){const n=cap($('#en').value);if(!n){toast('Falta el nombre');return}
 if(S.eq.some(x=>norm(x.n)==norm(n))){toast('Ya existe «'+n+'»: está en la lista de abajo para editarlo');eqFilt();return}
 const t=$('#et').value,u=t=='utensilio';
 S.eq.push({id:uid(),n,t,cp:$('#ec').value.trim(),w:u?0:num($('#ew').value),p:num($('#ep').value),gh:u?0:num($('#eg').value),f:eqImg||undefined});
 eqImg='';save();R();toast('Guardado')};
const _ue=updE;
updE=function(id,k,v,txt){if(k=='t'&&v=='utensilio'){const e=eq(id);e.w=0;e.gh=0}_ue(id,k,v,txt)};

/* 3. Ficha del equipo o utensilio al tocar su nombre */
function eqInfo(id){const e=S.eq.find(x=>x.id==id);if(!e)return;const u=e.t=='utensilio';
 popx(`<h2>${esc(cap(e.n))}</h2>${e.f?`<img class="pv" src="${e.f}" alt="" style="margin:0 0 8px">`:'<p class="m">Sin foto</p>'}
 <div class="ln"><span>Tipo</span><span>${u?'Utensilio':'Equipo'}</span></div>
 <div class="ln"><span>Capacidad o medida</span><span>${esc(e.cp||'sin anotar')}</span></div>
 <div class="ln"><span>Peso vacío</span><span>${f(e.p,1)} g</span></div>
 ${u?'':`<div class="ln"><span>Potencia eléctrica</span><span>${f(e.w,0)} W</span></div><div class="ln"><span>Consumo de gas</span><span>${f(e.gh,0)} g/h</span></div>`}
 <label style="margin-top:8px">Lectura de la balanza con el ${u?'utensilio':'equipo'} (g)<input inputmode="decimal" oninput="document.getElementById('eqnet').textContent=f(Math.max(0,num(this.value)-${num(e.p)}),1)+' g'"></label>
 <p class="m">Peso neto del contenido: <b id="eqnet">0 g</b></p>
 <div class="r2"><button class="pri" onclick="eqEdit('${id}')">Editar datos</button><button onclick="clp()">Cerrar</button></div>`)}
function eqRead(id){const e=S.eq.find(x=>x.id==id),g=s=>{const el=$(s);return el?el.value:''};if(!e||!$('#ee-n'))return e;
 const n=cap(g('#ee-n'));if(n)e.n=n;e.t=g('#ee-t')||e.t;e.cp=g('#ee-c').trim();e.p=num(g('#ee-p'));
 if(e.t=='utensilio'){e.w=0;e.gh=0}else{e.w=num(g('#ee-w'));e.gh=num(g('#ee-g'))}return e}
function eqEdit(id){const e=S.eq.find(x=>x.id==id);if(!e)return;const u=e.t=='utensilio',dis=u?'disabled style="opacity:.45"':'';
 popx(`<h2>Editar «${esc(cap(e.n))}»</h2>${e.f?`<img class="pv" src="${e.f}" alt="" style="margin:0 0 8px">`:''}
 <div class="r3" style="margin-bottom:8px"><label class="btn x" style="margin:0">Cámara<input type="file" accept="image/*" capture="environment" hidden onchange="eqEditPhoto('${id}',this.files[0])"></label><label class="btn x" style="margin:0">Galería<input type="file" accept="image/*" hidden onchange="eqEditPhoto('${id}',this.files[0])"></label>${e.f?`<button class="x" style="width:100%;margin:0" onclick="eqRead('${id}');delete eq('${id}').f;save();eqEdit('${id}')">Quitar foto</button>`:'<span></span>'}</div>
 <label>Nombre<input id="ee-n" value="${esc(e.n)}"></label>
 <div class="r2"><label>Tipo<select id="ee-t" onchange="eqRead('${id}');save();eqEdit('${id}')">${tpO(e.t)}</select></label><label>Capacidad o medida<input id="ee-c" value="${esc(e.cp||'')}"></label></div>
 <div class="r2"><label>Peso vacío (g)<input id="ee-p" inputmode="decimal" value="${e.p||0}"></label><label>Potencia (W)<input id="ee-w" inputmode="decimal" ${dis} value="${e.w||0}"></label></div>
 <div class="r2"><label>Gas (g/h)<input id="ee-g" inputmode="decimal" ${dis} value="${e.gh||0}"></label><span></span></div>
 <div class="r2"><button class="pri" onclick="eqRead('${id}');save();R();eqInfo('${id}');toast('Datos guardados')">Guardar cambios</button><button onclick="eqInfo('${id}')">Volver</button></div>`)}
function eqEditPhoto(id,file){if(!file)return;eqRead(id);shrink(file,d=>{eq(id).f=d;save();eqEdit(id)})}

/* Nombres de utensilios y equipos tocables en las recetas */
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function linkEq(h){[...S.eq].sort((a,b)=>b.n.length-a.n.length).forEach(e=>{
 [esc(e.n),esc(cap(e.n))].filter((v,i,a)=>a.indexOf(v)==i).forEach(v=>{
  h=h.replace(new RegExp('<span>((?:★ |↳ )?)'+reEsc(v)+'((?: \\(utensilio\\))?)</span>','g'),(m,a,b)=>`<span class="eql" data-eq="${e.id}">${a}<u style="text-decoration:underline dotted">${v}</u>${b}</span>`)})});return h}
const _q4=qtyH;qtyH=function(r){return linkEq(_q4(r))};
const _eh5=editH;editH=function(r){return linkEq(_eh5(r))};
const _xs3=xlsxSheets;
xlsxSheets=function(){const sh=_xs3(),q=sh[6].rows;q[0].push('Capacidad o medida');S.eq.forEach((e,k)=>{if(q[k+1])q[k+1].push(e.cp||'')});return sh};
R();
