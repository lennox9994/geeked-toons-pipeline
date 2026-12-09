
// =================== VIDEO 13: ADVENT CALENDAR ===================
// chocolate Santa (tiny)
const choco=makeGuy({shirt:'#d8202c',pants:'#d8202c',hair:'#ffffff',geek:false,hairStyle:'short',shoe:'#7a4a2a',skin:'#7a4a2a',nose:'#6a3a1a'});
allP.push(choco);
{const h=choco.P.head;const wm=mat('#f4f0e6',{r:0.5});[[0,-0.25,0.22,0.24],[-0.18,-0.18,0.2,0.17],[0.18,-0.18,0.2,0.17],[0,-0.4,0.15,0.2]].forEach(([x,y,z,r])=>mesh(sph(r,12),wm,[x,y,z],h));
 const hat=new THREE.Group();hat.position.set(0,0.22,-0.02);h.add(hat);mesh(new THREE.ConeGeometry(0.33,0.6,20),mat('#d8202c',{r:0.3,metalness:0}),[0.05,0.3,-0.08],hat).rotation.z=-0.35;mesh(new THREE.TorusGeometry(0.32,0.07,10,24),wm,[0,0,0],hat).rotation.x=Math.PI/2;
 choco.P.torso.scale.set(1.25,1,1.0);}
const chocoDrips=[];for(let i=0;i<8;i++)chocoDrips.push(mesh(cap(0.006,0.018),mat('#5a2e14',{r:0.3}),[0,-60,0]));
// chocolate smear on guy face
const smear=new THREE.Group();guy.P.head.add(smear);[[0.11,-0.17,0.045],[-0.12,-0.19,0.04],[0.04,-0.25,0.035],[0.17,-0.06,0.03],[-0.05,-0.12,0.025]].forEach(([x,y,r])=>{const z=Math.sqrt(0.33*0.33-x*x-y*y);const m=mesh(sph(r,12),mat('#5a2e14',{r:0.4}),[x,y,z],smear);m.lookAt(new THREE.Vector3(x*3,y*3,z*3).add(new THREE.Vector3()));m.scale.z=0.35;});smear.visible=false;
// advent calendar
const advTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c8202c';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 34px sans-serif';g.textAlign='center';g.fillText('ADVENT',w/2,40);g.textAlign='left';for(let i=0;i<24;i++){const c=i%6,r=Math.floor(i/6);const x=22+c*80,y=58+r*76;g.fillStyle='#3a1a10';g.fillRect(x,y,66,64);g.fillStyle='#fff';g.font='700 20px sans-serif';g.fillText(String(i+1),x+4,y+19);}});
const adv=new THREE.Group();scene.add(adv);mesh(rbox(1.3,1.3,0.06,0.03),new THREE.MeshStandardMaterial({map:advTex,roughness:0.6}),[0,0,0],adv);
const d25=new THREE.Group();d25.position.set(0,-0.47,0.03);adv.add(d25);
{const gm=mat('#e0b64a',{r:0.4});const dk=mat('#6a2a10',{r:0.8});mesh(new THREE.PlaneGeometry(0.4,0.3),dk,[0,0,0.005],d25);
 mesh(rbox(0.42,0.02,0.18,0.005),gm,[0,-0.15,0.09],d25);mesh(rbox(0.42,0.02,0.18,0.005),gm,[0,0.15,0.09],d25);mesh(rbox(0.02,0.3,0.18,0.005),gm,[-0.2,0,0.09],d25);mesh(rbox(0.02,0.3,0.18,0.005),gm,[0.2,0,0.09],d25);}
