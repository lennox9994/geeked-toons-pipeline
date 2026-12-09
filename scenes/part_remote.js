
// =================== VIDEO 12: REMOTE ===================
// talking remote
const remote=new THREE.Group();scene.add(remote);
{const bm=mat('#1d1d22',{r:0.35});mesh(rbox(0.16,0.5,0.06,0.03),bm,[0,0,0],remote);
 [['#ff3b3b',0,0.2],['#3fae5a',-0.04,-0.05],['#3b7be3',0.04,-0.05],['#f2c230',0,-0.12]].forEach(([c,x,y])=>mesh(new THREE.CylinderGeometry(0.018,0.018,0.012,12),mat(c,{e:c,ei:0.3}),[x,y,0.033],remote).rotation.x=Math.PI/2);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)mesh(rbox(0.03,0.02,0.01,0.004),mat('#6a6a72'),[-0.04+c*0.04,-0.2-r*0.03,0.032],remote);}
const rFace=makeFace(remote,{r:0.03,y:0.11,dx:0.04,z:0.035,lidCol:'#1d1d22',mouthR:0.025});
rFace.eyes.forEach((o,i)=>{const b=mesh(cap(0.008,0.04),mat('#ffffff'),[0,0.045,0.01],o.e);b.rotation.z=Math.PI/2+(i?0.5:-0.5);o.brow=b;});
const rArms=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.085,0.02,0);remote.add(p);mesh(cap(0.012,0.12),mat('#1d1d22'),[s*0.05,-0.03,0],p).rotation.z=s*1.1;rArms.push(p);});
const frost=[];for(let i=0;i<10;i++){const f=mesh(rbox(0.04,0.04,0.04,0.01),mat('#dff6ff',{t:true,op:0.7,e:'#bfe8ff',ei:0.3}),[0,-60,0]);frost.push(f);}
function frostOn(t){frost.forEach((f,i)=>{f.position.copy(wp(remote,((i*0.37)%1-0.5)*0.18,((i*0.61)%1-0.5)*0.45,0.04));f.rotation.set(i,i*2,0);});}
// birds
const birds=[];for(let i=0;i<6;i++){const g=new THREE.Group();scene.add(g);mesh(sph(0.15,12),mat('#3a3f4a'),[0,0,0],g).scale.set(1.3,0.8,0.8);[-1,1].forEach(s=>{const w=mesh(sph(0.15,10),mat('#3a3f4a'),[0,0.05,s*0.2],g);w.scale.set(0.8,0.15,1.6);w.rotation.x=s*0.6;});mesh(new THREE.ConeGeometry(0.04,0.1,8),mat('#f2a33a'),[0.22,0,0],g).rotation.z=-Math.PI/2;birds.push(g);}
const spray=[];for(let i=0;i<16;i++)spray.push(mesh(sph(0.03,8),mat('#bfe8ff',{t:true,op:0.85}),[0,-60,0]));
// classroom (x=2540)
const CLX=2540;
{const f=mesh(new THREE.PlaneGeometry(14,14),mat('#c9a46a',{r:0.8}),[CLX,0,0]);f.rotation.x=-Math.PI/2;f.castShadow=false;const w=mesh(new THREE.PlaneGeometry(14,6),mat('#e8e0c8'),[CLX,3,-3]);w.castShadow=false;
 const bt=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#2f4a3a';g.fillRect(0,0,w,h);g.strokeStyle='#8a5a32';g.lineWidth=16;g.strokeRect(0,0,w,h);g.fillStyle='#f4f4f0';g.font='900 54px sans-serif';g.fillText('MATH TEST',40,90);g.font='700 44px sans-serif';g.fillText('2x + 7 = ???',40,170);g.fillText('(again)',300,230);});
 mesh(new THREE.PlaneGeometry(5,2.5),new THREE.MeshStandardMaterial({map:bt}),[CLX,2.1,-2.95]);
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=CLX-2+c*2,z=-0.6+r*1.8;mesh(rbox(1.1,0.06,0.7,0.03),mat('#c98a4a'),[x,0.75,z]);[[-0.45,-0.28],[0.45,-0.28],[-0.45,0.28],[0.45,0.28]].forEach(([a,b])=>mesh(new THREE.CylinderGeometry(0.03,0.03,0.75,6),mat('#7a7a7a'),[x+a,0.37,z+b]));}}
const testPaper=new THREE.Mesh(new THREE.PlaneGeometry(0.35,0.45),new THREE.MeshStandardMaterial({map:canvasTex(256,320,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='#9ab';for(let i=1;i<12;i++){g.beginPath();g.moveTo(0,i*26);g.lineTo(w,i*26);g.stroke();}g.fillStyle='#e3202c';g.font='900 190px sans-serif';g.textAlign='center';g.fillText('F',128,240);}),side:THREE.DoubleSide}));scene.add(testPaper);
// Florida beach (x=2600)
const FLX=2600;
{const s=mesh(new THREE.PlaneGeometry(40,20),mat('#f2d79a',{r:0.9}),[FLX,0,-2]);s.rotation.x=-Math.PI/2;s.castShadow=false;const o=mesh(new THREE.PlaneGeometry(60,40),mat('#3fb0e0',{r:0.3}),[FLX,-0.05,-25]);o.rotation.x=-Math.PI/2;o.castShadow=false;}
const palms=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(FLX-4+i*2.7,0,-3-(i%2)*1.5);scene.add(g);const tr=mesh(new THREE.CylinderGeometry(0.15,0.22,3.4,10),mat('#9a6a3a'),[0,1.7,0],g);for(let k=0;k<6;k++){const l=mesh(cap(0.12,1.3),mat('#3fae4a'),[Math.cos(k*1.05)*0.6,3.4,Math.sin(k*1.05)*0.6],g);l.rotation.set(Math.sin(k*1.05)*1.1,0,-Math.cos(k*1.05)*1.1);}palms.push(g);}
const bigSun=mesh(sph(3,32),new THREE.MeshBasicMaterial({color:'#fff6c0'}),[FLX,9,-22]);
const flSign=mesh(new THREE.PlaneGeometry(2.4,0.7),new THREE.MeshStandardMaterial({map:signTex2('FLORIDA','#ff8a5a','#fff',512,150)}),[FLX+1.4,1.6,-1]);
mesh(new THREE.CylinderGeometry(0.05,0.05,1.3,8),mat('#8a5a32'),[FLX+1.4,0.65,-1.05]);
// dog
const dog=new THREE.Group();scene.add(dog);
{const fur=mat('#c98b4a',{r:0.8}),dark=mat('#7a4a22',{r:0.8});const body=mesh(cap(0.2,0.3),fur,[0,0.42,-0.05],dog);body.rotation.x=-0.35;
 [-0.15,0.15].forEach(x=>{mesh(sph(0.16),fur,[x,0.17,-0.15],dog);mesh(cap(0.05,0.3),fur,[x*0.6,0.2,0.12],dog);});
 const head=new THREE.Group();head.position.set(0,0.8,0.08);dog.add(head);mesh(sph(0.2),fur,[0,0,0],head);const sn=mesh(sph(0.11),mat('#e2b07a'),[0,-0.05,0.17],head);sn.scale.set(1.1,0.8,1.1);mesh(sph(0.04),mat('#111'),[0,-0.01,0.29],head);
 [-0.17,0.17].forEach(x=>{const e=mesh(cap(0.05,0.14),dark,[x,-0.02,-0.02],head);e.rotation.z=x<0?-0.25:0.25;});[-0.075,0.075].forEach(x=>{mesh(sph(0.045),mat('#fff'),[x,0.06,0.16],head);mesh(sph(0.024),mat('#111'),[x,0.06,0.2],head);});
 const beret=mesh(new THREE.CylinderGeometry(0.17,0.15,0.06,20),mat('#1a1a2a'),[0.03,0.2,-0.02],head);beret.rotation.z=0.25;
 const dm=mesh(sph(0.05),mat('#5a1a12'),[0,-0.13,0.22],head);dm.scale.set(1.3,0.4,0.6);dog.userData={head,dm};}
