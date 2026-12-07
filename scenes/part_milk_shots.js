
// ================= MILK SHOTS =================
function store(){scene.background.set('#f3e9d2');hemi.color.set('#ffffff');hemi.groundColor.set('#c8c0b0');hemi.intensity=1.0;sun.intensity=1.6;scene.environmentIntensity=0.35;}
const HERO=new THREE.Vector3(MKX+0.02,0.97,-9.48);
function milkInFridge(){milky.g.position.copy(HERO);milky.g.scale.setScalar(0.45);milky.g.rotation.set(0,0,0);}
function milkInHoodie(){const v=wp(guy.g,0,1.18,0.2);milky.g.position.copy(v);milky.g.scale.setScalar(0.42);milky.g.rotation.set(0,guy.g.rotation.y,0);}
const KEY4=new Set(['MILK,','MILK','MILK.','MILK?','BUYING.','GEEKED','MINUTES.','RUN.','HOODIE','ALARM','SECURITY','CEREAL','CART,','STEERS.','BAKERY.','BREAD','MANAGER','MANAGER.','BANANA','PERCENT.','TROPHY.','CRIES.','BANANAS','PROMOTION.','MOM','AWAY.','FOLLOW,','TOO.','HERE?']);
const FOLLOW_A=44.5,FOLLOW_C=45.4;
// 1 hook: blank stare in the aisle
shot(0,1.9,(t,l)=>{store();sunAt(MKX,0,-2);pose(guy,t);place(guy,MKX,0,-2.0,0);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.05);
  const h=wp(guy.P.head);setCam(h.x+0.1,h.y+0.05,h.z+1.7-l*0.15,h.x,h.y+0.32,h.z,44);
  hud={title:'MOM\'S SHOPPING LIST',val:'1 ITEM',sub:'EASY'};});
shot(1.9,3.7,(t,l)=>{store();sunAt(MKX,0,-2);pose(guy,t);place(guy,MKX,0,-2.0,0);guy.P.head.rotation.y=Math.sin(t*2)*0.4;
  setCam(MKX+0.4,1.7,2.6-l*0.4,MKX,1.3,-2.5,48);
  hud={title:'SHOPPING LIST',val:'???',sub:'FORGOT'};const n=Math.min(3,Math.floor(l*7));for(let i=0;i<n;i++)pops.push({txt:'?',x:640+i*95,y:620-i*40+(i%2)*30,size:110,col:'#fff',rot:(i-1)*0.15});});