const d25door=new THREE.Group();d25door.position.set(-0.21,0,0.18);d25.add(d25door);mesh(rbox(0.42,0.32,0.02,0.01),new THREE.MeshStandardMaterial({map:signTex2('25','#e0b64a','#c8202c',256,200)}),[0.21,0,0],d25door);
const d25glow=new THREE.PointLight(0xffd970,0,1.2,1.5);d25glow.position.set(0,0.05,0.1);d25.add(d25glow);
const wrappers=[];for(let i=0;i<14;i++){const w=new THREE.Mesh(new THREE.PlaneGeometry(0.08,0.08),new THREE.MeshStandardMaterial({color:['#e0b64a','#c8202c','#3fae5a'][i%3],metalness:0.5,roughness:0.3,side:THREE.DoubleSide}));scene.add(w);wrappers.push(w);}
// sled + ramp
const sled=new THREE.Group();scene.add(sled);mesh(rbox(0.6,0.12,1.3,0.04),mat('#b0442c'),[0,0.35,0],sled);[-0.25,0.25].forEach(x=>{mesh(rbox(0.04,0.04,1.4,0.02),mat('#c9ccd0',{r:0.3}),[x,0.1,0.05],sled);mesh(new THREE.BoxGeometry(0.04,0.25,0.04),mat('#c9ccd0'),[x,0.22,-0.4],sled);mesh(new THREE.BoxGeometry(0.04,0.25,0.04),mat('#c9ccd0'),[x,0.22,0.4],sled);});
const ramp=mesh(rbox(2.0,0.1,2.6,0.03),mat('#8a5a32'),[0,-60,0]);
// moose
const moose=makeDeer('#5a3a22',false,'#2a1a10');[-1,1].forEach(sd=>{const a=mesh(rbox(0.5,0.05,0.3,0.03),mat('#c9a46a'),[sd*0.32,0.32,0],moose.userData.head);a.rotation.z=sd*0.35;for(let k=0;k<4;k++){const p=mesh(cap(0.025,0.14),mat('#c9a46a'),[sd*(0.15+k*0.11),0.42+k*0.03,0.08],moose.userData.head);}});
// Hawaii (x=2700)
const HWX=2700;
{const s=mesh(new THREE.PlaneGeometry(40,16),mat('#f2d79a',{r:0.9}),[HWX,0,0]);s.rotation.x=-Math.PI/2;s.castShadow=false;const o=mesh(new THREE.PlaneGeometry(80,60),mat('#2a9ad8',{r:0.3}),[HWX,-0.05,-30]);o.rotation.x=-Math.PI/2;o.castShadow=false;
 for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(HWX-4+i*2.7,0,-2.5-(i%2)*1.5);scene.add(g);mesh(new THREE.CylinderGeometry(0.15,0.22,3.4,10),mat('#9a6a3a'),[0,1.7,0],g);for(let k=0;k<6;k++){const l=mesh(cap(0.12,1.3),mat('#3fae4a'),[Math.cos(k*1.05)*0.6,3.4,Math.sin(k*1.05)*0.6],g);l.rotation.set(Math.sin(k*1.05)*1.1,0,-Math.cos(k*1.05)*1.1);}}}
const pineapple=new THREE.Group();scene.add(pineapple);{const b=mesh(sph(0.1,14),mat('#e0a030',{r:0.7}),[0,0,0],pineapple);b.scale.y=1.4;for(let k=0;k<5;k++){const l=mesh(new THREE.ConeGeometry(0.03,0.16,6),mat('#3fae4a'),[Math.cos(k*1.25)*0.03,0.18,Math.sin(k*1.25)*0.03],pineapple);l.rotation.set(Math.sin(k*1.25)*0.5,0,-Math.cos(k*1.25)*0.5);}}
const dolphin=new THREE.Group();scene.add(dolphin);{const dm=mat('#8a9ab0',{r:0.3});const b=mesh(cap(0.35,1.6),dm,[0,0,0],dolphin);b.rotation.x=Math.PI/2;mesh(new THREE.ConeGeometry(0.15,0.4,10),dm,[0,0.4,-0.1],dolphin).rotation.x=-0.4;mesh(rbox(0.7,0.06,0.25,0.03),dm,[0,0,-1.15],dolphin);mesh(cap(0.12,0.3),dm,[0,-0.05,1.15],dolphin).rotation.x=Math.PI/2;
 [-0.18,0.18].forEach(x=>{mesh(sph(0.06),mat('#fff'),[x,0.12,0.8],dolphin);mesh(sph(0.03),mat('#111'),[x,0.12,0.85],dolphin);});}
