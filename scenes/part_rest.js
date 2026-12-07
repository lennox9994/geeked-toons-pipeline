
scene.add(sun.target);
sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.camera.far=60;

// ---------- character ----------
function makeGuy(o){
  const g=new THREE.Group();scene.add(g);
  const geek=o.geek!==false;
  const skin=mat(o.skin||'#f5cfa6',{r:0.55}),shirt=mat(o.shirt,{r:0.7}),pants=mat(o.pants,{r:0.75}),shoe=mat(o.shoe||'#f4f4f4'),hair=mat(o.hair,{r:0.7});
  const P={};
  function leg(side){const piv=new THREE.Group();piv.position.set(side*0.13,0.72,0);g.add(piv);
    mesh(cap(0.11,0.5),pants,[0,-0.3,0],piv);mesh(rbox(0.2,0.11,0.3,0.05),shoe,[0,-0.66,0.05],piv);return piv;}
  P.legL=leg(-1);P.legR=leg(1);
  P.torso=mesh(cap(0.27,0.38),shirt,[0,1.0,0],g);P.torso.scale.set(1,1,0.72);
  function arm(side){const piv=new THREE.Group();piv.position.set(side*0.31,1.24,0);g.add(piv);
    mesh(cap(0.085,0.42),shirt,[0,-0.26,0],piv);mesh(sph(0.075),skin,[0,-0.52,0],piv);return piv;}
  P.armL=arm(-1);P.armR=arm(1);
  const head=new THREE.Group();head.position.set(0,1.68,0);g.add(head);P.head=head;
  mesh(sph(0.33,48),skin,[0,0,0],head);
  if(o.hairStyle!=='bald'){
    const hairCap=mesh(new THREE.SphereGeometry(0.345,48,48,0,Math.PI*2,0,Math.PI*(o.hairStyle==='bun'?0.5:0.42)),hair,[0,0.02,-0.02],head);hairCap.rotation.x=-0.18;
    if(o.hairStyle!=='short'){const fringe=mesh(sph(0.2),hair,[-0.08,0.2,0.18],head);fringe.scale.set(1.5,0.45,0.8);fringe.rotation.z=0.25;}
  } else {
    [-1,1].forEach(s=>{const h=mesh(sph(0.14),hair,[s*0.27,0.08,-0.08],head);h.scale.set(0.6,1,1.2);});
  }
  mesh(sph(0.07),skin,[-0.33,0,0],head);mesh(sph(0.07),skin,[0.33,0,0],head);
  mesh(sph(0.075),mat(o.nose||'#efb98c'),[0,-0.06,0.33],head);
  P.eyes=[];
  const eyeM=geek?new THREE.MeshStandardMaterial({map:VEIN,roughness:0.25}):mat('#ffffff',{r:0.25});
  [-0.125,0.125].forEach(x=>{const e=new THREE.Group();e.position.set(x,0.05,0.255);head.add(e);
    if(geek)mesh(new THREE.TorusGeometry(0.084,0.013,16,40),mat('#e7867f',{r:0.5}),[0,0,0.055],e);
    const ball=mesh(sph(geek?0.082:0.07),eyeM,[0,0,0.02],e);ball.rotation.x=-Math.PI/2;if(!geek)ball.scale.z=0.8;
    const iris=mesh(sph(geek?0.032:0.03),mat(geek?'#6b4426':'#141414',{r:0.3}),[0,-0.012,geek?0.093:0.075],e);iris.scale.z=0.5;
    if(geek)mesh(sph(0.015),mat('#0d0d0d',{r:0.2}),[0,-0.018,0.105],e);
    mesh(sph(0.007),mat('#ffffff',{e:'#ffffff',ei:0.6}),[0.012,-0.002,geek?0.11:0.09],e);
    const lid=mesh(new THREE.SphereGeometry(geek?0.1:0.085,32,24,0,Math.PI*2,0,Math.PI/2),mat(geek?'#efc097':(o.skin||'#f5cfa6'),{r:0.5}),[0,0,0.02],e);lid.rotation.x=geek?0.62:-1.2;
    if(geek){const bag=mesh(new THREE.TorusGeometry(0.075,0.014,10,24,Math.PI),mat('#e9a7a0'),[0,-0.035,0.06],e);bag.rotation.z=Math.PI;bag.scale.set(1,0.55,1);}
    const brow=mesh(cap(0.024,0.11),mat(o.brow||'#3a2010'),[0,0.125,0.04],e);brow.rotation.z=Math.PI/2+(x<0?0.12:-0.12);
    P.eyes.push({e,lid,brow,iris,x});});
  P.mouth=mesh(sph(0.035),mat('#7a2a22'),[0,-0.17,0.3],head);P.mouth.scale.set(1.1,0.35,0.4);
  if(o.mustache){const m=mesh(cap(0.035,0.16),mat(o.hair),[0,-0.12,0.32],head);m.rotation.z=Math.PI/2;}
  if(o.glasses){[-0.125,0.125].forEach(x=>mesh(new THREE.TorusGeometry(0.095,0.012,10,30),mat('#222'),[x,0.05,0.34],head));mesh(cap(0.01,0.06),mat('#222'),[0,0.06,0.35],head).rotation.z=Math.PI/2;}
  if(o.hat==='cop'){const h=new THREE.Group();h.position.set(0,0.22,0);head.add(h);mesh(new THREE.CylinderGeometry(0.36,0.33,0.16,32),mat('#1c2c55'),[0,0.06,0],h);
    mesh(new THREE.CylinderGeometry(0.4,0.4,0.03,32,1,false,-Math.PI/2.2,Math.PI/1.1),mat('#111'),[0,-0.03,0.06],h);mesh(rbox(0.12,0.1,0.03,0.02),mat('#e0b64a',{r:0.3}),[0,0.07,0.34],h);}
  if(o.hat==='pilot'){const h=new THREE.Group();h.position.set(0,0.22,0);head.add(h);mesh(new THREE.CylinderGeometry(0.38,0.33,0.15,32),mat('#f4f4f4'),[0,0.06,0],h);
    mesh(new THREE.CylinderGeometry(0.4,0.4,0.03,32,1,false,-Math.PI/2.2,Math.PI/1.1),mat('#111'),[0,-0.03,0.06],h);mesh(rbox(0.3,0.04,0.03,0.01),mat('#e0b64a',{r:0.3}),[0,0.02,0.36],h);}
  // crowns
  P.goldCrown=new THREE.Group();P.goldCrown.position.set(0,0.27,0);head.add(P.goldCrown);
  const gold=new THREE.MeshStandardMaterial({color:'#f2c230',metalness:0.6,roughness:0.25});
  mesh(new THREE.CylinderGeometry(0.24,0.24,0.14,32,1,true),gold,[0,0.05,0],P.goldCrown);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(new THREE.ConeGeometry(0.06,0.16,12),gold,[Math.sin(a)*0.23,0.18,Math.cos(a)*0.23],P.goldCrown);
    mesh(sph(0.03),mat(i%2?'#e33b4c':'#3b7be3',{r:0.2}),[Math.sin(a)*0.245,0.05,Math.cos(a)*0.245],P.goldCrown);}
  P.goldCrown.visible=false;
  P.salami=new THREE.Group();P.salami.position.set(0,0.25,0);head.add(P.salami);
  const salM=new THREE.MeshStandardMaterial({map:SALAMI,roughness:0.5});
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const d=mesh(new THREE.CylinderGeometry(0.1,0.1,0.025,24),salM,[Math.sin(a)*0.24,0.06,Math.cos(a)*0.24],P.salami);d.rotation.set(Math.PI/2,0,0);d.rotation.order='YXZ';d.rotation.y=a;}
  P.salami.visible=false;
  return {g,P,geek};
}
const VEIN=canvasTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,20,128,128,128);gr.addColorStop(0,'#fff6f4');gr.addColorStop(0.7,'#ffd9d6');gr.addColorStop(1,'#f39a96');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.strokeStyle='rgba(215,40,40,0.75)';g.lineWidth=3;for(let i=0;i<14;i++){let a=i/14*6.28,r=128;g.beginPath();g.moveTo(128+Math.cos(a)*r,128+Math.sin(a)*r);for(let k=0;k<5;k++){r-=16;a+=Math.sin(i*7+k)*0.25;g.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r);}g.stroke();}});
const SALAMI=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#b8323a';g.fillRect(0,0,w,h);g.fillStyle='#f3d6c6';for(let i=0;i<22;i++){g.beginPath();g.arc((i*37)%128,(i*53)%128,5+(i%3)*2,0,7);g.fill();}});

