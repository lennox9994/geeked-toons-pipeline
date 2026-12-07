
// =================== 5 PREVIEWS ===================
const PV=window.PV||'a';
const mom=makeGuy({shirt:'#d8547e',pants:'#4a4f63',hair:'#6a3a1e',geek:false,hairStyle:'bun',shoe:'#f4f4f4'});
const allP=[guy,cop,pilot,dad,mom];
const signTex2=(txt,bg,fg,w=512,h=128)=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='900 '+Math.floor(h*0.55)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4);});
let flashW=0,swirlK=0;
// crowd
const crowdP=[];const ccols=['#3b7be3','#e33b4c','#3fae5a','#f2a33a','#8a5ad8','#2ab0c9','#e85aa8','#f4f4f4','#c9a24a','#4a4f63'];
for(let i=0;i<12;i++){const g=new THREE.Group();scene.add(g);mesh(cap(0.22,0.45),mat(ccols[i%10],{r:0.7}),[0,0.65,0],g);mesh(sph(0.24),mat(i%3?'#f5cfa6':'#c99068'),[0,1.32,0],g);
  [-1,1].forEach(s=>{const a=mesh(cap(0.07,0.35),mat(ccols[i%10]),[s*0.28,1.15,0],g);a.rotation.z=s*2.6;});[-0.09,0.09].forEach(x=>mesh(sph(0.04),mat('#111'),[x,1.36,0.21],g));
  const hd=new THREE.Group();hd.position.set(0,1.55,-0.05);g.add(hd);for(let k=0;k<5;k++){const f=mesh(new THREE.ConeGeometry(0.06,0.5,8),mat(['#ff3fa4','#ffd23f','#3fd8ff','#7aff5a','#ff8a1f'][k]),[(k-2)*0.08,0.2,0],hd);f.rotation.z=(k-2)*0.25;}
  crowdP.push(g);}
