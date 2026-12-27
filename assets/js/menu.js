const here=()=>points.filter(p=>p.m===m),count=list=>list.filter(p=>done.has(p.id)).length,ratio=list=>count(list)+' / '+list.length;
function toggle(p){if(done.has(p.id)){done.delete(p.id);solved.delete(p.id)}else done.add(p.id);save()}
function refresh(){
 $('undo').hidden=backup===null;
 let a=here(),t=count(points.filter(p=>p.g===7)),open=[...$('groups').querySelectorAll('details[open]')].map(e=>e.id);
 $('percent').textContent=Math.floor(100*done.size/points.length)+'%';$('total').textContent=done.size+' / '+points.length;$('world').max=points.length;$('world').value=done.size;$('flags').textContent='Перья '+ratio(points.filter(p=>p.g===0));$('enemies').textContent='Глифы '+t+'/20';
 const pending=points.filter(p=>p.g===7&&done.has(p.id)&&!solved.has(p.id));
 $('glyphProgress').innerHTML='<div class="row"><b>Решено загадок</b><strong>'+solved.size+' / 20</strong></div>'+pending.map(p=>'<button data-glyph="'+p.id+'">? '+cities[p.m]+' · '+label(p)+' ↗</button>').join('');
 $('totalsList').innerHTML=types.map((v,g)=>'<div class="row"><span style="color:'+colors[g]+'">'+categoryIcon(g)+v+'</span><b>'+ratio(points.filter(p=>p.g===g))+'</b></div>').join('');
 $('city').textContent=cities[m];$('score').textContent=ratio(a);$('local').max=a.length;$('local').value=count(a);$('left').textContent=count(a)===a.length?'Всё собрано':'Осталось '+(a.length-count(a))+' из '+a.length;
 $('groups').innerHTML=types.map((name,g)=>{let b=a.filter(p=>p.g===g);return b.length?'<details id="g'+g+'" '+(open.includes('g'+g)?'open':'')+'><summary><i style="color:'+colors[g]+'">'+categoryIcon(g)+'</i><span>'+name+'</span><b>'+ratio(b)+'</b></summary><div class="cells">'+b.map(p=>'<button data-id="'+p.id+'" aria-pressed="'+done.has(p.id)+'" class="'+(done.has(p.id)?'checked':'')+'">'+(solved.has(p.id)?'★ ':done.has(p.id)?'✓ ':'')+p.n+'</button>').join('')+'</div></details>':''}).join('');
 $('remaining').replaceChildren();
 for(const g of types.keys()){
 let rest=a.filter(p=>p.g===g&&!done.has(p.id));
 if(rest.length>3||!count(a.filter(p=>p.g===g)))continue;
 for(let p of rest){let button=document.createElement('button');button.textContent=label(p)+' ↗';button.onclick=()=>{menu(false);mode(false);$(layers[g]).checked=true;persist();pins();z=3;X=view.clientWidth/2-p.x*base*z;Y=view.clientHeight/2-p.y*base*z;place();show(p)};$('remaining').append(button)}
 }
 pins()
}
$('groups').onclick=e=>{if(e.target.dataset.id!=null)toggle(points[e.target.dataset.id])};

$('glyphProgress').onclick=e=>{
 if(e.target.dataset.glyph==null)return;
 const p=points[Number(e.target.dataset.glyph)];
 $('showT').checked=true;select(p.m);z=4;
 X=view.clientWidth/2-p.x*base*z;Y=view.clientHeight/2-p.y*base*z;place();show(p)
};

for(const el of document.querySelectorAll?.('.filter-icon')||[]) {const g=Number(el.dataset.category);el.innerHTML=categoryIcon(g);el.style.color=colors[g]}