const guy=makeGuy({shirt:'#1d1d1f',pants:'#23365e',hair:'#5a3519'});
const cop=makeGuy({shirt:'#2b4a8b',pants:'#1d2c50',hair:'#2a1a10',geek:false,hat:'cop',hairStyle:'short',shoe:'#1a1a1a',skin:'#e9b98e',nose:'#dca37a'});
const pilot=makeGuy({shirt:'#1f2a44',pants:'#1f2a44',hair:'#7a5a3a',geek:false,hat:'pilot',hairStyle:'short',shoe:'#1a1a1a'});
const dad=makeGuy({shirt:'#7d8c96',pants:'#b59a6a',hair:'#8f8f8f',geek:false,hairStyle:'bald',mustache:true,glasses:true,brow:'#6a6a6a',shoe:'#5a3b22'});
const people=[guy,cop,pilot,dad];

// ---------- standalone cheeses ----------
function makeFace(parent,{r=0.045,y=0.17,dx=0.07,z=0.03,lidCol='#f1c22f',mouthR=0.04}){
  const eyes=[];[-dx,dx].forEach(x=>{const e=new THREE.Group();e.position.set(x,y,z);parent.add(e);
    mesh(sph(r),mat('#ffffff',{r:0.3}),[0,0,0],e);mesh(sph(r*0.53),mat('#111'),[0,0,r*0.66],e);
    const lid=mesh(new THREE.SphereGeometry(r*1.07,24,24,0,Math.PI*2,0,Math.PI/2),mat(lidCol),[0,0,0],e);lid.rotation.x=Math.PI*0.95;
    eyes.push({e,lid});});
  const mouth=mesh(sph(mouthR),mat('#5a1a12'),[0,y-r*2.2,z],parent);mouth.scale.set(1,0.25,0.4);
  return {eyes,mouth};
}
const cheeseMat=new THREE.MeshStandardMaterial({map:holeTex,roughness:0.45});
function makeWheel(R,hgt,p){const g=new THREE.Group();g.position.set(...p);scene.add(g);
  const body=mesh(new THREE.CylinderGeometry(R,R,hgt,48),[new THREE.MeshStandardMaterial({color:'#f0b92a',roughness:0.5}),cheeseMat,cheeseMat],[0,hgt/2,0],g);
  body.rotation.x=Math.PI/2;body.position.y=R;
  const f=makeFace(g,{r:R*0.22,y:R*1.2,dx:R*0.38,z:hgt/2+0.01,lidCol:'#e3a61f',mouthR:R*0.16});
  return {g,f,R};}
// sunglasses for fridge cheese
const shades=new THREE.Group();shades.position.set(0,0.17,0.075);cheese.add(shades);
[-0.07,0.07].forEach(x=>mesh(rbox(0.12,0.07,0.015,0.02),mat('#0b0b0b',{r:0.15}),[x,0,0],shades));mesh(new THREE.BoxGeometry(0.06,0.012,0.012),mat('#0b0b0b'),[0,0.02,0],shades);
shades.visible=false;

// ---------- props ----------
const book=new THREE.Group();scene.add(book);
mesh(rbox(0.22,0.3,0.03,0.01),mat('#c9343c'),[-0.11,0,0],book).rotation.y=0.35;mesh(rbox(0.22,0.3,0.03,0.01),mat('#c9343c'),[0.11,0,0],book).rotation.y=-0.35;
mesh(new THREE.BoxGeometry(0.2,0.28,0.02),mat('#fffdf5'),[-0.1,0,0.02],book).rotation.y=0.35;mesh(new THREE.BoxGeometry(0.2,0.28,0.02),mat('#fffdf5'),[0.1,0,0.02],book).rotation.y=-0.35;
book.visible=false;
const straps=new THREE.Group();guy.g.add(straps);
[-0.17,0.17].forEach(x=>{const s=mesh(new THREE.TorusGeometry(0.2,0.035,8,24,Math.PI*1.2),mat('#6b4a2a'),[x,1.15,-0.05],straps);s.rotation.y=Math.PI/2;s.rotation.z=0.3;});
straps.visible=false;
const glass=new THREE.Group();scene.add(glass);
mesh(new THREE.CylinderGeometry(0.06,0.03,0.12,16),mat('#f5d98a',{t:true,op:0.8,r:0.1}),[0,0.12,0],glass);mesh(new THREE.CylinderGeometry(0.008,0.008,0.1,8),mat('#ddd'),[0,0.02,0],glass);
glass.visible=false;
// tears pool
const tearM=mat('#5fb6ff',{r:0.15,e:'#2a7bd0',ei:0.2});const tears=[];for(let i=0;i<40;i++){const m=mesh(sph(0.035,12),tearM,[0,-50,0]);m.scale.set(0.8,1.2,0.8);tears.push(m);}
let tearIdx=0;
function cry(worldPos,t,n=3,size=1){for(let k=0;k<n;k++){const m=tears[tearIdx++%tears.length];const ph=((t*1.6+k/n)%1);
  m.position.set(worldPos.x+(k-(n-1)/2)*0.03*size,worldPos.y-ph*0.5*size,worldPos.z+0.02);m.scale.setScalar(size*(1-ph*0.3));}}
function resetTears(){tears.forEach(m=>m.position.y=-50);tearIdx=0;}
// explosions pool
const boomM=mat('#ff6a1f',{e:'#ff4a00',ei:1.6,t:true,op:0.85});const booms=[];for(let i=0;i<8;i++){booms.push(mesh(sph(1,20),boomM,[0,-50,0]));}