function hideCrowd(){crowdP.forEach(c=>c.position.set(0,-60,0));}
// confetti
const conf=[];for(let i=0;i<70;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(0.08,0.12),new THREE.MeshBasicMaterial({color:['#ff3fa4','#ffd23f','#3fd8ff','#7aff5a','#ff8a1f','#ffffff'][i%6],side:THREE.DoubleSide}));scene.add(c);conf.push(c);}
function confetti(cx,cz,t){conf.forEach((c,i)=>{const ph=((t*0.35+i*0.137)%1);c.position.set(cx+((i*0.731)%1-0.5)*7,5-ph*5,cz+((i*0.377)%1-0.5)*5);c.rotation.set(t*3+i,t*2+i,0);});}
function hideConf(){conf.forEach(c=>c.position.y=-60);}
// ---- CARNIVAL (x=1000)
const CX=1000;
{const g=mesh(new THREE.PlaneGeometry(30,30),mat('#e8b070',{r:0.9}),[CX,0,0]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 ['#ff5a7a','#ffd23f','#3fd8ff','#7aff5a','#ff8a1f','#b05aff'].forEach((c,i)=>{[-1,1].forEach(s=>mesh(rbox(3,4+(i%3),3,0.1),mat(c,{r:0.7}),[CX+s*6,2+(i%3)/2,-8+i*3.2]));});
 const fl=new THREE.Group();fl.position.set(CX,0,-1.5);scene.add(fl);mesh(rbox(4,0.9,2.6,0.15),mat('#ff3fa4',{r:0.6}),[0,0.45,0],fl);
 for(let i=0;i<16;i++)mesh(sph(0.18,12),mat(['#ffd23f','#ffffff','#7aff5a'][i%3]),[-1.9+i*0.25,0.95,1.25],fl);
 mesh(rbox(1.2,1.6,1.2,0.3),mat('#ffd23f'),[0,1.7,-0.5],fl);}
// ---- ANTARCTICA (x=1080)
const AX2=1080;
{const g=mesh(new THREE.PlaneGeometry(60,60),mat('#f4fbff',{r:0.6}),[AX2,0,-10]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 [[-6,-12,3,6],[5,-14,4,8],[12,-9,2,4],[-12,-8,2,5]].forEach(([x,z,r,h])=>mesh(new THREE.ConeGeometry(r,h,6),mat('#dff2ff',{r:0.4}),[AX2+x,h/2,z]));}
const penguin=new THREE.Group();scene.add(penguin);
{mesh(cap(0.32,0.45),mat('#1d1d24'),[0,0.62,0],penguin);const b=mesh(sph(0.3),mat('#ffffff'),[0,0.55,0.1],penguin);b.scale.set(0.9,1.2,0.6);mesh(sph(0.26),mat('#1d1d24'),[0,1.2,0],penguin);
 [-0.09,0.09].forEach(x=>{mesh(sph(0.06),mat('#fff'),[x,1.25,0.21],penguin);mesh(sph(0.03),mat('#111'),[x,1.25,0.26],penguin);});
 mesh(new THREE.ConeGeometry(0.06,0.16,12),mat('#f2a33a'),[0,1.15,0.28],penguin).rotation.x=Math.PI/2;
 [-0.12,0.12].forEach(x=>mesh(rbox(0.14,0.04,0.2,0.02),mat('#f2a33a'),[x,0.02,0.08],penguin));
 const card=new THREE.Group();card.position.set(0.38,1.05,0.2);penguin.add(card);mesh(new THREE.BoxGeometry(0.45,0.35,0.02),new THREE.MeshStandardMaterial({map:signTex2('2/10','#ffffff','#c8202c',256,192)}),[0,0.2,0],card);mesh(cap(0.05,0.2),mat('#1d1d24'),[-0.1,-0.05,0],card).rotation.z=0.8;
 [-0.38].forEach(x=>{const w=mesh(cap(0.05,0.3),mat('#1d1d24'),[x,0.7,0],penguin);w.rotation.z=-0.3;});}
// ---- FUTURE CITY (x=1160)
const FX=1160;
{const g=mesh(new THREE.PlaneGeometry(60,60),mat('#2a1a4a',{r:0.5}),[FX,0,-10]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 for(let i=0;i<18;i++){const x=(i%6-2.5)*4.2+(Math.floor(i/6)%2)*2,z=-6-Math.floor(i/6)*6,h=6+(i*7)%10;mesh(rbox(2.6,h,2.6,0.2),mat('#3a2a6a',{r:0.4}),[FX+x,h/2,z]);
  for(let k=1;k<h;k+=1.6)mesh(new THREE.BoxGeometry(2.62,0.08,2.62),mat(['#3fd8ff','#ff3fa4','#7aff5a'][i%3],{e:['#3fd8ff','#ff3fa4','#7aff5a'][i%3],ei:1.5}),[FX+x,k,z]);}}
const fcars=[];for(let i=0;i<5;i++){const c=new THREE.Group();scene.add(c);const b=mesh(cap(0.35,0.9),mat('#f4f4f4',{r:0.2}),[0,0,0],c);b.rotation.z=Math.PI/2;mesh(sph(0.3,16),mat('#3fd8ff',{e:'#3fd8ff',ei:0.6,t:true,op:0.8}),[0,0.25,0],c);mesh(new THREE.CylinderGeometry(0.2,0.05,0.4,12),mat('#ff8a1f',{e:'#ff5a00',ei:2}),[-0.85,0,0],c).rotation.z=Math.PI/2;fcars.push(c);}
const robo=new THREE.Group();scene.add(robo);
{const body=mesh(new THREE.CylinderGeometry(1.0,1.0,0.5,40),mat('#d8342c',{r:0.3,metalness:0}),[0,2.6,0],robo);body.rotation.x=Math.PI/2;
 const face=mesh(new THREE.CylinderGeometry(0.88,0.88,0.05,40),mat('#fffdf0'),[0,2.6,0.26],robo);face.rotation.x=Math.PI/2;
 const hand1=mesh(rbox(0.06,0.6,0.04,0.02),mat('#111'),[0,2.85,0.3],robo);const hand2=mesh(rbox(0.06,0.45,0.04,0.02),mat('#111'),[0.18,2.55,0.3],robo);hand2.rotation.z=-1.2;
 const bells=[];[-1,1].forEach(s=>{const b=mesh(new THREE.SphereGeometry(0.4,20,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.6,roughness:0.3}),[s*0.65,3.55,0],robo);b.rotation.z=-s*0.4;bells.push(b);});
 [-0.3,0.3].forEach(x=>{mesh(sph(0.13),mat('#fff'),[x,2.3,0.33],robo);mesh(sph(0.07),mat('#111'),[x,2.3,0.42],robo);const br=mesh(cap(0.04,0.22),mat('#111'),[x,2.48,0.35],robo);br.rotation.z=Math.PI/2+(x<0?-0.5:0.5);});
 const rm=mesh(sph(0.15),mat('#5a1a12'),[0,2.05,0.32],robo);rm.scale.set(1.6,0.6,0.4);robo.userData={bells,rm};
 [-1,1].forEach(s=>{mesh(new THREE.CylinderGeometry(0.1,0.1,1.6,12),mat('#9aa3ad',{r:0.3}),[s*0.45,0.9,0],robo);mesh(rbox(0.5,0.25,0.7,0.08),mat('#3a3f4a'),[s*0.45,0.12,0.1],robo);
   const a=mesh(new THREE.CylinderGeometry(0.08,0.08,1.2,12),mat('#9aa3ad'),[s*1.3,2.6,0],robo);a.rotation.z=s*1.0;mesh(sph(0.2),mat('#3a3f4a'),[s*1.8,3.0,0],robo);});}
// small alarm clock (cute)
const aclock=new THREE.Group();scene.add(aclock);
{const b=mesh(new THREE.CylinderGeometry(0.16,0.16,0.08,24),mat('#d8342c'),[0,0.2,0],aclock);b.rotation.x=Math.PI/2;const f=mesh(new THREE.CylinderGeometry(0.14,0.14,0.01,24),mat('#fffdf0'),[0,0.2,0.045],aclock);f.rotation.x=Math.PI/2;
 [-1,1].forEach(s=>mesh(new THREE.SphereGeometry(0.07,12,8,0,Math.PI*2,0,Math.PI/2),mat('#e0b64a',{r:0.3}),[s*0.11,0.36,0],aclock));[-1,1].forEach(s=>mesh(cap(0.02,0.06),mat('#111'),[s*0.1,0.04,0],aclock));
 mesh(rbox(0.012,0.1,0.01,0.004),mat('#111'),[0,0.24,0.055],aclock);}
// charger cable
const plugCable=new THREE.Group();scene.add(plugCable);
// pigeon
const pigeon=new THREE.Group();scene.add(pigeon);
{const gm=mat('#8f97a6',{r:0.7});const body=mesh(sph(0.3,24),gm,[0,0.42,0],pigeon);body.scale.set(0.8,0.8,1.2);
 const head=new THREE.Group();head.position.set(0,0.78,0.2);pigeon.add(head);mesh(sph(0.16,20),mat('#6f7a8c'),[0,0,0],head);
 mesh(sph(0.15,16),mat('#5fa88a',{r:0.3}),[0,0.62,0.18],pigeon);mesh(new THREE.ConeGeometry(0.04,0.12,12),mat('#e8a040'),[0,-0.02,0.17],head).rotation.x=Math.PI/2;
 [-0.07,0.07].forEach(x=>{mesh(sph(0.045),mat('#fff'),[x,0.04,0.12],head);mesh(sph(0.025),mat('#e8602a'),[x,0.04,0.155],head);});
 const wings=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.22,0.5,0);pigeon.add(p);const w=mesh(sph(0.2,16),mat('#7a8396'),[s*0.06,0,-0.05],p);w.scale.set(0.35,0.7,1.1);wings.push(p);});
 const tail=mesh(sph(0.15,12),gm,[0,0.4,-0.38],pigeon);tail.scale.set(0.8,0.3,1);pigeon.userData={head,wings};}
