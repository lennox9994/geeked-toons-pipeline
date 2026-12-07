
// =================== VIDEO 4: MILK ===================
const mom=makeGuy({shirt:'#d8547e',pants:'#4a4f63',hair:'#6a3a1e',geek:false,hairStyle:'bun',shoe:'#f4f4f4'});
const guard=makeGuy({shirt:'#20283a',pants:'#20283a',hair:'#2a1a10',geek:false,hat:'cop',hairStyle:'short',shoe:'#111',skin:'#c99068',nose:'#b97d58'});
const boss=makeGuy({shirt:'#2f7fd8',pants:'#3a3a3a',hair:'#5a5a5a',geek:false,hairStyle:'bald',mustache:true,tie:'#c8202c',shoe:'#3a2010'});
const corp=makeGuy({shirt:'#1c2a4a',pants:'#1c2a4a',hair:'#d2d2d2',geek:false,hairStyle:'short',tie:'#e0b64a',shoe:'#111',glasses:true});
const allP=[guy,cop,pilot,dad,mom,guard,boss,corp];
// guy extras: manager vest
const vest=new THREE.Group();guy.g.add(vest);
{const vm=mat('#2f9a4a',{r:0.7});[-1,1].forEach(s=>mesh(rbox(0.2,0.62,0.06,0.03),vm,[s*0.15,1.0,0.19],vest));mesh(rbox(0.16,0.07,0.02,0.01),mat('#ffffff'),[0.15,1.15,0.23],vest);}
vest.visible=false;
// ---------- hero milk ----------
function makeMilk(){const g=new THREE.Group();scene.add(g);const body=new THREE.Group();g.add(body);
  mesh(rbox(0.34,0.5,0.34,0.03),mat('#ffffff'),[0,0.36,0],body);mesh(rbox(0.345,0.12,0.345,0.02),mat('#3a8ad9'),[0,0.52,0],body);
  const top=mesh(new THREE.ConeGeometry(0.245,0.18,4),mat('#ffffff'),[0,0.7,0],body);top.rotation.y=Math.PI/4;
  const cow=mesh(rbox(0.12,0.06,0.01,0.01),mat('#3a8ad9'),[0,0.22,0.175],body);
  const f=makeFace(body,{r:0.055,y:0.42,dx:0.08,z:0.175,lidCol:'#ffffff',mouthR:0.045});
  const arms=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.18,0.38,0);body.add(p);mesh(cap(0.025,0.14),mat('#ffffff'),[0,-0.09,0],p);mesh(sph(0.035),mat('#ffffff'),[0,-0.18,0],p);p.rotation.z=s*0.3;arms.push(p);});
  [-0.08,0.08].forEach(x=>{mesh(cap(0.025,0.08),mat('#ffffff'),[x,0.06,0],g);mesh(sph(0.04),mat('#3a8ad9'),[x,0.01,0.02],g);});
  return {g,body,f,arms};}
const milky=makeMilk();
function milkLook(dx){milky.f.eyes.forEach(o=>{o.e.children[1].position.x=dx;});}
// ---------- SUPERMARKET (x=700) ----------
const MKX=700;
const tileTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#e9eef2';g.fillRect(0,0,w,h);g.strokeStyle='#c9d2da';g.lineWidth=4;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke();}});
tileTex.wrapS=tileTex.wrapT=THREE.RepeatWrapping;tileTex.repeat.set(8,8);
const mfloor=mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({map:tileTex,roughness:0.35}),[MKX,0,-1]);mfloor.rotation.x=-Math.PI/2;mfloor.castShadow=false;
const mwall=mesh(new THREE.PlaneGeometry(30,8),mat('#f3e9d2',{r:0.9}),[MKX,4,-10.5]);mwall.castShadow=false;
const signTex=(txt,bg,fg,w=512,h=128)=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='900 '+Math.floor(h*0.55)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4);});
const prodGeo=new THREE.BoxGeometry(1,1,1);const prodMat=new THREE.MeshStandardMaterial({roughness:0.55});
const PROD=new THREE.InstancedMesh(prodGeo,prodMat,1400);PROD.castShadow=true;PROD.receiveShadow=true;scene.add(PROD);let pc=0;const tmpM=new THREE.Matrix4(),tmpC=new THREE.Color();
const pcols=['#e33b4c','#f2c230','#3b7be3','#3fae5a','#f28a2a','#8a5ad8','#ffffff','#2ab0c9','#e85aa8','#c9a24a'];
function addProd(x,y,z,w,h,d,c){tmpM.makeScale(w,h,d);tmpM.setPosition(x,y+h/2,z);PROD.setMatrixAt(pc,tmpM);PROD.setColorAt(pc,tmpC.set(c));pc++;}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
function shelfUnit(x,z,len,rotY,kind){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotY;scene.add(g);
  mesh(rbox(len,2.2,0.12,0.03),mat('#d8dde2',{r:0.5}),[0,1.1,-0.3],g);
  [0.08,0.6,1.12,1.64].forEach(y=>mesh(rbox(len,0.05,0.62,0.02),mat('#c2c8ce',{r:0.4}),[0,y,0],g));
  g.updateMatrixWorld();
  [0.11,0.63,1.15,1.67].forEach(y=>{let px=-len/2+0.1;while(px<len/2-0.15){const w=kind==='cereal'?0.3:0.18+rnd()*0.14;const h=kind==='cereal'?0.42:0.16+rnd()*0.26;const c=pcols[Math.floor(rnd()*pcols.length)];
    const v=new THREE.Vector3(px+w/2,y,0.05);g.localToWorld(v);const ww=Math.abs(Math.cos(rotY))>0.5?w*0.95:0.4,dd=Math.abs(Math.cos(rotY))>0.5?0.4:w*0.95;addProd(v.x,v.y,v.z,ww,h,dd,c);px+=w;}});
  return g;}
