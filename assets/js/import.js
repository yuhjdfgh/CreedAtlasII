function changes(){
 const added=[...staged].filter(i=>!done.has(i)).length,removed=!imported?0:[...done].filter(i=>!staged.has(i)).length;
 $('diff').textContent='Добавится отметок — '+added+' · Снимется — '+removed+(imported?' · Личных меток в копии — '+imported.notes.length:'');
 $('applyGame').textContent='Применить · '+(done.size+added-removed)+'/'+points.length
}
$('merge').onchange=changes;
$('importJson').onclick=()=>$('jsonFile').click();
$('exportJson').onclick=()=>{
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([snapshot()],{type:'application/json'}));
 link.href=url;link.download=game.id+'-map-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
};
let busy=false;
function notifyUser(msg){$('status').textContent=msg;$('status').scrollIntoView({block:'nearest'})}
async function loadFile(f){
 if(!f||busy||card.open||$('preview').open)return;
 busy=true;staged=imported=null;menu(true);$('layout').classList.remove('wide');notifyUser('Проверяю файл…');
 try{
 let report;
 if(/\.save$/i.test(f.name)){
 if(f.size>16777216)throw Error('Слишком большой файл.');
 report=readAC2(await f.arrayBuffer(),points);staged=report.ids;
 }else if(/\.json$/i.test(f.name)){
 imported=transfer.decode(await f.text());staged=imported.ids
 }else{
 throw Error('Выбери слот AC II (.save) или копию карты (.json).');
 }
 $('previewTitle').textContent=imported?'Восстановить карту?':'Прогресс в игре';
 $('source').textContent=f.name;
 $('counts').innerHTML=types.map((name,g)=>{
 const list=points.filter(p=>p.g===g),supported=imported||list.some(p=>p.token);
 return '<tr><td>'+name+'</td><td>'+(supported?list.filter(p=>staged.has(p.id)).length:'вручную')+'</td><td>'+list.length+'</td></tr>'
 }).join('');
 $('merge').checked=true;$('merge').parentElement.hidden=true;
 $('explain').textContent=report?'Импорт добавляет только распознанные находки. Ручные отметки останутся. Решено загадок — '+report.solved+'/20.'+(report.unknown?' Не удалось сопоставить глифов — '+report.unknown:''):'Копия заменит прогресс, настройки и личные метки. Последний импорт можно отменить.';
 changes();$('status').textContent='';$('preview').showModal()
 }catch(err){staged=imported=null;notifyUser((err instanceof RangeError?'Не удалось прочитать файл.':err.message)+' Прогресс не изменён.')}
 finally{busy=false}
}
for(const id of ['jsonFile'])$(id).onchange=e=>{const f=e.target.files[0];e.target.value='';return loadFile(f)};
window.ondragover=e=>{e.preventDefault();if(Array.from(e.dataTransfer.types).includes('Files'))$('drop').hidden=false};
window.ondragleave=e=>{if(!e.relatedTarget)$('drop').hidden=true};
window.ondrop=e=>{e.preventDefault();$('drop').hidden=true;if(e.dataTransfer.files.length===1)loadFile(e.dataTransfer.files[0]);else notifyUser('Перетащи один файл.')};
$('cancelGame').onclick=()=>$('preview').close();
$('preview').onclose=()=>{staged=imported=null};
$('applyGame').onclick=()=>{
 if(!staged)return;
 const before=snapshot();
 if(imported)restore(imported);else {done=new Set([...done,...staged]);for(const id of staged)$(layers[points[id].g]).checked=true};
 backup=before;$('preview').close();$('search').value='';select(m);save();notifyUser('Готово. Отмечено '+done.size+' из '+points.length+'.')
};
$('undo').onclick=()=>{
 if(!backup||!confirm('Вернуть прогресс, настройки и метки до импорта? Более поздние изменения будут отменены.'))return;
 restore(transfer.decode(backup));backup=null;select(m);save();notifyUser('Восстановлена карта до импорта.')
};
