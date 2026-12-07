
// ================= MIRROR SHOTS =================
const GZ=-0.85,RZ=MZ-(GZ-MZ);// guy z, reflection z (mirrored)
function bath(){scene.background.set('#bfe3ea');hemi.intensity=0.95;sun.intensity=1.0;scene.environmentIntensity=0.35;sunAt(BRX,0,-1);}
function standPair(t,mirrorPose=true){pose(guy,t);place(guy,BRX-0.3,0,GZ,FF);if(mirrorPose){pose(refl,t);place(refl,BRX-0.3,0,RZ,0);refl.P.head.rotation.copy(guy.P.head.rotation);refl.P.head.rotation.y*=-1;refl.P.head.rotation.z*=-1;}}
const KEY5=new Set(['MIRROR','REFLECTION','LEAVES.','HOODIE.','HOODIE,','STREET,','BANK.','CEO.','GIRLFRIEND.','LEAGUE.','PIGEON.','RESPECTS','TV,','CHEERS.','ME.','SECURITY','MIRROR.','HARD.','DAD','NOBODY.','FOLLOW,','GEEKED','FASTER','HOURS']);
const FOLLOW_A=37.6,FOLLOW_C=38.5;
// 1 hook: over the shoulder into the mirror, reflection bored
shot(0,2.7,(t,l)=>{bath();standPair(t);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.1);
  refl.P.eyes.forEach(o=>o.lid.rotation.x=0.15+0.1*l);
  setCam(BRX+0.5,1.78,GZ+1.15-l*0.15,BRX-0.3,1.62,RZ,44);
  const s=Math.floor(ease(l)*10799)+1;hud={title:'STARING AT MIRROR',val:Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),sub:'HOURS'};});
// 2 reflection gets bored and leaves
shot(2.7,4.8,(t,l)=>{bath();standPair(t,false);pose(refl,t,{idle:false});const k=ease((t-3.3)/0.4);
  refl.P.eyes.forEach(o=>{o.lid.rotation.x=0.35;o.iris.position.y=0.03*(t>3.0&&t<3.6?1:0);});
  place(refl,BRX+(t>3.7?(t-3.7)*1.8:0),0,RZ-(t>3.7?(t-3.7)*0.6:0),k*Math.PI*0.6);if(t>3.7)walk(refl,t);
  guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.1);
  setCam(BRX+0.5,1.78,GZ+1.1,BRX-0.2,1.62,RZ,44);
  if(t>2.9&&t<3.6)pops.push({txt:'*SIGH*',x:540,y:620,size:90,col:'#fff',rot:-0.05});if(t>3.8)pops.push({txt:'BYE.',x:760,y:620,size:100,col:'#fff',rot:0.05,bubble:true});});
// 3 climbs out and takes your hoodie
shot(4.8,7.0,(t,l)=>{bath();pose(guy,t);place(guy,BRX+0.9,0,GZ+0.4,FF+0.8);pose(refl,t,{idle:false});
  const k=ease((t-4.9)/0.9);place(refl,BRX-0.1,Math.sin(Math.min(1,k)*Math.PI)*1.0,lerp(RZ,MZ+0.9,k),0);refl.P.legL.rotation.x=-1.2*Math.sin(k*Math.PI);
  if(t>6.1){shirtMat.color.set('#f4f4f4');hoodie.position.copy(wp(refl.g,0.3,1.0,0.25));}
  guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});
  setCam(BRX-2.0,1.7,GZ+1.7,BRX+0.1,1.3,MZ+0.2,50);
  if(t>6.1)pops.push({txt:'YOINK',x:540,y:560,size:120,col:'#ffd23f',rot:-0.1});});
// 4 chase down the street
shot(7.0,9.7,(t,l)=>{sky();const z=-20-(t-7)*7;sunAt(SX,0,z);shirtMat.color.set('#f4f4f4');
  pose(refl,t,{idle:false});place(refl,SX+1.0,0,z-1.6-l*3,FF);run(refl,t,16);
  pose(guy,t,{idle:false});place(guy,SX+0.4,0,z+1.2,FF);run(guy,t,9);guy.P.mouth.scale.set(1.4,1.2,0.6);
  setCam(SX+3.6,1.7,z+4.2,SX+0.7,1.0,z-1.0,48);speedLines=true;hud={title:'SPEED',val:'HIM: 40 KM/H',sub:'YOU: 3 KM/H'};});