// ---------- STREET set (x=60) ----------
const SX=60;
const grass=mesh(new THREE.PlaneGeometry(40,260),mat('#7cc46a',{r:0.9}),[SX,-0.01,-90]);grass.rotation.x=-Math.PI/2;grass.castShadow=false;
const road=mesh(new THREE.PlaneGeometry(6,260),mat('#5b5e66',{r:0.85}),[SX,0.0,-90]);road.rotation.x=-Math.PI/2;road.castShadow=false;
for(let z=30;z>-210;z-=4){const d=mesh(new THREE.PlaneGeometry(0.18,1.8),mat('#f4f1e6'),[SX,0.01,z]);d.rotation.x=-Math.PI/2;d.castShadow=false;}
[-1,1].forEach(s=>{const sw=mesh(new THREE.BoxGeometry(1.6,0.12,260),mat('#d9d4c8'),[SX+s*3.8,0.06,-90]);sw.castShadow=false;});
const houseCols=['#f7e1c4','#f6c6c6','#cfe3f6','#e8f2c8','#f3d9a4'];const roofCols=['#d9503f','#c2463a','#4a6fa8','#7a4a2a'];
for(let z=24,i=0;z>-200;z-=7,i++){[-1,1].forEach(s=>{const hx=SX+s*(7.5+(i%2)*0.6);
  mesh(rbox(4,3.2,4.5,0.15),mat(houseCols[(i+(s>0?2:0))%5]),[hx,1.6,z]);
  const roof=mesh(new THREE.ConeGeometry(3.4,1.8,4),mat(roofCols[(i+s+4)%4]),[hx,4.1,z]);roof.rotation.y=Math.PI/4;
  mesh(rbox(0.9,1.4,0.1,0.05),mat('#7a4a2a'),[hx-s*2.02,0.7,z],).rotation.y=Math.PI/2;
  [-1,1].forEach(w=>mesh(rbox(0.8,0.8,0.08,0.05),mat('#bfe3ff',{e:'#9fd0ff',ei:0.2}),[hx-s*2.03,2.1,z+w*1.2]).rotation.y=Math.PI/2);
  if(i%2){mesh(new THREE.CylinderGeometry(0.15,0.2,1.2,10),mat('#7a4a2a'),[SX+s*4.9,0.6,z-3.5]);mesh(sph(0.9,20),mat('#4fa84a'),[SX+s*4.9,1.8,z-3.5]);}
});}
// cop car
function makeCopCar(){const g=new THREE.Group();scene.add(g);
  mesh(rbox(1.7,0.6,3.6,0.2),mat('#f4f4f4',{r:0.3}),[0,0.62,0],g);
  mesh(rbox(1.72,0.3,3.62,0.12),mat('#1b2a4a',{r:0.3}),[0,0.5,0],g);
  mesh(rbox(1.4,0.55,1.8,0.22),mat('#f4f4f4',{r:0.3}),[0,1.15,-0.1],g);
  mesh(rbox(1.42,0.38,1.6,0.15),mat('#2a3a55',{r:0.1}),[0,1.17,-0.1],g);
  [[-0.85,1.15],[0.85,1.15],[-0.85,-1.15],[0.85,-1.15]].forEach(([x,z])=>{const w=mesh(new THREE.CylinderGeometry(0.33,0.33,0.25,20),mat('#1a1a1a'),[x,0.33,z],g);w.rotation.z=Math.PI/2;});
  const red=mesh(rbox(0.5,0.16,0.3,0.06),mat('#ff2a2a',{e:'#ff0000',ei:0}),[-0.27,1.5,-0.1],g);
  const blue=mesh(rbox(0.5,0.16,0.3,0.06),mat('#2a6bff',{e:'#0050ff',ei:0}),[0.27,1.5,-0.1],g);
  return {g,red,blue};}
const cars=[];for(let i=0;i<10;i++)cars.push(makeCopCar());
function flash(t){cars.forEach((c,i)=>{const on=Math.floor(t*6+i)%2;c.red.material.emissiveIntensity=on?2.5:0.1;c.blue.material.emissiveIntensity=on?0.1:2.5;});}
function hideCars(){cars.forEach(c=>c.g.position.set(0,-80,0));}

// ---------- AIRPORT (x=140) + plane ----------
const AX=140;
const tarmac=mesh(new THREE.PlaneGeometry(60,200),mat('#8fbf6e',{r:0.9}),[AX,-0.01,-40]);tarmac.rotation.x=-Math.PI/2;tarmac.castShadow=false;
const runway=mesh(new THREE.PlaneGeometry(10,200),mat('#4d5058',{r:0.85}),[AX,0,-40]);runway.rotation.x=-Math.PI/2;runway.castShadow=false;
for(let z=50;z>-140;z-=8){const d=mesh(new THREE.PlaneGeometry(0.4,4),mat('#f4f1e6'),[AX,0.01,z]);d.rotation.x=-Math.PI/2;d.castShadow=false;}
const tower=new THREE.Group();tower.position.set(AX-14,0,-30);scene.add(tower);mesh(new THREE.CylinderGeometry(0.9,1.2,9,16),mat('#e8e4dc'),[0,4.5,0],tower);mesh(new THREE.CylinderGeometry(2,1.6,1.6,16),mat('#7fc6f0',{e:'#5fb0e0',ei:0.2}),[0,9.6,0],tower);
const plane=new THREE.Group();scene.add(plane);
{const body=mesh(cap(1.3,10),mat('#ffffff',{r:0.3}),[0,0,0],plane);body.rotation.x=Math.PI/2;
 const stripe=mesh(cap(1.32,10),mat('#d9403a',{r:0.3}),[0,-0.35,0],plane);stripe.rotation.x=Math.PI/2;stripe.scale.set(1,1,0.25);stripe.position.y=-0.5;
 const nose=mesh(sph(1.3),mat('#ffffff',{r:0.3}),[0,0,6.2],plane);nose.scale.set(1,1,0.8);
 mesh(rbox(14,0.25,2.6,0.1),mat('#e8e8ec'),[0,-0.4,0.5],plane);
 mesh(rbox(0.25,3,2.4,0.1),mat('#d9403a'),[0,2.1,-5.6],plane).rotation.x=-0.35;
 mesh(rbox(5,0.2,1.6,0.08),mat('#e8e8ec'),[0,0.5,-5.6],plane);
 for(let i=-4;i<=4;i++)[-1,1].forEach(s=>mesh(sph(0.16,12),mat('#2a3a55'),[s*1.24,0.35,i*0.9+0.8],plane));
 [-1,1].forEach(s=>{const e=mesh(new THREE.CylinderGeometry(0.5,0.45,1.8,20),mat('#cfd2d8'),[s*3.2,-0.95,1.2],plane);e.rotation.x=Math.PI/2;});
}
// ---------- PLANE INTERIOR (x=200) ----------
const IX=200;
const cabin=mesh(new THREE.CylinderGeometry(2.4,2.4,14,40,1,true),new THREE.MeshStandardMaterial({color:'#f3ece0',side:THREE.BackSide,roughness:0.8}),[IX,1.2,0]);cabin.rotation.x=Math.PI/2;cabin.castShadow=false;
const cfloor=mesh(new THREE.PlaneGeometry(4.4,14),mat('#6a4b8a',{r:0.9}),[IX,0,0]);cfloor.rotation.x=-Math.PI/2;cfloor.castShadow=false;
const winM=mat('#9fd8ff',{e:'#a8dcff',ei:0.8});
for(let z=-5;z<=5;z+=1.6)[-1,1].forEach(s=>{const w=mesh(rbox(0.5,0.75,0.05,0.2),winM,[IX+s*2.12,1.7,z]);w.rotation.y=Math.PI/2;w.rotation.z=s*0.35;});
const seatM=mat('#2f4a7a',{r:0.6}),seatM2=mat('#e9e3d6',{r:0.6});
function seat(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);mesh(rbox(1.1,0.4,0.95,0.12),seatM,[0,0.35,0],g);mesh(rbox(1.1,1.3,0.3,0.12),seatM,[0,0.95,-0.45],g);
  mesh(rbox(0.6,0.25,0.12,0.06),seatM2,[0,1.5,-0.42],g);[-1,1].forEach(s=>mesh(rbox(0.15,0.25,0.8,0.05),seatM2,[s*0.6,0.65,0],g));return g;}
