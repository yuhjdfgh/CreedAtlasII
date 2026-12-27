const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f));
const html=read('../index.html').toString(),js=[...html.matchAll(/<script src="([^"]+)/g)].map(t=>read('../'+t[1].split('?')[0])).join('\n');
const els={},el=()=>({children:[],style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},append(b){this.children.push(b)},replaceChildren(){this.children=[]},querySelectorAll(){return []},checked:true,appendChild(){},getBoundingClientRect(){return {left:0,top:0,width:1024,height:800}},clientWidth:1024,clientHeight:800,value:'',textContent:'',open:false,close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},parentElement:{}});
for(let [,id] of html.matchAll(/id="(\w+)"/g))els[id]=el();
els.markerSize.value='1';els.hide.checked=false;
let ls={},doc={getElementById(id){if(id.startsWith('image-'))return el();if(!els[id])throw Error('Missing '+id);return els[id]},createElement:el};

const app=new Function('fs','path','document','window','localStorage','matchMedia','confirm','assert','read',js+`
return (async()=>{
const input=(name,body=fs.readFileSync(path.join(process.argv[2],name)))=>new File([body],name);
const progress=()=>[...done].sort((a,b)=>a-b);
assert.equal(game.id,'ac2');assert.equal(points.length,561);assert.equal(new Set(points.map(p=>p.file)).size,561);assert.equal(points.filter(p=>p.g===7).length,20);
assert.equal(new Set(types.map((_,g)=>categoryIcon(g))).size,8);for(let i=0;i<6;i++){select(i);assert.ok($('pins').children.every(b=>b.innerHTML===categoryIcon(b.point.g)));assert.equal($('pins').children.length,here().length);for(let p of here()){if([0,7].includes(p.g))assert.equal(read('../'+asset(p.file)).readUInt16BE(),65535-39);assert.ok(p.x>0&&p.x<1024&&p.y>0&&p.y<1024);show(p);assert.ok(card.open);card.close();toggle(p)}}
assert.equal(done.size,561);$('reset').onclick();toggle(points[0]);toggle(points[28]);const original=progress();
if(process.argv[2]){
 await loadFile(input('2.save'));assert.ok(staged,$('status').textContent);
 console.log('PC',types.map((name,g)=>[name,points.filter(p=>p.g===g&&staged.has(p.id)).length]));
 const expected=new Set([...done,...staged]),answers=new Set(stagedSolved);
 $('merge').checked=false;changes();assert.deepEqual(planned().ids,staged);$('merge').checked=true;$('applyGame').onclick();assert.deepEqual(done,expected);assert.deepEqual(solved,answers);assert.deepEqual(transfer.decode(snapshot()).solved,answers);
 $('undo').onclick();assert.deepEqual(progress(),original);
}
const sample=points.find(p=>p.g===7);select(sample.m);show(sample);$('solve').onclick();assert.ok(done.has(sample.id)&&solved.has(sample.id));assert.ok(transfer.decode(snapshot()).solved.has(sample.id));toggle(sample);assert.ok(!solved.has(sample.id));card.close();
assert.equal(new Set(points.filter(p=>p.token).map(p=>p.token)).size,478);
await loadFile(input('bad.save','incorrect'));assert.equal(staged,null);assert.deepEqual(progress(),original);
select(1);show({m:1,x:250,y:200,g:8,text:''});$('note').value='Пример';$('desc').value='Описание';$('tone').value='#b9acff';$('icon').value='★';$('mark').onclick();
$('hide').checked=true;$('markerSize').value='1.3';save();
const exported=snapshot();$('reset').onclick();assert.equal(done.size,0);assert.equal(notes.length,1);$('erase').onclick();select(2);$('hide').checked=false;
await loadFile(input('copy.json',exported));$('applyGame').onclick();assert.deepEqual(progress(),original);
assert.equal(notes[0].icon,'★');assert.equal(notes[0].text,'Пример');assert.equal(notes[0].desc,'Описание');assert.equal(notes[0].tone,'#b9acff');assert.equal(m,1);assert.equal($('hide').checked,true);assert.equal($('markerSize').value,'1.3');
$('undo').onclick();assert.equal(done.size,0);assert.equal(notes.length,0);assert.equal(m,2);
for(const [name,v] of [['ac1.json',exported.replace('ac2','ac1')],['bad.json','{'],['bad.sav','short'],['bad.zip','bad']]){
await loadFile(input(name,v));assert.equal(staged,null);assert.equal(done.size,0)}
$('search').value='глиф Риальто 15';search();assert.equal($('results').children.length,1);$('results').children[0].onclick();assert.equal(current.n,15);assert.equal(m,4);
return 'OK AC II • 561 cards • 6 maps • JSON • foreign file rejection • notes • search • undo'
})()`);
app(fs,path,doc,{}, {getItem:k=>ls[k],setItem:(k,v)=>ls[k]=v},()=>({matches:false}),()=>true,assert,read).then(console.log).catch(e=>{console.error(e);process.exitCode=1});

