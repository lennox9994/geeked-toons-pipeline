
// =================== VIDEO 6: SNOOZE (full) ===================
const caveman=makeGuy({shirt:'#b07a3a',pants:'#b07a3a',hair:'#2a1a10',geek:false,hairStyle:'short',shoe:'#7a5a3a',skin:'#e0a878',nose:'#c98a5a',mustache:true});
allP.push(caveman);
[[-0.2,0.05,0.05],[0.2,0.05,0.05],[0,0.2,-0.05],[-0.28,-0.15,-0.05],[0.28,-0.15,-0.05]].forEach(([x,y,z])=>{const h=mesh(sph(0.16),mat('#2a1a10',{r:0.9}),[x,y+0.12,z-0.05],caveman.P.head);});
[-0.1,0.1].forEach(x=>{const s=mesh(new THREE.BoxGeometry(0.08,0.08,0.02),mat('#7a4a1a'),[x,1.0,0.2],caveman.g);});
const club=mesh(cap(0.07,0.5),mat('#7a4a2a'),[0,-60,0]);
// dinosaur captain
const dino=new THREE.Group();scene.add(dino);
{const gm=mat('#4fae4a',{r:0.6}),bm=mat('#c8e08a',{r:0.7});const body=mesh(cap(0.55,0.9),gm,[0,1.6,0],dino);body.rotation.x=0.5;const belly=mesh(sph(0.45),bm,[0,1.5,0.28],dino);belly.scale.set(0.9,1.3,0.5);
 const head=new THREE.Group();head.position.set(0,2.7,0.45);dino.add(head);mesh(rbox(0.75,0.6,0.95,0.2),gm,[0,0,0.15],head);const jaw=mesh(rbox(0.7,0.18,0.8,0.08),gm,[0,-0.32,0.2],head);
 for(let i=0;i<6;i++){mesh(new THREE.ConeGeometry(0.04,0.1,6),mat('#ffffff'),[-0.27+i*0.11,-0.2,0.58],head).rotation.x=Math.PI;}
 [-0.2,0.2].forEach(x=>{mesh(sph(0.11),mat('#fff'),[x,0.22,0.35],head);mesh(sph(0.06),mat('#111'),[x,0.22,0.44],head);});
 const hat=new THREE.Group();hat.position.set(0,0.38,0.05);head.add(hat);mesh(new THREE.CylinderGeometry(0.5,0.55,0.12,24),mat('#1a1a1a'),[0,0,0],hat);mesh(new THREE.CylinderGeometry(0.32,0.38,0.32,24),mat('#1a1a1a'),[0,0.2,0],hat);mesh(sph(0.08),mat('#ffffff'),[0,0.22,0.33],hat);
 const arms=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.42,1.85,0.4);dino.add(p);mesh(cap(0.07,0.25),gm,[0,-0.15,0.05],p);arms.push(p);});
 [-1,1].forEach(s=>{mesh(cap(0.2,0.6),gm,[s*0.35,0.55,-0.1],dino);mesh(rbox(0.35,0.12,0.5,0.05),gm,[s*0.35,0.06,0.05],dino);});
 const tail=mesh(new THREE.ConeGeometry(0.4,1.8,16),gm,[0,1.0,-1.2],dino);tail.rotation.x=-1.9;dino.userData={head,jaw,arms};}
// time machine pod (future city)
const pod=new THREE.Group();pod.position.set(FX+2.6,0,-1);scene.add(pod);
{mesh(new THREE.CylinderGeometry(0.9,0.9,0.2,32),mat('#3a3f4a',{r:0.3}),[0,0.1,0],pod);mesh(new THREE.CylinderGeometry(0.85,0.85,2.2,32,1,true),new THREE.MeshStandardMaterial({color:'#9fe8ff',transparent:true,opacity:0.25,side:THREE.DoubleSide}),[0,1.3,0],pod);
 mesh(new THREE.CylinderGeometry(0.95,0.95,0.25,32),mat('#3a3f4a',{r:0.3}),[0,2.5,0],pod);[0.6,1.4,2.2].forEach(y=>mesh(new THREE.TorusGeometry(0.88,0.04,8,40),mat('#3fd8ff',{e:'#3fd8ff',ei:2}),[0,y,0],pod).rotation.x=Math.PI/2);}