for(let z=-4.4;z<=0.1;z+=2.2){seat(IX-0.65,z);seat(IX+0.75,z);}
const belt=mesh(rbox(1.25,0.1,0.06,0.03),mat('#222'),[0,-50,0]);
// ---------- MOUNTAINS (x=280) ----------
const MX=280;
const meadow=mesh(new THREE.CircleGeometry(80,48),mat('#86cc68',{r:0.9}),[MX,0,-20]);meadow.rotation.x=-Math.PI/2;meadow.castShadow=false;
[[-30,-70,22,26],[5,-85,26,32],[38,-72,20,24],[-60,-50,18,20],[65,-45,18,22],[20,-60,14,16]].forEach(([x,z,r,h])=>{
  const m=mesh(new THREE.ConeGeometry(r,h,7),mat('#7f8a9a',{r:0.9}),[MX+x,h/2,z]);m.castShadow=false;
  const s=mesh(new THREE.ConeGeometry(r*0.42,h*0.42,7),mat('#ffffff',{r:0.6}),[MX+x,h-h*0.21+0.05,z]);s.castShadow=false;});
const peak=new THREE.Group();peak.position.set(MX+8,0,-12);scene.add(peak);
mesh(new THREE.ConeGeometry(4,3,9),mat('#8f9aa8',{r:0.9}),[0,1.5,0],peak);
mesh(new THREE.CylinderGeometry(1.3,1.6,0.4,16),mat('#e8f0f4'),[0,3.0,0],peak);
const wheels=[makeWheel(0.9,0.55,[MX-1.2,0,0]),makeWheel(0.7,0.45,[MX+0.3,0,0.1]),makeWheel(0.45,0.35,[MX+1.4,0,0.2])];
const kidCheese=new THREE.Group();scene.add(kidCheese);
mesh(rbox(0.36,0.26,0.05,0.025),cheeseMat,[0,0.13,0],kidCheese);const kidFace=makeFace(kidCheese,{});
// milk cartons army
function makeCarton(p,s=1){const g=new THREE.Group();g.position.set(...p);g.scale.setScalar(s);scene.add(g);
  mesh(rbox(0.5,0.8,0.5,0.04),mat('#ffffff'),[0,0.4,0],g);mesh(rbox(0.51,0.22,0.51,0.03),mat('#4a90d9'),[0,0.55,0],g);
  const top=mesh(new THREE.ConeGeometry(0.36,0.25,4),mat('#ffffff'),[0,0.92,0],g);top.rotation.y=Math.PI/4;
  const f=makeFace(g,{r:0.07,y:0.38,dx:0.11,z:0.26,lidCol:'#ffffff',mouthR:0.06});
  f.eyes.forEach((o,i)=>{const b=mesh(cap(0.015,0.09),mat('#111'),[0,0.09,0.02],o.e);b.rotation.z=Math.PI/2+(i?0.5:-0.5);});
  return {g,f};}
const cartons=[];for(let i=0;i<7;i++)cartons.push(makeCarton([MX+12,0,0],1));
const bigCarton=makeCarton([0,-50,0],1);

// ---------- timeline ----------
const WORDS=window.WORDS||[];const ENV=window.ENV||[];const FPS=30;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;
const KEY=new Set(['FRIDGE','FRIDGE.','FRIDGE,','GEEKED','CHEESE','LEADER.','MINUTES.','STORY.','COP','POLICE','ESCORT.','AIRPORT.','FIRST','CLASS.','WINDOW','SWITZERLAND.','FAMILY.','PILOT.','KING','MOUNTAIN.','MILK','WAR.','SALAMI.','DAD','FOLLOW,','CRIES.']);
function setCam(px,py,pz,tx,ty,tz,fov=40){cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.fov=fov;cam.updateProjectionMatrix();}
function sunAt(x,y,z){sun.target.position.set(x,y,z);sun.position.set(x+3,y+8,z+6);}
const S=[];function shot(a,b,fn){S.push({a,b,fn});}
let pops=[],hud=null,talk=null,shake=0,speedLines=false,follow=null;
function pose(p,t,{idle=true}={}){const P=p.P;P.head.rotation.set(0,0,0);P.torso.position.y=1.0;
  P.armL.rotation.set(0,0,0.12);P.armR.rotation.set(0,0,-0.12);P.legL.rotation.set(0,0,0);P.legR.rotation.set(0,0,0);
  if(idle){P.head.rotation.z=Math.sin(t*1.3)*0.04;P.head.rotation.y=Math.sin(t*0.7)*0.06;}
  P.eyes.forEach(o=>{if(p.geek)o.lid.rotation.x=-0.18+0.08*Math.max(0,Math.sin(t*0.9));o.brow.position.y=0.125;o.brow.rotation.z=Math.PI/2+(o.x<0?0.12:-0.12);});}
function place(p,x,y,z,ry,rx=0){p.g.position.set(x,y,z);p.g.rotation.set(rx,ry,0);}
function hidePeople(){people.forEach(p=>{p.g.position.set(0,-100,0);p.g.rotation.set(0,0,0);p.P.goldCrown.visible=false;p.P.salami.visible=false;});}
function run(p,t,sp=14){const s=Math.sin(t*sp);p.P.legL.rotation.x=s*0.9;p.P.legR.rotation.x=-s*0.9;p.P.armL.rotation.x=-s*0.9;p.P.armR.rotation.x=s*0.9;p.g.position.y+=Math.abs(Math.cos(t*sp))*0.08;}
function walk(p,t){run(p,t,7);p.P.legL.rotation.x*=0.55;p.P.legR.rotation.x*=0.55;p.P.armL.rotation.x*=0.4;p.P.armR.rotation.x*=0.4;}
function sitPose(p){p.P.legL.rotation.x=-Math.PI/2;p.P.legR.rotation.x=-Math.PI/2;}
function angry(p){p.P.eyes.forEach(o=>{o.brow.rotation.z=Math.PI/2+(o.x<0?-0.45:0.45);o.brow.position.y=0.1;});}
function doorOpen(v){doorPivot.rotation.y=v*1.9;innerLight.intensity=v*2.2;}
function fridgeAt(x,y,z,ry=0,s=1,rz=0,rx=0){fridge.position.set(x,y,z);fridge.rotation.set(rx,ry,rz);fridge.scale.setScalar(s);}
function lying(t,eyes){pose(guy,t,{idle:false});place(guy,-0.5,0.24,2.35,0,-Math.PI/2);guy.P.salami.visible=true;guy.P.armR.rotation.set(-0.9,0,1.3);if(eyes!==undefined)guy.P.eyes.forEach(o=>o.lid.rotation.x=eyes);
  fridgeAt(0.42,0.43,2.35,0,1,0,-Math.PI/2);doorOpen(0);}
function fridgeOnBack(){const g=guy.g;const ry=g.rotation.y;const off=new THREE.Vector3(0,0.25,-0.62).applyAxisAngle(new THREE.Vector3(0,1,0),ry);
  fridgeAt(g.position.x+off.x,g.position.y+off.y,g.position.z+off.z,ry+Math.PI,0.72);straps.visible=true;}
function wp(obj,dx=0,dy=0,dz=0){const v=new THREE.Vector3(dx,dy,dz);obj.localToWorld(v);return v;}
function sky(){scene.background.set('#8fd3ff');hemi.color.set('#ffffff');hemi.groundColor.set('#7a9a5a');}
const FF=Math.PI;
const KX=0;// kitchen

// 1 intro
shot(0,1.2,(t,l)=>{pose(guy,t);doorOpen(0);place(guy,-0.25,0,0.55,0.3);guy.P.armR.rotation.set(0,0,2.2+0.08*Math.sin(t*3));
  setCam(-0.55+l*0.1,1.55,3.0-l*0.25,0.0,1.4,0,42);});
// 2 door opens
shot(1.2,1.9,(t,l)=>{pose(guy,t);place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);doorOpen(ease(l*1.6));
  setCam(-0.55,2.0,2.4,0.6,1.25,-0.4,46);});