const splashes=[];for(let i=0;i<12;i++)splashes.push(mesh(sph(0.08,8),mat('#dff4ff',{t:true,op:0.8}),[0,-60,0]));
// North Pole (x=2780)
const NPX=2780;
{const g=mesh(new THREE.PlaneGeometry(40,40),mat('#f4fbff',{r:0.6}),[NPX,0,-5]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const ws=new THREE.Group();ws.position.set(NPX,0,-4);scene.add(ws);mesh(rbox(6,3.2,3,0.1),mat('#c8202c'),[0,1.6,0],ws);const sh=new THREE.Shape();sh.moveTo(-3.3,0);sh.lineTo(3.3,0);sh.lineTo(0,1.6);sh.lineTo(-3.3,0);mesh(new THREE.ExtrudeGeometry(sh,{depth:3.3,bevelEnabled:false}),mat('#ffffff'),[0,3.2,-1.65],ws);
 mesh(new THREE.PlaneGeometry(3,0.6),new THREE.MeshStandardMaterial({map:signTex2("SANTA'S WORKSHOP",'#2f7a3a','#fff',768,150)}),[0,2.6,1.52],ws);mesh(rbox(1.0,1.8,0.06,0.04),mat('#7a4a2a'),[0,0.9,1.52],ws);
 const pole=new THREE.Group();pole.position.set(NPX+3.6,0,-1);scene.add(pole);const pt=canvasTex(64,256,(g,w,h)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#c8202c':'#fff';g.fillRect(0,i*16,w,16);}});mesh(new THREE.CylinderGeometry(0.12,0.12,3,16),new THREE.MeshStandardMaterial({map:pt}),[0,1.5,0],pole);mesh(sph(0.22,16),mat('#e0b64a',{metalness:0.5,roughness:0.3}),[0,3.1,0],pole);}
const elves=[0,1,2,3].map(i=>{const e=makeGuy({shirt:'#2f9a4a',pants:'#c8202c',hair:'#c9622a',geek:false,hairStyle:'short',shoe:'#7a4a2a'});allP.push(e);
  const hat=new THREE.Group();hat.position.set(0,0.2,0);e.P.head.add(hat);mesh(new THREE.ConeGeometry(0.34,0.75,20),mat('#2f9a4a'),[0,0.3,-0.05],hat).rotation.x=-0.3;mesh(sph(0.07,10),mat('#fff'),[0,0.65,-0.2],hat);
  [-1,1].forEach(s=>{const ear=mesh(new THREE.ConeGeometry(0.06,0.22,10),mat('#f5cfa6'),[s*0.36,0.05,0],e.P.head);ear.rotation.z=-s*1.2;});return e;});
const KEYSET=new Set(['ADVENT','CALENDAR','TWENTY-FOUR','CHOCOLATES','TWENTY-FIVE','CHOCOLATE','SANTA','FURIOUS.','BROTHERS.','RIGHT.','SHOULDER','NORTH','POLE.','SLED','RAMP','CANADA.','MOOSE','WRONG','HAWAII.','MELTING.','PINEAPPLE.','DOLPHIN','ELVES','CALENDAR.','BOOS.','FORGIVES','FRIENDS','HUNGRY.','MOM','SANTA?','FOLLOW,','GEEKED','FACE']);
const FOLLOW_A=48.1,FOLLOW_C=49.0;
function advAt(){adv.position.set(LXc+1.2,1.5,-2.9);adv.rotation.set(0,0,0);}
function chocoOn(p,dx=0.4,dy=1.3,dz=0,sc=0.17){choco.g.scale.setScalar(sc);choco.g.position.copy(wp(p.g,dx,dy,dz));choco.g.rotation.set(0,p.g.rotation.y,0);}
function camRel(p,cx,cy,cz,lx,ly,lz,fov){const c=wp(p.g,cx,cy,cz),l=wp(p.g,lx,ly,lz);setCam(c.x,c.y,c.z,l.x,l.y,l.z,fov);}
function inDoor(){choco.g.scale.setScalar(0.1);choco.g.position.copy(wp(d25,0,-0.14,0.08));choco.g.rotation.set(0,0,0);}
function snowStreet(){sky();scene.background.set('#cfe2f4');hemi.groundColor.set('#ffffff');}
// snowy street (x=2860) and Canada forest (x=2940)
const STX=2860,CAX=2940;
{const g=mesh(new THREE.PlaneGeometry(14,140),mat('#f4f8ff',{r:0.7}),[STX,0,-60]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const rd=mesh(new THREE.PlaneGeometry(3.2,140),mat('#dfe6f0',{r:0.6}),[STX+1,0.01,-60]);rd.rotation.x=-Math.PI/2;rd.castShadow=false;
 for(let i=0;i<14;i++){[-1,1].forEach(sd=>{const h=new THREE.Group();h.position.set(STX+1+sd*5,0,-6-i*9);scene.add(h);mesh(rbox(3.2,2.6,3.4,0.08),mat(['#d98a5a','#7aa0c8','#e8d6a8','#b85a4a'][(i+(sd>0?1:0))%4]),[0,1.3,0],h);
  const sh=new THREE.Shape();sh.moveTo(-1.9,0);sh.lineTo(1.9,0);sh.lineTo(0,1.3);sh.lineTo(-1.9,0);const r=mesh(new THREE.ExtrudeGeometry(sh,{depth:3.6,bevelEnabled:false}),mat('#ffffff'),[0,2.6,-1.8],h);r.rotation.y=0;
  mesh(rbox(0.7,0.7,0.05,0.03),mat('#ffd970',{e:'#ffb000',ei:0.8}),[-sd*1.62,1.5,0.6],h).rotation.y=Math.PI/2;
  for(let k=0;k<6;k++)mesh(sph(0.06,8),mat(['#ff3b3b','#3fff6a','#ffd23f'][k%3],{e:['#ff0000','#00ff40','#ffc000'][k%3],ei:1.5}),[-sd*1.65,2.5,-1.4+k*0.56],h);});}}
{const g=mesh(new THREE.PlaneGeometry(40,40),mat('#f4f8ff',{r:0.7}),[CAX,0,-6]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 for(let i=0;i<16;i++){const t=new THREE.Group();t.position.set(CAX-9+(i%8)*2.6+((i*7)%3)*0.4,0,-3-Math.floor(i/8)*3.5-((i*5)%4)*0.5);scene.add(t);mesh(new THREE.CylinderGeometry(0.12,0.15,0.8,8),mat('#6a4a2a'),[0,0.4,0],t);
  [0,1,2].forEach(k=>{mesh(new THREE.ConeGeometry(1.0-k*0.25,1.2,10),mat('#2f6a3a'),[0,1.1+k*0.7,0],t);mesh(new THREE.ConeGeometry(0.8-k*0.22,0.4,10),mat('#ffffff'),[0,1.55+k*0.7,0],t);});}
 const sign=mesh(new THREE.PlaneGeometry(2.0,0.8),new THREE.MeshStandardMaterial({map:signTex2('WELCOME TO CANADA','#c8202c','#fff',768,256)}),[CAX-2.2,1.6,-0.6]);mesh(new THREE.CylinderGeometry(0.05,0.05,1.6,8),mat('#6a4a2a'),[CAX-2.2,0.8,-0.65]);}
// 1 cold open: stuffed face
shot(0,1.5,(t,l)=>{room();advAt();pose(guy,t,{idle:false});place(guy,LXc+1.2,0,-1.9,0);smear.visible=true;guy.P.mouth.scale.set(1.6,0.9+0.5*Math.abs(Math.sin(t*14)),0.7);guy.P.armR.rotation.set(-2.4,0,-0.3);
  wrappers.forEach((w,i)=>{const ph=((t*0.9+i*0.07)%1);w.position.copy(wp(guy.g,(i%2?1:-1)*(0.45+ph*0.9),1.5+ph*0.7-ph*ph*1.6,0.2+ph*0.3));w.rotation.set(t*5+i,t*4,0);});
  camRel(guy,0.15,1.7,2.0-l*0.2,0,1.62,0,42);hud={title:'ADVENT CHOCOLATES',val:'0 / 24 LEFT',sub:'DAY 7'};pops.push({txt:'*CHOMP*',x:780,y:1450,size:80,col:'#ffd23f',rot:0.1});});
// 2 wide: empty calendar, wrappers flying
shot(1.5,4.6,(t,l)=>{room();advAt();pose(guy,t,{idle:false});place(guy,LXc+1.2,0,-1.9,FF);smear.visible=true;guy.P.armR.rotation.set(-2.0,0,0.2);
  wrappers.forEach((w,i)=>{const ph=((t*0.8+i*0.07)%1);w.position.set(LXc+1.2+Math.sin(i*2.3)*ph*1.4,2.0+ph*0.6-ph*ph*2.2,-2.6+ph*1.2);w.rotation.set(t*5+i,t*4,0);});
  setCam(LXc+0.4,1.7,1.6-l*0.3,LXc+1.1,1.4,-2.4,50);hud={title:'ADVENT CHOCOLATES',val:'0 / 24 LEFT',sub:'DAY 7'};});
// 3 door 25 opens by itself
shot(4.6,6.7,(t,l)=>{room();advAt();const k=ease((t-4.9)/0.8);d25door.rotation.y=-k*1.9;d25glow.intensity=k*0.8;shake=(t>4.9&&t<5.7)?0.008:0;
  const p=wp(d25);setCam(p.x+0.25,p.y+0.12,p.z+1.1,p.x,p.y,p.z,40);pops.push({txt:'*CREEEAK*',x:540,y:620,size:100,col:'#ffd23f',rot:-0.08});});
// 4 tiny chocolate Santa, furious
shot(6.7,10.0,(t,l)=>{room();advAt();d25door.rotation.y=-1.9;d25glow.intensity=0.8;pose(choco,t,{idle:false});inDoor();if(t>8.8){angry(choco);choco.P.armL.rotation.set(0,0,0.9);choco.P.armR.rotation.set(0,0,-0.9);}
  const p=wp(d25);const d=t<8.8?0.8:0.55;setCam(p.x+0.06,p.y+0.02,p.z+d,p.x,p.y-0.01,p.z,36);hud={title:'DOOR 25',val:t<8.8?'???':'ANGRY SANTA',sub:'CHOCOLATE, 4 CM'};});
// 5 those were my brothers
shot(10.0,11.9,(t,l)=>{room();advAt();d25door.rotation.y=-1.9;d25glow.intensity=0.8;pose(choco,t,{idle:false});inDoor();angry(choco);choco.P.armR.rotation.set(-1.6,0,-0.3);talk={m:choco.P.mouth,a:10.4,b:11.5,base:0.35};
  const p=wp(d25);setCam(p.x+0.04,p.y+0.0,p.z+0.5,p.x,p.y-0.01,p.z,36);if(t>10.4)pops.push({txt:'THOSE WERE\nMY BROTHERS',x:540,y:520,size:86,col:'#fff',rot:-0.05,bubble:true});});
// 6 you promise
shot(11.9,13.6,(t,l)=>{room();advAt();pose(guy,t,{idle:false});place(guy,LXc+1.2,0,-1.9,0);smear.visible=true;guy.P.armR.rotation.set(-1.0,0,1.0);guy.P.armL.rotation.set(0,0,0.3);
  camRel(guy,-0.1,1.7,2.3,0,1.6,0,42);pops.push({txt:"I'LL MAKE IT RIGHT",x:540,y:1460,size:72,col:'#fff',rot:-0.05,bubble:true});});
// 7 on your shoulder: take me to the North Pole
shot(13.6,16.7,(t,l)=>{room();advAt();pose(guy,t);place(guy,LXc+0.6,0,-1.2,0.3);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);if(t>15.0)choco.P.armR.rotation.set(-2.6,0,0.2);talk={m:choco.P.mouth,a:15.2,b:16.2,base:0.35};
  camRel(guy,0.45,1.62,2.5,0.25,1.6,0,40);if(t>15.2)pops.push({txt:'TAKE ME TO\nTHE NORTH POLE',x:540,y:500,size:80,col:'#fff',rot:-0.05,bubble:true});});
// 8 sled down the street, launch off a ramp
shot(16.7,19.6,(t,l)=>{snowStreet();const z=-20-(t-16.7)*12;sunAt(STX,0,z);snowfall(STX+1,1,z,t,12);sled.position.set(STX+1.0,0,z);sled.rotation.set(0,0,0);
  pose(guy,t,{idle:false});sitPose(guy);place(guy,STX+1.0,-0.17,z+0.1,FF);smear.visible=true;guy.P.armL.rotation.set(0,0,2.4);guy.P.armR.rotation.set(0,0,-2.4);pose(choco,t,{idle:false});chocoOn(guy);choco.P.armL.rotation.set(0,0,2.6);
  ramp.position.set(STX+1.0,0.42,-51.2);ramp.rotation.set(0.33,0,0);if(t>19.15){const k=(t-19.15)*3;sled.position.y=0.9+k;sled.rotation.x=0.4;guy.g.position.y+=0.9+k;guy.g.rotation.x=0.4;choco.g.position.y+=0.9+k;}
  setCam(STX+2.6,2.0,z+4.6,STX+1.0,1.0,z-1.5,50);speedLines=true;hud={title:'SPEED',val:'90 KM/H',sub:'ON A SLED'};if(t>19.15)pops.push({txt:'WHEEEE',x:540,y:620,size:110,col:'#ffd23f',rot:-0.08});});
// 9 land in Canada
shot(19.6,20.8,(t,l)=>{snowStreet();sunAt(CAX,0,0);snowfall(CAX,1,0,t,10);const k=ease(Math.min(1,l*1.4));sled.position.set(CAX,3-k*3,1);sled.rotation.set(-0.3*(1-k),0.4,0);pose(guy,t,{idle:false});sitPose(guy);place(guy,CAX,3-k*3-0.17,1.1,0.4);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);
  setCam(CAX+1.5,1.9,7.2,CAX-0.4,1.5,0.5,55);hud={title:'NEW LOCATION',val:'CANADA',sub:'NOT THE NORTH POLE'};if(k>0.95)pops.push({txt:'*THUD*',x:540,y:1450,size:110,col:'#fff',rot:-0.08});});
// 10 moose gives wrong directions
shot(20.8,23.3,(t,l)=>{snowStreet();sunAt(CAX,0,0);snowfall(CAX,1,0,t,10);moose.position.set(CAX+1.5,0,0.5);moose.rotation.y=-1.35;moose.scale.setScalar(1.2);moose.userData.head.rotation.set(0,t>22.2?0:0.7,0);
  pose(guy,t);place(guy,CAX-0.7,0,1.0,1.1);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);
  setCam(CAX+0.3,2.0,7.0,CAX+0.4,1.7,0.6,50);hud={title:'DIRECTIONS',val:t>22.2?'WRONG ONES':'THAT WAY →',sub:'BY A MOOSE'};});
// 11 Hawaii
shot(23.3,24.8,(t,l)=>{sky();scene.background.set('#8fe0ff');sunAt(HWX,0,0);pose(guy,t);place(guy,HWX,0,1.0,0.2);smear.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);pose(choco,t,{idle:false});chocoOn(guy);
  setCam(HWX+0.8,2.0,5.8,HWX,2.0,-1,54);hud={title:'NEW LOCATION',val:'HAWAII',sub:'+31°C'};});
// 12 chocolate Santa melting
shot(24.8,26.5,(t,l)=>{sky();scene.background.set('#8fe0ff');sunAt(HWX,0,0);pose(guy,t);place(guy,HWX,0,1.0,0.2);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);choco.g.scale.y=0.17*(1-l*0.35);choco.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  chocoDrips.forEach((d,i)=>{d.position.copy(wp(choco.g,((i*0.37)%1-0.5)*0.6,1.2-((t*0.8+i*0.13)%1)*1.0,0.35));});
  camRel(guy,0.95,1.6,1.0,0.5,1.5,0,36);hud={title:'CHOCOLATE SANTA',val:'MELTING',sub:'31°C IS TOO MUCH'};});