// 2 forty minutes (customers zip by)
shot(3.7,6.4,(t,l)=>{store();sunAt(MKX,0,-2);pose(guy,t,{idle:false});place(guy,MKX,0,-2.0,0);
  crowdP.slice(0,6).forEach((c,i)=>{const ph=((t*1.6+i/6)%1);c.position.set(MKX+(i%2?0.75:-0.75),0,-7+ph*7.5);c.rotation.y=i%2?Math.PI:0;});
  setCam(MKX+0.2,2.0,2.6,MKX,1.2,-2.2,48);speedLines=true;
  const m=Math.min(40,Math.floor(ease(l*1.1)*40)),s=Math.floor((l*2317)%60);hud={title:'STANDING HERE',val:(m<40?String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'):'40:00'),sub:'MINUTES'};});
// 3 the milk wakes
shot(6.4,8.3,(t,l)=>{store();sunAt(MKX,0,-8);milkInFridge();const k=ease((t-6.9)/0.3);milky.f.eyes.forEach(o=>o.lid.rotation.x=lerp(Math.PI*0.5,Math.PI*0.95,k));
  setCam(MKX+0.02,1.12,-7.4-l*1.2,MKX+0.02,1.1,-9.5,40);if(t>7.4)pops.push({txt:'psst...',x:540,y:640,size:90,col:'#fff',rot:-0.05});});
// 4 don't buy me / I'm on the run
shot(8.3,10.5,(t,l)=>{store();sunAt(MKX,0,-8);milkInFridge();milkLook(Math.sin(t*5)*0.02);talk={m:milky.f.mouth,a:8.3,b:10.1,base:0.25};
  setCam(MKX+0.12,1.18,-8.55,MKX+0.02,1.14,-9.5,38);
  pops.push({txt:t<9.25?'DON\'T BUY ME':'I\'M ON THE RUN',x:540,y:520,size:90,col:'#fff',rot:-0.05,bubble:true});});
// 5 hide it in the hoodie, walk out casual
shot(10.5,12.8,(t,l)=>{store();sunAt(MKX,0,2);pose(guy,t,{idle:false});place(guy,MKX+0.1,0,2.2+l*1.6,0);walk(guy,t);milkInHoodie();milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);milkLook(0.02*Math.sin(t*4));
  guy.P.eyes.forEach(o=>o.iris.position.x=0.02*Math.sin(t*3));
  setCam(MKX+0.3,1.5,6.6,MKX+0.1,1.25,2.8,44);pops.push({txt:'*WHISTLES*',x:540,y:520,size:84,col:'#fff',rot:-0.06});});
// 6 alarm
shot(12.8,14.1,(t,l)=>{store();sunAt(MKX,0,5);pose(guy,t,{idle:false});place(guy,MKX,0,5.5,0);milkInHoodie();milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});const on=Math.floor(t*8)%2;gates.forEach(g=>g.material.emissiveIntensity=on?3:0.2);
  flashTint=on?'rgba(255,30,30,0.18)':null;setCam(MKX+0.2,1.6,8.4,MKX,1.3,5.5,44);
  pops.push({txt:'BEEP BEEP BEEP',x:540,y:520,size:100,col:'#ff3b3b',rot:-0.06});});
// 7 security chase through cereal aisle
shot(14.1,16.3,(t,l)=>{store();const z=4-(t-14.1)*4.5;sunAt(MKX,0,z);pose(guy,t,{idle:false});place(guy,MKX+0.2,0,z,FF);run(guy,t);milkInHoodie();milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  pose(guard,t,{idle:false});place(guard,MKX-0.2,0,z+2.4,FF);run(guard,t,13);angry(guard);
  flyBoxes.forEach((b,i)=>{const ph=Math.min(1.3,Math.max(0,(t-14.4-i*0.12)*1.3));b.position.set(MKX+(i%2?1.0:-1.0)*(1-ph*0.5),1.6-ph*ph*1.5+0.2,z+1.2+i*0.25);b.rotation.set(ph*4+i,ph*3,ph*2);});
  setCam(MKX+0.3,1.4,z-3.2,MKX,1.2,z+1.0,50);speedLines=true;pops.push({txt:'HEY!!',x:540,y:520,size:110,col:'#ff3b3b',rot:-0.08});});
// 8 shopping cart, the milk steers
shot(16.3,18.9,(t,l)=>{store();const z=-6+(t-16.3)*4;sunAt(MKX+3,0,z);cart.position.set(MKX+3.1,0,z);cart.rotation.set(0,0,Math.sin(t*12)*0.03);
  pose(guy,t,{idle:false});place(guy,MKX+3.1,0.45,z-0.15,0);sitPose(guy);guy.P.armL.rotation.set(0,0,2.5);guy.P.armR.rotation.set(0,0,-2.5);
  milky.g.position.copy(wp(cart,0,1.0,0.48));milky.g.scale.setScalar(0.55);milky.g.rotation.set(0,0,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);milky.arms.forEach((a,i)=>a.rotation.set(-1.4,0,(i?-1:1)*0.2));
  setCam(MKX+3.1,2.2,z+3.1,MKX+3.1,1.35,z,50);speedLines=true;hud={title:'SPEED',val:'62 KM/H',sub:'SHOPPING CART'};});
// 9 crash through the bakery
shot(18.9,21.6,(t,l)=>{store();sunAt(MKX+7,0,-3);const k=Math.min(1,(t-18.9)/0.6);cart.position.set(MKX+5.5+k*2.0,0,-3);cart.rotation.set(0,Math.PI/2,k*0.4);
  pose(guy,t,{idle:false});place(guy,MKX+5.6+k*2.4,0.45+k*0.9,-3,Math.PI/2,-k*0.8);sitPose(guy);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);
  milky.g.position.set(MKX+6.0+k*3.0,1.0+Math.sin(k*3)*0.8,-2.8);milky.g.scale.setScalar(0.55);milky.g.rotation.set(k*5,Math.PI/2,0);
  if(t>19.4)breads.forEach((b,i)=>{const ph=(t-19.4)*1.2;b.position.set(MKX+7.5+Math.sin(i*2.3)*ph*1.6,1.2+Math.cos(i*1.7)*ph*1.2+ph*2-ph*ph*1.6+(t>20.3?2.5-((t*1.4+i*0.13)%1)*3:0),-3+Math.cos(i*3.1)*ph*1.6);b.rotation.set(t*5+i,t*3+i,0);});
  setCam(MKX+10.2,2.2,0.8,MKX+7.4,1.2,-3,52);if(t>19.3){shake=t<20.0?0.06:0.01;pops.push({txt:t<20.3?'CRASH!':'BREAD EVERYWHERE',x:540,y:520,size:t<20.3?140:92,col:'#ffd23f',rot:-0.1});}});