const panel=new THREE.Group();scene.add(panel);mesh(rbox(0.6,0.4,0.08,0.04),mat('#3a3f4a'),[0,0,0],panel);const redB=mesh(new THREE.CylinderGeometry(0.09,0.09,0.06,24),mat('#ff2a2a',{e:'#ff0000',ei:0.8}),[0.12,0,0.06],panel);redB.rotation.x=Math.PI/2;
[[-0.15,0.08],[-0.15,-0.08]].forEach(([x,y])=>mesh(new THREE.CylinderGeometry(0.04,0.04,0.04,16),mat('#3fd8ff',{e:'#3fd8ff',ei:1}),[x,y,0.05],panel).rotation.x=Math.PI/2);
const dnp=mesh(new THREE.PlaneGeometry(0.4,0.07),new THREE.MeshStandardMaterial({map:signTex2('DO NOT PRESS','#111','#ff3b3b',512,90)}),[0.05,0.15,0.045],panel);
// ---- STONE AGE (x=1480)
const STX=1480;
{const g=mesh(new THREE.PlaneGeometry(60,60),mat('#c8a46a',{r:0.95}),[STX,0,-10]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const v=mesh(new THREE.ConeGeometry(7,9,10),mat('#6a4a3a',{r:0.9}),[STX+8,4.5,-22]);v.castShadow=false;mesh(new THREE.ConeGeometry(2.2,1.2,10),mat('#ff6a1f',{e:'#ff4a00',ei:1.2}),[STX+8,8.7,-22]).castShadow=false;
 const cave=mesh(new THREE.SphereGeometry(3,24,16,0,Math.PI*2,0,Math.PI/2),mat('#8a7a6a',{r:0.9}),[STX-4,0,-8]);mesh(new THREE.CircleGeometry(1.2,24),mat('#1a1410'),[STX-4,1.0,-5.05]).castShadow=false;
 [[3,-6,0.8],[-1,-9,1.1],[5,-3,0.6],[-6,-2,0.7]].forEach(([x,z,r])=>mesh(sph(r,10),mat('#8a8a8a',{r:0.9}),[STX+x,r*0.6,z]));
 [[-2,-4],[6,-8]].forEach(([x,z])=>{mesh(new THREE.CylinderGeometry(0.15,0.2,3.5,8),mat('#8a5a32'),[STX+x,1.75,z]);for(let k=0;k<5;k++){const l=mesh(cap(0.12,1.2),mat('#3fae4a'),[STX+x+Math.cos(k*1.25)*0.6,3.5,z+Math.sin(k*1.25)*0.6]);l.rotation.set(Math.sin(k*1.25)*1.1,0,-Math.cos(k*1.25)*1.1);}});}
// ---- PIRATE SHIP (x=1560)
const PSX=1560;
{const sea=mesh(new THREE.PlaneGeometry(120,120),mat('#2a7ad8',{r:0.3}),[PSX,-0.4,0]);sea.rotation.x=-Math.PI/2;sea.castShadow=false;
 const hull=mesh(rbox(4,1.6,10,0.4),mat('#7a4a2a',{r:0.7}),[PSX,0.2,0]);const deck=mesh(rbox(3.6,0.1,9.4,0.05),mat('#b07a4a'),[PSX,1.0,0]);
 mesh(new THREE.CylinderGeometry(0.15,0.2,7,12),mat('#5a3519'),[PSX,4.5,-1]);mesh(new THREE.PlaneGeometry(3.4,3),new THREE.MeshStandardMaterial({color:'#f4ead6',side:THREE.DoubleSide}),[PSX,5,-0.9]).castShadow=false;
 const flag=mesh(new THREE.PlaneGeometry(1,0.6),new THREE.MeshStandardMaterial({map:signTex2('☠','#111','#fff',256,160),side:THREE.DoubleSide}),[PSX+0.5,7.6,-1]);flag.castShadow=false;
 mesh(rbox(2.4,0.08,0.4,0.03),mat('#9a6a3a'),[PSX+3.1,1.0,1.5]);}
const dinoCloset=new THREE.Group();scene.add(dinoCloset);
// wardrobe in living room
const wardrobe=new THREE.Group();wardrobe.position.set(LXc-3.4,0,-2.4);scene.add(wardrobe);mesh(rbox(1.4,2.4,0.7,0.05),mat('#9a6a3a'),[0,1.2,0],wardrobe);
const wdoor=new THREE.Group();wdoor.position.set(0.7,0,0.36);wardrobe.add(wdoor);mesh(rbox(0.7,2.3,0.05,0.03),mat('#b07a4a'),[-0.35,1.2,0],wdoor);mesh(sph(0.04),mat('#e0b64a'),[-0.62,1.2,0.04],wdoor);

const KEYSET2=new Set(['SNOOZE','THOUSAND.','ROBOT','FURIOUS.','CHASES','FLYING','TIME','MACHINE','WRONG','BUTTON.','STONE','AGE.','CAVEMAN','VIRAL.','PIRATE','SHIP,','DINOSAUR.','DINOSAUR','PLANK.','LAST','COUCH.','PM.','MOM','CLOSET?','FOLLOW,','GEEKED']);
const FOLLOW_A2=33.4,FOLLOW_C2=34.3;
function future(){scene.background.set('#160a2e');hemi.color.set('#b8a8ff');hemi.intensity=0.7;sun.intensity=1.2;sunAt(FX,0,0);fcars.forEach((c,i)=>{const ph=((tNow*0.25+i*0.21)%1);c.position.set(FX-10+ph*20,3.5+i*1.3,-3-i*1.6);});}
let tNow=0;
function slapClock(t,x,y,z){aclock.position.set(x,y,z);}
// 1 couch snooze (sitting asleep)
shot(0,2.8,(t,l)=>{pose(guy,t,{idle:false});place(guy,LXc-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.9);guy.P.head.rotation.set(0.25,0,0.25);blanketL.position.set(LXc-0.5,0.62,-1.5);
  aclock.position.set(LXc-0.2,0.49,-0.6);aclock.rotation.set(0,0,Math.sin(t*50)*0.08);const sl=Math.max(0,Math.sin(t*9));guy.P.armR.rotation.set(-0.9-sl*0.5,0,0.25);
  if(t<1.5)setCam(LXc-0.25,1.5,1.0,LXc-0.4,1.42,-1.4,52);else{const p=aclock.position;setCam(p.x+0.2,p.y+0.35,p.z+0.6,p.x,p.y+0.15,p.z,40);}
  const n=Math.floor(Math.pow(ease(l),3)*9999)+1;hud={title:'SNOOZE PRESSED',val:n.toLocaleString('en-US'),sub:'TIMES'};if(t<1.5)pops.push({txt:'RIIING',x:760,y:1450,size:80,col:'#ff3b3b',rot:0.1});if(t>1.5)for(let i=0;i<Math.min(4,Math.floor((t-1.5)*6));i++)pops.push({txt:'SNOOZE',x:300+i*160,y:640+(i%2)*140,size:80,col:'#ffd23f',rot:(i%2?0.15:-0.15)});});
// 2 year 3000
shot(2.8,5.0,(t,l)=>{future();pose(guy,t,{idle:false});place(guy,FX,0,0,0);sitPose(guy);guy.g.position.y=-0.1;blanketL.position.set(FX,0.55,0.3);guy.P.eyes.forEach(o=>{o.lid.rotation.x=t>3.4?-0.6:0.6;o.brow.position.y=0.16;});guy.P.head.rotation.y=Math.sin(t*3)*0.5;
  setCam(FX+0.6,1.6,4.2-l*0.4,FX,2.0,-2,52);hud={title:'CURRENT YEAR',val:'3000',sub:'YOU OVERSLEPT'};swirlK=Math.max(0,1-(t-2.8)*2.5);});
// 3 robot alarm clock furious
shot(5.0,8.1,(t,l)=>{future();robo.position.set(FX+0.2,Math.abs(Math.sin(t*6))*0.15,-2.5);robo.rotation.y=-0.2;robo.userData.bells.forEach((b,i)=>b.rotation.z=(i?-1:1)*(0.4+0.3*Math.sin(t*40)));robo.userData.rm.scale.y=0.6+0.6*Math.abs(Math.sin(t*12));
  pose(guy,t,{idle:false});place(guy,FX+0.3,0,0.4,FF+0.3);guy.P.armL.rotation.set(0,0,2.5);guy.P.armR.rotation.set(0,0,-2.5);
  setCam(FX+1.6,1.4,3.4,FX,2.6,-2.4,54);shake=0.03;pops.push({txt:'WAKE UP!!!',x:540,y:520,size:110,col:'#fff',rot:-0.05,bubble:true});});
// 4 chase through the city
shot(8.1,10.8,(t,l)=>{future();const x=FX-4+(t-8.1)*3.2;pose(guy,t,{idle:false});place(guy,x,0,1.2,Math.PI/2);run(guy,t,15);
  robo.position.set(x-3.2,Math.abs(Math.sin(t*7))*0.25,1.0);robo.rotation.y=Math.PI/2;robo.userData.bells.forEach((b,i)=>b.rotation.z=(i?-1:1)*(0.4+0.3*Math.sin(t*40)));
  setCam(x+1.0,1.8,6.5,x-1.4,1.8,1.0,54);speedLines=true;shake=0.02;pops.push({txt:'RIIIIING',x:300,y:620,size:90,col:'#ff3b3b',rot:-0.1});});
// 5 jump into time machine
shot(10.8,12.4,(t,l)=>{future();const k=ease((t-10.9)/0.8);pose(guy,t,{idle:false});place(guy,lerp(FX+0.2,FX+2.6,k),Math.sin(k*Math.PI)*0.8,lerp(0.6,-1,k),Math.PI/2*0.6);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);
  robo.position.set(FX-2.5,0,0.5);robo.rotation.y=0.6;setCam(FX+1.2,1.8,4.6,FX+2.0,1.4,-0.8,50);pops.push({txt:'TIME MACHINE',x:540,y:520,size:84,col:'#3fd8ff',rot:-0.05});});