// 3 ??? face
shot(1.9,3.5,(t,l)=>{pose(guy,t);doorOpen(1);place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.1);
  setCam(-0.2+l*0.05,1.76,-0.3+l*0.06,0.4,1.66,0.75,44);
  const n=Math.min(3,Math.floor(l*6));for(let i=0;i<n;i++)pops.push({txt:'?',x:640+i*95,y:420-i*40+(i%2)*30,size:110,col:'#fff',rot:(i-1)*0.15});});
// 4 timer
shot(3.5,5.7,(t,l)=>{pose(guy,t);doorOpen(1);place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);
  setCam(-2.5+l*0.25,1.55,2.3,0.35,1.1,0.0,42);
  const m=Math.min(20,Math.floor(ease(l*1.15)*20)),s=Math.floor((l*1734)%60);
  hud={title:'STARING AT FRIDGE',val:(m<20?String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'):'20:00'),sub:'MINUTES'};});
// 5 light off
shot(5.7,7.1,(t,l)=>{pose(guy,t);doorOpen(1);place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);
  const off=t>6.45;innerLight.intensity=off?0:3.5;
  if(off){scene.background.set('#2b2430');hemi.intensity=0.25;sun.intensity=0.25;fill.intensity=0.1;scene.environmentIntensity=0.06;}
  setCam(0.5,1.72,-0.75+l*0.05,0.4,1.62,0.75,46);
  if(off)pops.push({txt:'CLICK!',x:540,y:430,size:120,col:'#ffd23f',rot:-0.12});});
// 6 asleep
shot(7.1,8.6,(t,l)=>{doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.8);fFace.scale.setScalar(1+0.02*Math.sin(t*2.5));
  setCam(0.55,1.5,2.7-l*0.3,0.55,1.4,-0.2,40);
  ['Z','z','Z'].forEach((z,i)=>{const ph=((t*0.9+i/3)%1);pops.push({txt:z,x:640+ph*160+i*10,y:560-ph*260,size:80+i*20,col:'#ffffff',rot:0.2,alpha:1-ph});});});
// 7 tuck in
shot(8.6,9.4,(t,l)=>{doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.8);blanket.visible=true;pose(guy,t);
  blanket.position.y=lerp(1.4,0,ease((t-8.6)/0.4));place(guy,0.05,0,0.55,FF+0.35);
  const pat=Math.max(0,Math.sin((t-8.9)*12))*(t>8.9?1:0);guy.P.armR.rotation.set(-1.75+pat*0.3,0,0.1);guy.P.armL.rotation.set(-1.6+pat*0.25,0,-0.1);
  setCam(-1.5,1.8,2.6,0.35,1.4,-0.3,44);pops.push({txt:'TUCK TUCK',x:560,y:380,size:92,col:'#ff9a3c',rot:-0.08});});
// 8 bedtime story
shot(9.4,10.9,(t,l)=>{doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.8);blanket.visible=true;pose(guy,t);
  place(guy,-0.2,-0.5,0.9,FF*0.82);sitPose(guy);guy.P.armR.rotation.set(-1.2,0,0.35);guy.P.armL.rotation.set(-1.2,0,-0.35);
  book.visible=true;const bp=wp(guy.g,0,1.0,0.45);book.position.copy(bp);book.rotation.set(-0.5,guy.g.rotation.y,0);
  setCam(-1.9+l*0.2,1.1,2.9,0.2,0.9,-0.2,44);
  pops.push({txt:'ONCE UPON\nA TIME...',x:560,y:420,size:80,col:'#ffffff',rot:-0.04,bubble:true});});
// 9 cheese wakes
shot(10.9,13.0,(t,l)=>{doorOpen(1);innerLight.intensity=2.8;
  const open=ease((t-11.7)/0.25);cEyes.forEach(o=>{o.lid.rotation.x=lerp(Math.PI/2,Math.PI*0.95,open);});
  cheese.rotation.z=Math.sin(t*6)*0.03*(t>12.2?1:0);
  setCam(0.5-l*0.05,0.85,0.95-l*0.15,0.43,0.7,-0.4,38);
  if(t>11.75&&t<12.6)pops.push({txt:'?!',x:700,y:560,size:120,col:'#ffd23f',rot:0.1});});
// 10 take me to your leader
shot(13.0,14.3,(t,l)=>{doorOpen(1);innerLight.intensity=2.8;cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  cheese.rotation.z=Math.sin(t*5)*0.04;talk={m:cMouth,a:13.0,b:13.95,base:0.15};
  setCam(0.43,0.82,0.55-l*0.05,0.43,0.74,-0.4,36);
  pops.push({txt:'TAKE ME TO\nYOUR LEADER',x:540,y:420,size:92,col:'#ffffff',rot:-0.05,bubble:true});});
// 11 strap fridge to back
shot(14.3,16.5,(t,l)=>{pose(guy,t);place(guy,-0.2,0,1.3,0.75);guy.P.armL.rotation.set(-0.3,0,0.6);guy.P.armR.rotation.set(-0.3,0,-0.6);
  fridgeOnBack();doorOpen(0);cheese.visible=false;
  guy.P.eyes.forEach(o=>{o.brow.rotation.z=Math.PI/2+(o.x<0?-0.3:0.3);});
  setCam(0.9-l*0.2,0.7,4.4-l*0.4,-0.4,1.5,0.9,46);
  if(t>15.4)pops.push({txt:'LET\'S GO',x:540,y:380,size:110,col:'#ffd23f',rot:-0.08});});
// 12 sprint outside
shot(16.5,17.8,(t,l)=>{sky();sunAt(SX,0,-10-t*7);pose(guy,t,{idle:false});const z=-10-(t-16.5)*7;place(guy,SX+1.2,0,z,FF);run(guy,t);fridgeOnBack();doorOpen(0);
  setCam(SX+5.5,1.4,z+1.2,SX+1.2,1.2,z-0.4,40);speedLines=true;
  pops.push({txt:'WHOOSH',x:540,y:400,size:110,col:'#ffffff',rot:-0.1});});
// 13 cop pulls over
shot(17.8,20.7,(t,l)=>{sky();sunAt(SX,0,-30);flash(t);pose(guy,t);pose(cop,t);
  place(guy,SX+1.6,0,-30,-Math.PI/2);fridgeOnBack();doorOpen(0);
  place(cop,SX-0.3,0,-30,Math.PI/2);cars[0].g.position.set(SX-0.6,0,-26.5);cars[0].g.rotation.y=0.15;
  talk={m:cop.P.mouth,a:18.9,b:20.3,base:0.35};
  const front=t<19.6;
  if(front)setCam(SX+0.7,1.6,-25.6,SX+0.6,1.2,-30,46);else setCam(SX-1.4,1.85,-29.1,SX+1.6,1.5,-30.1,40);
  if(t<18.9)pops.push({txt:'WEE-OO',x:540,y:640,size:110,col:(Math.floor(t*6)%2?'#ff3b3b':'#3b7bff'),rot:-0.08});
  hud=t<18.9?{title:'SPEED',val:'47 KM/H',sub:'ON FOOT'}:null;});
// 14 open the door
shot(20.7,21.9,(t,l)=>{sky();sunAt(SX,0,-30);flash(t);pose(guy,t);pose(cop,t);
  place(guy,SX+2.0,0,-30.3,-Math.PI/2);fridgeAt(SX+1.3,0,-29.4,-Math.PI/2+0.25);doorOpen(ease((t-21.0)/0.5));cheese.visible=true;
  guy.P.armL.rotation.set(-1.2,0,0);
  place(cop,SX-0.3,0,-30,Math.PI/2);cars[0].g.position.set(SX-0.6,0,-26.5);cars[0].g.rotation.y=0.15;
  setCam(SX-3.4,2.3,-32.2,SX+1.0,1.0,-29.6,44);});