// 10 manager screams
shot(21.6,23.9,(t,l)=>{store();sunAt(MKX+6,0,0);pose(boss,t,{idle:false});place(boss,MKX+6.2,0,3.4,-0.4);angry(boss);boss.P.armL.rotation.set(0,0,2.4);boss.P.armR.rotation.set(0,0,-2.4);
  talk={m:boss.P.mouth,a:22.0,b:23.6,base:0.6};const h=wp(boss.P.head);const d=new THREE.Vector3(Math.sin(-0.4),0,Math.cos(-0.4));setCam(h.x+d.x*1.8,h.y-0.05,h.z+d.z*1.8,h.x,h.y-0.15,h.z,42);shake=0.015;
  if(t>22.7)pops.push({txt:'WHO\'S IN\nCHARGE HERE?!',x:540,y:480,size:86,col:'#fff',rot:-0.05,bubble:true});});
// 11 the milk points at you
shot(23.9,25.3,(t,l)=>{store();sunAt(MKX+6,0,0);milky.g.position.set(MKX+6.7,0.8,2.4);milky.g.scale.setScalar(0.6);milky.g.rotation.set(0,-1.6,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);milky.arms[1].rotation.set(-1.6,0,-0.2);
  pose(guy,t);place(guy,MKX+5.0,0,2.2,1.2);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.5;});
  pose(boss,t);place(boss,MKX+6.2,0,3.4,-0.4);
  setCam(MKX+8.2,1.6,3.8,MKX+5.6,1.2,2.3,48);pops.push({txt:'HIM.',x:780,y:520,size:110,col:'#fff',rot:0.05,bubble:true});});
// 12 you're the manager now
shot(25.3,26.6,(t,l)=>{store();sunAt(MKX+5,0,-2);pose(guy,t);place(guy,MKX+5.0,0,2.2,0.3);vest.visible=true;guy.P.armL.rotation.set(0,0,0.9);guy.P.armR.rotation.set(0,0,-0.9);
  setCam(MKX+5.4,1.55,5.0,MKX+5.0,1.35,2.2,44);hud={title:'NEW STORE MANAGER',val:'YOU',sub:'EXPERIENCE: NONE'};pops.push({txt:'✦',x:300,y:900,size:90,col:'#ffd23f',rot:0},{txt:'✦',x:780,y:760,size:70,col:'#ffd23f',rot:0});});
// 13 free banana day
shot(26.6,28.6,(t,l)=>{store();sunAt(MKX-8,0,-1);banner.visible=true;pose(guy,t);place(guy,MKX-8.3,0,-1.4,0);vest.visible=true;guy.P.armR.rotation.set(0,0,-2.5+0.2*Math.sin(t*9));
  crowdP.forEach((c,i)=>{const col=i%7,row=Math.floor(i/7);c.position.set(MKX-10.4+col*0.7,Math.abs(Math.sin(t*9+i))*0.25,0.6+row*0.9);c.rotation.y=FF;});
  setCam(MKX-7.6,2.0,4.8,MKX-8,1.6,-1.6,50);pops.push({txt:'BANANAS FOR ALL',x:540,y:520,size:92,col:'#ffd23f',rot:-0.05});});
// 14 sales +4000%
let chart=0;
shot(28.6,30.3,(t,l)=>{store();sunAt(MKX-8,0,-1);banner.visible=true;pose(guy,t);place(guy,MKX-8.3,0,-1.4,0.2);vest.visible=true;guy.P.armR.rotation.set(0,0,-2.6);
  crowdP.forEach((c,i)=>{const col=i%7,row=Math.floor(i/7);c.position.set(MKX-10.4+col*0.7,Math.abs(Math.sin(t*9+i))*0.25,0.6+row*0.9);c.rotation.y=FF;});
  setCam(MKX-8.2,2.7,3.8,MKX-8.2,1.5,-1.2,46);chart=ease(l*1.4);hud={title:'SALES',val:'+'+Math.floor(chart*4000)+'%',sub:'THIS IS FINE'};});