// hair recolor for old age
const hairMeshes=[];guy.P.head.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='5a3519')hairMeshes.push(o);});
function setHair(c){hairMeshes.forEach(m=>m.material.color.set(c));}
const cane=mesh(new THREE.CylinderGeometry(0.025,0.025,0.95,8),mat('#5a3519'),[0,-60,0]);
const KEYSET=new Set(['REMOTE','FRIDGE,','CHEESE.','PISSED.','PAUSE.','FREEZES.','BIRDS','MID-SNEEZE.','FUN.','REWIND.','SEVENTH','GRADE,','FAST','FORWARD.','EIGHTY,','CHARGER.','MUTE','MOM.','BRIGHTNESS','FLORIDA','MELTS.','LANGUAGE.','DOG','FRENCH.','BATTERIES','DIE.','FRIDGE?','MOM','ASK.','FOLLOW,','GEEKED','NEXT.']);
const FOLLOW_A=49.2,FOLLOW_C=50.1;
let ui=null;// 'pause' | 'rew' | 'ff' | 'mute' | 'bright'
function kitchen(){scene.background.set('#f3dfb8');}
function remoteInFridge(){fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);remote.position.set(0.66,1.235,-0.5);remote.scale.setScalar(0.85);remote.rotation.set(0,0,0.12);ketchup.visible=false;jar.visible=false;}
function remoteInHand(p=guy,dx=0.31,dy=1.1,dz=0.55){remote.position.copy(wp(p.g,dx,dy,dz));remote.rotation.set(0,p.g.rotation.y,0);}
function remoteTalk(t,a,b){talk={m:rFace.mouth,a,b,base:0.25};}
// 1 cold open: frozen angry remote in the fridge + search timer
shot(0,3.3,(t,l)=>{kitchen();remoteInFridge();frostOn(t);rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);rFace.eyes.forEach((o,i)=>o.brow.rotation.z=Math.PI/2+(i?0.5:-0.5));
  cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  const p=remote.position;setCam(p.x+0.05,p.y+0.05,p.z+1.0,p.x-0.05,p.y+0.0,p.z,42);
  const s=Math.floor(ease(l)*7199)+1;hud={title:'SEARCHING FOR REMOTE',val:Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),sub:'HOURS'};});