// 6 wrong button
shot(12.4,13.9,(t,l)=>{future();panel.position.set(FX+2.6,1.4,-0.2);panel.rotation.set(-0.3,0,0);pose(guy,t,{idle:false});place(guy,FX+2.6,0,-1,0);guy.P.armR.rotation.set(-1.3,0,-0.1);
  const p=panel.position;setCam(p.x+0.1,p.y+0.25,p.z+0.7,p.x,p.y,p.z,40);if(t>13.1){redB.scale.y=0.4;flashW=Math.max(0,1-(t-13.1)*2);swirlK=(t-13.1)*1.2;pops.push({txt:'*BOOP*',x:540,y:520,size:110,col:'#ff3b3b',rot:-0.06});}});
// 7 stone age
shot(13.9,15.3,(t,l)=>{sky3();scene.background.set('#ffc38a');sunAt(STX,0,0);swirlK=Math.max(0,1-(t-13.9)*2);pose(guy,t,{idle:false});place(guy,STX,0,0,0);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.5;});guy.P.head.rotation.y=Math.sin(t*4)*0.5;
  setCam(STX+0.8,1.9,5.6-l*0.5,STX,1.8,-3,54);hud={title:'CURRENT YEAR',val:'10,000 BC',sub:'NO WIFI'};});
