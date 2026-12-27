$('erase').onclick=()=>{if(notes.length&&confirm('Удалить все личные метки? Игровые отметки сохранятся.')){notes=[];save()}};
$('hideSide').onclick=()=>menu(false);
$('drawer').onclick=()=>{if(matchMedia('(max-width:740px)').matches){$('layout').classList.remove('wide');menu(true)}else $('layout').classList.toggle('wide');fit()};
view.oncontextmenu=e=>{
 e.preventDefault();if(e.target.closest('button'))return;
 let r=view.getBoundingClientRect(),u=e.clientX-r.left,v=e.clientY-r.top,x=(u-X)/(base*z),y=(v-Y)/(base*z);
 if(x<0||y<0||x>sizes[m][0]||y>sizes[m][1])return;
 let box=$('context');box.hidden=false;box.style.left=Math.max(0,Math.min(u,r.width-225))+'px';box.style.top=Math.max(0,Math.min(v,r.height-55))+'px';box.onclick=()=>{box.hidden=true;mode(false);show({m,g:8,x,y,text:''})}
};
function search(){
 let q=$('search').value.trim().toLowerCase(),list=$('results');list.replaceChildren();if(!q)return;
 const words=q.replace(/№/g,' ').replace(/ё/g,'е').trim().split(/\s+/);
 for(let p of [...points,...notes]){
 const custom=p.g===8;
 const text=cities[p.m]+' · '+(custom?p.text:label(p)+(p.desc?' · '+p.desc:''));
 const hay=(text+' '+(p.desc||'')+' '+(custom?'':types[p.g])+' '+['Florence','Вилла','Сан-Джиминьяно','Форли','Venezia'][p.m]).toLowerCase().replace(/ё/g,'е');
 if(!words.every(w=>/^\d+$/.test(w)?p.n===Number(w):hay.includes(w)))continue;
 let b=document.createElement('button');b.textContent=(done.has(p.id)?'✓ ':'')+text;
 b.onclick=()=>{select(p.m);$(custom?'mine':p.g===7?'showT':'showF').checked=true;if(done.has(p.id))$('hide').checked=false;z=4;X=view.clientWidth/2-p.x*base*z;Y=view.clientHeight/2-p.y*base*z;pins();persist();show(p)};
 list.append(b)
 }
 if(!list.children.length)list.textContent='Ничего не найдено'
}
$('search').oninput=search;
select(m);
$('quickSave').onclick=()=>$('jsonFile').click();
$('quickData').onclick=()=>$('exportJson').click();