// 2 found it next to the cheese
shot(3.3,5.5,(t,l)=>{kitchen();remoteInFridge();frostOn(t);pose(guy,t,{idle:false});place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.4;});cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  setCam(-1.6,1.8,2.4,0.5,1.0,-0.4,46);pops.push({txt:'FOUND IT',x:540,y:620,size:110,col:'#ffd23f',rot:-0.08});});
// 3 freezing and pissed
shot(5.5,7.9,(t,l)=>{kitchen();remoteInFridge();frostOn(t);remote.position.x+=Math.sin(t*50)*0.006;rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  const p=remote.position;setCam(p.x+0.02,p.y+0.05,p.z+0.85,p.x,p.y+0.0,p.z,40);pops.push({txt:'BRRRR',x:540,y:620,size:120,col:'#bfe8ff',rot:-0.08});hud={title:'REMOTE TEMP',val:'-18°C',sub:'VERY PISSED'};});
// 4 warm him up, accidental pause
shot(7.9,10.4,(t,l)=>{kitchen();fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);pose(guy,t,{idle:false});place(guy,-0.2,0,1.0,0.3);guy.P.armR.rotation.set(-1.6,0,-0.3);guy.P.armL.rotation.set(-1.6,0,0.3);remoteInHand(guy,0,1.45,0.5);remote.rotation.set(0,0.3,Math.sin(t*12)*0.15);rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  setCam(0.5,1.7,3.2,-0.2,1.45,0.6,44);if(t>10.15)pops.push({txt:'*CLICK*',x:540,y:620,size:110,col:'#fff',rot:-0.08});});
// 5 the world freezes (birds)
shot(10.4,14.8,(t,l)=>{sky();sunAt(SX,0,0);pose(guy,0,{idle:false});place(guy,SX+1.5,0,4,FF);birds.forEach((b,i)=>{b.position.set(SX-1.5+i*0.9,3+((i*0.37)%1)*1.6,1+(i%3));b.rotation.set(0,i,0.3);});
  setCam(SX+3.2,2.6,8,SX,2.6,2,52);ui='pause';hud={title:'THE WHOLE WORLD',val:'PAUSED',sub:'BY A REMOTE'};});