// 13 fan him with a pineapple
shot(26.5,28.0,(t,l)=>{sky();scene.background.set('#8fe0ff');sunAt(HWX,0,0);pose(guy,t);place(guy,HWX,0,1.0,0.2);smear.visible=true;guy.P.armL.rotation.set(-2.2,0,-0.9+0.4*Math.sin(t*16));pineapple.position.copy(wp(guy.g,0.25+0.12*Math.sin(t*16),1.95,0.4));pineapple.rotation.set(0,0,Math.sin(t*16)*0.6);
  pose(choco,t,{idle:false});chocoOn(guy);choco.g.scale.y=0.12;camRel(guy,0.15,1.7,2.4,0.15,1.65,0,42);pops.push({txt:'*FWOOSH FWOOSH*',x:540,y:620,size:84,col:'#fff',rot:-0.06});});
// 14 dolphin ride
shot(28.0,30.2,(t,l)=>{sky();scene.background.set('#8fe0ff');const z=-8-(t-28)*10;sunAt(HWX,0,z);dolphin.position.set(HWX,0.15+Math.sin(t*6)*0.1,z);dolphin.rotation.set(Math.sin(t*6)*0.08,FF,0);
  pose(guy,t,{idle:false});sitPose(guy);place(guy,HWX,-0.05+Math.sin(t*6)*0.1,z+0.2,FF);smear.visible=true;guy.P.armR.rotation.set(0,0,-2.5);pose(choco,t,{idle:false});chocoOn(guy);choco.g.scale.y=0.12;
  splashes.forEach((s,i)=>{const ph=((t*1.5+i/12)%1);s.position.set(HWX+Math.sin(i*2.1)*0.6*ph,0.1+ph*0.6-ph*ph*0.8,z+1.0+ph*1.2);});setCam(HWX+2.8,1.6,z-3.2,HWX,1.0,z,50);speedLines=true;pops.push({txt:'*EEE EEE*',x:540,y:620,size:90,col:'#7cc8ff',rot:-0.06});});