// 5 bank
shot(9.7,11.1,(t,l)=>{sky();sunAt(880,0,20);pose(refl,t,{idle:false});place(refl,880,0,24.2-l*2.2,FF);walk(refl,t);brief.position.copy(wp(refl.g,0.33,0.55,0.05));brief.rotation.set(0,FF,0);
  setCam(882.2,1.6,28.5,880,2.4,20,50);});
// 6 CEO by lunch
shot(11.1,13.0,(t,l)=>{scene.background.set('#cfeaff');sunAt(OX,0,0);pose(refl,t);place(refl,OX,0.05,-1.35,0);sitPose(refl);refl.g.position.y=-0.1;rtie.visible=true;refl.P.armL.rotation.set(-1.2,0,0.3);refl.P.armR.rotation.set(-1.2,0,-0.3);refl.P.eyes.forEach(o=>o.lid.rotation.x=-0.2);
  setCam(OX+0.3,1.55,2.4-l*0.3,OX,1.2,-1.0,46);hud={title:'NEW CEO',val:'HIM',sub:'DAY 1 · 12:00 PM'};});
// 7 girlfriend, out of your league
shot(13.0,15.3,(t,l)=>{sky();sunAt(SX+3,0,-40);pose(refl,t);place(refl,SX+3.7,0,-40,-0.5);rtie.visible=false;pose(gf,t);place(gf,SX+3.0,0,-40.1,0.5);
  gf.P.head.rotation.z=0.15;gf.P.eyes.forEach(o=>o.iris.position.x=0.02);refl.P.armL.rotation.set(0,0,0.6);
  pose(guy,t,{idle:false});place(guy,SX+4.9,0,-38.4,-0.9);shirtMat.color.set('#f4f4f4');angry(guy);
  setCam(SX+3.5,1.6,-36.2,SX+3.6,1.3,-40,46);pops.push({txt:'♥',x:420,y:640,size:110,col:'#ff5a7a',rot:-0.1});
  if(t>14.1)hud={title:'HER LEAGUE',val:'NOT YOURS',sub:'SORRY'};});
// 8 dance battle vs pigeon
shot(15.3,17.1,(t,l)=>{sky();sunAt(SX,0,-50);pose(refl,t,{idle:false});place(refl,SX-0.7,0,-50,0.6);
  const sp=t*14;refl.g.rotation.set(Math.PI,sp,0);refl.g.position.y=2.0;refl.P.legL.rotation.x=0.8;refl.P.legR.rotation.x=-0.8;refl.P.armL.rotation.set(0,0,2.8);refl.P.armR.rotation.set(0,0,-2.8);
  pigeon.position.set(SX+0.9,Math.abs(Math.sin(t*10))*0.15,-50);pigeon.rotation.y=-0.6+Math.sin(t*8)*0.4;pigeon.userData.head.position.z=0.2+Math.sin(t*16)*0.06;pigeon.userData.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*(0.5+0.5*Math.sin(t*20)));pigeon.scale.setScalar(1.6);
  crowdP.slice(0,6).forEach((c,i)=>{c.position.set(SX-2.6+i*1.0,Math.abs(Math.sin(t*9+i))*0.2,-52.6);c.rotation.y=0;});
  setCam(SX+0.1,1.9,-45.2,SX,1.0,-50,48);hud={title:'DANCE BATTLE',val:'10 : 9',sub:'HIM vs PIGEON'};});
// 9 the pigeon respects him
shot(17.1,18.5,(t,l)=>{sky();sunAt(SX,0,-50);pose(refl,t);place(refl,SX-0.7,0,-50,0.6);refl.P.armR.rotation.set(0,0,-2.4);
  pigeon.position.set(SX+0.9,0,-50);pigeon.scale.setScalar(1.6);pigeon.rotation.set(0.5*Math.min(1,(t-17.2)*3),-0.9,0);pigeon.userData.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*1.2);
  setCam(SX+1.9,1.1,-47.3,SX+0.6,0.9,-50,44);pops.push({txt:'*RESPECT*',x:540,y:560,size:100,col:'#ffd23f',rot:-0.06});});