// 6 neighbor mid-sneeze
shot(14.8,16.8,(t,l)=>{sky();sunAt(SX,0,0);crowdP[0].position.set(SX-5,0,10.5);crowdP[0].rotation.set(0.3,1.6,0);spray.forEach((s,i)=>{s.position.copy(wp(crowdP[0],0.1+((i*0.37)%1)*0.4,1.3+((i*0.61)%1-0.5)*0.4,0.35+((i*0.23)%1)*0.6));});
  setCam(SX-3.6,1.6,11.8,SX-4.8,1.3,10.6,46);ui='pause';pops.push({txt:'AAAAH—',x:420,y:620,size:100,col:'#fff',rot:-0.06});});
// 7 oh, this is fun
shot(16.8,18.9,(t,l)=>{kitchen();pose(guy,0,{idle:false});place(guy,-0.2,0,1.0,0.3);guy.P.armR.rotation.set(-1.6,0,-0.3);guy.P.armL.rotation.set(-1.6,0,0.3);remoteInHand(guy,0,1.45,0.5);remote.rotation.set(0,0.3,0);rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);rFace.eyes.forEach((o,i)=>o.brow.rotation.z=Math.PI/2+(i?-0.3:0.3));
  remoteTalk(t,17.8,18.5);const p=remote.position;setCam(p.x+0.2,p.y+0.1,p.z+1.0,p.x,p.y+0.25,p.z,40);ui='pause';if(t>17.8)pops.push({txt:'oh, this is fun',x:540,y:520,size:84,col:'#fff',rot:-0.05,bubble:true});});
// 8 rewind: 7th grade math test
shot(18.9,23.4,(t,l)=>{scene.background.set('#e8e0c8');sunAt(CLX,0,0);pose(guy,t,{idle:false});guy.g.scale.setScalar(0.85);place(guy,CLX,-0.08,0.0,FF*0+0);sitPose(guy);guy.g.position.set(CLX,-0.15,-0.05);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.4);
  testPaper.position.set(CLX,0.79,-0.6);testPaper.rotation.set(-Math.PI/2,0,0.1);remote.position.set(CLX+0.35,0.85,-0.6);remote.rotation.set(-Math.PI/2+0.3,0,0.4);rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  if(t<20.6)setCam(CLX+0.6,1.9,3.0,CLX,1.2,-1.2,50);else setCam(CLX+1.0,1.45,-0.1,CLX,0.8,-0.6,44);ui=t<20.2?'rew':null;hud={title:'REWIND',val:'7TH GRADE',sub:'MATH TEST: F (AGAIN)'};});
// 9 fast forward: 80 years old, still no charger
shot(23.4,27.2,(t,l)=>{kitchen();setHair('#d8d8d8');pose(guy,t,{idle:false});place(guy,-0.6,0,1.3,0.5);guy.g.rotation.x=0.25;walk(guy,t*0.4);guy.P.armR.rotation.set(-0.5,0,-0.2);cane.position.copy(wp(guy.g,0.38,0.5,0.35));guy.P.eyes.forEach(o=>o.lid.rotation.x=0.2);
  remote.position.copy(wp(guy.g,-0.36,0.75,0.3));remote.rotation.set(0,0.5,0.2);setCam(0.4,1.6,3.8,-0.6,1.2,1.3,48);ui=t<24.6?'ff':null;hud={title:'FAST FORWARD',val:'AGE 80',sub:'CHARGER: STILL MISSING'};});
// 10 mute mom
shot(27.2,30.4,(t,l)=>{kitchen();pose(mom,t,{idle:false});place(mom,-1.0,0,1.2,0.6);angry(mom);mom.P.mouth.scale.set(1.8,1.4+0.5*Math.abs(Math.sin(t*12)),0.6);mom.P.armL.rotation.set(0,0,1.2+0.4*Math.sin(t*9));mom.P.armR.rotation.set(0,0,-1.2-0.4*Math.sin(t*9+1));
  const h=wp(mom.P.head);setCam(h.x+0.9,h.y,h.z+1.6,h.x,h.y-0.2,h.z,44);ui='mute';hud={title:'MOM',val:'MUTED',sub:'FINALLY PEACE'};});