// cereal aisle (aisle center x=MKX, runs along z)
[-1,1].forEach(s=>{for(let k=0;k<2;k++)shelfUnit(MKX+s*1.45,-5+k*4.2,4,s*Math.PI/2*-1,'cereal');});
// other aisles for depth
[-1,1].forEach(s=>{for(let k=0;k<2;k++){shelfUnit(MKX+s*4.6,-5+k*4.2,4,-s*Math.PI/2,'mix');shelfUnit(MKX+s*4.6+s*0.75,-5+k*4.2,4,s*Math.PI/2,'mix');}});
// dairy wall
const dairy=new THREE.Group();dairy.position.set(MKX,0,-9.8);scene.add(dairy);
mesh(rbox(9,2.6,0.1,0.03),mat('#f4f4f4',{r:0.4}),[0,1.3,-0.4],dairy);[-4.45,4.45].forEach(x=>mesh(rbox(0.1,2.6,0.9,0.03),mat('#f4f4f4'),[x,1.3,0],dairy));mesh(rbox(9,0.2,0.9,0.03),mat('#f4f4f4'),[0,2.6,0],dairy);mesh(rbox(9,0.3,0.9,0.03),mat('#f4f4f4'),[0,0.15,0],dairy);
const dLight=new THREE.PointLight(0xeaf6ff,6,6,1.2);dLight.position.set(0,2.2,0.6);dairy.add(dLight);
[0.4,0.95,1.5,2.05].forEach(y=>mesh(new THREE.BoxGeometry(8.6,0.04,0.5),mat('#cfe0e6',{r:0.3}),[0,y,0.3],dairy));
mesh(new THREE.PlaneGeometry(4,0.5),new THREE.MeshStandardMaterial({map:signTex('DAIRY','#3a8ad9','#ffffff')}),[0,3.0,0.0],dairy);
[0.42,0.97,1.52,2.07].forEach(y=>{for(let x=-4.1;x<4.1;x+=0.24){if(y===0.97&&Math.abs(x-0.02)<0.25)continue;addProd(MKX+x,y,-9.48,0.18,0.32,0.18,rnd()<0.75?'#ffffff':'#f2c230');}});
// bakery (x=MKX+7)
const bakery=new THREE.Group();bakery.position.set(MKX+7.5,0,-3);scene.add(bakery);
mesh(rbox(1.2,1.0,4.5,0.05),mat('#c8935a',{r:0.6}),[0,0.5,0],bakery);mesh(rbox(1.3,0.06,4.6,0.03),mat('#f4ead6'),[0,1.03,0],bakery);
const loafM=mat('#c98a3a',{r:0.6});for(let i=0;i<10;i++){const l=mesh(cap(0.12,0.3),loafM,[(i%2)*0.3-0.15,1.18,-2+i*0.42],bakery);l.rotation.x=Math.PI/2;}
mesh(new THREE.PlaneGeometry(2.6,0.5),new THREE.MeshStandardMaterial({map:signTex('BAKERY','#c98a3a','#ffffff')}),[-0.66,2.4,0],bakery).rotation.y=-Math.PI/2;
const breads=[];for(let i=0;i<16;i++){const b=mesh(cap(0.12,0.3),loafM,[0,-60,0]);breads.push(b);}
// exit gates
const gates=[];[-0.9,0.9].forEach(x=>{const g=mesh(rbox(0.15,1.5,0.6,0.05),mat('#e8e8ec',{r:0.3}),[MKX+x,0.75,5.5]);const strip=mesh(rbox(0.16,1.2,0.08,0.03),mat('#ff2a2a',{e:'#ff0000',ei:0}),[MKX+x,0.8,5.82]);gates.push(strip);});
mesh(new THREE.PlaneGeometry(3,0.5),new THREE.MeshStandardMaterial({map:signTex('EXIT','#2fa84a','#ffffff')}),[MKX,2.5,5.6]).rotation.y=Math.PI;
// banana display + banner (x=MKX-8)
const bananaArea=new THREE.Group();bananaArea.position.set(MKX-8,0,-3);scene.add(bananaArea);
mesh(rbox(2.2,0.8,1.4,0.08),mat('#8a5a32'),[0,0.4,0],bananaArea);
const banM=mat('#ffd93a',{r:0.5});for(let i=0;i<46;i++){const b=mesh(cap(0.05,0.22),banM,[-0.9+rnd()*1.8,0.85+rnd()*0.3,-0.55+rnd()*1.1],bananaArea);b.rotation.set(rnd()*3,rnd()*3,rnd()*3);}
const banner=mesh(new THREE.PlaneGeometry(4.4,0.9),new THREE.MeshStandardMaterial({map:signTex('FREE BANANA DAY','#ffd93a','#c8202c',1024,200),side:THREE.DoubleSide}),[0,2.7,0],bananaArea);banner.visible=false;
const podium=new THREE.Group();scene.add(podium);mesh(rbox(0.8,1.15,0.5,0.06),mat('#2f9a4a'),[0,0.58,0],podium);
const trophy=new THREE.Group();scene.add(trophy);{const gm=new THREE.MeshStandardMaterial({color:'#f2c230',metalness:0.7,roughness:0.2});
  mesh(new THREE.CylinderGeometry(0.16,0.08,0.24,24),gm,[0,0.2,0],trophy);mesh(new THREE.CylinderGeometry(0.03,0.03,0.12,10),gm,[0,0.04,0],trophy);mesh(rbox(0.2,0.06,0.2,0.02),gm,[0,-0.02,0],trophy);
  [-1,1].forEach(s=>{const h=mesh(new THREE.TorusGeometry(0.07,0.015,8,16),gm,[s*0.17,0.22,0],trophy);h.rotation.y=Math.PI/2;});}