// 15 he's with me
shot(21.9,24.4,(t,l)=>{sky();sunAt(SX,0,-30);fridgeAt(SX+1.3,0,-29.4,-Math.PI/2+0.25);doorOpen(1);innerLight.intensity=2.4;cheese.visible=true;shades.visible=t>22.3;
  cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);cheese.rotation.z=Math.sin(t*4)*0.03;
  talk={m:cMouth,a:23.3,b:24.1,base:0.15};
  const c=wp(cheese,0,0.14,0);const dir=new THREE.Vector3(-1,0,0.25).normalize();
  setCam(c.x+dir.x*(1.05-l*0.1),c.y+0.05,c.z+dir.z*(1.05-l*0.1),c.x,c.y,c.z,38);
  if(t>22.3&&t<23.2)pops.push({txt:'*PUTS ON SHADES*',x:540,y:420,size:64,col:'#ffffff',rot:-0.04});
  if(t>23.25)pops.push({txt:'HE\'S WITH ME',x:540,y:420,size:92,col:'#ffffff',rot:-0.05,bubble:true});});
// 16 cop salutes
shot(24.4,25.3,(t,l)=>{sky();sunAt(SX,0,-30);flash(t);pose(cop,t);place(cop,SX-0.3,0,-30,Math.PI/2);
  cop.P.armR.rotation.set(0,0,-1.6+0*ease((t-24.5)/0.2));cop.P.armR.rotation.set(-0.2,0,2.4);
  cars[0].g.position.set(SX-0.6,0,-26.5);cars[0].g.rotation.y=0.15;
  const h=wp(cop.P.head);setCam(h.x+2.3,h.y-0.2,h.z+0.6,h.x,h.y-0.25,h.z,44);
  pops.push({txt:'*SALUTE*',x:540,y:420,size:84,col:'#ffd23f',rot:-0.06});});
// 17 escort lineup
shot(25.3,27.3,(t,l)=>{sky();flash(t);pose(guy,t,{idle:false});const z0=-40-(t-25.3)*6;sunAt(SX,0,z0);
  place(guy,SX,0,z0,FF);run(guy,t,12);fridgeOnBack();doorOpen(0);
  cars.forEach((c,i)=>{const side=i%2?1:-1;const row=Math.floor(i/2);c.g.position.set(SX+side*1.9,0,z0+3+row*4.2);c.g.rotation.y=Math.PI;});
  setCam(SX+0.4,1.1,z0-4.2,SX,1.2,z0+2,46);
  pops.push({txt:'WEE-OO WEE-OO',x:540,y:400,size:92,col:(Math.floor(t*6)%2?'#ff3b3b':'#3b7bff'),rot:-0.06});});
// 18 aerial convoy
shot(27.3,29.7,(t,l)=>{sky();flash(t);pose(guy,t,{idle:false});const z0=-70-(t-27.3)*8;sunAt(SX,0,z0);
  place(guy,SX,0,z0,FF);run(guy,t,12);fridgeOnBack();doorOpen(0);
  cars.forEach((c,i)=>{const side=i%2?1:-1;const row=Math.floor(i/2);c.g.position.set(SX+side*1.9,0,z0+3+row*4.2);c.g.rotation.y=Math.PI;});
  setCam(SX+7,15-l*2,z0-9,SX,0,z0+5,50);
  hud={title:'POLICE ESCORT',val:String(Math.min(10,1+Math.floor(l*14))),sub:'COP CARS'};});
// 19 airport
shot(29.7,30.5,(t,l)=>{sky();sunAt(AX,0,-20);plane.position.set(AX,1.9,-22);plane.rotation.set(0,0,0);
  pose(guy,t,{idle:false});place(guy,AX+3,0,-12+(t-29.7)*-2,FF+0.3);run(guy,t,12);fridgeOnBack();doorOpen(0);
  setCam(AX+9,2.5,-4,AX+1,2.5,-18,50);
  pops.push({txt:'GATE 4:20',x:540,y:400,size:96,col:'#ffd23f',rot:-0.06});});
// 20 first class
shot(30.5,32.2,(t,l)=>{scene.background.set('#f3ece0');sunAt(IX,0,0);pose(guy,t);
  place(guy,IX-0.65,-0.1,0.0,0);sitPose(guy);guy.P.armR.rotation.set(-1.4,0,-0.2);
  glass.visible=true;glass.position.copy(wp(guy.g,0.31,1.18,0.52));
  fridgeAt(IX+0.75,0.45,-0.15,0,0.62);doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.25);
  setCam(IX-0.3+l*0.1,1.6,3.0-l*0.2,IX+0.1,1.0,-0.1,52);
  pops.push({txt:'✦ FIRST CLASS ✦',x:540,y:400,size:80,col:'#ffd23f',rot:-0.04});});
// 21 window seat
shot(32.2,34.1,(t,l)=>{scene.background.set('#f3ece0');sunAt(IX,0,0);pose(guy,t);place(guy,IX-0.65,-0.1,0.0,0);sitPose(guy);
  fridgeAt(IX+0.75,0.45,-0.15,-0.5,0.62);doorOpen(0);fFace.visible=true;fE.forEach(o=>{o.lid.scale.y=0.01;o.pup.position.x=0.03;});
  belt.position.copy(wp(fridge,0,0.7,0.5));belt.rotation.set(0,fridge.rotation.y,0.1);
  setCam(IX-0.3,1.4,1.5-l*0.15,IX+0.9,1.25,-0.2,44);
  pops.push({txt:'♥',x:820,y:560,size:120,col:'#ff5a7a',rot:0.1});});
// 22 landing in switzerland
shot(34.1,35.9,(t,l)=>{sky();sunAt(MX,0,-10);plane.position.set(MX-8+l*10,7-l*4,-20+l*6);plane.rotation.set(0.12,Math.PI/2+0.4,-0.1);
  setCam(MX+6,3,8,MX,5,-16,50);
  hud={title:'NOW LANDING IN',val:'SWITZERLAND',sub:'ALTITUDE: VERY HIGH'};});
// 23 cheese meets family
shot(35.9,37.9,(t,l)=>{sky();sunAt(MX,0,0);
  kidCheese.position.set(MX+0.2-0*l,0.0+Math.abs(Math.sin(t*9))*0.18,2.4-l*1.4);kidCheese.scale.setScalar(1.6);
  wheels.forEach((w,i)=>{w.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);w.g.rotation.y=Math.sin(t*3+i)*0.08;});
  kidFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);kidCheese.rotation.y=Math.PI;
  setCam(MX+0.1,1.6,5.4-l*0.4,MX,0.8,0,44);
  if(t>36.6)pops.push({txt:'MOM?! DAD?!',x:540,y:400,size:92,col:'#ffffff',rot:-0.05,bubble:true});});
// 24 everyone cries
shot(37.9,39.7,(t,l)=>{sky();sunAt(MX,0,0);kidCheese.position.set(MX+0.2,0,1.2);kidCheese.scale.setScalar(1.6);kidCheese.rotation.y=Math.PI;
  wheels.forEach((w,i)=>{w.f.eyes.forEach(o=>{o.lid.rotation.x=Math.PI*0.75;cry(wp(o.e,0,-0.03,0.05),t+i*0.3,3,1.3);});w.g.rotation.z=Math.sin(t*14+i)*0.03;});
  setCam(MX-0.2,1.5,3.6-l*0.3,MX-0.2,1.1,0,44);
  pops.push({txt:'SOB!',x:300,y:420,size:110,col:'#7cc8ff',rot:-0.15});if(t>38.6)pops.push({txt:'SOB!',x:780,y:520,size:96,col:'#7cc8ff',rot:0.12});});
