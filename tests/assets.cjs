const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(path.join(__dirname,'..',name))
const rows=JSON.parse(read('data/ac2/points.js').toString().split('=')[1].trim().slice(0,-1))
assert.equal(new Set(rows.map(r=>r[5])).size,561)
for(const r of rows)if([0,7].includes(r[1]))assert.equal(read('data/ac2/photos/'+r[5]+'.jpg').readUInt16BE(),0xffd8)
const {camera,styleFor}=new Function('document','root',read('assets/js/tiles.js')+';return {camera,styleFor}')({baseURI:'https://example.org/CreedAtlas/'},'data/ac2/')
for(let m=0;m<6;m++){
 const source=styleFor(m).sources.land
 for(let z=source.minzoom;z<=source.maxzoom;z++){
  const n=2**(z-2)
  for(let x=n;x<2*n;x++)for(let y=n;y<2*n;y++){
   const name=source.tiles[0].replace('{x}',x).replace('{y}',y).replace('{z}',z).split('/CreedAtlas/')[1]
   const tile=read(name)
   assert.equal(tile.readUInt32BE(16),256)
   assert.equal(tile.readUInt32BE(20),256)
  }
 }
}
for(const s of [.35,.7,1,1.9,12]){
 const {center:[lng,lat],zoom}=camera(-83,33,s,870,640)
 const world=512*2**zoom
 for(const [,,,x,y] of rows){
  const px=435+world*(.25+x/4096-(lng+180)/360)
  const py=320+world*(.25+y/4096-(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2)
  assert.ok(Math.hypot(px-(x*s-83),py-(y*s+33))<1e-6)
 }
}
console.log('OK: 120 JPEG, 126 XYZ tiles, 2805 projected points')