// 11 brightness: Florida melts
shot(30.4,34.4,(t,l)=>{sky();scene.background.set('#fff6d0');sunAt(FLX,0,-2);hemi.intensity=1.4;const k=ease((t-32.6)/1.4);bigSun.scale.setScalar(1+l*2);palms.forEach((p,i)=>{p.scale.set(1+k*0.3,1-k*0.85,1+k*0.3);});flSign.scale.y=1-k*0.8;flSign.position.y=1.6-k*1.1;
  setCam(FLX,2.2,5.0,FLX,2.3,-3,54);ui='bright';hud={title:'BRIGHTNESS',val:Math.floor(100+l*900)+'%',sub:k>0.3?'FLORIDA IS MELTING':'TOO BRIGHT'};});
// 12 language: dog speaks French
shot(34.4,37.6,(t,l)=>{kitchen();dog.position.set(-0.8,0,1.6);dog.rotation.y=0.5;dog.userData.dm.scale.y=0.4+0.8*Math.abs(Math.sin(t*10))*(t>36.0?1:0);const h=wp(dog.userData.head);setCam(h.x+0.3,h.y+0.1,h.z+1.3,h.x,h.y-0.05,h.z,40);
  hud={title:'LANGUAGE',val:'FRANÇAIS',sub:'DOG ONLY'};if(t>36.0)pops.push({txt:'BONJOUR, MONSIEUR',x:540,y:1450,size:72,col:'#fff',rot:-0.05,bubble:true});});
// 13 batteries die
shot(37.6,39.3,(t,l)=>{kitchen();pose(guy,0,{idle:false});place(guy,-0.2,0,1.0,0.3);guy.P.armR.rotation.set(-1.6,0,-0.3);guy.P.armL.rotation.set(-1.6,0,0.3);remoteInHand(guy,0,1.45,0.5);remote.rotation.set(0,0.3,0);rFace.eyes.forEach(o=>o.lid.rotation.x=Math.PI*0.5);
  const p=remote.position;setCam(p.x+0.2,p.y+0.1,p.z+1.0,p.x,p.y+0.25,p.z,40);hud={title:'REMOTE BATTERY',val:'0%',sub:'GOODNIGHT'};if(t>38.6)flashW=Math.max(0,1-(t-38.6)*2);});
// 14 everything snaps back: at the open fridge
shot(39.3,42.5,(t,l)=>{kitchen();fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);pose(guy,t,{idle:false});place(guy,0.4,0,0.75,FF);guy.P.armR.rotation.set(-1.25,0,0.15);remoteInHand(guy,-0.31,1.1,0.55);remote.rotation.set(0,FF,0);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.3);cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);
  flashW=Math.max(0,1-(t-39.3)*3);swirlK=Math.max(0,1-(t-39.3)*2);setCam(-1.6,1.8,2.4,0.5,1.0,-0.4,46);pops.push({txt:'*SNAP*',x:540,y:620,size:110,col:'#fff',rot:-0.08});});
// 15 mom asks
shot(42.5,46.9,(t,l)=>{kitchen();fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);pose(guy,t);place(guy,0.4,0,0.75,FF+0.6);remoteInHand(guy,-0.31,1.1,0.55);pose(mom,t,{idle:false});place(mom,-1.8+Math.min(1,l*2)*0.8,0,2.2,2.3);if(l<0.5)walk(mom,t);
  if(t<44.8)setCam(1.9,1.8,3.9,-0.7,1.2,1.7,58);else{angry(mom);talk={m:mom.P.mouth,a:44.9,b:46.5,base:0.35};const h=wp(mom.P.head);const d=new THREE.Vector3(Math.sin(2.3),0,Math.cos(2.3));setCam(h.x+d.x*1.7+0.2,h.y+0.15,h.z+d.z*1.7,h.x,h.y+0.15,h.z,42);pops.push({txt:'?!',x:760,y:520,size:120,col:'#ff3b3b',rot:0.12});}});