// 15 corporate trophy
shot(30.3,31.9,(t,l)=>{store();sunAt(MKX-8,0,-1);pose(guy,t);place(guy,MKX-8.0,0,-1.2,-0.5);vest.visible=true;guy.P.armL.rotation.set(-1.1,0,0.1);guy.P.armR.rotation.set(-1.1,0,-0.1);
  pose(corp,t);place(corp,MKX-9.2,0,-1.0,0.9);corp.P.armR.rotation.set(-1.2,0,0.3);
  const k=ease((t-30.5)/0.6);trophy.position.copy(wp(corp.g,0.15,1.15,0.55).lerp(wp(guy.g,0,1.15,0.5),k));
  setCam(MKX-8.5,1.6,1.6,MKX-8.6,1.4,-1.1,44);if(t>31.0)pops.push({txt:'EMPLOYEE OF\nTHE CENTURY',x:540,y:500,size:80,col:'#ffd23f',rot:-0.05});});
// 16 speech, the milk cries
shot(31.9,34.2,(t,l)=>{store();sunAt(MKX-8,0,-1);podium.position.set(MKX-8,0,-0.6);pose(guy,t);place(guy,MKX-8,0,-1.05,0);vest.visible=true;guy.P.armR.rotation.set(-0.6,0,-1.2+0.3*Math.sin(t*8));
  milky.g.position.set(MKX-7.75,1.16,-0.55);milky.g.scale.setScalar(0.45);milky.g.rotation.set(0,-0.3,0);milky.f.eyes.forEach(o=>{o.lid.rotation.x=Math.PI*0.8;cry(wp(o.e,0,-0.02,0.04),t,2,0.6);});
  trophy.position.set(MKX-8.25,1.16,-0.55);
  if(t<32.8)setCam(MKX-8,1.6,2.8,MKX-8,1.4,-0.8,44);else{const p=milky.g.position;setCam(p.x+0.15,p.y+0.25,p.z+0.95,p.x,p.y+0.2,p.z,40);}
  if(t>32.8)pops.push({txt:'SOB!',x:760,y:440,size:110,col:'#7cc8ff',rot:0.12});});