// 25 pilot cries
shot(39.7,41.5,(t,l)=>{sky();sunAt(MX,0,0);pose(pilot,t);place(pilot,MX+2.6,0,1.5,-0.5);
  pilot.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;cry(wp(o.e,0,-0.06,0.1),t,3,1);});pilot.P.armR.rotation.set(-2.2,0,0.4);
  pilot.P.mouth.scale.set(1.4,0.9+0.3*Math.sin(t*20),0.5);
  const h=wp(pilot.P.head);setCam(h.x-0.7,h.y,h.z+1.4-l*0.15,h.x,h.y-0.05,h.z,40);
  pops.push({txt:'SOB!',x:760,y:430,size:110,col:'#7cc8ff',rot:0.12});});
// 26 crowned king
shot(41.5,43.6,(t,l)=>{sky();sunAt(MX+8,3,-12);pose(guy,t);place(guy,MX+8,3.2,-12,0.2);guy.P.goldCrown.visible=true;guy.P.armL.rotation.set(0,0,0.9);guy.P.armR.rotation.set(0,0,-0.9);
  wheels.forEach((w,i)=>{w.g.position.set(MX+5.5+i*2.4,0,-8.5+i*0.4);w.g.rotation.set(0.35*Math.max(0,Math.sin(t*4+i)),-0.4+i*0.25,0);});
  kidCheese.position.set(MX+7.6,0,-8.5);kidCheese.scale.setScalar(1.6);kidCheese.rotation.set(0,0,0);
  setCam(MX+8.6,2.8,-5.2+l*0.3,MX+8,4.2,-12,46);
  hud={title:'NEW RULER',val:'KING YOU',sub:'OF CHEESE MOUNTAIN'};});
// 27 milk expires
shot(43.6,45.8,(t,l)=>{sky();sunAt(MX+12,0,0);bigCarton.g.position.set(MX+12,0,4);bigCarton.g.scale.setScalar(1.6);
  bigCarton.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);bigCarton.g.rotation.z=Math.sin(t*20)*0.02*(t>44.7?1:0);
  setCam(MX+12,1.0,6.3-l*0.2,MX+12,0.9,4,42);
  if(t>44.7){const s=t<44.85?1.6-(t-44.7)*4:1;pops.push({txt:'EXPIRED',x:540,y:820,size:150*s,col:'#ff3b3b',rot:-0.2});}});
// 28 civil war
shot(45.8,46.9,(t,l)=>{sky();sunAt(MX,0,0);shake=0.12;
  cartons.forEach((c,i)=>{c.g.position.set(MX+1.5-l*0.5+(i%2)*0.5,Math.abs(Math.sin(t*10+i))*0.25,-1+i*0.55);c.g.rotation.y=-0.65;c.g.scale.setScalar(0.9);});
  wheels.forEach((w,i)=>{w.g.position.set(MX-1.4+l*0.5,Math.abs(Math.sin(t*9+i))*0.2,-0.6+i*1.1);w.g.rotation.set(0,0.65,0);w.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);});
  booms.forEach((b,i)=>{const ph=((t*2.2+i*0.37)%1);b.position.set(MX+(i-4)*0.45,0.4+ph*1.8,-2.2-(i%3)*0.6);b.scale.setScalar(0.15+ph*0.6);});
  setCam(MX,2.4,7.6,MX,0.8,0,52);
  pops.push({txt:'BOOM',x:300+Math.sin(t*30)*10,y:420,size:130,col:'#ff8a1f',rot:-0.15});if(t>46.3)pops.push({txt:'BOOM',x:760,y:560,size:120,col:'#ff8a1f',rot:0.12});});
// 29 wake up on floor hugging fridge
shot(46.9,49.2,(t,l)=>{lying(t,0.9);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.98);
  setCam(-0.1+l*0.2,4.6-l*0.4,2.6,-0.05,0,1.35,48);
  pops.push({txt:'Z',x:300,y:520-((t*1.2)%1)*120,size:90,col:'#fff',rot:0.2,alpha:1-((t*1.2)%1)});});
// 30 salami crown close-up
shot(49.2,51.0,(t,l)=>{lying(t,t>50.0?-0.1:0.9);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.98);
  const h=wp(guy.P.head);setCam(h.x-0.1,h.y+1.55-l*0.2,h.z+0.75,h.x,h.y,h.z,44);
  if(t>50.05)pops.push({txt:'?',x:720,y:460,size:120,col:'#fff',rot:0.15});});
// 31 dad walks in
shot(51.0,52.2,(t,l)=>{pose(dad,t,{idle:false});place(dad,-2.7+l*1.1,0,3.0,Math.PI/2);walk(dad,t);lying(t,-0.1);
  setCam(0.6,1.7,6.4,-1.6,0.9,2.2,50);});
// 32 looks at empty fridge (upright, open, empty)
shot(52.2,53.5,(t,l)=>{pose(dad,t);place(dad,-0.7,0,1.2,2.5);
  fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);innerLight.intensity=2.5;[milk,ketchup,jar,cheese].forEach(o=>o.visible=false);
  setCam(-1.9+l*0.15,1.9,2.7,0.5,1.1,-0.5,44);
  hud={title:'FRIDGE CONTENTS',val:'0',sub:'ITEMS'};});
// 33 looks at crown
shot(53.5,55.2,(t,l)=>{pose(dad,t);place(dad,-1.6,0,3.0,2.45);dad.P.head.rotation.x=0.45;lying(t,-0.1);
  setCam(1.0,2.5,4.6,-0.7,0.6,1.7,46);
  pops.push({txt:'...',x:420,y:420,size:120,col:'#fff',rot:0});});
// 34 dad asks
shot(55.2,56.6,(t,l)=>{pose(dad,t);place(dad,-1.6,0,3.0,2.45);angry(dad);talk={m:dad.P.mouth,a:55.2,b:56.5,base:0.35};
  const h=wp(dad.P.head);const d=new THREE.Vector3(Math.sin(2.45),0,Math.cos(2.45));
  setCam(h.x+d.x*(1.25-l*0.15),h.y+0.02,h.z+d.z*(1.25-l*0.15),h.x,h.y-0.02,h.z,40);
  pops.push({txt:'?!',x:760,y:440,size:120,col:'#ff3b3b',rot:0.12});});
// 35 follow
shot(56.6,60.2,(t,l)=>{pose(guy,t);place(guy,-0.3,0,1.2,0.15);guy.P.salami.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));
  fridgeAt(0.62,0,-0.6,0,1,0);doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.01);
  setCam(-0.1,1.5,4.6-l*0.3,-0.2,1.55,0.6,44);follow=l;});

function env(t){return ENV[Math.floor(t*FPS)]||0;}
function drawText(txt,x,y,size,col,rot=0,alpha=1,bubble=false){
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(rot);
  ctx.font=`900 ${size}px M`;ctx.textAlign='center';ctx.textBaseline='middle';
  const lines=txt.split('\n');
  if(bubble){const wmax=Math.max(...lines.map(s=>ctx.measureText(s).width));const hh=lines.length*size*1.1;
    ctx.fillStyle='#ffffff';ctx.strokeStyle='#111';ctx.lineWidth=10;
    ctx.beginPath();ctx.roundRect(-wmax/2-50,-hh/2-40,wmax+100,hh+80,50);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-40,hh/2+36);ctx.lineTo(10,hh/2+130);ctx.lineTo(40,hh/2+36);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffffff';ctx.fillRect(-36,hh/2+30,72,14);col='#111';}
  lines.forEach((s,i)=>{const yy=(i-(lines.length-1)/2)*size*1.1;
    if(!bubble){ctx.lineJoin='round';ctx.lineWidth=size*0.2;ctx.strokeStyle='#111';ctx.strokeText(s,0,yy);}
    ctx.fillStyle=col;ctx.fillText(s,0,yy);});
  ctx.restore();}
