
// =================== PREVIEWS ROUND 2 ===================
const PV2=window.PV||'a';
const cashier=makeGuy({shirt:'#e33b4c',pants:'#2b2b2b',hair:'#f2c05a',geek:false,hairStyle:'bun',shoe:'#111'});
const manager=makeGuy({shirt:'#2f7fd8',pants:'#3a3a3a',hair:'#5a5a5a',geek:false,hairStyle:'bald',mustache:true,tie:'#c8202c',shoe:'#3a2010'});
const kid=makeGuy({shirt:'#3fae5a',pants:'#23365e',hair:'#c9622a',geek:false,hairStyle:'short'});
const teenDad=makeGuy({shirt:'#ff3fa4',pants:'#3b7be3',hair:'#3a2010',geek:false,hairStyle:'short',shoe:'#ffffff'});
const clone=makeGuy({shirt:'#1d1d1f',pants:'#23365e',hair:'#5a3519'});
allP.push(cashier,manager,kid,teenDad,clone);
[[0,0.05,-0.3,0.2],[-0.2,-0.1,-0.25,0.16],[0.2,-0.1,-0.25,0.16]].forEach(([x,y,z,r])=>mesh(sph(r,12),mat('#3a2010'),[x,y,z],teenDad.P.head));
const sg=new THREE.Group();teenDad.P.head.add(sg);[-0.125,0.125].forEach(x=>mesh(rbox(0.2,0.1,0.03,0.03),mat('#111'),[x,0.06,0.34],sg));
// ---- arcade claw machine (x=2100)
const ARX=2100;
{const f=mesh(new THREE.PlaneGeometry(20,20),mat('#2a1a3a',{r:0.6}),[ARX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(20,8),mat('#3a1a5a'),[ARX,4,-3]);w.castShadow=false;
 for(let i=0;i<6;i++){mesh(rbox(1.1,2.2,1,0.08),mat(['#ff3fa4','#3fd8ff','#ffd23f'][i%3],{e:['#ff3fa4','#3fd8ff','#ffd23f'][i%3],ei:0.2}),[ARX-5+i*2,1.1,-2.4]);}}
const claw=new THREE.Group();claw.position.set(ARX,0,0);scene.add(claw);
{const fm=mat('#ff3fa4',{r:0.4});mesh(rbox(1.6,0.9,1.6,0.06),fm,[0,0.45,0],claw);mesh(rbox(1.6,0.3,1.6,0.06),fm,[0,3.05,0],claw);[[-0.77,-0.77],[0.77,-0.77],[-0.77,0.77],[0.77,0.77]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(0.06,2.2,0.06),fm,[x,1.95,z],claw));
 const gl=new THREE.MeshStandardMaterial({color:'#cfefff',transparent:true,opacity:0.15});[[0,0.78,1.5,0.02],[0,-0.78,1.5,0.02]].forEach(([x,z,w,d])=>mesh(new THREE.BoxGeometry(w,2.2,d),gl,[x,1.95,z],claw));[[-0.78],[0.78]].forEach(([x])=>mesh(new THREE.BoxGeometry(0.02,2.2,1.5),gl,[x,1.95,0],claw));
 for(let i=0;i<14;i++)mesh(sph(0.16,12),mat(['#ffd23f','#7aff5a','#3fd8ff','#ff8a1f','#b05aff'][i%5]),[-0.55+(i%5)*0.27,1.05+Math.floor(i/5)*0.2,-0.5+(i*0.37)%1],claw);
 const sign=mesh(new THREE.PlaneGeometry(1.4,0.4),new THREE.MeshStandardMaterial({map:signTex2('CLAW','#111','#ffd23f',512,140),emissive:'#ffffff',emissiveMap:signTex2('CLAW','#111','#ffd23f',512,140),emissiveIntensity:0.5}),[0,3.05,0.81],claw);}