// 15 North Pole, the elves are waiting
function elvesAt(t,mad){elves.forEach((e,i)=>{pose(e,t,{idle:!mad});e.g.scale.setScalar(0.62);place(e,NPX-1.8+i*1.0,0,-1.3,0.15);if(mad)angry(e);});}
shot(30.2,31.6,(t,l)=>{snowStreet();sunAt(NPX,0,-1);snowfall(NPX,1,0,t,10);elvesAt(t,false);elves.forEach(e=>{e.P.armL.rotation.set(0,0,0.4);e.P.armR.rotation.set(0,0,-0.4);});
  pose(guy,t);place(guy,NPX+1.4,0,1.6,FF+0.5);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);setCam(NPX+0.9,2.2,6.6,NPX+0.4,1.3,-1.0,56);hud={title:'NEW LOCATION',val:'NORTH POLE',sub:'FINALLY'};});
// 16 "you're the guy who ate the calendar"
shot(31.6,34.0,(t,l)=>{snowStreet();sunAt(NPX,0,-1);elvesAt(t,true);elves[1].P.armR.rotation.set(-1.6,0,0.2);talk={m:elves[1].P.mouth,a:32.2,b:33.4,base:0.35};
  const h=wp(elves[1].P.head);setCam(h.x+0.35,h.y+0.05,h.z+1.4,h.x+0.15,h.y-0.08,h.z,46);if(t>32.2)pops.push({txt:"YOU'RE THE GUY WHO\nATE THE CALENDAR",x:540,y:500,size:72,col:'#fff',rot:-0.05,bubble:true});});