const aura=mesh(sph(1.1,24),mat('#fff27a',{e:'#ffe040',ei:1.2,t:true,op:0.25}),[0,-60,0]);aura.castShadow=false;
// elephant + delivery box
const ele=new THREE.Group();scene.add(ele);
{const gm=mat('#9aa3b5',{r:0.8});const b=mesh(sph(1.0,28),gm,[0,1.6,0],ele);b.scale.set(1,0.85,1.3);
 const head=new THREE.Group();head.position.set(0,2.2,1.2);ele.add(head);mesh(sph(0.62,24),gm,[0,0,0],head);
 const tr=[];let p=head;for(let k=0;k<4;k++){const s=new THREE.Group();s.position.set(0,k?-0.28:-0.2,k?0.02:0.5);p.add(s);mesh(cap(0.13-k*0.02,0.22),gm,[0,-0.14,0],s);tr.push(s);p=s;}
 [-1,1].forEach(s=>{const e=mesh(new THREE.CylinderGeometry(0.55,0.55,0.06,24),mat('#b0b8c8',{r:0.8}),[s*0.62,0.05,-0.1],head);e.rotation.z=Math.PI/2;e.rotation.y=-s*0.4;e.scale.set(1,1,1.2);});
 [-0.24,0.24].forEach(x=>{mesh(sph(0.11),mat('#fff'),[x,0.15,0.5],head);mesh(sph(0.06),mat('#111'),[x,0.15,0.6],head);});
 [[-0.5,0.6],[0.5,0.6],[-0.5,-0.6],[0.5,-0.6]].forEach(([x,z])=>mesh(new THREE.CylinderGeometry(0.28,0.3,1.0,16),gm,[x,0.5,z],ele));
 mesh(cap(0.05,0.4),gm,[0,1.6,-1.3],ele).rotation.x=0.6;ele.userData={tr,head};}
const dbox=new THREE.Group();scene.add(dbox);
{const bm=mat('#c89b62',{r:0.8});const parts=[];[[0,1.2,0,2.6,2.4,2.6]].forEach(()=>{});
 const sides=[[0,1.2,1.3,2.6,2.4,0.06],[0,1.2,-1.3,2.6,2.4,0.06],[1.3,1.2,0,0.06,2.4,2.6],[-1.3,1.2,0,0.06,2.4,2.6]];
 sides.forEach(([x,y,z,w,h,d])=>{const m=mesh(new THREE.BoxGeometry(w,h,d),bm,[x,y,z],dbox);parts.push(m);});
 const lab=mesh(new THREE.PlaneGeometry(1.4,0.6),new THREE.MeshStandardMaterial({map:signTex2('1x SOCK','#ffffff','#111',512,200)}),[0,1.5,1.34],dbox);parts.push(lab);dbox.userData.parts=parts;}
const tag=canvasTex(256,480,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ff9900';g.fillRect(0,0,w,90);g.fillStyle='#111';g.font='900 40px sans-serif';g.textAlign='center';g.fillText('SHOP',128,60);
  g.font='900 30px sans-serif';g.fillText('YOUR ORDER',128,170);g.fillStyle='#e33b4c';g.fillRect(78,200,100,120);g.fillStyle='#111';g.font='900 34px sans-serif';g.fillText('1x SOCK',128,370);g.fillStyle='#2fc15a';g.font='900 26px sans-serif';g.fillText('ORDERED ✔',128,420);});