// 8 caveman steals phone, goes viral
shot(15.3,18.0,(t,l)=>{sky3();scene.background.set('#ffc38a');sunAt(STX,0,0);pose(guy,t);place(guy,STX-0.7,0,0,0.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.1);
  pose(caveman,t,{idle:false});place(caveman,STX+0.6,0,0.2,-0.6);caveman.P.armR.rotation.set(-2.2,0,-0.3);phone.position.copy(wp(caveman.g,0.36,2.05,0.35));phone.rotation.set(0.3,-0.6+Math.PI,0);
  club.position.copy(wp(caveman.g,-0.38,0.75,0.1));club.rotation.set(0,0,0.3);caveman.P.mouth.scale.set(1.6,0.9,0.6);
  setCam(STX+0.1,1.7,3.2,STX,1.5,0,48);const f=Math.floor(Math.pow(ease((t-15.8)/1.8),2)*10000000);hud={title:'CAVEMAN FOLLOWERS',val:f>=1e6?(f/1e6).toFixed(1)+'M':f.toLocaleString('en-US'),sub:'FIRST TIKTOKER'};
  if(t>16.8)pops.push({txt:'VIRAL',x:540,y:640,size:130,col:'#ff3fa4',rot:-0.08});});
// 9 snooze again
shot(18.0,19.4,(t,l)=>{sky3();scene.background.set('#ffc38a');sunAt(STX,0,0);pose(guy,t,{idle:false});place(guy,STX-0.7,0,0,0.4);guy.P.armR.rotation.set(-1.4,0,0.2);aclock.position.copy(wp(guy.g,0.32,0.95,0.6));aclock.rotation.set(0,0.4,0);
  const h=wp(guy.P.head);setCam(h.x+0.5,h.y-0.3,h.z+1.5,h.x+0.15,h.y-0.5,h.z+0.3,46);if(t>18.6){flashW=Math.max(0,1-(t-18.6)*2.5);swirlK=(t-18.6)*1.2;pops.push({txt:'SNOOZE',x:540,y:640,size:130,col:'#ffd23f',rot:-0.08});}});