const clawArm=new THREE.Group();scene.add(clawArm);{const cm=mat('#c9ccd0',{r:0.3});mesh(new THREE.CylinderGeometry(0.02,0.02,1.2,8),cm,[0,0.6,0],clawArm);mesh(sph(0.1),cm,[0,0,0],clawArm);for(let i=0;i<3;i++){const p=new THREE.Group();p.rotation.y=i*2.1;clawArm.add(p);const f=mesh(cap(0.025,0.3),cm,[0.12,-0.15,0],p);f.rotation.z=0.5;}}
// ---- checkout (x=2160)
const COX=2160;
{const f=mesh(new THREE.PlaneGeometry(20,20),mat('#e9eef2',{r:0.4}),[COX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(20,8),mat('#f3e9d2'),[COX,4,-3]);w.castShadow=false;
 mesh(rbox(2.6,0.95,0.8,0.05),mat('#3a3f4a'),[COX,0.47,0]);mesh(rbox(2.6,0.05,0.8,0.02),mat('#2a2a2a'),[COX,0.97,0]);mesh(rbox(0.5,0.4,0.4,0.05),mat('#d8dde2'),[COX+0.8,1.2,-0.1]);
 mesh(new THREE.PlaneGeometry(1.4,0.4),new THREE.MeshStandardMaterial({map:signTex2('CHECKOUT 3','#2fa84a','#fff',512,140)}),[COX,2.6,-0.2]);
 for(let i=0;i<6;i++)mesh(rbox(0.18,0.25,0.18,0.03),mat(['#e33b4c','#f2c230','#3b7be3'][i%3]),[COX-1+i*0.2,1.12,0.1]);}
const ring=mesh(new THREE.TorusGeometry(0.05,0.015,8,16),new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.7,roughness:0.2}),[0,-60,0]);const gem=mesh(new THREE.OctahedronGeometry(0.03),mat('#bfe8ff',{e:'#9fd0ff',ei:0.8}),[0,-60,0]);
// ---- lobby + revolving door (x=2220) + 1985 (x=2280)
const RDX=2220;
{const f=mesh(new THREE.PlaneGeometry(20,20),mat('#c9c2b4',{r:0.4}),[RDX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(20,8),mat('#8a9aa8'),[RDX,4,-2.2]);w.castShadow=false;
 mesh(new THREE.CylinderGeometry(1.5,1.5,0.2,32),mat('#c9a24a',{r:0.3}),[RDX,2.6,-1.2]);mesh(new THREE.CylinderGeometry(1.5,1.5,0.04,32),mat('#9a9a9a'),[RDX,0.02,-1.2]);}
const rdoor=new THREE.Group();rdoor.position.set(RDX,0,-1.2);scene.add(rdoor);mesh(new THREE.CylinderGeometry(0.06,0.06,2.5,10),mat('#c9a24a'),[0,1.25,0],rdoor);
for(let i=0;i<4;i++){const p=new THREE.Group();p.rotation.y=i*Math.PI/2;rdoor.add(p);mesh(new THREE.BoxGeometry(1.4,2.4,0.04),new THREE.MeshStandardMaterial({color:'#cfefff',transparent:true,opacity:0.3}),[0.72,1.22,0],p);mesh(new THREE.BoxGeometry(1.4,0.06,0.06),mat('#c9a24a'),[0.72,2.42,0],p);}
const RX85=2280;
{const f=mesh(new THREE.PlaneGeometry(30,30),mat('#3a3a48'),[RX85,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;
 const grid=new THREE.GridHelper(30,30,'#ff3fa4','#ff3fa4');grid.position.set(RX85,0.01,0);scene.add(grid);
 for(let i=0;i<6;i++){const s=i%2?1:-1;mesh(rbox(3,3+i%2,3,0.1),mat(['#ff7ad8','#7ad8ff','#ffd27a'][i%3]),[RX85+s*5,1.6,-3-Math.floor(i/2)*4]);}
 const car=new THREE.Group();car.position.set(RX85+2,0,-0.5);scene.add(car);mesh(rbox(1.8,0.6,3.6,0.15),mat('#d8202c',{r:0.3}),[0,0.6,0],car);mesh(rbox(1.5,0.5,1.6,0.15),mat('#1a1a2a'),[0,1.15,-0.2],car);[[-0.9,1.1],[0.9,1.1],[-0.9,-1.1],[0.9,-1.1]].forEach(([x,z])=>{const w=mesh(new THREE.CylinderGeometry(0.3,0.3,0.2,16),mat('#111'),[x,0.3,z],car);w.rotation.z=Math.PI/2;});
 const boom=new THREE.Group();boom.position.set(RX85-1.6,0,0.4);scene.add(boom);mesh(rbox(0.9,0.5,0.3,0.05),mat('#3a3a3a'),[0,0.25,0],boom);[-0.25,0.25].forEach(x=>mesh(new THREE.CylinderGeometry(0.15,0.15,0.04,16),mat('#9a9a9a'),[x,0.25,0.16],boom).rotation.x=Math.PI/2);}
const bill5=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.14),new THREE.MeshStandardMaterial({map:signTex2('$5','#7fbf7a','#1f4f1f',256,128),side:THREE.DoubleSide}));scene.add(bill5);
// ---- laundromat (x=2340) + sock heaven (x=2400)
const LMX=2340;
{const f=mesh(new THREE.PlaneGeometry(20,20),mat('#e9eef2',{r:0.4}),[LMX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(20,8),mat('#bfe3ea'),[LMX,4,-1.2]);w.castShadow=false;}
const washers=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(LMX-1.8+i*1.2,0,-0.7);scene.add(g);mesh(rbox(1.05,1.1,0.9,0.08),mat('#f4f4f4',{r:0.3}),[0,0.55,0],g);const d=mesh(new THREE.TorusGeometry(0.32,0.06,12,32),mat('#9aa3ad',{r:0.3}),[0,0.55,0.46],g);
  const gl=mesh(new THREE.CircleGeometry(0.3,32),mat('#2a5ad8',{t:true,op:0.6,e:'#1a3a9a',ei:0.3}),[0,0.55,0.455],g);g.userData.gl=gl;washers.push(g);}
const SHX=2400;
{const f=mesh(new THREE.CircleGeometry(30,40),mat('#ffffff',{r:0.9}),[SHX,0,-5]);f.rotation.x=-Math.PI/2;f.castShadow=false;
 for(let i=0;i<10;i++){const g=new THREE.Group();g.position.set(SHX-12+(i*5.3)%24,0.3,-4-(i*3.1)%12);scene.add(g);[0,0.9,-0.9].forEach(d=>mesh(sph(0.9,12),mat('#ffeefa'),[d,0,0],g));}
 const gate=new THREE.Group();gate.position.set(SHX,0,-6);scene.add(gate);[-1.4,1.4].forEach(x=>mesh(new THREE.CylinderGeometry(0.2,0.2,4,12),mat('#f2c230',{r:0.3}),[x,2,0],gate));mesh(new THREE.TorusGeometry(1.4,0.12,10,30,Math.PI),mat('#f2c230'),[0,4,0],gate);}
function makeSock(c){const g=new THREE.Group();scene.add(g);const sm=mat(c,{r:0.8});mesh(cap(0.22,0.8),sm,[0,0.75,0],g);const foot=mesh(cap(0.22,0.35),sm,[0,0.25,0.2],g);foot.rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(0.22,0.05,8,20),mat('#ffffff'),[0,1.15,0],g).rotation.x=Math.PI/2;
  [-0.08,0.08].forEach(x=>{mesh(sph(0.06),mat('#fff'),[x,0.95,0.19],g);mesh(sph(0.03),mat('#111'),[x,0.95,0.24],g);const b=mesh(cap(0.015,0.08),mat('#111'),[x,1.04,0.21],g);b.rotation.z=Math.PI/2+(x<0?-0.5:0.5);});
  const m=mesh(sph(0.05),mat('#5a1a12'),[0,0.82,0.21],g);m.scale.set(1.5,0.4,0.5);return g;}
