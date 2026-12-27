// PC save version 17. Read the current player inventory, not its checkpoint copy.
function readAC2(buffer, catalog) {
 const b=new DataView(buffer), n=b.byteLength, u=i=>b.getUint32(i,true);
 function check(ok){if(!ok)throw Error('Не удалось проверить структуру сохранения AC II. Выбери игровой слот .save для ПК версии 17.')}
 check(n>=1000 && n<=16777216 && u(0)===548 && u(556)===0xfedbac && u(580)===n-584 &&
       u(584)===n-592 && u(592)===0x70a1ea5f && u(605)===17);
 function field(hash,cls){
  let at=0;
  for(let i=592;i+18<=n;i++)if(u(i)===hash&&u(i+4)===cls){
   check(!at&&i+u(i-4)<=n);at=i;
  }
  check(at);return at;
 }
 const player=field(0xf486014e,0x8314eb22), inv=player+39;
 check(u(inv)===0xead7f03b && u(inv+4)===0xc69075ab && u(inv+10)===0x010b091d);
 const size=u(inv+14);
 check(size<=100000 && u(inv-4)===18+size*4 && inv+18+size*4<=player+u(player-4));
 const items=new Set();
 for(let i=0;i<size;i++)items.add(u(inv+18+4*i));
 const glyph=field(0x39d24d5a,0x636a1c62);
 check(u(glyph-4)===1318 && u(glyph+14)===20);
 const found=new Set(), solved=new Set();
 for(let j=0;j<20;j++){
  const p=glyph+18+65*j;
  check(u(p+10)===0x636a1c62 && u(p+26)===0xdaffe03a && u(p+44)===0xaf605f1f &&
        u(p+48)===0x0984415e && b.getUint8(p+39)<=1);
  const id=u(p+57);
  if(!id)continue;
  found.add(id);
  if(b.getUint8(p+39))solved.add(id);
 }
 const ids=new Set();
 for(const p of catalog)if(p.token && (p.g===7?found:items).has(p.token))ids.add(p.id);
 const unknown=[...found].filter(id=>!catalog.some(p=>p.g===7&&p.token===id)).length;
 const solvedIds=new Set(catalog.filter(p=>p.g===7&&solved.has(p.token)).map(p=>p.id));
 return {ids,solvedIds,unknown};
}