// 17 walk home with 40 bananas
shot(34.2,36.9,(t,l)=>{sky();scene.background.set('#ffb27a');hemi.color.set('#ffd8b0');sun.color.set('#ffc890');const z=-2+(t-34.2)*1.6;sunAt(SX,0,z);
  pose(guy,t,{idle:false});place(guy,SX+1.6,0,z,0);walk(guy,t);vest.visible=true;guy.P.armL.rotation.set(-1.3,0,-0.25);guy.P.armR.rotation.set(-1.3,0,0.25);
  pile.position.copy(wp(guy.g,0,1.0,0.42));pile.rotation.y=0;milky.g.position.copy(wp(guy.g,0,1.85,0.42));milky.g.scale.setScalar(0.42);milky.g.rotation.set(0,0,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  setCam(SX+2.4,1.7,z+4.2,SX+1.6,1.5,z,46);hud={title:'INVENTORY',val:'40 BANANAS',sub:'1 PROMOTION · 0 MILK'};});
// 18 mom opens the door
shot(36.9,39.7,(t,l)=>{sky();scene.background.set('#f0a070');sunAt(SX-5,0,10);
  pose(mom,t);place(mom,SX-5.05,0,10,Math.PI/2);if(t>38.2)mom.P.head.rotation.x=0.35;
  pose(guy,t,{idle:false});place(guy,SX-3.7,0,10.1,-Math.PI/2);vest.visible=true;guy.P.armL.rotation.set(-1.3,0,-0.25);guy.P.armR.rotation.set(-1.3,0,0.25);
  pile.position.copy(wp(guy.g,0,1.0,0.42));pile.rotation.y=-Math.PI/2;milky.g.position.copy(wp(guy.g,0,1.85,0.42));milky.g.scale.setScalar(0.42);milky.g.rotation.set(0,-Math.PI/2,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  setCam(SX-3.2,1.7,13.4,SX-4.4,1.4,10,46);if(t>38.3)pops.push({txt:'...',x:330,y:520,size:120,col:'#fff',rot:0});});
// 19 mom asks
shot(39.7,41.0,(t,l)=>{sky();scene.background.set('#f0a070');sunAt(SX-5,0,10);pose(mom,t);place(mom,SX-5.05,0,10,Math.PI/2);angry(mom);talk={m:mom.P.mouth,a:39.7,b:40.8,base:0.35};mom.P.armR.rotation.set(-1.4,0,-0.2);
  const h=wp(mom.P.head);setCam(h.x+1.6,h.y+0.02,h.z+0.35,h.x,h.y-0.08,h.z,40);pops.push({txt:'?!',x:760,y:440,size:120,col:'#ff3b3b',rot:0.12});});
// 20 you look at the milk
shot(41.0,42.3,(t,l)=>{sky();scene.background.set('#f0a070');sunAt(SX-4,0,10);pose(guy,t,{idle:false});place(guy,SX-3.7,0,10.1,-Math.PI/2);vest.visible=true;guy.P.armL.rotation.set(-1.3,0,-0.25);guy.P.armR.rotation.set(-1.3,0,0.25);
  pile.position.copy(wp(guy.g,0,1.0,0.42));pile.rotation.y=-Math.PI/2;milky.g.position.copy(wp(guy.g,0,1.85,0.42));milky.g.scale.setScalar(0.42);milky.g.rotation.set(0,-Math.PI/2,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  guy.P.head.rotation.set(-0.35,0,0);guy.P.eyes.forEach(o=>{o.iris.position.y=0.01;});
  const h=wp(guy.P.head);setCam(h.x-1.0,h.y+0.7,h.z+1.0,h.x-0.2,h.y+0.15,h.z,46);});
// 21 the milk looks away
shot(42.3,43.8,(t,l)=>{sky();scene.background.set('#f0a070');sunAt(SX-4,0,10);place(guy,SX-3.7,0,10.1,-Math.PI/2);pose(guy,t,{idle:false});vest.visible=true;guy.P.armL.rotation.set(-1.3,0,-0.25);guy.P.armR.rotation.set(-1.3,0,0.25);
  pile.position.copy(wp(guy.g,0,1.0,0.42));pile.rotation.y=-Math.PI/2;milky.g.position.copy(wp(guy.g,0,1.85,0.42));milky.g.scale.setScalar(0.42);milky.g.rotation.set(0,-Math.PI/2-ease((t-42.6)/0.4)*0.9,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);milkLook(0.025);
  const p=milky.g.position;setCam(p.x-0.95,p.y+0.25,p.z+0.15,p.x,p.y+0.18,p.z,40);if(t>42.9)pops.push({txt:'*WHISTLES*',x:540,y:520,size:84,col:'#fff',rot:-0.06});});
// 22 follow on couch with milk
shot(43.8,47.6,(t,l)=>{pose(guy,t);place(guy,LX-0.9,-0.1,-1.85,0);sitPose(guy);vest.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));
  milky.g.position.set(LX+0.05,0.7,-1.9);milky.g.scale.setScalar(0.7);milky.g.rotation.set(0,0,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);milky.arms[0].rotation.set(0,0,2.4+0.3*Math.sin(t*8+1));
  setCam(LX-0.45,1.3,1.6-l*0.2,LX-0.45,1.2,-1.8,46);follow=l;});

function RESET(){vest.visible=false;milky.g.position.set(0,-60,0);milky.g.scale.setScalar(1);milky.g.rotation.set(0,0,0);milky.f.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.5);milkLook(0);milky.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*-0.3));
  hideCrowd();cart.position.set(0,-60,0);breads.forEach(b=>b.position.y=-60);flyBoxes.forEach(b=>b.position.y=-60);banner.visible=false;podium.position.set(0,-60,0);trophy.position.set(0,-60,0);pile.position.set(0,-60,0);
  gates.forEach(g=>g.material.emissiveIntensity=0);allP.forEach(p=>p.P.eyes.forEach(o=>{o.iris.position.x=0;o.iris.position.y=-0.012;}));}
const KEYSET=KEY4;
