let backup=null,staged=null,imported=null;
let solved=new Set(),done=new Set(),notes=[],m=0,z=1,X=0,Y=0,base=1,adding=false,current,drag,blocked=false;
function warning(){$('warn').textContent='Браузер не смог сохранить прогресс. Изменения действуют до закрытия страницы.'}
function createTransfer(game, points) {
 const byId=new Map(points.map(p=>[p.file,p.id]));
 if(byId.size!==points.length)throw Error('Повторяются ключи точек');
 function validateNotes(arr){
  if(!Array.isArray(arr))throw Error('Нет списка личных меток.');
  return arr.map(p=>{
   if(!p||!Number.isInteger(p.m)||!game.sizes[p.m]||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.y<0||p.x>game.sizes[p.m][0]||p.y>game.sizes[p.m][1]||typeof p.text!=='string')throw Error('Недопустимая личная метка.');
   return {g:8,m:p.m,x:p.x,y:p.y,text:p.text,desc:typeof p.desc==='string'?p.desc:'',icon:['◆','★','⚑','!','?'].includes(p.icon)?p.icon:'◆',tone:['#76ecc7','#ff907d','#ffda8b','#98d5ff','#b9acff'].includes(p.tone)?p.tone:'#76ecc7'}
  })
 }
 function encode(ids,marks,settings,answers=new Set()){
  return JSON.stringify({format:'ac-atlas',version:2,atlas:2,solved:[...answers].map(id=>points[id].file),game:game.id,settings,created:new Date().toISOString(),found:[...ids].map(id=>points[id].file),notes:validateNotes(marks)},null,2)
 }
 function decode(input){
  let obj;
  try{obj=JSON.parse(input.replace(/^\uFEFF/,''))}catch{throw Error('Не удалось прочитать JSON.')}
  if(!obj||obj.format!=='ac-atlas'||obj.version!==2)throw Error('Выбери JSON, созданный кнопкой «Экспорт» в этой версии карты.');
  if(obj.game!==game.id)throw Error('Резервная копия относится к другой игре.');
  if(!Array.isArray(obj.found)||obj.found.some(k=>!byId.has(k))||new Set(obj.found).size!==obj.found.length)throw Error('Есть неизвестные или повторяющиеся точки.');
  const answers=obj.solved===undefined?[]:obj.solved;
  if(!Array.isArray(answers)||answers.some(k=>!obj.found.includes(k)||points[byId.get(k)].g!==7)||new Set(answers).size!==answers.length)throw Error('Повреждены отметки загадок.');
  const settings=obj.settings;
  if(settings&&typeof settings==='object')for(const k of layers.slice(1,7))if(!(k in settings))settings[k]=k!=='chests';
  if(!settings||!Number.isInteger(settings.city)||!game.sizes[settings.city]||!['0.8','1','1.3'].includes(settings.markerSize)||!options.every(k=>typeof settings[k]==='boolean'))throw Error('Повреждены настройки карты.');
  const marks=validateNotes(obj.notes);
  if(!obj.atlas)for(const p of marks){
   const old=[[1.24067,433.56,663.5],[2.173,522.43,503],[1.05766,434.28,472.8],[1.27376,590.96,580.51],[1.100025,554.24,639.31]][p.m];
   if(!old)continue;
   const [k,x,y]=old,[sx,sy,ox,oy]=projections[p.m],limit=v=>Math.min(1024,Math.max(0,v));
   p.x=limit(ox+sx*(p.x-x)/k);p.y=limit(oy+sy*(y-p.y)/k);
  }
  return {settings,solved:new Set(answers.map(k=>byId.get(k))),ids:new Set(obj.found.map(k=>byId.get(k))),notes:marks}
 }
 return {encode,decode}
}
const options=['hide',...layers,'spread','labels'];
const transfer=createTransfer(game,points);
function prefs(){return Object.fromEntries([...options.map(k=>[k,$(k).checked]),['markerSize',$('markerSize').value],['city',m]])}
function applyPrefs(p){for(const k of options)$(k).checked=p[k];$('markerSize').value=p.markerSize;m=p.city}
function snapshot(){return transfer.encode(done,notes,prefs(),solved)}
function restore(v){done=v.ids;solved=v.solved;notes=v.notes;applyPrefs(v.settings)}
function persist(){try{localStorage.setItem(key,JSON.stringify({current:snapshot(),backup}))}catch{warning()}}
function save(){persist();refresh();search()}
try{
 const prior=JSON.parse(localStorage.getItem(key)||'null');
 if(prior){restore(transfer.decode(prior.current));backup=prior.backup||null}

}catch{warning()}
