const here=()=>points.filter(p=>p.m===m),count=list=>list.filter(p=>done.has(p.id)).length,ratio=list=>count(list)+' / '+list.length;
function toggle(p){if(done.has(p.id))done.delete(p.id);else done.add(p.id);save()}
function refresh(){
 $('undo').hidden=backup===null;
 let a=here(),t=count(points.filter(p=>p.g===7)),open=[...$('groups').querySelectorAll('details[open]')].map(e=>e.id);
 $('percent').textContent=Math.floor(100*done.size/points.length)+'%';$('total').textContent=done.size+' / '+points.length;$('world').max=points.length;$('world').value=done.size;$('flags').textContent='Перья '+(done.size-t)+'/'+points.filter(p=>p.g!==7).length;$('enemies').textContent='Глифы '+t+'/'+points.filter(p=>p.g===7).length;
 $('city').textContent=cities[m];$('score').textContent=ratio(a);$('local').max=a.length;$('local').value=count(a);$('left').textContent=count(a)===a.length?'Всё собрано':'Осталось '+(a.length-count(a))+' из '+a.length;
 $('groups').innerHTML=types.map((name,g)=>{let b=a.filter(p=>p.g===g);return b.length?'<details id="g'+g+'" '+(open.includes('g'+g)?'open':'')+'><summary><i style="color:'+colors[g]+'">'+(g===7?'■':'●')+'</i><span>'+name+'</span><b>'+ratio(b)+'</b></summary><div class="cells">'+b.map(p=>'<button data-id="'+p.id+'" aria-pressed="'+done.has(p.id)+'" class="'+(done.has(p.id)?'checked':'')+'">'+(done.has(p.id)?'✓ ':'')+p.n+'</button>').join('')+'</div></details>':''}).join('');
 $('remaining').replaceChildren();
 for(const enemy of [false,true]){
 let rest=a.filter(p=>(p.g===7)===enemy&&!done.has(p.id));
 if(rest.length>3||!count(a.filter(p=>(p.g===7)===enemy)))continue;
 for(let p of rest){let button=document.createElement('button');button.textContent=label(p)+' ↗';button.onclick=()=>{menu(false);mode(false);$(enemy?'showT':'showF').checked=true;persist();pins();z=3;X=view.clientWidth/2-p.x*base*z;Y=view.clientHeight/2-p.y*base*z;place();show(p)};$('remaining').append(button)}
 }
 pins()
}
$('groups').onclick=e=>{if(e.target.dataset.id!=null)toggle(points[e.target.dataset.id])};
