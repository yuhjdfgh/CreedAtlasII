function pins(){
 $('label').textContent=cities[m];$('label').hidden=!$('labels').checked;
 $('pins').replaceChildren();
 for(const p of [...here(),...notes.filter(n=>n.m===m)]){
 let note=p.g===8,enemy=p.g===7,d=done.has(p.id),pending=enemy&&d&&!solved.has(p.id);
 if(note&&!$('mine').checked)continue;
 if(!note&&((d&&!pending&&$('hide').checked)||!$(layers[p.g]).checked))continue;
 let b=document.createElement('button');b.className='pin'+(enemy?' enemy':'')+(d?' done':'');b.style.setProperty('--tone',note?p.tone||colors[8]:colors[p.g]);if(note)b.className+=' personal';b.textContent=note?p.icon||'◆':d?'✓':p.n;b.title=note?p.text:label(p)+(p.desc?' · '+p.desc:'');if(pending){b.className+=' pending';b.textContent='?';b.title+=' · Загадка не решена'}
 if(solved.has(p.id)){b.textContent='★';b.title+=' · Загадка решена'}
 b.point=p;
 b.onclick=e=>{if((!blocked||e.detail===0)&&!adding)show(p)};b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();if(!adding&&!note)toggle(p)};
 $('pins').append(b)
 }
 place()
}
function place(){
 let s=base*z,[w,h]=sizes[m],cx=view.clientWidth,cy=view.clientHeight;
 X=Math.min(cx-45,Math.max(45-w*s,X));Y=Math.min(cy-45,Math.max(45-h*s,Y));
 renderTiles(m,X,Y,s,cx,cy);
 Object.assign($('map').style,{left:X+'px',top:Y+'px',width:w*s+'px',height:h*s+'px'});
 const size=Math.min(31,Math.max(16,21*Math.sqrt(s)))*Number($('markerSize').value);
 $('pins').style.setProperty('--size',size+'px');
 const coords=Array.from($('pins').children,b=>({b,x:b.point.x*s,y:b.point.y*s}));
 if($('spread').checked&&z<7)for(let pass=0;pass<8;pass++){
 let changed=false;
 for(let i=0;i<coords.length;i++)for(let j=0;j<i;j++){
 const a=coords[i],c=coords[j];if(a.b.point.g===8||c.b.point.g===8)continue;
 let dx=a.x-c.x,dy=a.y-c.y;if(Math.abs(dx)>=size||Math.abs(dy)>=size)continue;
 if(!dx&&!dy)dx=0.01;
 let dist=Math.hypot(dx,dy);if(dist>=size)continue;
 let shift=(size-dist)/dist/2;dx*=shift;dy*=shift;a.x+=dx;a.y+=dy;c.x-=dx;c.y-=dy;changed=true
 }if(!changed)break
 }
 for(const {b,x,y} of coords){b.style.left=X+x+'px';b.style.top=Y+y+'px';const dx=b.point.x*s-x,dy=b.point.y*s-y;b.style.setProperty('--shift',Math.hypot(dx,dy)+'px');b.style.setProperty('--angle',Math.atan2(dy,dx)+'rad')}
}
function fit(full=false){
 const [x,y,w,h]=full===true?[0,0,1024,1024]:frames[m];
 z=1;base=Math.max(.08,Math.min((view.clientWidth-40)/w,(view.clientHeight-70)/h));
 X=(view.clientWidth-w*base)/2-x*base;Y=(view.clientHeight-h*base)/2-y*base-8;place()
}
$('extent').onclick=()=>fit(true);
function zoom(f,x=view.clientWidth/2,y=view.clientHeight/2){let a=Math.min(18,Math.max(.36,z*f));X=x-(x-X)*a/z;Y=y-(y-Y)*a/z;z=a;place()}
function menu(open){$('side').classList.toggle('open',open);$('menu').textContent=open?'Карта':'Чек-лист'}
$('menu').onclick=()=>menu(!$('side').classList.contains('open'));
function mode(value){adding=value;$('add').textContent=value?'Отменить':'＋ Своя метка';$('hint').textContent=value?'Нажми на карту для установки метки · Esc для отмены':matchMedia('(pointer:coarse)').matches?'Касание — карточка и отметка · + / − масштаб':'ЛКМ — карточка  ·  ПКМ — отметка  ·  Колесо — масштаб';view.style.cursor=value?'crosshair':''}
function select(i){m=i;drag=null;blocked=false;$('context').hidden=true;mode(false);menu(false);for(let b of $('cities').children)b.classList.toggle('active',b.city===i);$('groups').replaceChildren();refresh();fit();persist()}
cities.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.city=i;b.onclick=()=>select(i);$('cities').append(b)});
