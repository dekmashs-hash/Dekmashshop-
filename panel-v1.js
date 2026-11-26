/* ແອດມິນເທົ່ານັ້ນ */
fetch('/api/me',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
  if(!(d&&d.loggedIn&&d.user&&d.user.isAdmin)){location.replace('index.html');return}
}).catch(function(){location.replace('index.html')});

(function(){
var top=document.getElementById('top'),btn=document.getElementById('menuBtn');
function hh(){document.documentElement.style.setProperty('--hh',top.offsetHeight+'px')}hh();addEventListener('resize',hh);
function set(o){hh();top.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)}
btn.onclick=function(){set(!top.classList.contains('open'))};
addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.querySelectorAll('.grp>.mi').forEach(function(b){b.onclick=function(){var g=b.parentNode,on=!g.classList.contains('on');document.querySelectorAll('.grp.on').forEach(function(x){x.classList.remove('on')});if(on)g.classList.add('on')}});
})();
/* ພື້ນຫຼັງ 3D: ພື້ນກິດເລື່ອນ + ຮູບຮ່າງ wireframe ລອຍໝຸນ */
(function(){
var c=document.getElementById('bg'),x=c.getContext('2d'),W,H,D=Math.min(devicePixelRatio||1,2),mx=0,my=0,tx=0,ty=0;
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var EX=160;function rs(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=(H+EX)*D;c.style.height=(H+EX)+'px';x.setTransform(D,0,0,D,0,0)}rs();addEventListener('resize',rs);
addEventListener('pointermove',function(e){tx=e.clientX/W-.5;ty=e.clientY/H-.5});
addEventListener('deviceorientation',function(e){if(e.gamma!=null){tx=Math.max(-.5,Math.min(.5,e.gamma/60));ty=Math.max(-.5,Math.min(.5,(e.beta-45)/90))}});
var cube=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],ce=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
var t=(1+Math.sqrt(5))/2,ico=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],ie=[];
for(var i=0;i<12;i++)for(var j=i+1;j<12;j++){var a=ico[i],b=ico[j],d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(Math.abs(d-2)<.01)ie.push([i,j])}
var objs=[];for(var k=0;k<11;k++){objs.push({v:k%2?cube:ico,e:k%2?ce:ie,x:(Math.random()-.5)*9,y:(Math.random()-.5)*5-.3,z:2+Math.random()*9,s:.35+Math.random()*.6,rx:Math.random()*6,ry:Math.random()*6,sx:(Math.random()-.5)*.012,sy:(Math.random()-.5)*.012,h:k%3?0:350})}
var gz=0;
function P(X,Y,Z){var f=H*.9/Z;return[W/2+X*f+tx*-60,H*.46+Y*f+ty*-40]}
function frame(){
x.clearRect(0,0,W,H+EX);
/* ພື້ນກິດ */
var gy=1.6;x.lineWidth=1;
for(var i=-14;i<=14;i++){var a=P(i*1.2,gy,.6),b=P(i*1.2,gy,26);x.strokeStyle='rgba(255,40,55,'+(.34-Math.abs(i)*.018)+')';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
for(var z=0;z<26;z++){var zz=((z-gz+26)%26)+.6,p=P(-18,gy,zz),q=P(18,gy,zz);x.strokeStyle='rgba(255,40,55,'+Math.max(0,.4-zz*.014)+')';x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}
/* ຮູບຮ່າງລອຍ */
objs.sort(function(a,b){return b.z-a.z});
objs.forEach(function(o){
 o.rx+=o.sx;o.ry+=o.sy;var cx=Math.cos(o.rx),sx=Math.sin(o.rx),cy=Math.cos(o.ry),sy=Math.sin(o.ry);
 var pts=o.v.map(function(v){var X=v[0],Y=v[1],Z=v[2],y1=Y*cx-Z*sx,z1=Y*sx+Z*cx,x2=X*cy+z1*sy,z2=-X*sy+z1*cy;
  var zz=o.z+z2*o.s+Math.sin(performance.now()/1800+o.x)*.0;var yy=o.y+Math.sin(performance.now()/1500+o.x*2)*.25;
  return P(o.x+x2*o.s,yy+y1*o.s,zz)});
 var al=Math.max(.12,Math.min(.9,1.15-o.z*.09));
 x.strokeStyle='hsla('+o.h+',100%,62%,'+al+')';x.lineWidth=1.2;x.shadowColor='rgba(255,40,60,.8)';x.shadowBlur=10;
 x.beginPath();o.e.forEach(function(e){x.moveTo(pts[e[0]][0],pts[e[0]][1]);x.lineTo(pts[e[1]][0],pts[e[1]][1])});x.stroke();x.shadowBlur=0});
if(!rm)gz=(gz+.012)%26;
requestAnimationFrame(frame)}
frame();
})();