// 10 pirate ship, dinosaur captain
shot(19.4,22.7,(t,l)=>{sky3();sunAt(PSX,0,0);swirlK=Math.max(0,1-(t-19.4)*2);dino.position.set(PSX-0.4,1.05,-2.6);dino.rotation.y=0.3;dino.userData.jaw.position.y=-0.32-0.15*Math.abs(Math.sin(t*6));dino.userData.arms.forEach((a,i)=>a.rotation.x=-0.6+0.3*Math.sin(t*8+i));
  pose(guy,t);place(guy,PSX+0.6,1.05,1.2,FF+0.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  if(t<21.2)setCam(PSX+2.8,3.0,5.2,PSX,2.0,-1,52);else setCam(PSX-1.7,2.7,1.4,PSX-0.4,3.0,-2.6,48);pops.push({txt:t<21.2?'ARRR!':'CAPTAIN T-REX',x:540,y:520,size:t<21.2?130:84,col:'#fff',rot:-0.06});
  if(t>21.2)hud={title:'CAPTAIN',val:'DINOSAUR',sub:'VERY ANGRY'};});
// 11 walk the plank
shot(22.7,24.3,(t,l)=>{sky3();sunAt(PSX,0,0);dino.position.set(PSX+1.0,1.05,1.0);dino.rotation.y=Math.PI/2;dino.userData.arms[1].rotation.x=-1.4;
  pose(guy,t,{idle:false});place(guy,PSX+2.3+l*1.6,1.05,1.5,Math.PI/2);walk(guy,t);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  setCam(PSX+3.6,2.2,6.2,PSX+3.0,1.6,1.4,50);pops.push({txt:'*GULP*',x:760,y:620,size:90,col:'#fff',rot:0.08});});
// 12 falling, snooze one last time
shot(24.3,26.4,(t,l)=>{sky3();sunAt(PSX,0,0);const k=l;pose(guy,t,{idle:false});place(guy,PSX+4.4,1.0-k*1.8,1.5,Math.PI/2,k*3);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(-1.4,0,0.2);aclock.position.copy(wp(guy.g,0.32,0.95,0.6));
  setCam(PSX+6.6,1.4,4.6,PSX+4.4,0.6,1.5,50);if(t>25.3){flashW=Math.max(0,1-(t-25.3)*2.5);swirlK=(t-25.3)*1.2;pops.push({txt:'SNOOZE!!',x:540,y:640,size:140,col:'#ffd23f',rot:-0.08});}else pops.push({txt:'AAAAH',x:540,y:520,size:120,col:'#fff',rot:-0.06});});
// 13 wake on couch
shot(26.4,27.8,(t,l)=>{swirlK=Math.max(0,1-(t-26.4)*2);pose(guy,t,{idle:false});place(guy,LXc-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});guy.P.head.rotation.x=-0.1;
  blanketL.position.set(LXc-0.5,0.62,-1.6);setCam(LXc-0.3,1.3,0.7,LXc-0.5,1.15,-1.85,46);pops.push({txt:'*GASP*',x:540,y:560,size:110,col:'#fff',rot:-0.06});});