function drawHud(h){ctx.save();ctx.font='900 104px M';const vw=ctx.measureText(h.val).width;ctx.font='800 34px M';const tw=ctx.measureText(h.title).width;
  const w=Math.max(520,vw+110,tw+110),hh=250,x=(W-w)/2,y=300;
  ctx.fillStyle='rgba(22,28,48,0.94)';ctx.strokeStyle='#e0b64a';ctx.lineWidth=6;ctx.beginPath();ctx.roundRect(x,y,w,hh,26);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f1c453';ctx.font='800 34px M';ctx.fillText(h.title,W/2,y+52);
  ctx.fillStyle='#fff';ctx.font='900 104px M';ctx.fillText(h.val,W/2,y+135);ctx.font='800 26px M';ctx.fillText(h.sub,W/2,y+208);ctx.restore();}
function caption(t){let w=null;for(const x of WORDS){if(t>=x[1]-0.02)w=x;else break;}
  if(!w||t>w[2]+0.6)return;
  let s=w[0].toUpperCase().replace(/[.,?!]+$/,'').replace(/FUCKING/,'F*CKING');
  const k=KEY.has(w[0].toUpperCase());const age=t-w[1];const pop=age<0.08?0.85+age*1.9:1;
  ctx.save();ctx.translate(W/2,1180);ctx.scale(pop,pop);ctx.font='900 118px M';ctx.textAlign='center';ctx.textBaseline='middle';
  const mw=ctx.measureText(s).width;if(mw>940){const f=940/mw;ctx.scale(f,f);}
  ctx.lineJoin='round';ctx.lineWidth=26;ctx.strokeStyle='#111';ctx.strokeText(s,0,0);ctx.fillStyle=k?'#ffe23a':'#ffffff';ctx.fillText(s,0,0);ctx.restore();}
function drawFollow(l,t){const cx=540,cy=250,r=95;ctx.save();
  const sc=l<0.08?l/0.08:1;ctx.translate(cx,cy);ctx.scale(sc,sc);
  ctx.fillStyle='#bfe3ff';ctx.strokeStyle='#f1c453';ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.stroke();
  ctx.save();ctx.beginPath();ctx.arc(0,0,r-5,0,7);ctx.clip();ctx.fillStyle='#1d1d1f';ctx.beginPath();ctx.ellipse(0,95,70,55,0,0,7);ctx.fill();
  ctx.fillStyle='#f5cfa6';ctx.beginPath();ctx.arc(0,-5,48,0,7);ctx.fill();ctx.fillStyle='#5a3519';ctx.beginPath();ctx.arc(0,-18,50,Math.PI,0);ctx.fill();
  ctx.fillStyle='#e7867f';[-17,17].forEach(x=>{ctx.beginPath();ctx.arc(x,0,10,0,7);ctx.fill();});ctx.fillStyle='#5a3a22';[-17,17].forEach(x=>{ctx.beginPath();ctx.arc(x,2,4,0,7);ctx.fill();});ctx.restore();
  const done=t>58.15;ctx.fillStyle=done?'#2fc15a':'#ff2d55';ctx.beginPath();ctx.arc(62,62,30,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();
  if(done){ctx.moveTo(48,62);ctx.lineTo(58,73);ctx.lineTo(77,50);}else{ctx.moveTo(62,48);ctx.lineTo(62,76);ctx.moveTo(48,62);ctx.lineTo(76,62);}ctx.stroke();ctx.restore();
  // cursor
  const k=ease((t-57.2)/0.8);const px=lerp(880,cx+70,k),py=lerp(700,cy+70,k);const press=(t>58.0&&t<58.25)?0.85:1;
  ctx.save();ctx.translate(px,py);ctx.scale(1.6*press,1.6*press);ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();
  ctx.moveTo(0,0);ctx.lineTo(0,34);ctx.lineTo(9,26);ctx.lineTo(16,40);ctx.lineTo(22,37);ctx.lineTo(15,23);ctx.lineTo(26,23);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}

window.renderFrame=function(f){
  const t=f/FPS;pops=[];hud=null;talk=null;shake=0;speedLines=false;follow=null;
  scene.background.set('#f3dfb8');hemi.color.set('#fff8ee');hemi.groundColor.set('#b08a6a');hemi.intensity=0.85;sun.intensity=2.1;fill.intensity=0.45;scene.environmentIntensity=0.3;sunAt(0,0,0);
  hidePeople();resetTears();hideCars();booms.forEach(b=>b.position.y=-50);
  fridgeAt(0.55,0,-0.6,0,1,0);straps.visible=false;book.visible=false;glass.visible=false;belt.position.y=-50;shades.visible=false;
  [milk,ketchup,jar,cheese].forEach(o=>o.visible=true);
  fFace.visible=false;fFace.scale.setScalar(1);blanket.visible=false;fE.forEach(o=>{o.lid.scale.y=0.01;o.pup.position.x=0;});
  cEyes.forEach(o=>o.lid.rotation.x=Math.PI/2);cheese.rotation.z=0;
  plane.position.set(AX,1.9,-22);plane.rotation.set(0,0,0);
  wheels.forEach((w,i)=>{w.g.position.set(MX-1.4+i*1.5,0,-0.3+i*0.15);w.g.rotation.set(0,0,0);w.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);});
  kidCheese.position.set(0,-50,0);cartons.forEach(c=>c.g.position.y=-50);bigCarton.g.position.y=-50;
  people.forEach(p=>p.P.mouth.scale.set(1.1,0.35,0.4));
  const sh=S.find(s=>t>=s.a&&t<s.b)||S[S.length-1];
  const l=Math.min(1,(t-sh.a)/(sh.b-sh.a));
  sh.fn(t,l);
  cMouth.scale.y=0.15;
  if(talk){const on=t>talk.a&&t<talk.b;const v=on?Math.min(1,env(t)*9):0;talk.m.scale.y=talk.base+v*(talk.m===cMouth?1.1:0.9);}
  const since=t-sh.a;if(since<0.12)cam.position.x+=(0.12-since)*0.15;
  if(shake){cam.position.x+=Math.sin(t*90)*shake;cam.position.y+=Math.cos(t*77)*shake;}
  renderer.render(scene,cam);
  ctx.drawImage(renderer.domElement,0,0,W,H);
  if(speedLines){ctx.save();ctx.strokeStyle='rgba(255,255,255,0.7)';ctx.lineCap='round';for(let i=0;i<14;i++){const y=(i*137+((t*2400)%1920))%1920;const x=(i*311)%1080;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+260,y);ctx.stroke();}ctx.restore();}
  if(hud)drawHud(hud);
  pops.forEach(p=>drawText(p.txt,p.x,p.y,p.size,p.col,p.rot,p.alpha??1,p.bubble));
  if(follow!==null)drawFollow(follow,t);
  caption(t);
  return out.toDataURL('image/jpeg',0.9);
};
document.fonts.load('900 50px M').then(()=>document.fonts.load('800 50px M')).then(()=>{window.READY=true;});
</script></body></html>
