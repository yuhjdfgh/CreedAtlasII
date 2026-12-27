'use strict';
const $=id=>document.getElementById(id);
const key='creed.map.'+game.id+'.v2',view=$('view'),card=$('card');
const points=records.map(([m,g,n,x,y,file,desc,token,height],id)=>({m,g,n,x,y,file,id,desc,token,height}));
const root='data/'+game.id+'/';
const asset=file=>/^map[0-9]+$/.test(file)?root+'maps/'+file.slice(3)+'.png':root+'photos/'+file+'.jpg';

const label=p=>singular[p.g]+' №'+p.n;