// 14 it's 3 PM
shot(27.8,29.0,(t,l)=>{aclock.position.set(LXc-0.3,0.49,-0.6);aclock.rotation.set(0,0,0);const p=aclock.position;setCam(p.x+0.1,p.y+0.3,p.z+0.55,p.x,p.y+0.18,p.z,40);hud={title:'TIME',val:'3:00 PM',sub:'VERY LATE'};});
// 15 mom opens the door
shot(29.0,30.8,(t,l)=>{pose(mom,t);place(mom,LXc+2.6,0,-2.3,-0.4);pose(guy,t);place(guy,LXc-0.5,-0.1,-1.85,0);sitPose(guy);setCam(LXc+0.4,1.7,1.8,LXc+1.6,1.3,-2.0,48);});
// 16 mom asks, dinosaur in the closet
shot(30.8,32.7,(t,l)=>{if(t<31.7){pose(mom,t);place(mom,LXc+2.6,0,-2.3,-0.4);angry(mom);talk={m:mom.P.mouth,a:30.8,b:32.4,base:0.35};const h=wp(mom.P.head);const d=new THREE.Vector3(Math.sin(-0.4),0,Math.cos(-0.4));setCam(h.x+d.x*1.6,h.y,h.z+d.z*1.6,h.x,h.y-0.08,h.z,40);pops.push({txt:'?!',x:760,y:440,size:120,col:'#ff3b3b',rot:0.12});}
  else{wdoor.rotation.y=-1.2;dino.position.set(LXc-3.4,-1.0,-2.6);dino.scale.setScalar(0.85);dino.rotation.y=0.4;dino.userData.arms[0].rotation.x=-2.4+0.4*Math.sin(t*10);setCam(LXc-1.6,2.0,1.0,LXc-3.2,1.6,-2.3,48);pops.push({txt:'hi.',x:760,y:520,size:100,col:'#fff',rot:0.05,bubble:true});}});
// 17 follow
shot(32.7,36.9,(t,l)=>{pose(guy,t);place(guy,LXc-0.6,-0.1,-1.85,0.15);sitPose(guy);guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));wdoor.rotation.y=-1.2;dino.position.set(LXc-3.4,-1.0,-2.6);dino.scale.setScalar(0.85);dino.rotation.y=0.5;dino.userData.arms[0].rotation.x=-2.4+0.4*Math.sin(t*10);
  setCam(LXc-0.5,1.9,3.2-l*0.2,LXc-1.9,1.4,-2.0,58);follow=l;});
function RESET(t){tNow=t;RESET0(t);dino.position.set(0,-60,0);dino.scale.setScalar(1);caveman.g.position.y=-100;club.position.y=-60;panel.position.set(0,-60,0);redB.scale.y=1;wdoor.rotation.y=0;}
const KEYSET=KEYSET2;const FOLLOW_A=FOLLOW_A2,FOLLOW_C=FOLLOW_C2;