const socks=['#e33b4c','#3b7be3','#f2c230','#3fae5a','#b05aff','#ff8a1f','#ffffff','#2ab0c9'].map(makeSock);
// ---- office printer (x=2460)
const OFX=2460;
{const f=mesh(new THREE.PlaneGeometry(20,20),mat('#9aa3b5',{r:0.8}),[OFX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(20,8),mat('#eef0f2'),[OFX,4,-2]);w.castShadow=false;}
const printer=new THREE.Group();printer.position.set(OFX,0,-1.0);scene.add(printer);mesh(rbox(1.6,1.0,1.1,0.08),mat('#e8e8ec',{r:0.3}),[0,0.5,0],printer);mesh(rbox(1.6,0.25,1.1,0.06),mat('#3a3f4a'),[0,1.12,0],printer);mesh(rbox(1.0,0.05,0.5,0.02),mat('#ffffff'),[0,0.95,0.62],printer);mesh(sph(0.04),mat('#2fe07a',{e:'#2fe07a',ei:1.5}),[0.6,1.12,0.56],printer);
const paper=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.55),new THREE.MeshStandardMaterial({map:canvasTex(256,352,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#f5cfa6';g.beginPath();g.arc(128,150,80,0,7);g.fill();g.fillStyle='#5a3519';g.beginPath();g.arc(128,130,84,Math.PI,0);g.fill();g.fillStyle='#e7867f';[-30,30].forEach(x=>{g.beginPath();g.arc(128+x,160,16,0,7);g.fill();});g.fillStyle='#1d1d1f';g.fillRect(48,240,160,112);g.fillStyle='#111';g.font='900 28px sans-serif';g.textAlign='center';g.fillText('SELFIE',128,40);}),side:THREE.DoubleSide}));scene.add(paper);
const KEYSET=new Set(['CLAW','MACHINE,','PRIZE.','GERALD.','CASHIER','LOVE','MARRIED.','MANAGER','CRYING.','REVOLVING','DOOR','EIGHTY-FIVE.','NINETEEN','DAD','SIXTEEN.','BUCKS.','WASHING','MACHINE','SOCK.','SOCK','HEAVEN.','FURIOUS.','SELFIE,','PRINTER','YOU.','TWO','TALLER.','MOM','GEEKED']);
const FOLLOW_A=999,FOLLOW_C=999;
// ================= A: CLAW =================
if(PV2==='a'){
shot(0,2.3,(t,l)=>{scene.background.set('#2a1a3a');hemi.intensity=0.8;sunAt(ARX,0,0);pose(guy,t,{idle:false});place(guy,ARX,0,1.3,FF);guy.P.armR.rotation.set(-1.4,0,0.1);guy.P.armL.rotation.set(-1.4,0,-0.1);clawArm.position.set(ARX+0.2*Math.sin(t*2),2.6,0);
  setCam(ARX+1.6,2.0,3.6-l*0.3,ARX,1.6,0.3,50);pops.push({txt:'*CLINK*',x:540,y:700,size:84,col:'#ffd23f',rot:-0.06});});
shot(2.3,3.6,(t,l)=>{scene.background.set('#2a1a3a');hemi.intensity=0.8;sunAt(ARX,0,0);const k=ease((t-2.4)/0.8);pose(guy,t,{idle:false});place(guy,ARX,lerp(0,2.3,k),lerp(1.3,0.6,k),FF);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  clawArm.position.set(ARX,4.0+k*0.4,lerp(1.3,0.6,k));setCam(ARX+2.4,2.4,4.6,ARX,2.4,0.6,52);pops.push({txt:'GRAB!',x:540,y:620,size:130,col:'#ff3fa4',rot:-0.08});shake=0.02;});
shot(3.6,4.8,(t,l)=>{scene.background.set('#2a1a3a');hemi.intensity=0.8;sunAt(ARX,0,0);pose(guy,t,{idle:false});guy.g.scale.setScalar(0.35);place(guy,ARX+0.1,1.35,0.3,0.2);guy.P.armL.rotation.set(0,0,2.4);guy.P.armR.rotation.set(0,0,-2.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  setCam(ARX+0.2,1.8,2.0,ARX+0.1,1.6,0.2,44);hud={title:'NEW STATUS',val:'PRIZE',sub:'1 TOKEN'};});
shot(4.8,5.8,(t,l)=>{scene.background.set('#2a1a3a');hemi.intensity=0.8;sunAt(ARX,0,0);pose(kid,t,{idle:false});place(kid,ARX,0,1.3,FF);kid.g.scale.setScalar(0.7);kid.P.armR.rotation.set(0,0,2.6);
  setCam(ARX+0.6,1.2,3.4,ARX,1.0,1.0,48);pops.push({txt:'YAAAY',x:540,y:620,size:120,col:'#7aff5a',rot:-0.06});confetti(ARX,1,t);});
shot(5.8,8.4,(t,l)=>{scene.background.set('#2a1a3a');hemi.intensity=0.8;sunAt(ARX,0,0);pose(kid,t);place(kid,ARX-0.4,0,1.6,0.3);kid.g.scale.setScalar(0.7);kid.P.armR.rotation.set(-1.2,0,-0.2);kid.P.armL.rotation.set(-1.2,0,0.2);
  pose(guy,t,{idle:false});guy.g.scale.setScalar(0.35);place(guy,ARX-0.32,0.55,1.95,0.3);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.3);
  setCam(ARX+0.4,1.0,3.4,ARX-0.3,0.8,1.7,44);hud={title:'NEW NAME',val:'GERALD',sub:'APPARENTLY'};});
}
// ================= B: CASHIER =================
if(PV2==='b'){
function checkout(t){scene.background.set('#f3e9d2');sunAt(COX,0,0);pose(cashier,t);place(cashier,COX,0,-0.85,0);pose(guy,t);place(guy,COX+0.1,0,0.85,FF);}
shot(0,3.4,(t,l)=>{checkout(t);talk={m:cashier.P.mouth,a:1.4,b:2.5,base:0.35};if(t<1.9)setCam(COX+1.6,1.8,2.6,COX,1.3,0,50);else{const h=wp(cashier.P.head);setCam(h.x+0.4,h.y,h.z+1.7,h.x,h.y-0.1,h.z,42);}
  if(t>1.9)pops.push({txt:'HAVE A NICE DAY',x:540,y:560,size:80,col:'#fff',rot:-0.05,bubble:true});});
shot(3.4,4.4,(t,l)=>{checkout(t);talk={m:guy.P.mouth,a:3.4,b:4.0,base:0.35};const h=wp(guy.P.head);setCam(h.x+0.9,h.y,h.z-1.5,h.x,h.y-0.1,h.z,42);pops.push({txt:'LOVE YOU TOO',x:540,y:560,size:90,col:'#fff',rot:-0.05,bubble:true});});
shot(4.4,5.5,(t,l)=>{checkout(t);cashier.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);talk={m:cashier.P.mouth,a:4.5,b:5.2,base:0.35};const h=wp(cashier.P.head);setCam(h.x+0.4,h.y,h.z+1.7,h.x,h.y-0.1,h.z,42);pops.push({txt:'...love you too ♥',x:540,y:560,size:80,col:'#fff',rot:-0.05,bubble:true});});
shot(5.5,6.8,(t,l)=>{checkout(t);cashier.P.armR.rotation.set(-1.3,0,0.2);guy.P.armR.rotation.set(-1.3,0,-0.2);ring.position.copy(wp(guy.g,0.31,1.1,0.55));gem.position.copy(ring.position).add(new THREE.Vector3(0,0.06,0));confetti(COX,0,t);
  setCam(COX+1.8,1.7,2.0,COX,1.3,0,48);hud={title:'RELATIONSHIP STATUS',val:'MARRIED',sub:'SINCE 4 SECONDS'};});
shot(6.8,9.0,(t,l)=>{checkout(t);pose(manager,t,{idle:false});place(manager,COX+1.8,0,-0.4,-0.6);manager.P.eyes.forEach(o=>cry(wp(o.e,0,-0.06,0.1),t,3,1));manager.P.mouth.scale.set(1.4,0.9,0.5);
  const h=wp(manager.P.head);setCam(h.x-0.6,h.y,h.z+1.6,h.x,h.y-0.1,h.z,42);pops.push({txt:'SOB!',x:760,y:520,size:110,col:'#7cc8ff',rot:0.12});confetti(COX,0,t);});
}
// ================= C: REVOLVING DOOR =================
if(PV2==='c'){
shot(0,3.2,(t,l)=>{scene.background.set('#8a9aa8');sunAt(RDX,0,0);const sp=ease(l)*l*40;rdoor.rotation.y=sp;pose(guy,t,{idle:false});const a=sp+0.6;place(guy,RDX+Math.cos(a)*0.75,0,-1.2-Math.sin(a)*0.75,a+Math.PI);walk(guy,t);
  setCam(RDX+0.5,1.9,3.4,RDX,1.2,-1.2,50);const n=Math.floor(Math.pow(l,2)*500);hud={title:'LAPS',val:String(n),sub:'STILL SPINNING'};if(l>0.5){speedLines=true;swirlK=(l-0.5);}});
shot(3.2,5.3,(t,l)=>{scene.background.set('#ff9ad8');hemi.color.set('#ffd8f0');sunAt(RX85,0,0);swirlK=Math.max(0,1-(t-3.2)*1.5);flashW=Math.max(0,1-(t-3.2)*3);pose(guy,t,{idle:false});place(guy,RX85,0,1,0);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);guy.P.head.rotation.y=Math.sin(t*3)*0.5;
  setCam(RX85+0.4,1.8,5,RX85,1.6,-1,52);hud={title:'CURRENT YEAR',val:'1985',sub:'NO PHONES'};});
shot(5.3,6.8,(t,l)=>{scene.background.set('#ff9ad8');hemi.color.set('#ffd8f0');sunAt(RX85,0,0);pose(teenDad,t);place(teenDad,RX85+0.9,0,0.4,-0.6);teenDad.g.scale.setScalar(0.92);
  pose(guy,t);place(guy,RX85-0.2,0,1.0,0.8);const h=wp(teenDad.P.head);setCam(h.x-0.3,h.y,h.z+1.8,h.x,h.y-0.15,h.z,44);hud={title:'THIS GUY',val:'YOUR DAD',sub:'AGE 16'};});
shot(6.8,9.0,(t,l)=>{scene.background.set('#ff9ad8');hemi.color.set('#ffd8f0');sunAt(RX85,0,0);pose(teenDad,t,{idle:false});place(teenDad,RX85+0.9,0,0.4,-0.6);teenDad.g.scale.setScalar(0.92);teenDad.P.armR.rotation.set(-1.3,0,0.2);talk={m:teenDad.P.mouth,a:6.8,b:7.9,base:0.35};
  bill5.position.copy(wp(teenDad.g,0.31,1.15,0.6));bill5.rotation.set(0,-0.6,0);const h=wp(teenDad.P.head);setCam(h.x-0.3,h.y,h.z+1.8,h.x,h.y-0.15,h.z,44);pops.push({txt:'got 5 bucks?',x:540,y:560,size:84,col:'#fff',rot:-0.05,bubble:true});});
}
// ================= D: WASHING MACHINE =================
if(PV2==='d'){
shot(0,3.8,(t,l)=>{scene.background.set('#bfe3ea');sunAt(LMX,0,0);pose(guy,t,{idle:false});const k=ease((t-1.8)/1.5);place(guy,LMX-0.6,0,lerp(0.9,-0.4,k),FF);guy.g.scale.setScalar(1-k*0.8);guy.P.armL.rotation.set(-1.3,0,0.1);guy.P.armR.rotation.set(-1.3,0,-0.1);
  setCam(LMX+0.2,1.6,3.0,LMX-0.6,0.8,-0.4,50);if(t<1.8)pops.push({txt:'where is it??',x:540,y:560,size:80,col:'#fff',rot:-0.05});else hud={title:'MISSING SOCKS',val:'47',sub:'SINCE 2019'};});
shot(3.8,5.5,(t,l)=>{scene.background.set('#bfe3ea');sunAt(LMX,0,0);washers[1].userData.gl.rotation.z=t*20;washers[1].position.x=LMX-0.6+Math.sin(t*50)*0.02;const p=wp(washers[1],0,0.55,0.5);setCam(p.x,p.y+0.1,p.z+0.9,p.x,p.y,p.z,44);
  swirlK=Math.min(1,l*1.5);shake=0.02;pops.push({txt:'SPIN CYCLE',x:540,y:620,size:110,col:'#3fd8ff',rot:-0.06});});
shot(5.5,9.6,(t,l)=>{scene.background.set('#ffd6f4');hemi.color.set('#fff0fa');sunAt(SHX,0,-2);swirlK=Math.max(0,1-(t-5.5)*2);pose(guy,t);place(guy,SHX,0,0.8,FF);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  socks.forEach((s,i)=>{s.position.set(SHX-2.6+i*0.75,Math.abs(Math.sin(t*6+i))*0.1,-1.4-(i%2)*0.6);s.rotation.y=Math.sin(t*3+i)*0.2;});
  if(t<6.3)setCam(SHX+0.6,2.0,5,SHX,1.6,-2,54);else setCam(SHX+1.6,1.5,2.4,SHX-0.5,1.0,-1.5,52);hud=t<6.3?{title:'LOCATION',val:'SOCK HEAVEN',sub:'POPULATION: ALL OF THEM'}:{title:'SOCK MOOD',val:'FURIOUS',sub:'YOU LOST US'};if(t>7.9)pops.push({txt:'WHERE WERE YOU?!',x:540,y:560,size:80,col:'#fff',rot:-0.05,bubble:true});});
}
// ================= E: PRINTER =================
if(PV2==='e'){
shot(0,2.0,(t,l)=>{scene.background.set('#eef0f2');sunAt(OFX,0,0);pose(guy,t);place(guy,OFX+1.1,0,0.7,FF+0.6);guy.P.armR.rotation.set(-1.3,0,-0.2);paper.position.set(OFX,0.98,-0.3+ease(l)*0.6);paper.rotation.set(-Math.PI/2+0.2,0,0);
  setCam(OFX+0.3,1.9,3.2,OFX+0.2,1.0,-0.3,50);pops.push({txt:'*BRRRT*',x:540,y:620,size:100,col:'#fff',rot:-0.06});});
shot(2.0,3.9,(t,l)=>{scene.background.set('#eef0f2');sunAt(OFX,0,0);pose(guy,t,{idle:false});place(guy,OFX+1.3,0,0.9,FF+0.8);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  const k=ease((t-2.4)/1.1);pose(clone,t,{idle:false});place(clone,OFX,0.9-k*0.9,-0.3+k*1.0,0,-1.4*(1-k));clone.g.scale.set(1,1,1);shake=t<3.5?0.02:0;
  setCam(OFX+0.2,1.9,3.6,OFX+0.3,1.0,0,52);pops.push({txt:'*PRINTING*',x:540,y:620,size:90,col:'#fff',rot:-0.06});});
shot(3.9,5.2,(t,l)=>{scene.background.set('#eef0f2');sunAt(OFX,0,0);pose(guy,t);place(guy,OFX+0.55,0,0.9,-0.3);pose(clone,t);place(clone,OFX-0.55,0,0.9,0.3);clone.g.scale.set(1.12,1.12,1.12);
  setCam(OFX,1.8,4.4,OFX,1.4,0.9,48);hud={title:'NUMBER OF YOU',val:'2',sub:'UH OH'};});
shot(5.2,6.2,(t,l)=>{scene.background.set('#eef0f2');sunAt(OFX,0,0);pose(guy,t);place(guy,OFX+0.55,0,0.9,-0.3);pose(clone,t);place(clone,OFX-0.55,0,0.9,0.3);clone.g.scale.set(1.12,1.12,1.12);
  setCam(OFX,1.8,4.4,OFX,1.4,0.9,48);hud={title:'HEIGHT',val:'HIM +10 CM',sub:'UNFAIR'};});
shot(6.2,8.4,(t,l)=>{scene.background.set('#eef0f2');sunAt(OFX,0,0);pose(clone,t);place(clone,OFX-0.55,0,0.9,0.3);clone.g.scale.set(1.12,1.12,1.12);pose(mom,t,{idle:false});place(mom,OFX-1.3,0,1.4,0.9);mom.P.armL.rotation.set(-1.5,0,-0.2);mom.P.armR.rotation.set(-1.5,0,0.2);mom.P.eyes.forEach(o=>o.lid.rotation.x=0.3);
  pose(guy,t,{idle:false});place(guy,OFX+0.8,0,1.2,-0.6);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.3);setCam(OFX+0.2,1.8,4.6,OFX-0.4,1.3,1.0,50);hud={title:"MOM'S FAVORITE",val:'THE COPY',sub:'YOU: 2nd PLACE'};pops.push({txt:'♥',x:380,y:760,size:110,col:'#ff5a7a',rot:-0.1});});
}
function RESET(t){RESET0(t);clawArm.position.set(0,-60,0);ring.position.y=-60;gem.position.y=-60;bill5.position.set(0,-60,0);socks.forEach(s=>s.position.set(0,-60,0));paper.position.set(0,-60,0);rdoor.rotation.y=0;}