const phone=new THREE.Group();scene.add(phone);mesh(rbox(0.1,0.19,0.015,0.012),mat('#111',{r:0.2}),[0,0,0],phone);mesh(new THREE.PlaneGeometry(0.088,0.165),new THREE.MeshStandardMaterial({map:tag,emissive:'#ffffff',emissiveMap:tag,emissiveIntensity:0.7}),[0,0,0.009],phone);
const blanketL=mesh(rbox(2.6,0.15,1.0,0.08),mat('#4f6fc9',{r:0.9}),[0,-60,0]);
// ---- GAS STATION BATHROOM (x=1240) + SKY (x=1320)
const GSX=1240;
{const gt=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8fae7a';g.fillRect(0,0,w,h);g.strokeStyle='#6a8a5a';g.lineWidth=5;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke();}g.fillStyle='rgba(90,70,40,0.25)';for(let i=0;i<12;i++){g.beginPath();g.arc((i*71)%256,(i*113)%256,10+(i%3)*8,0,7);g.fill();}});
 gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(2,2);const wm=new THREE.MeshStandardMaterial({map:gt,roughness:0.6});
 const f=mesh(new THREE.PlaneGeometry(6,6),mat('#9a9080',{r:0.8}),[GSX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;
 mesh(new THREE.PlaneGeometry(6,3),wm,[GSX,1.5,-2]).castShadow=false;const w2=mesh(new THREE.PlaneGeometry(6,3),wm,[GSX-2,1.5,0]);w2.rotation.y=Math.PI/2;w2.castShadow=false;
 const ceil=mesh(new THREE.PlaneGeometry(6,6),mat('#c8c0b0',{r:0.9}),[GSX,3,0]);ceil.rotation.x=Math.PI/2;ceil.castShadow=false;
 mesh(rbox(0.9,0.2,0.5,0.08),mat('#e8e4dc'),[GSX-1.2,0.85,-1.75]);
 const lamp=new THREE.PointLight(0xe8ffd0,5,6,1.3);lamp.position.set(GSX,2.6,0);scene.add(lamp);}
const dryer=new THREE.Group();dryer.position.set(GSX+0.3,1.35,-1.92);scene.add(dryer);mesh(rbox(0.5,0.4,0.25,0.08),mat('#f4f4f0',{r:0.3}),[0,0,0.12],dryer);mesh(new THREE.CylinderGeometry(0.06,0.08,0.12,16),mat('#9aa3ad',{r:0.3}),[0,-0.24,0.18],dryer);
const debris=[];for(let i=0;i<14;i++)debris.push(mesh(rbox(0.3,0.04,0.3,0.01),mat('#c8c0b0'),[0,-60,0]));
const SKX=1320;
const balloons=[];[['#ff3fa4','#ffd23f'],['#3fd8ff','#ffffff'],['#7aff5a','#ff8a1f'],['#b05aff','#ffd23f']].forEach(([a,b],i)=>{const g=new THREE.Group();scene.add(g);
  const tx=canvasTex(256,128,(c,w,h)=>{for(let k=0;k<8;k++){c.fillStyle=k%2?a:b;c.fillRect(k*32,0,32,h);}});const bl=mesh(sph(2.0,32),new THREE.MeshStandardMaterial({map:tx,roughness:0.6}),[0,4.9,0],g);bl.scale.set(1,1.15,1);
  for(let k=0;k<4;k++){const r=mesh(new THREE.CylinderGeometry(0.02,0.02,2.6,6),mat('#5a3a1a'),[Math.cos(k*1.57)*0.55,1.8,Math.sin(k*1.57)*0.55],g);}
  mesh(rbox(1.3,0.8,1.3,0.08),mat('#9a6a3a',{r:0.8}),[0,0.1,0],g);balloons.push(g);});
const clouds=[];for(let i=0;i<8;i++){const g=new THREE.Group();scene.add(g);[0,0.9,-0.9,0.4].forEach((d,k)=>mesh(sph(0.9+(k%2)*0.3,14),mat('#ffffff',{r:0.9}),[d,k===3?0.5:0,0],g));clouds.push(g);}
const goat=new THREE.Group();scene.add(goat);
{const gm=mat('#f4f0e6',{r:0.8});mesh(cap(0.3,0.5),gm,[0,0.75,0],goat);const head=new THREE.Group();head.position.set(0,1.35,0.15);goat.add(head);mesh(rbox(0.36,0.42,0.5,0.15),gm,[0,0,0.05],head);
 [-1,1].forEach(s=>{const h=mesh(new THREE.ConeGeometry(0.05,0.3,10),mat('#8a7a5a'),[s*0.12,0.3,-0.05],head);h.rotation.x=-0.5;h.rotation.z=-s*0.3;const e=mesh(cap(0.05,0.12),gm,[s*0.24,0.08,-0.05],head);e.rotation.z=s*1.3;});
 mesh(new THREE.ConeGeometry(0.06,0.22,10),mat('#d8d0c0'),[0,-0.3,0.25],head).rotation.x=Math.PI;
 [-0.1,0.1].forEach(x=>{mesh(sph(0.065),mat('#fff'),[x,0.08,0.28],head);mesh(new THREE.BoxGeometry(0.06,0.025,0.01),mat('#111'),[x,0.08,0.34],head);});
 const gog=mesh(rbox(0.38,0.12,0.06,0.04),mat('#3a2a1a'),[0,0.12,0.32],head);
 [-1,1].forEach(s=>mesh(cap(0.06,0.25),gm,[s*0.32,0.95,0.05],goat).rotation.z=s*0.8);goat.userData={head};}
// HUD style big flash
function drawFlash(a){if(a<=0)return;ctx.fillStyle='rgba(255,255,255,'+Math.min(1,a)+')';ctx.fillRect(0,0,W,H);}
function drawSwirl2(k,t){if(k<=0)return;ctx.save();ctx.globalAlpha=k*0.45;ctx.translate(540,960);ctx.rotate(t*6);const cols=['#c39bff','#7ad8ff','#ff9ae8'];
  for(let a=0;a<6;a++){ctx.strokeStyle=cols[a%3];ctx.lineWidth=40;ctx.beginPath();for(let r=0;r<900;r+=12){const an=a*Math.PI/3+r*0.012;const x=Math.cos(an)*r,y=Math.sin(an)*r;r?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}ctx.restore();}
const KEYSET=new Set(['SNEEZE','BRAZIL.','CARNIVAL','ANTARCTICA,','PENGUIN','SNOOZE','THOUSAND.','ROBOT','FURIOUS.','CHARGER','EAR.','BATTERY.','FLY','PIGEON','LOSES.','SOCK','ELEPHANT.','BED.','MOM','DRYER','ROOF.','BALLOON.','GOAT.','GEEKED','HUNDRED','PERCENT']);
const FOLLOW_A=999,FOLLOW_C=999;
function sky3(){scene.background.set('#8fd3ff');hemi.color.set('#ffffff');hemi.groundColor.set('#9a9a7a');}
const LXc=-30;
// ================== A: SNEEZE ==================
if(PV==='a'){
shot(0,2.3,(t,l)=>{pose(guy,t,{idle:false});place(guy,LXc-0.5,0,0.2,0);const k=ease(l);guy.P.head.rotation.x=-0.35*k;guy.P.eyes.forEach(o=>o.lid.rotation.x=0.2+0.5*k);guy.P.mouth.scale.set(1.3,0.4+0.8*k,0.5);
  const h=wp(guy.P.head);setCam(h.x+0.2,h.y-0.05,h.z+1.6-l*0.4,h.x,h.y-0.15,h.z,42);if(t>0.9)pops.push({txt:'AH...',x:420,y:560,size:100,col:'#fff',rot:-0.1});if(t>1.6)pops.push({txt:'AH...',x:700,y:680,size:110,col:'#fff',rot:0.1});});
shot(2.3,3.8,(t,l)=>{sky3();sunAt(CX,0,0);if(t<2.75){pose(guy,t,{idle:false});place(guy,LXc-0.5,0,0.2,0);guy.P.head.rotation.x=0.4;guy.P.mouth.scale.set(2,2,0.6);const h=wp(guy.P.head);setCam(h.x,h.y,h.z+1.4,h.x,h.y-0.1,h.z,42);flashW=1-(t-2.3)/0.45;
  pops.push({txt:'ACHOO!!',x:540,y:560,size:170,col:'#ffd23f',rot:-0.1});shake=0.05;}else{const k=(t-2.75)/1.05;pose(guy,t,{idle:false});place(guy,CX,6-k*4.5,-1.5,0,k*6);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);
  setCam(CX+3,4,7,CX,2.5,-1.5,50);confetti(CX,-1,t);swirlK=1-k;hud={title:'NEW LOCATION',val:'BRAZIL',sub:'BY SNEEZE'};}});
shot(3.8,5.8,(t,l)=>{sky3();scene.background.set('#ffb85a');sunAt(CX,0,0);pose(guy,t,{idle:false});place(guy,CX,0.9,-1.0,0);const k=Math.sin(t*9);guy.P.armL.rotation.set(0,0,1.4+0.6*k);guy.P.armR.rotation.set(0,0,-1.4+0.6*k);guy.g.rotation.y=Math.sin(t*5)*0.4;guy.P.eyes.forEach(o=>o.lid.rotation.x=0);
  crowdP.forEach((c,i)=>{const col=i%6,row=Math.floor(i/6);c.position.set(CX-3+col*1.2,Math.abs(Math.sin(t*9+i))*0.3,1.2+row*1.3);c.rotation.y=Math.PI+Math.sin(t*6+i)*0.4;});confetti(CX,0,t);
  setCam(CX+0.5,2.4,6.5-l*0.5,CX,1.6,-0.5,50);pops.push({txt:'SAMBA!',x:540,y:560,size:130,col:'#ff3fa4',rot:-0.08});});
shot(5.8,7.1,(t,l)=>{sky3();scene.background.set('#ffb85a');sunAt(CX,0,0);pose(guy,t,{idle:false});place(guy,CX,0.9,-1.0,0);const k=ease((t-5.9)/0.7);guy.P.head.rotation.x=-0.35*k+(t>6.75?0.75:0);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.2+0.5*k);
  confetti(CX,0,t);const h=wp(guy.P.head);setCam(h.x+0.2,h.y-0.05,h.z+1.5,h.x,h.y-0.15,h.z,42);if(t>6.75){flashW=1-(t-6.75)/0.35;pops.push({txt:'ACHOO!!',x:540,y:560,size:170,col:'#ffd23f',rot:0.1});shake=0.05;guy.P.mouth.scale.set(2,2,0.6);}else pops.push({txt:'oh no...',x:540,y:620,size:84,col:'#fff',rot:-0.05});});
shot(7.1,10.3,(t,l)=>{scene.background.set('#bfe8ff');hemi.color.set('#e8f6ff');sunAt(AX2,0,0);pose(guy,t,{idle:false});place(guy,AX2-0.6,0,0,0.5);guy.P.armL.rotation.set(-1.2,0,-0.9);guy.P.armR.rotation.set(-1.2,0,0.9);guy.g.position.x+=Math.sin(t*50)*0.015;
  penguin.position.set(AX2+0.9,0,0.2);penguin.rotation.y=-0.6;penguin.scale.setScalar(1.3);
  if(t<8.3)setCam(AX2+0.1,1.6,4.6,AX2+0.1,1.2,0,48);else setCam(AX2+1.9,1.4,2.2,AX2+0.9,1.4,0.2,44);
  hud=t>8.3?{title:'JUDGE: PENGUIN',val:'2/10',sub:'BAD LANDING'}:{title:'NEW LOCATION',val:'ANTARCTICA',sub:'-40°C'};if(t<8.3)pops.push({txt:'*SHIVER*',x:540,y:700,size:90,col:'#bfe8ff',rot:-0.06});});
}
// ================== B: SNOOZE ==================
if(PV==='b'){
function couchSleep(t){pose(guy,t,{idle:false});place(guy,LXc-0.5,0.7,-1.9,Math.PI/2,-Math.PI/2);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.9);blanketL.position.set(LXc-0.6,0.95,-1.9);}
shot(0,2.2,(t,l)=>{couchSleep(t);aclock.position.set(LXc-0.3,0.49,-0.6);aclock.rotation.set(0,0,Math.sin(t*50)*0.08);const sl=Math.max(0,Math.sin(t*9));guy.P.armR.rotation.set(-0.8-sl*0.6,0,0);
  setCam(LXc+0.6,1.4,1.4,LXc-0.4,0.8,-1.2,46);const n=Math.floor(Math.pow(ease(l),3)*9999)+1;hud={title:'SNOOZE PRESSED',val:n.toLocaleString('en-US'),sub:'TIMES'};pops.push({txt:'RIIING',x:700,y:640,size:90,col:'#ff3b3b',rot:0.1});});
shot(2.2,3.0,(t,l)=>{couchSleep(t);aclock.position.set(LXc-0.3,0.49,-0.6);aclock.rotation.set(0,0,0);const p=aclock.position;setCam(p.x+0.2,p.y+0.35,p.z+0.6,p.x,p.y+0.15,p.z,40);
  for(let i=0;i<Math.min(4,Math.floor(l*9));i++)pops.push({txt:'SNOOZE',x:300+i*160,y:520+(i%2)*140,size:80,col:'#ffd23f',rot:(i%2?0.15:-0.15)});});
shot(3.0,5.5,(t,l)=>{scene.background.set('#160a2e');hemi.color.set('#b8a8ff');hemi.intensity=0.7;sun.intensity=1.2;sunAt(FX,0,0);pose(guy,t,{idle:false});place(guy,FX,0,0,0);sitPose(guy);guy.g.position.y=-0.1;
  blanketL.position.set(FX,0.55,0.3);guy.P.eyes.forEach(o=>{o.lid.rotation.x=t>3.6?-0.6:0.6;o.brow.position.y=0.16;});guy.P.head.rotation.y=Math.sin(t*3)*0.5;
  fcars.forEach((c,i)=>{const ph=((t*0.25+i*0.21)%1);c.position.set(FX-10+ph*20,3+i*1.3,-3-i*1.6);});
  setCam(FX+0.6,1.6,4.2-l*0.4,FX,2.0,-2,52);hud={title:'CURRENT YEAR',val:'3000',sub:'YOU OVERSLEPT'};});
shot(5.5,9.2,(t,l)=>{scene.background.set('#160a2e');hemi.color.set('#b8a8ff');hemi.intensity=0.7;sun.intensity=1.2;sunAt(FX,0,0);
  robo.position.set(FX+0.2,Math.abs(Math.sin(t*6))*0.15,-2.5);robo.rotation.y=-0.2;robo.userData.bells.forEach((b,i)=>b.rotation.z=(i?-1:1)*(0.4+0.3*Math.sin(t*40)));robo.userData.rm.scale.y=0.6+0.6*Math.abs(Math.sin(t*12));
  pose(guy,t,{idle:false});place(guy,FX+0.3,0,0.4,FF+0.3);guy.P.armL.rotation.set(0,0,2.5);guy.P.armR.rotation.set(0,0,-2.5);
  fcars.forEach((c,i)=>{const ph=((t*0.25+i*0.21)%1);c.position.set(FX-10+ph*20,4+i*1.3,-5-i*1.6);});
  setCam(FX+1.6,1.4,3.4,FX,2.6,-2.4,54);shake=0.03;pops.push({txt:'WAKE UP!!!',x:540,y:520,size:110,col:'#fff',rot:-0.05,bubble:true});});
}
// ================== C: CHARGER ==================
if(PV==='c'){
const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(LXc+1.6,0.3,-2.95),new THREE.Vector3(LXc+1.2,0.05,-1.8),new THREE.Vector3(LXc+0.3,0.6,-0.6),new THREE.Vector3(LXc-0.17,1.65,-0.1)]);
mesh(new THREE.TubeGeometry(curve,40,0.02,8),mat('#f4f4f4'),[0,0,0],plugCable);mesh(rbox(0.12,0.16,0.06,0.02),mat('#f4f4f4'),[LXc+1.6,0.3,-2.92]);
const zap=t=>{for(let i=0;i<3;i++)pops.push({txt:'BZZT',x:200+((t*700+i*300)%700),y:500+((i*230+t*400)%500),size:70,col:'#fff27a',rot:(i-1)*0.2});};
shot(0,2.6,(t,l)=>{plugCable.visible=true;pose(guy,t,{idle:false});place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);guy.P.head.rotation.z=-0.2;if(t>2.0)guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});
  const h=wp(guy.P.head);setCam(h.x+0.5,h.y-0.1,h.z+1.8-l*0.3,h.x,h.y-0.2,h.z,44);if(t>2.05)pops.push({txt:'*PLUG*',x:540,y:560,size:110,col:'#fff',rot:-0.08});});
