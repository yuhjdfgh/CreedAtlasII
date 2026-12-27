const fs=require('fs'),z=require('zlib');
function png(path,w,h,pix){
 function u(n){let a=Buffer.alloc(4);a.writeUInt32BE(n);return a}
 function block(k,d){let b=Buffer.concat([Buffer.from(k),d]);return Buffer.concat([u(d.length),b,u(z.crc32(b))])}
 let rows=[];for(let i=0;i<h;i++)rows.push(Buffer.from([0]),pix.subarray(i*w*3,(i+1)*w*3));
 fs.writeFileSync(path,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),block('IHDR',Buffer.concat([u(w),u(h),Buffer.from([8,2,0,0,0])])),block('IDAT',z.deflateSync(Buffer.concat(rows))),block('IEND',Buffer.alloc(0))]))
}
// Input: atlas RGB8 PNG, 1024 square, unfiltered scanlines.
const path=require('node:path')
const root=path.join(__dirname,'../data',process.argv[2]||'ac2')
for(const file of fs.readdirSync(path.join(root,'maps'))){
 if(!/^\d+\.png$/.test(file))continue
 const src=fs.readFileSync(path.join(root,'maps',file)),blocks=[]
 for(let i=8;i<src.length;){
  const n=src.readUInt32BE(i)
  if(src.toString('ascii',i+4,i+8)==='IDAT')blocks.push(src.subarray(i+8,i+8+n))
  i+=n+12
 }
 const raw=z.inflateSync(Buffer.concat(blocks))
 if(raw.length!==3073*1024||Array.from({length:1024},(_,y)=>raw[y*3073]).some(Boolean))throw Error(file)
 for(let level=2;level<=4;level++){
  const count=2**(level-2),step=4/count
  for(let x=0;x<count;x++)for(let y=0;y<count;y++){
   let tile=Buffer.alloc(256*256*3)
   for(let j=0;j<256;j++)for(let i=0;i<256;i++)for(let c=0;c<3;c++){
    let sum=0,offset
    offset=(256*y+j)*step*3073+(256*x+i)*step*3+1+c
    for(let v=0;v<step;v++)for(let u=0;u<step;u++)sum+=raw[offset+v*3073+u*3]
    tile[(j*256+i)*3+c]=Math.round(sum/(step*step))
   }
   const dir=path.join(root,'tiles',path.parse(file).name,String(level))
   fs.mkdirSync(dir,{recursive:true})
   png(path.join(dir,(x+count)+'_'+(y+count)+'.png'),256,256,tile)
  }
 }
 console.log(file, '21 tiles')
}

