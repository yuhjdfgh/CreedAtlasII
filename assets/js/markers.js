function show(p){
 current=p;let note=p.g===8;
 $('title').textContent=cities[m]+' · '+(note?'Своя метка':label(p));
 $('info').textContent=note?'':p.desc||(p.g===7?'Включи орлиное зрение возле символа.':'');
 const photo=!note&&(p.g===0||p.g===7);
 if(!note){
  const tip=['Сложи перья в шкатулку Марии на вилле.','Ищи фигурку на стене с помощью орлиного зрения. Верни её на постамент у виллы.','Обыщи охраняемую комнату и отнеси страницу Леонардо.','Заберись на выступ и синхронизируйся.','Пройди гробницу и забери печать из саркофага.','Доступ зависит от издания игры.','Дополнительное сокровище. В некоторых местах стоят два сундука рядом.','Включи орлиное зрение и реши головоломку.'];
  $('info').textContent=[p.desc,tip[p.g]].filter(Boolean).join(' ');
  if(!photo){
   const map=$('detailMap');map.style.backgroundImage='url('+asset('map'+m)+')';map.style.backgroundPosition='calc(50% - '+p.x*3+'px) calc(50% - '+p.y*3+'px)';map.style.setProperty('--tone',colors[p.g]);
  }
 }
 $('detailMap').hidden=photo||note;
 $('photo').hidden=!photo;$('myfields').hidden=!note;$('next').hidden=note;$('prev').hidden=note&&!notes.includes(p);
 $('prev').textContent=note?'Удалить':'←';$('mark').textContent=note?'Сохранить':done.has(p.id)?'Вернуть в список':'Отметить';
 if(note){$('note').value=p.text;$('desc').value=p.desc||'';$('icon').value=p.icon||'◆';$('tone').value=p.tone||'#76ecc7'}else if(photo)$('photo').src=asset(p.file);
 $('solve').hidden=p.g!==7;
 if(p.g===7){
  $('solve').textContent=solved.has(p.id)?'★ Решено · отменить решение':'Отметить загадку решённой';
  $('info').textContent=(solved.has(p.id)?'Загадка решена':done.has(p.id)?'Найден · загадка не решена':'Глиф не найден')+' — '+p.desc;
  $('mark').textContent=done.has(p.id)?'Снять отметку':'Отметить найденным'
 }
 if(!card.open)card.showModal()
}
function step(n){let a=here().filter(p=>p.g===current.g);show(a[(a.indexOf(current)+n+a.length)%a.length])}
$('next').onclick=()=>step(1);$('prev').onclick=()=>{if(current.g!==8)return step(-1);if(!confirm('Удалить эту метку?'))return;notes=notes.filter(p=>p!==current);save();card.close()};
$('mark').onclick=()=>{if(current.g===8){current.desc=$('desc').value;current.tone=$('tone').value;current.icon=$('icon').value;$('mine').checked=true;current.text=$('note').value.trim()||'Метка';if(!notes.includes(current))notes.push(current);save()}else toggle(current);card.close()};
$('close').onclick=()=>card.close();card.onclick=e=>{if(e.target===card)card.close()};
$('add').onclick=()=>{mode(!adding);menu(false)};
$('reset').onclick=()=>{if(confirm('Сбросить прогресс во всех локациях? Свои метки останутся.')){done.clear();solved.clear();backup=null;$('status').textContent='';save()}};
for(let id of [...options,'markerSize'])$(id).onchange=()=>{persist();pins()};
$('fit').onclick=fit;$('plus').onclick=()=>zoom(1.4);$('minus').onclick=()=>zoom(1/1.4);
view.onwheel=e=>{e.preventDefault();let r=view.getBoundingClientRect();zoom(Math.exp(-Math.sign(e.deltaY)*.22),e.clientX-r.left,e.clientY-r.top)};
view.onpointerdown=e=>{if(e.target.closest('#context,.zoom,#drawer'))return;$('context').hidden=true;if(e.button)return;blocked=false;let p=e.target.point;drag={moving:p?.g===8&&!adding?p:null,ox:p?.x,oy:p?.y,id:e.pointerId,x:e.clientX,y:e.clientY,X,Y};e.target.setPointerCapture(e.pointerId)};
view.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5)blocked=true;if(blocked){if(drag.moving){drag.moving.x=Math.max(0,Math.min(sizes[m][0],drag.ox+dx/(base*z)));drag.moving.y=Math.max(0,Math.min(sizes[m][1],drag.oy+dy/(base*z)))}else{X=drag.X+dx;Y=drag.Y+dy}place()}};
view.onpointercancel=()=>{if(drag?.moving){drag.moving.x=drag.ox;drag.moving.y=drag.oy;place()}drag=null};
view.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;if(drag.moving&&blocked)persist();drag=null;if(adding&&!blocked){let r=view.getBoundingClientRect(),x=(e.clientX-r.left-X)/base/z,y=(e.clientY-r.top-Y)/base/z;if(x>=0&&y>=0&&x<=sizes[m][0]&&y<=sizes[m][1]){blocked=true;mode(false);show({m,g:8,x,y,text:''})}}};
window.onkeydown=e=>{if(e.key==='Escape'){mode(false);$('context').hidden=true};if(card.open&&current.g!==8){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}};
window.onresize=fit;

$('solve').onclick=()=>{
 if(current.g!==7)return;
 done.add(current.id);
 if(solved.has(current.id))solved.delete(current.id);else solved.add(current.id);
 save();show(current)
};