// 17 the whole workshop boos
shot(34.0,35.6,(t,l)=>{snowStreet();sunAt(NPX,0,-1);elvesAt(t,true);elves.forEach(e=>{e.P.armL.rotation.set(-1.2,0,0.3);e.P.armR.rotation.set(-1.2,0,-0.3);e.P.mouth.scale.set(1.4,1.2,0.6);});
  pose(guy,t,{idle:false});place(guy,NPX+1.4,0,1.6,FF+0.5);smear.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=0.2);pose(choco,t,{idle:false});chocoOn(guy);setCam(NPX+0.9,2.1,6.2,NPX+0.4,1.1,-1.0,56);shake=0.006;pops.push({txt:'BOOOOO',x:540,y:620,size:130,col:'#ff3b3b',rot:-0.08});});
// 18 forgiven, best friends
shot(35.6,38.0,(t,l)=>{snowStreet();sunAt(NPX,0,-1);snowfall(NPX,1,0,t,10);pose(guy,t);place(guy,NPX+0.2,0,1.6,0.2);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);choco.g.rotation.y+=-0.6;choco.P.armL.rotation.set(-1.0,0,0.6);choco.P.armR.rotation.set(-1.0,0,-0.6);guy.P.head.rotation.set(0,0.35,0.15);
  camRel(guy,0.45,1.65,2.5,0.25,1.6,0,40);hud={title:'FRIENDSHIP LEVEL',val:'BEST FRIENDS',sub:'FORGIVEN'};pops.push({txt:'♥',x:760,y:1450,size:110,col:'#ff5a7a',rot:0.1});});
