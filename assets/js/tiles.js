// Atlas occupies the XYZ tile 2/1/1. Keep the same pixel camera for DOM pins and GL.
let gl,activeCity=-1,failed=false,ready=false,loadingGL=false;
function flat(city){
 const image=$('map'),src=asset('map'+city)
 if(image.getAttribute && image.getAttribute('src')!==src)image.src=src
 image.hidden=false
 $('terrain').style.visibility='hidden'
 $('engine').textContent='2D'
}
function startGL(){
 if(loadingGL||failed||!window.location||location.protocol==='file:')return
 loadingGL=true
 const script=document.createElement('script')
 script.src='https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js'
 script.onload=()=>place()
 script.onerror=()=>{failed=true;flat(m)}
 document.head.append(script)
}
function styleFor(city){
 const url=new URL(root+'tiles/'+city+'/',document.baseURI).href+'{z}/{x}_{y}.png'
 return {version:8,sources:{land:{type:'raster',tiles:[url],tileSize:256,
  minzoom:2,maxzoom:4,bounds:[-89.999999,0.000001,-0.000001,66.513259]}},
  layers:[{id:'map',type:'raster',source:'land',paint:{'raster-fade-duration':0}}]}
}
function camera(x,y,scale,w,h){
 const u=.25+(w/2-x)/(4096*scale),v=.25+(h/2-y)/(4096*scale)
 return {center:[360*u-180,Math.atan(Math.sinh(Math.PI*(1-2*v)))*180/Math.PI],zoom:Math.log2(scale*8)}
}
function failGL(){
 failed=true
 flat(m)
}
function renderTiles(city,x,y,scale,w,h){
 if(!window.maplibregl||failed){flat(city);startGL();return}
 // MapLibre constrains the Mercator poles. Use the flat projection outside them.
 if(x>1024*scale||y>1024*scale||w-x>3072*scale||h-y>3072*scale||scale<.125){
  flat(city);return
 }
 try{
  const cam=camera(x,y,scale,w,h)
  if(!gl){
   gl=new window.maplibregl.Map({container:$('terrain'),interactive:false,
    attributionControl:false,renderWorldCopies:false,trackResize:false,
    style:styleFor(city),...cam})
   activeCity=city
   gl.on('error',failGL)
   gl.on('webglcontextlost',failGL)
   gl.on('idle',()=>{if(!ready&&!failed){ready=true;place()}})
  }
  if(activeCity!==city){
   activeCity=city;ready=false
   gl.setStyle(styleFor(city),{diff:false})
  }
  if(gl.getCanvas().clientWidth!==w||gl.getCanvas().clientHeight!==h)gl.resize()
  gl.jumpTo(cam)
  if(!ready){flat(city);return}
  const corner=gl.project([-90,66.51326044311186])
  if(Math.abs(corner.x-x)>1||Math.abs(corner.y-y)>1){flat(city);return}
  $('map').hidden=true
  $('terrain').style.visibility='visible'
  $('engine').textContent='MapLibre'
 }catch(err){console.warn(err);failGL()}
}
