'use strict';
const $=id=>document.getElementById(id);
const key='creed.map.'+game.id+'.v2',view=$('view'),card=$('card');
const points=records.map(([m,g,n,x,y,file,desc,token,height],id)=>({m,g,n,x,y,file,id,desc,token,height}));
const root='data/'+game.id+'/';
const asset=file=>/^map[0-9]+$/.test(file)?root+'maps/'+file.slice(3)+'.png':root+'photos/'+file+'.jpg';

const label=p=>singular[p.g]+' №'+p.n;

// Distinct, scalable collectible pictograms. They never intercept pointer input.
const iconShapes=["<path d=\"M3 21 17 7M7 17C3 10 10 2 21 2c1 10-6 18-13 15M11 13l-1-5m4 2 5-1m-8 4 5-1\"/>","<circle cx=\"12\" cy=\"5.5\" r=\"3.3\"/><path d=\"M8.5 9.5c-2.8 1.4-4.5 3.2-4.5 6.5h16c0-3.3-1.7-5.1-4.5-6.5M9 16v3h6v-3M5 22h14v-3H5z\"/>","<path d=\"M6 3h9l4 4v14H5V3h1zm9 0v5h4M8 11h8m-8 4h8m-8 3h5\"/>","<path d=\"M4 20h16M8 20V9h8v11M6 9h12l-2-3V3h-3v3h-2V3H8v3l-2 3zM11 20v-6h2v6\"/><path d=\"M2 12h3m14 0h3\"/>","<circle cx=\"12\" cy=\"11\" r=\"8\"/><path d=\"M12 5 7 15l5-3 5 3-5-10zM9 19l-1 3 4-2 4 2-1-3\"/>","<path d=\"M3 21h18M5 21V10a7 7 0 0 1 14 0v11M9 21V10a3 3 0 0 1 6 0v11\"/><path d=\"M12 3v3M5 8l3 2m11-2-3 2\"/>","<path d=\"M3 10V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M3 10h18v10H3zM7 3v7m10-7v7M10 10v5h4v-5\"/>","<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1\"/><path d=\"m12 6 5 6-5 6-5-6 5-6zm0 0v12M6 6h2m8 12h2M6 18h2M16 6h2\"/>"];
function categoryIcon(g){return iconShapes[g]?'<svg class="collectible-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+iconShapes[g]+'</svg>':''}