shot(2.6,4.5,(t,l)=>{plugCable.visible=true;pose(guy,t,{idle:false});place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;});
  aura.position.copy(wp(guy.g,0,1.1,0));aura.scale.setScalar(1+0.1*Math.sin(t*20));shirtGlow(Math.min(1,l*1.5));shake=0.02;zap(t);
  setCam(LXc+0.4,1.4,3.2-l*0.4,LXc,1.2,-0.1,46);const p=Math.min(100,Math.floor(ease(l*1.2)*99)+1);hud={title:'BATTERY',val:p+'%',sub:p<100?'CHARGING...':'FULLY CHARGED'};});
shot(4.5,5.7,(t,l)=>{sky3();const z=-10-(t-4.5)*12;sunAt(SX,4,z);pose(guy,t,{idle:false});place(guy,SX,5,z,FF,-1.3);guy.P.armR.rotation.set(0,0,-3.0);guy.P.armL.rotation.set(0,0,0.2);shirtGlow(1);
  aura.position.copy(wp(guy.g,0,1.1,0));setCam(SX+2.0,5.7,z+2.0,SX,5,z-0.3,48);speedLines=true;pops.push({txt:'WHOOSH',x:540,y:520,size:120,col:'#fff',rot:-0.08});});
shot(5.7,8.8,(t,l)=>{sky3();const z=-30-(t-5.7)*12;sunAt(SX,4,z);pose(guy,t,{idle:false});place(guy,SX,5,z,FF,-1.3);guy.P.armR.rotation.set(0,0,-3.0);guy.P.armL.rotation.set(0,0,0.2);shirtGlow(1);aura.position.copy(wp(guy.g,0,1.1,0));
  const lag=t<6.7?0:(t-6.7)*3.5;pigeon.position.set(SX-1.3,5.3-Math.max(0,lag-2)*0.3,z+0.2+lag);pigeon.rotation.set(0.3,FF,0);pigeon.scale.setScalar(1.6);pigeon.userData.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*(0.6+0.8*Math.sin(t*30)));
  setCam(SX+2.6,5.6,z-2.4,SX-0.5,5.1,z+0.6,50);speedLines=true;hud=t>7.0?{title:'RACE RESULT',val:'YOU WIN',sub:'PIGEON: EXHAUSTED'}:null;if(t>7.0)pops.push({txt:'*PANT PANT*',x:700,y:760,size:70,col:'#fff',rot:0.1});});
}
// ================== D: ELEPHANT ==================
if(PV==='d'){
shot(0,2.8,(t,l)=>{pose(guy,t);place(guy,LXc-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.armR.rotation.set(-1.1,0,0.35);phone.position.copy(wp(guy.g,0.12,1.12,0.42));phone.rotation.set(-0.5,0,0);
  if(t<1.4)setCam(LXc-0.3,1.3,0.7,LXc-0.5,1.1,-1.85,46);else{const p=phone.position;setCam(p.x+0.02,p.y+0.24,p.z+0.42,p.x,p.y-0.08,p.z,40);}});
shot(2.8,4.4,(t,l)=>{sky3();sunAt(SX-4,0,10);pose(guy,t,{idle:false});place(guy,SX-4.9,0,11.2,Math.PI/2);guy.P.eyes.forEach(o=>{o.lid.rotation.x=t>3.4?-0.6:0;});
  dbox.position.set(SX-3.0,0,11.2);dbox.rotation.y=-Math.PI/2;const k=ease((t-3.35)/0.35);dbox.userData.parts.forEach((p,i)=>{p.visible=true;});dbox.scale.setScalar(1);
  if(t>3.35){dbox.userData.parts.forEach((p,i)=>{p.position.y=1.2+k*(i%2?1:0.5)*2;p.rotation.z=k*(i%2?1:-1)*0.8;});ele.position.set(SX-3.0,0,11.2);ele.rotation.y=-Math.PI/2;ele.scale.setScalar(0.9);ele.userData.tr.forEach((s,i)=>s.rotation.x=-0.6*Math.sin(t*8));}
  setCam(SX-0.4,3.0,18.5,SX-3.2,1.8,11.2,52);if(t>3.35)pops.push({txt:'TOOOOT!',x:540,y:520,size:130,col:'#fff',rot:-0.08});});
shot(4.4,5.4,(t,l)=>{pose(mom,t);ele.position.set(LXc+1.8-l*1.2,0,-0.4);ele.rotation.y=-Math.PI/2;ele.scale.setScalar(0.75);ele.position.y=Math.abs(Math.sin(t*6))*0.05;ele.userData.tr.forEach(s=>s.rotation.x=-0.3);
  setCam(LXc-1.2,1.9,2.8,LXc+0.6,1.2,-0.8,52);pops.push({txt:'*MOVES IN*',x:540,y:520,size:96,col:'#fff',rot:-0.06});});
shot(5.4,6.6,(t,l)=>{ele.position.set(LXc-0.5,0.55,-1.9);ele.rotation.set(0,Math.PI/2,0);ele.scale.setScalar(0.62);blanketL.position.set(LXc-0.5,1.45,-1.6);blanketL.scale.set(1,1,1);
  pose(guy,t,{idle:false});place(guy,LXc+0.8,0,-0.3,-0.8);guy.P.armL.rotation.set(0,0,0.4);guy.P.armR.rotation.set(0,0,-0.4);
  setCam(LXc+0.4,1.6,1.8,LXc-0.4,1.0,-1.6,50);pops.push({txt:'Zzz',x:420,y:560,size:100,col:'#fff',rot:0.1});});
shot(6.6,9.3,(t,l)=>{ele.position.set(LXc-0.5,0.55,-1.9);ele.rotation.set(0,Math.PI/2,0);ele.scale.setScalar(0.62);blanketL.position.set(LXc-0.5,1.45,-1.6);
  pose(mom,t,{idle:false});place(mom,LXc+0.3,0,-0.9,-1.9);mom.P.armL.rotation.set(-1.5,0,-0.2);mom.P.armR.rotation.set(-1.5,0,0.2);mom.P.eyes.forEach(o=>o.lid.rotation.x=0.3);
  pose(guy,t,{idle:false});place(guy,LXc+1.3,0,0.2,-1.2);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.3);
  setCam(LXc+1.2,1.7,2.6,LXc-0.2,1.1,-1.3,50);hud={title:"MOM'S FAVORITE",val:'ELEPHANT',sub:'YOU: 2nd PLACE'};pops.push({txt:'♥',x:420,y:700,size:110,col:'#ff5a7a',rot:-0.1});});
}
// ================== E: HAND DRYER ==================
if(PV==='e'){
shot(0,2.8,(t,l)=>{scene.background.set('#5a6a4a');hemi.intensity=0.7;sunAt(GSX,0,0);pose(guy,t,{idle:false});place(guy,GSX+0.3,0,-1.25,FF);guy.P.armL.rotation.set(-1.4,0,0.25);guy.P.armR.rotation.set(-1.4,0,-0.25);
  const blow=t>1.2;guy.P.head.rotation.x=blow?Math.sin(t*40)*0.04:0;guy.g.position.y=blow?Math.abs(Math.sin(t*50))*0.02:0;
  if(t<1.3)setCam(GSX+1.9,1.7,1.6,GSX+0.3,1.3,-1.6,50);else setCam(GSX+1.4,1.6,0.6,GSX+0.3,1.3,-1.6,46);if(blow){pops.push({txt:'VRRRRRRR',x:540,y:560,size:110,col:'#fff',rot:-0.06});shake=0.015;}});
shot(2.8,4.6,(t,l)=>{scene.background.set('#8fd3ff');hemi.intensity=0.8;sunAt(GSX,3,0);const k=ease(l*1.2);pose(guy,t,{idle:false});place(guy,GSX+0.3,0.2+k*9,-0.8,FF);guy.P.armL.rotation.set(0,0,2.8);guy.P.armR.rotation.set(0,0,-2.8);guy.g.rotation.y=t*8;
  debris.forEach((d,i)=>{if(t<3.0){d.position.y=-60;return;}const ph=(t-3.0)*1.4;d.position.set(GSX+0.3+Math.sin(i*2.1)*ph*1.8,3+ph*3-ph*ph*1.2+Math.cos(i)*0.3,-0.8+Math.cos(i*1.7)*ph*1.8);d.rotation.set(t*6+i,t*4,0);});
  setCam(GSX+3.5,2.0,5.0,GSX+0.3,3.4,-0.8,58);shake=0.04;pops.push({txt:'KABLAM!',x:540,y:520,size:140,col:'#ffd23f',rot:-0.1});});
shot(4.6,6.4,(t,l)=>{scene.background.set('#8fd3ff');sunAt(SKX,20,0);balloons.forEach((b,i)=>b.position.set(SKX+[0,-7,6,-3][i],20+[0,2,-1,4][i]+Math.sin(t+i)*0.2,[0,-6,-9,-14][i]));
  clouds.forEach((c,i)=>c.position.set(SKX+((i*5.7)%24)-12,16+(i%3)*3,-4-(i*3.3)%16));
  const k=ease(l*1.2);pose(guy,t,{idle:false});place(guy,SKX,26-k*5.6,0,0.5);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);
  setCam(SKX+4.5,23,8.5,SKX,22.5,0,54);if(k>0.95)pops.push({txt:'*THUNK*',x:540,y:520,size:110,col:'#fff',rot:-0.08});});