// shopping cart
const cart=new THREE.Group();scene.add(cart);
{const wire=new THREE.MeshStandardMaterial({color:'#b9c2cc',metalness:0.5,roughness:0.3});const gl=new THREE.MeshStandardMaterial({color:'#b9c2cc',transparent:true,opacity:0.35,metalness:0.3,roughness:0.3});
 mesh(new THREE.BoxGeometry(0.62,0.5,0.95),gl,[0,0.75,0],cart);
 [[-0.31,0],[0.31,0]].forEach(([x])=>{mesh(new THREE.BoxGeometry(0.02,0.5,0.95),wire,[x,0.75,0],cart);});
 [[0.475],[-0.475]].forEach(([z])=>mesh(new THREE.BoxGeometry(0.62,0.5,0.02),wire,[0,0.75,z],cart));
 mesh(new THREE.BoxGeometry(0.62,0.02,0.95),wire,[0,0.5,0],cart);
 const hd=mesh(cap(0.025,0.6),mat('#d8342c'),[0,1.05,-0.55],cart);hd.rotation.z=Math.PI/2;
 [[-0.26,0.4],[0.26,0.4],[-0.26,-0.4],[0.26,-0.4]].forEach(([x,z])=>{mesh(new THREE.CylinderGeometry(0.012,0.012,0.4,6),wire,[x,0.3,z],cart);const w=mesh(new THREE.CylinderGeometry(0.06,0.06,0.04,12),mat('#222'),[x,0.07,z],cart);w.rotation.z=Math.PI/2;});}
// crowd (simple)
const crowdP=[];const ccols=['#3b7be3','#e33b4c','#3fae5a','#f2a33a','#8a5ad8','#2ab0c9','#e85aa8','#f4f4f4','#c9a24a','#4a4f63'];
for(let i=0;i<14;i++){const g=new THREE.Group();scene.add(g);mesh(cap(0.22,0.45),mat(ccols[i%10],{r:0.7}),[0,0.65,0],g);mesh(sph(0.24),mat(i%3?'#f5cfa6':'#c99068'),[0,1.32,0],g);
  [-1,1].forEach(s=>{const a=mesh(cap(0.07,0.35),mat(ccols[i%10]),[s*0.28,1.15,0],g);a.rotation.z=s*2.6;});[-0.09,0.09].forEach(x=>mesh(sph(0.04),mat('#111'),[x,1.36,0.21],g));
  const b=mesh(cap(0.05,0.22),banM,[0.32,1.62,0.05],g);b.rotation.z=0.4;crowdP.push(g);}
function hideCrowd(){crowdP.forEach(c=>c.position.set(0,-60,0));}
// banana pile carried
const pile=new THREE.Group();scene.add(pile);for(let i=0;i<40;i++){const b=mesh(cap(0.05,0.24),banM,[(rnd()-0.5)*0.55,rnd()*0.9,(rnd()-0.5)*0.35],pile);b.rotation.set(rnd()*3,rnd()*3,rnd()*3);}
// cereal boxes flying
const flyBoxes=[];for(let i=0;i<10;i++){const b=mesh(rbox(0.3,0.42,0.12,0.02),mat(pcols[i%10]),[0,-60,0]);flyBoxes.push(b);}
const crate=mesh(rbox(0.6,0.8,0.6,0.04),mat('#c8935a'),[MKX+6.7,0.4,2.4]);