// 10 live TV, the city cheers
shot(18.5,21.4,(t,l)=>{scene.background.set('#1a2a5a');sunAt(TX,0,0);pose(refl,t);place(refl,TX,0,-1.9,0);refl.P.armR.rotation.set(0,0,-2.5+0.3*Math.sin(t*8));refl.P.armL.rotation.set(0,0,2.5-0.3*Math.sin(t*8));
  crowdP.forEach((c,i)=>{const col=i%7,row=Math.floor(i/7);c.position.set(TX-2.4+col*0.8,Math.abs(Math.sin(t*9+i))*0.25,1.6+row*0.9);c.rotation.y=FF;});
  if(t<19.8)setCam(TX+0.3,1.7,1.0,TX,1.6,-1.9,44);else setCam(TX+0.6,2.6,5.6,TX,1.2,-0.5,50);
  if(t>19.8)pops.push({txt:'WOOOO!',x:540,y:560,size:120,col:'#ffd23f',rot:-0.06});});
// 11 you hold up a sign: that's me
shot(21.4,23.5,(t,l)=>{scene.background.set('#1a2a5a');sunAt(TX,0,2);pose(guy,t,{idle:false});place(guy,TX+0.4,0,3.2,FF);shirtMat.color.set('#f4f4f4');guy.P.armL.rotation.set(0,0,2.7);guy.P.armR.rotation.set(0,0,-2.7);
  sign.position.copy(wp(guy.g,0,2.45,0.1));sign.rotation.set(0,0,Math.sin(t*6)*0.06);
  crowdP.forEach((c,i)=>{const col=i%7,row=Math.floor(i/7);c.position.set(TX-2.4+col*0.8,Math.abs(Math.sin(t*9+i))*0.25,2.4+row*1.6);c.rotation.y=FF;});
  setCam(TX+0.6,2.1,-0.4,TX+0.4,1.9,3.2,46);});
// 12 security drags you away
shot(23.5,25.0,(t,l)=>{scene.background.set('#1a2a5a');sunAt(TX+2,0,3);const x=TX+1.2+l*2.6;
  pose(ss1,t,{idle:false});place(ss1,x,0,3.0,Math.PI/2);walk(ss1,t);pose(ss2,t,{idle:false});place(ss2,x,0,3.9,Math.PI/2);walk(ss2,t);
  pose(guy,t,{idle:false});place(guy,x-0.2,1.0,3.45,Math.PI/2,0);guy.g.rotation.set(0,Math.PI/2,Math.PI/2);shirtMat.color.set('#f4f4f4');guy.P.legL.rotation.x=Math.sin(t*14)*0.5;guy.P.legR.rotation.x=-Math.sin(t*14)*0.5;
  sign.position.set(x-1.2,0.25,3.2);sign.rotation.set(-1.4,0,0.2);
  setCam(TX+2.6,1.7,8.0,TX+2.6,1.0,3.4,48);pops.push({txt:'NOPE',x:540,y:560,size:120,col:'#ff3b3b',rot:-0.08});});
// 13 wait in front of the mirror (3 hours)
shot(25.0,27.2,(t,l)=>{bath();pose(guy,t);place(guy,BRX-0.3,0,GZ,FF);shirtMat.color.set('#f4f4f4');guy.P.armL.rotation.set(-0.3,0,0.6);guy.P.armR.rotation.set(-0.3,0,-0.6);
  setCam(BRX+0.9,1.7,GZ+2.2,BRX,1.5,MZ,46);const m=Math.floor(ease(l*1.1)*180);hud={title:'WAITING',val:Math.floor(m/60)+':'+String(m%60).padStart(2,'0'),sub:'HOURS'};});
// 14 he climbs back in and throws the hoodie
shot(27.2,29.8,(t,l)=>{bath();pose(guy,t);place(guy,BRX-0.3,0,GZ,FF);
  pose(refl,t,{idle:false});const k=ease((t-27.3)/1.0);place(refl,BRX+1.6-k*1.6,Math.max(0,Math.sin(Math.max(0,(k-0.6)/0.4)*Math.PI)*0.9),lerp(RZ-1.0,RZ,k),k<0.6?-1.4:0);if(k<0.6)walk(refl,t);
  const h=Math.min(1,Math.max(0,(t-28.9)/0.5));if(t>28.9){hoodie.position.set(lerp(BRX,BRX,h),lerp(1.5,1.95,h)+Math.sin(h*Math.PI)*0.6,lerp(RZ+0.3,GZ,h));hoodie.rotation.set(h*6,h*3,0);}
  shirtMat.color.set(t>29.4?'#1d1d1f':'#f4f4f4');if(t>29.4)hoodie.position.y=-60;
  setCam(BRX+0.5,1.78,GZ+1.2,BRX-0.2,1.62,RZ,46);if(t>28.9)pops.push({txt:'CATCH',x:540,y:560,size:110,col:'#ffd23f',rot:-0.08});});