shot(6.4,8.9,(t,l)=>{scene.background.set('#8fd3ff');sunAt(SKX,20,0);balloons.forEach((b,i)=>b.position.set(SKX+[0,-7,6,-3][i],20+[0,2,-1,4][i],[0,-6,-9,-14][i]));clouds.forEach((c,i)=>c.position.set(SKX+((i*5.7)%24)-12,16+(i%3)*3,-4-(i*3.3)%16));
  pose(guy,t);place(guy,SKX-0.3,19.9,0.2,0.3);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.5;});
  goat.position.set(SKX+0.35,20.1,-0.2);const turn=ease((t-6.6)/0.4);goat.rotation.y=Math.PI*(1-turn)+(-0.5)*turn;goat.userData.head.rotation.z=t>7.6?Math.sin(t*8)*0.1:0;
  setCam(SKX+1.7,21.4,3.0,SKX+0.05,21.35,-0.05,48);hud=t>7.3?{title:'PILOT',val:'A GOAT',sub:'LICENSE: NO'}:null;if(t>7.6)pops.push({txt:'MEEEH',x:780,y:640,size:96,col:'#fff',rot:0.05,bubble:true});});
}
function shirtGlow(k){guy.P.torso.material.emissive.set('#ffe040');guy.P.torso.material.emissiveIntensity=k*0.6;aura.visible=k>0;}
function RESET(t){hideCrowd();hideConf();penguin.position.set(0,-60,0);robo.position.set(0,-60,0);aclock.position.set(0,-60,0);plugCable.visible=false;pigeon.position.set(0,-60,0);aura.position.set(0,-60,0);
  ele.position.set(0,-60,0);ele.rotation.set(0,0,0);dbox.position.set(0,-60,0);phone.position.set(0,-60,0);blanketL.position.set(0,-60,0);balloons.forEach(b=>b.position.set(0,-60,0));clouds.forEach(c=>c.position.set(0,-60,0));goat.position.set(0,-60,0);
  debris.forEach(d=>d.position.y=-60);fcars.forEach(c=>c.position.set(0,-60,0));guy.P.torso.material.emissiveIntensity=0;flashW=0;swirlK=0;
  allP.forEach(p=>p.P.eyes.forEach(o=>{o.iris.position.x=0;o.iris.position.y=-0.012;}));}
function POSTDRAW(t){drawSwirl2(swirlK,t);drawFlash(flashW);}