// 19 then you get hungry...
shot(38.0,41.7,(t,l)=>{snowStreet();sunAt(NPX,0,-1);pose(guy,t,{idle:false});place(guy,NPX+0.2,0,1.6,0.2);smear.visible=true;pose(choco,t,{idle:false});chocoOn(guy);
  if(t<40.2){guy.P.head.rotation.set(0.05,t>39.2?0.6:0,0);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.1);guy.P.mouth.scale.set(1.2,1.3,0.7);camRel(guy,0.1,1.7,2.0,0.05,1.66,0,40);if(t<39.2)pops.push({txt:'*GROWWWL*',x:540,y:1450,size:80,col:'#fff',rot:-0.05});}
  else{choco.g.rotation.y-=0.9;choco.P.eyes.forEach(o=>o.lid.rotation.x=-0.7);camRel(guy,0.75,1.55,0.85,0.5,1.48,0,36);pops.push({txt:'...',x:760,y:520,size:120,col:'#fff',rot:0});}});
// 20 Christmas morning: chocolate face on the couch, mom comes in
shot(41.7,45.7,(t,l)=>{room();xmas.visible=true;pose(guy,t,{idle:false});sitPose(guy);place(guy,LXc-0.5,-0.1,-1.85,0);smear.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=0.9);guy.P.head.rotation.set(0.2,0,0.25);blanketL.position.set(LXc-0.5,0.62,-1.5);
  pose(mom,t,{idle:false});place(mom,LXc+2.6-Math.min(1,l*1.6)*1.0,0,-1.0,-1.2);if(l<0.6)walk(mom,t);setCam(LXc+1.4,1.7,3.6,LXc+0.9,1.1,-1.4,60);hud={title:'DEC 25',val:'8:00 AM',sub:'MERRY CHRISTMAS'};if(t<42.8)pops.push({txt:'Zzz',x:300,y:900,size:90,col:'#fff',rot:-0.1});});