// 15 your life is way too hard
shot(29.8,32.3,(t,l)=>{bath();standPair(t,false);pose(refl,t,{idle:false});place(refl,BRX-0.3,0,RZ,0);refl.P.eyes.forEach(o=>o.lid.rotation.x=0.5);refl.P.head.rotation.z=0.12;refl.P.armL.rotation.set(-0.2,0,0.9);refl.P.armR.rotation.set(-0.2,0,-0.9);
  talk={m:refl.P.mouth,a:30.4,b:31.9,base:0.35};const h=wp(refl.P.head);setCam(BRX+0.55,h.y+0.05,GZ+0.7,h.x,h.y-0.05,h.z,40);
  if(t>30.4)pops.push({txt:'YOUR LIFE IS\nWAY TOO HARD',x:540,y:520,size:84,col:'#fff',rot:-0.05,bubble:true});});
// 16 dad knocks
shot(32.3,35.5,(t,l)=>{scene.background.set('#f3dfb8');sunAt(BRX+5,0,0.6);pose(dad,t,{idle:false});place(dad,BRX+4.0,0,0.6,-Math.PI/2);
  const kn=t<34.2?Math.max(0,Math.sin((t-32.4)*14)):0;dad.P.armR.rotation.set(-1.6+kn*0.3,0,0);talk={m:dad.P.mouth,a:34.4,b:35.3,base:0.35};
  setCam(BRX+6.4,1.7,2.6,BRX+3.4,1.4,0.6,46);if(t<34.3)pops.push({txt:'KNOCK KNOCK',x:540,y:560,size:100,col:'#fff',rot:-0.06});else pops.push({txt:'WHO\'S IN THERE\nWITH YOU?',x:540,y:520,size:80,col:'#fff',rot:-0.05,bubble:true});});
// 17 you both say nobody
shot(35.5,37.0,(t,l)=>{bath();standPair(t,false);pose(guy,t,{idle:false});place(guy,BRX-0.3,0,GZ,FF+0.0);pose(refl,t,{idle:false});place(refl,BRX-0.3,0,RZ,0);
  [guy,refl].forEach(p=>{p.P.head.rotation.y=(p===guy?-0.8:0.8);p.P.eyes.forEach(o=>o.lid.rotation.x=-0.3);});talk={m:guy.P.mouth,a:35.8,b:36.6,base:0.35};refl.P.mouth.scale.y=guy.P.mouth.scale.y;
  setCam(BRX+1.1,1.75,GZ+0.9,BRX-0.05,1.6,MZ-0.3,46);if(t>35.8)pops.push({txt:'NOBODY.',x:540,y:520,size:110,col:'#fff',rot:-0.05,bubble:true});});
// 18 follow: both wave
shot(37.0,40.6,(t,l)=>{bath();standPair(t,false);pose(guy,t);place(guy,BRX+1.0,0,GZ+0.1,FF+0.5);pose(refl,t);place(refl,BRX-0.3,0,RZ,0);refl.P.armR.rotation.set(0,0,-2.5-0.25*Math.sin(t*8));guy.P.armL.rotation.set(0,0,2.5+0.25*Math.sin(t*8));
  setCam(BRX+0.7,1.9,GZ+2.3-l*0.2,BRX+0.4,1.55,MZ-0.4,52);follow=l;});

function RESET(){shirtMat.color.set('#1d1d1f');rtie.visible=false;brief.position.set(0,-60,0);hoodie.position.set(0,-60,0);sign.position.set(0,-60,0);pigeon.position.set(0,-60,0);pigeon.rotation.set(0,0,0);pigeon.scale.setScalar(1);hideCrowd();
  allP.forEach(p=>p.P.eyes.forEach(o=>{o.iris.position.x=0;o.iris.position.y=-0.012;}));}
const KEYSET=KEY5;