// 16 the cheese: don't ask
shot(46.9,48.7,(t,l)=>{kitchen();fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(1);innerLight.intensity=2.8;cEyes.forEach(o=>o.lid.rotation.x=Math.PI*0.95);talk={m:cMouth,a:47.6,b:48.4,base:0.15};
  setCam(0.43,0.82,0.55,0.43,0.74,-0.4,36);if(t>47.6)pops.push({txt:'don\'t ask.',x:540,y:520,size:96,col:'#fff',rot:-0.05,bubble:true});});
// 17 follow
shot(48.7,51.4,(t,l)=>{kitchen();fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(0);fFace.visible=true;fE.forEach(o=>o.lid.scale.y=0.01);pose(guy,t);place(guy,-0.3,0,1.2,0.15);guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));remoteInHand(guy,-0.36,1.1,0.4);remote.rotation.set(0,0.15,0);rArms[1].rotation.z=-1.0+0.5*Math.sin(t*8);
  setCam(-0.1,1.6,4.4-l*0.3,-0.2,1.5,0.6,44);follow=l;});
function drawUI(t){if(!ui)return;ctx.save();
  if(ui==='pause'){ctx.fillStyle='rgba(140,160,180,0.28)';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(255,255,255,0.9)';ctx.fillRect(430,640,70,220);ctx.fillRect(580,640,70,220);}
  if(ui==='rew'||ui==='ff'){ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(0,0,W,H);for(let i=0;i<8;i++){ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(0,((t*900+i*260)%H),W,14);}
    ctx.fillStyle='#fff';const dir=ui==='rew'?-1:1;for(let k=0;k<2;k++){ctx.beginPath();const cx=540+dir*(k*120-60);ctx.moveTo(cx-dir*70,660);ctx.lineTo(cx+dir*70,750);ctx.lineTo(cx-dir*70,840);ctx.closePath();ctx.fill();}}
  if(ui==='mute'){ctx.fillStyle='rgba(20,20,30,0.85)';ctx.beginPath();ctx.roundRect(800,600,200,200,40);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(840,670);ctx.lineTo(880,670);ctx.lineTo(930,630);ctx.lineTo(930,770);ctx.lineTo(880,730);ctx.lineTo(840,730);ctx.closePath();ctx.fill();ctx.strokeStyle='#ff3b3b';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(945,660);ctx.lineTo(985,740);ctx.moveTo(985,660);ctx.lineTo(945,740);ctx.stroke();}
  if(ui==='bright'){ctx.fillStyle='rgba(255,250,220,0.15)';ctx.fillRect(0,0,W,H);}
  ctx.restore();}
function POSTDRAW(t){POSTDRAW0(t);drawUI(t);}
function RESET(t){tNow2=t;RESET0(t);xmas.visible=false;[rudolph,horse,...team].forEach(d=>{d.position.set(0,-60,0);});sleigh.position.set(0,-60,0);bigSack.position.set(0,-60,0);gift.position.set(0,-60,0);vomit.forEach(v=>v.position.y=-60);snow.forEach(s=>s.position.y=-60);plate.position.set(0,-60,0);handCookie.position.y=-60;soot.forEach(s=>s.position.y=-60);bowl.position.set(0,-60,0);roofHole.forEach(r=>r.position.y=-60);
  ui=null;remote.scale.setScalar(1);ketchup.visible=true;jar.visible=true;remote.position.set(0,-60,0);frost.forEach(f=>f.position.y=-60);birds.forEach(b=>b.position.set(0,-60,0));spray.forEach(s=>s.position.y=-60);testPaper.position.set(0,-60,0);dog.position.set(0,-60,0);cane.position.y=-60;setHair('#5a3519');
  palms.forEach(p=>p.scale.set(1,1,1));flSign.scale.y=1;flSign.position.y=1.6;bigSun.scale.setScalar(1);rFace.eyes.forEach((o,i)=>{o.lid.rotation.x=Math.PI*0.95;o.brow.rotation.z=Math.PI/2+(i?0.5:-0.5);});rArms.forEach((a,i)=>a.rotation.z=0);crowdP[0].rotation.set(0,0,0);}
window.EXTRA_FACES=[{o:remote,r:0.22},{o:dog.userData.head,r:0.3},{o:cEyes[0].lid.parent,r:0.14}];