// 21 mom asks
shot(45.7,47.5,(t,l)=>{room();xmas.visible=true;pose(mom,t,{idle:false});place(mom,LXc+1.6,0,-1.0,-1.2);angry(mom);talk={m:mom.P.mouth,a:45.7,b:47.2,base:0.35};mom.P.armR.rotation.set(-1.4,0,-0.4);
  camRel(mom,0.1,1.75,1.8,0,1.62,0,42);pops.push({txt:"WHERE'S THE\nLITTLE SANTA?",x:540,y:500,size:76,col:'#fff',rot:-0.05,bubble:true});});
// 22 follow
shot(47.5,50.9,(t,l)=>{room();xmas.visible=true;pose(guy,t);sitPose(guy);place(guy,LXc-0.5,-0.1,-1.85,0);smear.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));blanketL.position.set(LXc-0.5,0.62,-1.5);
  setCam(LXc-0.45,1.35,1.6-l*0.2,LXc-0.45,1.3,-1.8,46);follow=l;});
function RESET(t){tNow2=t;RESET0(t);xmas.visible=false;[rudolph,horse,...team,moose].forEach(d=>{d.position.set(0,-60,0);d.scale.setScalar(1);});sleigh.position.set(0,-60,0);bigSack.position.set(0,-60,0);gift.position.set(0,-60,0);vomit.forEach(v=>v.position.y=-60);snow.forEach(s=>s.position.y=-60);plate.position.set(0,-60,0);handCookie.position.y=-60;soot.forEach(s=>s.position.y=-60);bowl.position.set(0,-60,0);roofHole.forEach(r=>r.position.y=-60);
  smear.visible=false;adv.position.set(0,-60,0);d25door.rotation.y=0;d25glow.intensity=0;wrappers.forEach(w=>w.position.y=-60);sled.position.set(0,-60,0);ramp.position.set(0,-60,0);pineapple.position.set(0,-60,0);dolphin.position.set(0,-60,0);splashes.forEach(s=>s.position.y=-60);chocoDrips.forEach(d=>d.position.y=-60);}
window.DBG=(s)=>eval(s);
window.EXTRA_FACES=[{o:moose.userData.head,r:0.35}];
