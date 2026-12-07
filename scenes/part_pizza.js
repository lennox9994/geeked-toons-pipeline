
// =================== VIDEO 2: PIZZA ===================
const pizzaGuy=makeGuy({shirt:'#d8342c',pants:'#2b2b2b',hair:'#2a1a10',geek:false,hairStyle:'short',shoe:'#1a1a1a',skin:'#e9b98e',nose:'#dca37a',capColor:'#d8342c',capOn:true});
const prez=makeGuy({shirt:'#1c2a4a',pants:'#1c2a4a',hair:'#d2d2d2',geek:false,hairStyle:'short',shoe:'#111',tie:'#c8202c'});
const ss1=makeGuy({shirt:'#141414',pants:'#141414',hair:'#141414',geek:false,hairStyle:'bald',shoe:'#111',shades:true,tie:'#141414',skin:'#c99068',nose:'#b97d58'});
const ss2=makeGuy({shirt:'#141414',pants:'#141414',hair:'#3a2a1a',geek:false,hairStyle:'short',shoe:'#111',shades:true,tie:'#141414'});
const mom=makeGuy({shirt:'#d8547e',pants:'#4a4f63',hair:'#6a3a1e',geek:false,hairStyle:'bun',shoe:'#f4f4f4'});
const crowd=[['#3b7be3','#2b2b2b','#3a2010'],['#3fae5a','#5a4a3a','#c9a24a'],['#f2a33a','#23365e','#1a1a1a'],['#8a5ad8','#2b2b2b','#8a4a2a']].map(([s,p,h])=>makeGuy({shirt:s,pants:p,hair:h,geek:false,hairStyle:'short'}));
const allP=[guy,cop,pilot,dad,pizzaGuy,prez,ss1,ss2,mom,...crowd];

// --- props ---
const logoTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#c89b62';g.fillRect(0,0,w,h);g.fillStyle='#d8342c';g.beginPath();g.arc(128,128,80,0,7);g.fill();g.fillStyle='#fff';g.font='900 46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PIZZA',128,132);});
const boxMats=[mat('#c89b62'),mat('#c89b62'),new THREE.MeshStandardMaterial({map:logoTex,roughness:0.7}),mat('#b8895a'),mat('#c89b62'),mat('#c89b62')];
function pizzaBox(){const m=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.07,0.5),boxMats);m.castShadow=true;return m;}
const box1=new THREE.Group();scene.add(box1);box1.add(pizzaBox());
const stack=new THREE.Group();scene.add(stack);for(let i=0;i<6;i++){const b=pizzaBox();b.position.y=i*0.075;b.rotation.y=(i%3-1)*0.08;stack.add(b);}
// phone
const phoneTex=canvasTex(256,480,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#d8342c';g.fillRect(0,0,w,110);g.fillStyle='#fff';g.font='900 44px sans-serif';g.textAlign='center';g.fillText('PIZZA',128,72);
  g.fillStyle='#2fc15a';g.beginPath();g.arc(128,220,62,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(98,222);g.lineTo(120,246);g.lineTo(160,196);g.stroke();
  g.fillStyle='#111';g.font='900 30px sans-serif';g.fillText('ORDER PLACED',128,330);g.font='700 22px sans-serif';g.fillText('1x LARGE PEPPERONI',128,372);g.fillText('ETA: 30 MIN',128,404);});
const phone=new THREE.Group();scene.add(phone);mesh(rbox(0.1,0.19,0.015,0.012),mat('#111',{r:0.2}),[0,0,0],phone);
const scr=mesh(new THREE.PlaneGeometry(0.088,0.165),new THREE.MeshStandardMaterial({map:phoneTex,emissive:'#ffffff',emissiveMap:phoneTex,emissiveIntensity:0.7}),[0,0,0.009],phone);scr.castShadow=false;
// $20 bill
const billTex=canvasTex(256,128,(g,w,h)=>{g.fillStyle='#7fbf7a';g.fillRect(0,0,w,h);g.strokeStyle='#2f6b2f';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#1f4f1f';g.font='900 60px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('$20',128,66);});
const bill=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.17),new THREE.MeshStandardMaterial({map:billTex,side:THREE.DoubleSide,roughness:0.8}));scene.add(bill);
// medal
const medalM=new THREE.MeshStandardMaterial({color:'#f2c230',metalness:0.6,roughness:0.25});
allP.forEach(p=>{const m=new THREE.Group();m.position.set(0,1.05,0.2);p.g.add(m);mesh(new THREE.CylinderGeometry(0.08,0.08,0.025,24),medalM,[0,0,0],m).rotation.x=Math.PI/2;
  mesh(new THREE.BoxGeometry(0.05,0.14,0.01),mat('#c8202c'),[0,0.1,-0.005],m);m.visible=false;p.P.medal=m;});
// smoke + shards pools
const smokeM=mat('#9a9a9a',{t:true,op:0.75});const smokes=[];for(let i=0;i<8;i++)smokes.push(mesh(sph(0.2,14),smokeM,[0,-60,0]));
const shardM=mat('#bfe8ff',{t:true,op:0.8,e:'#9fd0ff',ei:0.3});const shards=[];for(let i=0;i<12;i++)shards.push(mesh(new THREE.BoxGeometry(0.12,0.12,0.02),shardM,[0,-60,0]));

// dog
const dog=new THREE.Group();scene.add(dog);
{const fur=mat('#c98b4a',{r:0.8}),dark=mat('#7a4a22',{r:0.8});
 const body=mesh(cap(0.2,0.3),fur,[0,0.42,-0.05],dog);body.rotation.x=-0.35;
 [-0.15,0.15].forEach(x=>{mesh(sph(0.16),fur,[x,0.17,-0.15],dog);mesh(cap(0.05,0.3),fur,[x*0.6,0.2,0.12],dog);mesh(sph(0.065),fur,[x*0.6,0.04,0.17],dog);});
 const head=new THREE.Group();head.position.set(0,0.8,0.08);dog.add(head);dog.userData.head=head;
 mesh(sph(0.2),fur,[0,0,0],head);const sn=mesh(sph(0.11),mat('#e2b07a'),[0,-0.05,0.17],head);sn.scale.set(1.1,0.8,1.1);
 mesh(sph(0.04),mat('#111',{r:0.2}),[0,-0.01,0.29],head);
 [-0.17,0.17].forEach(x=>{const e=mesh(cap(0.05,0.14),dark,[x,-0.02,-0.02],head);e.rotation.z=x<0?-0.25:0.25;});
 [-0.075,0.075].forEach(x=>{mesh(sph(0.045),mat('#fff',{r:0.3}),[x,0.06,0.16],head);mesh(sph(0.024),mat('#111'),[x,0.06,0.2],head);});
 const tongue=mesh(sph(0.04),mat('#ff7a8a'),[0,-0.14,0.22],head);tongue.scale.set(1,0.5,1.2);dog.userData.tongue=tongue;
 const tail=mesh(cap(0.035,0.25),fur,[0,0.2,-0.38],dog);tail.rotation.x=-1.0;dog.userData.tail=tail;}

// scooter
function makeScooter(){const g=new THREE.Group();scene.add(g);const red=mat('#d8342c',{r:0.35}),cream=mat('#f4ead6',{r:0.4}),blk=mat('#1a1a1a');
  mesh(rbox(0.42,0.12,1.2,0.05),cream,[0,0.3,0],g);
  mesh(rbox(0.55,0.42,0.8,0.15),red,[0,0.55,-0.4],g);
  mesh(rbox(0.42,0.12,0.85,0.06),blk,[0,0.82,-0.35],g);
  const col=mesh(rbox(0.16,0.85,0.18,0.05),red,[0,0.72,0.55],g);col.rotation.x=-0.25;
  mesh(rbox(0.55,0.65,0.14,0.12),red,[0,0.62,0.5],g).rotation.x=-0.2;
  const hb=mesh(cap(0.03,0.6),blk,[0,1.18,0.66],g);hb.rotation.z=Math.PI/2;
  const hl=mesh(sph(0.07),mat('#fff6c0',{e:'#ffe680',ei:1.2}),[0,1.02,0.75],g);
  [0.6,-0.6].forEach(z=>{const w=mesh(new THREE.CylinderGeometry(0.22,0.22,0.14,20),blk,[0,0.22,z],g);w.rotation.z=Math.PI/2;});
  const bx=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.42,0.48),[mat('#d8342c'),mat('#d8342c'),mat('#d8342c'),mat('#b82a24'),new THREE.MeshStandardMaterial({map:logoTex}),new THREE.MeshStandardMaterial({map:logoTex})]);
  bx.position.set(0,1.0,-0.95);bx.castShadow=true;g.add(bx);
  const ex=mesh(new THREE.CylinderGeometry(0.04,0.05,0.3,12),mat('#9a9a9a',{r:0.3}),[0.25,0.3,-0.75],g);ex.rotation.x=Math.PI/2;
  return g;}
const scooter=makeScooter();

// bush + lamp posts (street set, night)
const BUSH=new THREE.Vector3(SX-4.4,0,14.4);
const bush=new THREE.Group();bush.position.copy(BUSH);scene.add(bush);
[[0,0.55,0,0.62],[0.45,0.45,0.2,0.5],[-0.45,0.45,0.1,0.52],[0.1,0.95,-0.1,0.45],[0,0.4,0.45,0.45]].forEach(([x,y,z,r])=>mesh(sph(r,20),mat('#3f8f3a',{r:0.9}),[x,y,z],bush));
const lampPosts=[];for(let z=22;z>-150;z-=16){[-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(SX+s*3.2,0,z+(s>0?8:0));scene.add(g);
  mesh(new THREE.CylinderGeometry(0.06,0.08,3.6,10),mat('#3a3f4a'),[0,1.8,0],g);mesh(cap(0.04,0.6),mat('#3a3f4a'),[-s*0.3,3.6,0],g).rotation.z=Math.PI/2;
  const b=mesh(sph(0.16,14),mat('#fff2b0',{e:'#ffd970',ei:0}),[-s*0.6,3.5,0],g);b.castShadow=false;lampPosts.push(b);});}
const lampL=[new THREE.PointLight(0xffd98a,0,14,1.4),new THREE.PointLight(0xffd98a,0,14,1.4)];lampL.forEach(l=>scene.add(l));
// our house window frame highlight (house at z=10, left side)
const ourWin=mesh(rbox(0.9,0.9,0.1,0.05),mat('#ffe9a0',{e:'#ffd970',ei:1.0}),[SX-5.47,2.1,11.2]);ourWin.rotation.y=Math.PI/2;

// ---------- LIVING ROOM (x=-30) ----------
const LX=-30;
const woodTex=canvasTex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#b77a48':'#c48654';g.fillRect(0,i*32,w,32);g.fillStyle='rgba(0,0,0,0.12)';g.fillRect(0,i*32,w,2);}});woodTex.wrapS=woodTex.wrapT=THREE.RepeatWrapping;woodTex.repeat.set(3,3);
const lfloor=mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshStandardMaterial({map:woodTex,roughness:0.7}),[LX,0,0]);lfloor.rotation.x=-Math.PI/2;lfloor.castShadow=false;
const lwall=mesh(new THREE.PlaneGeometry(12,6),mat('#f4dbb0',{r:0.9}),[LX,3,-3]);lwall.castShadow=false;
const lwall2=mesh(new THREE.PlaneGeometry(12,6),mat('#e9cfa2',{r:0.9}),[LX-4.5,3,0]);lwall2.rotation.y=Math.PI/2;lwall2.castShadow=false;
const couchM=mat('#d9474a',{r:0.7});
mesh(rbox(2.8,0.45,1.0,0.15),couchM,[LX-0.5,0.32,-2.0],);mesh(rbox(2.8,0.9,0.3,0.15),couchM,[LX-0.5,0.85,-2.45]);
[-1,1].forEach(s=>mesh(rbox(0.3,0.75,1.0,0.12),couchM,[LX-0.5+s*1.45,0.5,-2.0]));
[-0.65,0.65].forEach(x=>mesh(rbox(1.25,0.18,0.9,0.08),mat('#e85a5c',{r:0.7}),[LX-0.5+x,0.62,-1.95]));
mesh(rbox(1.4,0.08,0.7,0.04),mat('#7a4a2a'),[LX-0.5,0.45,-0.6]);[[-0.6,-0.3],[0.6,-0.3],[-0.6,0.3],[0.6,0.3]].forEach(([x,z])=>mesh(new THREE.CylinderGeometry(0.04,0.04,0.42,8),mat('#5a3519'),[LX-0.5+x,0.21,-0.6+z]));
const rug=mesh(new THREE.CircleGeometry(1.6,32),mat('#5a7bc9',{r:0.95}),[LX-0.5,0.01,-0.9]);rug.rotation.x=-Math.PI/2;rug.castShadow=false;
const fdoor=mesh(rbox(1.0,2.1,0.08,0.04),mat('#8a4e2a'),[LX+2.6,1.05,-2.95]);mesh(sph(0.05),mat('#e0b64a',{r:0.3}),[LX+2.25,1.0,-2.88]);
const lwin=mesh(rbox(1.3,1.1,0.06,0.05),mat('#2a3a6a',{e:'#3a5aa0',ei:0.3}),[LX+0.9,1.9,-2.96]);
mesh(rbox(1.4,0.08,0.12,0.03),mat('#fff'),[LX+0.9,1.33,-2.92]);

// ---------- WHITE HOUSE-ish (x=380) ----------
const WX=380;
const wlawn=mesh(new THREE.PlaneGeometry(60,40),mat('#4f8f45',{r:0.9}),[WX,0,5]);wlawn.rotation.x=-Math.PI/2;wlawn.castShadow=false;
const wpath=mesh(new THREE.PlaneGeometry(3,14),mat('#d9d4c8'),[WX,0.01,8]);wpath.rotation.x=-Math.PI/2;wpath.castShadow=false;
const whiteM=mat('#f4f4ee',{r:0.6,e:'#fffbe8',ei:0.08});
mesh(rbox(16,6,6,0.1),whiteM,[WX,3,-2]);mesh(rbox(16.4,0.5,6.4,0.05),whiteM,[WX,6.25,-2]);
for(let i=0;i<6;i++)mesh(new THREE.CylinderGeometry(0.28,0.32,5,16),whiteM,[WX-2.75+i*1.1,2.5,1.9]);
mesh(rbox(7.2,0.45,2.2,0.05),whiteM,[WX,5.2,1.6]);
{const sh=new THREE.Shape();sh.moveTo(-3.6,0);sh.lineTo(3.6,0);sh.lineTo(0,1.4);sh.lineTo(-3.6,0);const pd=mesh(new THREE.ExtrudeGeometry(sh,{depth:2.2,bevelEnabled:false}),whiteM,[WX,5.42,0.5]);}
const winY=mat('#ffd970',{e:'#ffcf5a',ei:0.9});
for(let r=0;r<2;r++)for(let i=0;i<10;i++){const x=-7+i*1.55;if(Math.abs(x)<3.4)continue;mesh(rbox(0.7,1.1,0.05,0.03),winY,[WX+x,1.6+r*2.4,1.03]);}
mesh(rbox(1.2,2.2,0.08,0.05),mat('#2a1a10'),[WX,1.1,1.04]);
const wdoorLight=mesh(rbox(1.05,2.0,0.04,0.04),mat('#ffe6a0',{e:'#ffd070',ei:1.0}),[WX,1.05,1.06]);
const fount=mesh(new THREE.CylinderGeometry(1.6,1.7,0.4,32),whiteM,[WX-6,0.2,8]);mesh(new THREE.CylinderGeometry(1.4,1.4,0.05,32),mat('#6fb8ff',{e:'#3a8ad0',ei:0.3}),[WX-6,0.41,8]);
const podium=new THREE.Group();scene.add(podium);mesh(rbox(0.8,1.15,0.5,0.06),mat('#6b3e20'),[0,0.58,0],podium);mesh(new THREE.CylinderGeometry(0.15,0.15,0.03,24),medalM,[0,0.8,0.26],podium).rotation.x=Math.PI/2;
const mic=mesh(cap(0.03,0.25),mat('#222'),[0.12,1.3,0.05],podium);mic.rotation.x=0.5;
// cold pizza on kitchen table
const table=new THREE.Group();table.position.set(-1.9,0,1.9);scene.add(table);
mesh(rbox(1.4,0.08,0.9,0.04),mat('#a0663a'),[0,0.78,0],table);[[-0.6,-0.35],[0.6,-0.35],[-0.6,0.35],[0.6,0.35]].forEach(([x,z])=>mesh(new THREE.CylinderGeometry(0.04,0.04,0.78,8),mat('#7a4a2a'),[x,0.39,z],table));
const tray=mesh(new THREE.BoxGeometry(0.55,0.04,0.55),mat('#c89b62'),[0,0.84,0],table);
const lid=mesh(new THREE.BoxGeometry(0.55,0.02,0.55),boxMats,[0,1.1,-0.29],table);lid.rotation.x=-1.2;
mesh(new THREE.CylinderGeometry(0.24,0.24,0.04,32),mat('#f0a040'),[0,0.875,0],table);mesh(new THREE.CylinderGeometry(0.21,0.21,0.042,32),mat('#ffd970'),[0,0.88,0],table);
for(let i=0;i<7;i++){const a=i/7*6.28;mesh(new THREE.CylinderGeometry(0.035,0.035,0.045,16),mat('#c8302c'),[Math.cos(a)*0.13,0.885,Math.sin(a)*0.13],table);}
const iceM=mat('#cfefff',{t:true,op:0.75,e:'#bfe6ff',ei:0.25,r:0.1});[[0.05,0.07],[-0.1,-0.05],[0.12,-0.1],[-0.05,0.13]].forEach(([x,z],i)=>{const c=mesh(rbox(0.08,0.08,0.08,0.015),iceM,[x,0.93,z],table);c.rotation.y=i;});
table.visible=false;

function nightMode(){scene.background.set('#14203f');hemi.color.set('#9fb4ff');hemi.groundColor.set('#2a3550');hemi.intensity=0.55;sun.color.set('#b8c4ff');sun.intensity=0.7;fill.intensity=0.15;scene.environmentIntensity=0.12;lampPosts.forEach(b=>b.material.emissiveIntensity=1.4);}
function lightsAt(a,b){lampL[0].position.set(a.x,a.y,a.z);lampL[0].intensity=12;if(b){lampL[1].position.set(b.x,b.y,b.z);lampL[1].intensity=12;}}
function sunrise(){scene.background.set('#ffb27a');hemi.color.set('#ffd8b0');hemi.groundColor.set('#8a6a50');hemi.intensity=0.8;sun.color.set('#ffc890');sun.intensity=1.6;}
function clap(p,t,ph=0){const k=Math.sin(t*22+ph);p.P.armL.rotation.set(-1.3,0,-0.35-0.25*k);p.P.armR.rotation.set(-1.3,0,0.35+0.25*k);}
function holdBox(p,obj,dy=0){p.P.armL.rotation.set(-1.2,0,-0.15);p.P.armR.rotation.set(-1.2,0,0.15);obj.position.copy(wp(p.g,0,1.05+dy,0.5));obj.rotation.set(0,p.g.rotation.y,0);}
const KEY2=new Set(['PIZZA','PIZZA.','PIZZA?','GEEKED','FBI.','WINDOW','BUSH.','RUN.','APPRENTICE.','SCOOTER','DOG.','TWENTY','BUCKS.','WHITE','HOUSE.','PRESIDENT','FINALLY.','SECRETARY','SPEECH.','SERVICE.','GAS.','HOURS.','COLD','MOM','FOLLOW,','DID.']);
const FOLLOW_A=45.0,FOLLOW_C=45.9;

// ================= SHOTS =================
const L=(x,y,z)=>[LX+x,y,z];
// 1 couch, phone
shot(0,1.2,(t,l)=>{pose(guy,t);place(guy,LX-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.armR.rotation.set(-1.1,0,0.35);
  phone.position.copy(wp(guy.g,0.12,1.12,0.42));phone.rotation.set(-0.5,0,0);
  setCam(LX-0.2+l*0.1,1.25,1.4-l*0.2,LX-0.5,1.0,-1.8,46);});
// 2 phone close-up
shot(1.2,2.5,(t,l)=>{pose(guy,t);place(guy,LX-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.armR.rotation.set(-1.1,0,0.35);
  phone.position.copy(wp(guy.g,0.12,1.12,0.42));phone.rotation.set(-0.5,0,0);
  const p=phone.position;setCam(p.x+0.02,p.y+0.28-l*0.04,p.z+0.36-l*0.06,p.x,p.y,p.z,40);
  if(t>1.5)pops.push({txt:'*ORDERED*',x:540,y:380,size:96,col:'#2fc15a',rot:-0.06});});
// 3 ??? forget
shot(2.5,3.2,(t,l)=>{pose(guy,t);place(guy,LX-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.05);
  const h=wp(guy.P.head);setCam(h.x+0.3,h.y+0.05,h.z+1.3,h.x,h.y,h.z,40);
  const n=Math.min(3,Math.floor(l*8));for(let i=0;i<n;i++)pops.push({txt:'?',x:640+i*95,y:420-i*40+(i%2)*30,size:110,col:'#fff',rot:(i-1)*0.15});});
// 4 doorbell
shot(3.2,4.5,(t,l)=>{setCam(LX+1.4,1.5,0.6-l*0.2,LX+2.6,1.2,-2.95,44);const k=Math.sin(t*40)*0.01*(t<4.0?1:0);fdoor.position.x=LX+2.6+k;
  pops.push({txt:'DING DONG',x:540,y:420,size:120,col:'#ffd23f',rot:-0.08});});
// 5 FBI?!
shot(4.5,6.1,(t,l)=>{pose(guy,t);place(guy,LX-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.7;o.brow.position.y=0.16;});
  guy.P.head.rotation.y=Math.sin(t*16)*0.12;const h=wp(guy.P.head);setCam(h.x,h.y+0.02,h.z+1.05-l*0.15,h.x,h.y,h.z,40);
  flashTint=Math.floor(t*6)%2?'rgba(255,40,40,0.16)':'rgba(40,90,255,0.16)';
  if(t>5.1)pops.push({txt:'FBI?!',x:540,y:420,size:150,col:'#ff3b3b',rot:-0.1});});
// 6 jump out window (exterior, night)
shot(6.1,7.7,(t,l)=>{nightMode();sunAt(SX-4,0,12);lightsAt(new THREE.Vector3(SX-3,3.4,14),new THREE.Vector3(SX-5.2,2.4,12.5));
  const k=ease(l*1.15);const a=new THREE.Vector3(SX-5.6,1.7,11.2),b=new THREE.Vector3(BUSH.x,1.0,BUSH.z);
  pose(guy,t,{idle:false});place(guy,lerp(a.x,b.x,k),lerp(a.y,b.y,k)+Math.sin(k*Math.PI)*1.3,lerp(a.z,b.z,k),0.6,-k*Math.PI*1.1);
  guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);guy.P.legL.rotation.x=0.6;guy.P.legR.rotation.x=-0.4;
  shards.forEach((s,i)=>{const ph=Math.min(1,l*1.4);s.position.set(SX-5.4+Math.sin(i*2.1)*ph*1.2,1.9+Math.cos(i*1.3)*0.4+ph*0.6-ph*ph*2.0,11.2+ph*(1+i%4*0.4));s.rotation.set(i+t*8,i*2+t*6,0);});
  setCam(SX-1.4,1.9,18.2,SX-5.0,1.5,12.6,46);
  pops.push({txt:'CRASH!',x:540,y:400,size:130,col:'#7cd8ff',rot:-0.12});});
// 7 in the bush
shot(7.7,8.9,(t,l)=>{nightMode();sunAt(BUSH.x,0,BUSH.z);lightsAt(new THREE.Vector3(SX-3,3.4,15));
  pose(guy,t,{idle:false});place(guy,BUSH.x,1.95,BUSH.z,0.4,Math.PI);guy.P.legL.rotation.x=Math.sin(t*14)*0.4;guy.P.legR.rotation.x=-Math.sin(t*14)*0.4;
  bush.rotation.z=Math.sin(t*30)*0.03;
  setCam(BUSH.x+1.6,1.4,BUSH.z+2.6,BUSH.x,1.0,BUSH.z,44);
  pops.push({txt:'*RUSTLE*',x:540,y:420,size:100,col:'#8fe07a',rot:-0.06});});
// 8 pizza guy finds you
shot(8.9,11.9,(t,l)=>{nightMode();sunAt(BUSH.x+1,0,BUSH.z+1);lightsAt(new THREE.Vector3(SX-3,3.4,15),new THREE.Vector3(SX-1,3,18));
  pose(guy,t,{idle:false});place(guy,BUSH.x,1.95,BUSH.z,0.4,Math.PI);guy.P.legL.rotation.x=Math.sin(t*3)*0.15;
  pose(pizzaGuy,t);place(pizzaGuy,BUSH.x+1.3,0,BUSH.z+1.5,-2.43);holdBox(pizzaGuy,box1);pizzaGuy.P.head.rotation.x=0.15;
  talk={m:pizzaGuy.P.mouth,a:10.4,b:11.3,base:0.35};
  scooter.position.set(SX-1.6,0,BUSH.z+2.6);scooter.rotation.y=0.2;
  setCam(BUSH.x+3.4,1.7,BUSH.z+5.4-l*0.4,BUSH.x+0.6,1.0,BUSH.z+0.6,44);
  if(t>10.4)pops.push({txt:'U OKAY?',x:540,y:420,size:92,col:'#fff',rot:-0.05,bubble:true});});
// 9 whisper I'm on the run
shot(11.9,13.7,(t,l)=>{nightMode();sunAt(BUSH.x,0,BUSH.z);lightsAt(new THREE.Vector3(SX-3,3.4,15));
  pose(guy,t);place(guy,BUSH.x,-0.75,BUSH.z+0.1,0.71);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.3);
  const h=wp(guy.P.head);setCam(h.x+0.75,h.y+0.15,h.z+0.95,h.x,h.y,h.z,42);
  if(t>12.6)pops.push({txt:'I\'M ON THE RUN',x:540,y:420,size:84,col:'#fff',rot:-0.05,bubble:true});else pops.push({txt:'psst...',x:540,y:420,size:80,col:'#fff',rot:-0.05});});
// 10 me too
shot(13.7,15.3,(t,l)=>{nightMode();sunAt(BUSH.x+1,0,BUSH.z+1);lightsAt(new THREE.Vector3(SX-3,3.4,15));
  pose(pizzaGuy,t,{idle:false});place(pizzaGuy,BUSH.x+1.3,0,BUSH.z+1.5,-2.43);pizzaGuy.P.head.rotation.set(0.25,0,0);
  pizzaGuy.P.eyes.forEach(o=>{o.iris.position.x=Math.sin(t*5)*0.02;});pizzaGuy.P.armR.rotation.set(-2.2,0,0.5);
  talk={m:pizzaGuy.P.mouth,a:14.3,b:14.9,base:0.35};
  const h=wp(pizzaGuy.P.head);const d=new THREE.Vector3(Math.sin(-2.43),0,Math.cos(-2.43));setCam(h.x+d.x*1.1+0.3,h.y,h.z+d.z*1.1,h.x,h.y-0.05,h.z,42);
  if(t>14.3)pops.push({txt:'ME TOO',x:540,y:420,size:100,col:'#fff',rot:-0.05,bubble:true});});
// 11 apprentice
shot(15.3,16.6,(t,l)=>{nightMode();sunAt(SX-2,0,17);lightsAt(new THREE.Vector3(SX-1,3.2,19));
  pose(guy,t);place(guy,SX-2.6,0,17.2,0.5);guy.P.cap.visible=true;pose(pizzaGuy,t);place(pizzaGuy,SX-1.7,0,17.6,-0.3);pizzaGuy.P.armL.rotation.set(0,0,0.9);
  scooter.position.set(SX-1.6,0,BUSH.z+2.6);scooter.rotation.y=0.2;
  setCam(SX-1.9,1.5,21.0,SX-2.1,1.3,17.3,44);
  hud={title:'NEW JOB',val:'APPRENTICE',sub:'PIZZA DELIVERY'};});
// 12 scooter ride 3am
shot(16.6,19.4,(t,l)=>{nightMode();const z=0-(t-16.6)*9;sunAt(SX,0,z);lightsAt(new THREE.Vector3(SX+1.2,3,z+1.5),new THREE.Vector3(SX-1,3,z-6));
  scooter.position.set(SX+1.2,0,z);scooter.rotation.set(0,Math.PI,0);
  pose(pizzaGuy,t,{idle:false});place(pizzaGuy,SX+1.2,0.12,z-0.05,Math.PI);sitPose(pizzaGuy);pizzaGuy.P.armL.rotation.set(-1.3,0,0.1);pizzaGuy.P.armR.rotation.set(-1.3,0,-0.1);
  pose(guy,t,{idle:false});place(guy,SX+1.2,0.18,z+0.42,Math.PI);sitPose(guy);guy.P.cap.visible=true;guy.P.armL.rotation.set(-1.0,0,0.2);guy.P.armR.rotation.set(-1.0,0,-0.2);
  stack.position.copy(wp(guy.g,0,1.0,0.42));stack.rotation.set(0,Math.PI+Math.sin(t*6)*0.05,Math.sin(t*5)*0.06);
  setCam(SX+5.2,1.6,z+0.8,SX+1.2,1.0,z+0.2,42);speedLines=true;
  hud={title:'TIME',val:'3:00 AM',sub:'DELIVERY #1'};});
// 13 deliver to a dog
shot(19.4,21.2,(t,l)=>{nightMode();sunAt(SX+5,0,-60);lightsAt(new THREE.Vector3(SX+4.2,2.6,-58.5));
  dog.position.set(SX+5.15,0,-60);dog.rotation.y=-Math.PI/2;dog.userData.tail.rotation.z=Math.sin(t*18)*0.6;
  pose(guy,t);place(guy,SX+4.05,0,-60,Math.PI/2);guy.P.cap.visible=true;holdBox(guy,box1,-0.05);
  setCam(SX+3.2,1.3,-56.6,SX+4.7,0.8,-60,42);
  if(t>20.3)pops.push({txt:'WOOF',x:700,y:420,size:110,col:'#fff',rot:0.1});});
// 14 dog tips
shot(21.2,23.1,(t,l)=>{nightMode();sunAt(SX+5,0,-60);lightsAt(new THREE.Vector3(SX+4.2,2.6,-58.5));
  dog.position.set(SX+5.15,0,-60);dog.rotation.y=-Math.PI/2;dog.userData.tail.rotation.z=Math.sin(t*18)*0.6;dog.userData.tongue.visible=false;
  bill.visible=true;bill.position.copy(wp(dog.userData.head,0,-0.1,0.38));bill.rotation.set(0,-Math.PI/2+0.1,Math.sin(t*6)*0.08);
  const h=wp(dog.userData.head);setCam(h.x-1.1,h.y+0.05,h.z+0.35,h.x,h.y-0.05,h.z,40);
  hud={title:'TIP',val:'$20.00',sub:'FROM: A DOG'};});
// 15 White House
shot(23.1,25.1,(t,l)=>{nightMode();sunAt(WX,0,3);lightsAt(new THREE.Vector3(WX,4,6),new THREE.Vector3(WX-4,3,4));
  scooter.position.set(WX+1.6,0,6.5);scooter.rotation.set(0,-0.4,0);
  pose(guy,t,{idle:false});place(guy,WX+0.4,0,6.0-l*1.2,Math.PI);walk(guy,t);guy.P.cap.visible=true;holdBox(guy,box1);
  setCam(WX+0.6,1.4,15.5-l*1.0,WX,3.4,0,50);});
// 16 President opens door
shot(25.1,27.7,(t,l)=>{nightMode();sunAt(WX,0,2);lightsAt(new THREE.Vector3(WX,3,3.4),new THREE.Vector3(WX+1,2.5,5));
  pose(prez,t);place(prez,WX,0,1.45,0);talk={m:prez.P.mouth,a:26.65,b:27.4,base:0.35};
  pose(guy,t,{idle:false});place(guy,WX+0.15,0,3.05,Math.PI);guy.P.cap.visible=true;holdBox(guy,box1);
  setCam(WX+1.3,2.0,5.4-l*0.3,WX,1.55,1.45,40);
  if(t>26.6)pops.push({txt:'FINALLY',x:540,y:380,size:110,col:'#fff',rot:-0.05,bubble:true});});
// 17 Secretary of Pizza
shot(27.7,29.5,(t,l)=>{nightMode();sunAt(WX,0,2);lightsAt(new THREE.Vector3(WX,3,4.4),new THREE.Vector3(WX+1,2.5,6));
  pose(guy,t);place(guy,WX+0.15,0,3.05,0.25);guy.P.cap.visible=true;guy.P.medal.visible=t>28.2;
  pose(prez,t);place(prez,WX-0.8,0,2.4,0.9);prez.P.armR.rotation.set(-1.2,0,-0.3);
  setCam(WX+0.6,1.7,6.0,WX-0.2,1.4,2.8,42);
  hud={title:'NEW TITLE',val:'SECRETARY OF PIZZA',sub:'EFFECTIVE IMMEDIATELY'};});
// 18 speech
shot(29.5,30.6,(t,l)=>{nightMode();sunAt(WX,0,4);lightsAt(new THREE.Vector3(WX,3,6),new THREE.Vector3(WX+2,3,4));
  podium.position.set(WX,0,4.0);podium.rotation.y=0;
  pose(guy,t);place(guy,WX,0,3.55,0);guy.P.cap.visible=true;guy.P.medal.visible=true;guy.P.armR.rotation.set(-0.6,0,-1.2+0.3*Math.sin(t*8));
  setCam(WX+0.3,1.5,7.6-l*0.4,WX,1.5,3.6,40);
  pops.push({txt:'*AHEM*',x:540,y:400,size:92,col:'#fff',rot:-0.05});});
// 19 everyone claps
shot(30.6,31.8,(t,l)=>{nightMode();sunAt(WX,0,6);lightsAt(new THREE.Vector3(WX,3.5,7.5),new THREE.Vector3(WX+2,3,5));
  podium.position.set(WX,0,4.0);pose(guy,t);place(guy,WX,0,3.55,0);guy.P.cap.visible=true;guy.P.medal.visible=true;
  const spots=[[-2.2,7.2],[-0.8,7.6],[0.7,7.4],[2.1,7.0],[-1.4,8.6],[1.4,8.7]];
  [prez,...crowd,ss1].slice(0,6).forEach((p,i)=>{pose(p,t);place(p,WX+spots[i][0],0,spots[i][1],Math.PI+spots[i][0]*-0.06);clap(p,t,i);});
  setCam(WX+0.5,2.4,3.0,WX,1.4,7.8,46);
  pops.push({txt:'CLAP CLAP',x:540,y:400,size:110,col:'#ffd23f',rot:-0.06});});
// 20 even the secret service
shot(31.8,33.7,(t,l)=>{nightMode();sunAt(WX,0,6);lightsAt(new THREE.Vector3(WX+1,3.2,9),new THREE.Vector3(WX-1,3,7));
  pose(ss1,t);place(ss1,WX-0.45,0,7.0,Math.PI);clap(ss1,t,0);pose(ss2,t);place(ss2,WX+0.45,0,7.1,Math.PI);clap(ss2,t,1.3);
  [ss1,ss2].forEach((p,i)=>p.P.eyes.forEach(o=>cry(wp(o.e,0,-0.07,0.12),t+i*0.2,2,1)));
  setCam(WX,1.65,4.6+l*0.2,WX,1.55,7.0,42);
  pops.push({txt:'SOB!',x:300,y:420,size:110,col:'#7cc8ff',rot:-0.15});if(t>32.6)pops.push({txt:'CLAP',x:780,y:520,size:100,col:'#ffd23f',rot:0.12});});
// 21 out of gas
shot(33.7,35.5,(t,l)=>{nightMode();scene.background.set('#2a3060');sunAt(SX,0,-120);lightsAt(new THREE.Vector3(SX+1.2,3,-118));
  const jit=t>34.6?0:Math.sin(t*40)*0.02;scooter.position.set(SX+1.2,jit,-120);scooter.rotation.set(0,Math.PI,0);
  pose(guy,t,{idle:false});place(guy,SX+1.2,0.12+jit,-120.05,Math.PI);sitPose(guy);guy.P.cap.visible=true;guy.P.medal.visible=true;guy.P.armL.rotation.set(-1.3,0,0.1);guy.P.armR.rotation.set(-1.3,0,-0.1);
  if(t>34.6){guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.05);}
  smokes.forEach((s,i)=>{const ph=((t*1.2+i/8)%1);s.position.set(SX+1.45+ph*0.4,0.35+ph*0.9,-119.2+ph*0.8);s.scale.setScalar(0.4+ph*1.4);});
  setCam(SX+4.6,1.5,-117.6,SX+1.2,0.9,-120,42);
  hud={title:'FUEL',val:'0%',sub:'UH OH'};pops.push({txt:'*SPUTTER*',x:540,y:700,size:90,col:'#fff',rot:-0.08});});
// 22 push home at sunrise
shot(35.5,37.5,(t,l)=>{sky();sunrise();const z=-130-(t-35.5)*1.6;sunAt(SX,0,z);
  scooter.position.set(SX+1.2,0,z);scooter.rotation.set(0,Math.PI,0);
  pose(guy,t,{idle:false});place(guy,SX+1.2,0,z+1.25,Math.PI);walk(guy,t);guy.P.cap.visible=true;guy.P.medal.visible=true;guy.P.armL.rotation.set(-1.3,0,0.15);guy.P.armR.rotation.set(-1.3,0,-0.15);
  guy.g.rotation.x=0.18;guy.P.eyes.forEach(o=>o.lid.rotation.x=0.25);
  setCam(SX+4.8,1.6,z+0.8,SX+1.2,0.9,z+0.6,42);
  const hh=Math.min(6,ease(l*1.1)*6);hud={title:'PUSHING SCOOTER',val:Math.floor(hh)+':'+String(Math.floor((hh%1)*60)).padStart(2,'0'),sub:'HOURS'};});
// 23 cold pizza on the table (fridge watches)
shot(37.5,40.2,(t,l)=>{table.visible=true;fFace.visible=true;fE.forEach(o=>{o.lid.scale.y=0.01;o.pup.position.x=-0.035;});
  pose(guy,t,{idle:false});place(guy,-0.2+(-0.5)*ease(l*1.4),0,3.4-0.6*ease(l*1.4),-2.3);if(l<0.7)walk(guy,t);guy.P.cap.visible=true;guy.P.medal.visible=true;
  const p=wp(table,0,0.9,0);setCam(p.x+0.9,p.y+0.7,p.z+1.5,p.x,p.y,p.z,42);
  hud={title:'PIZZA TEMP',val:'-4°C',sub:'ICE COLD'};});
// 24 mom looks at you
shot(40.2,41.9,(t,l)=>{table.visible=true;fFace.visible=true;fE.forEach(o=>{o.lid.scale.y=0.01;o.pup.position.x=-0.035;});
  pose(guy,t);place(guy,-0.7,0,2.8,-2.3);guy.P.cap.visible=true;guy.P.medal.visible=true;
  pose(mom,t);place(mom,-2.7,0,0.6,0.75);
  setCam(0.8,1.8,4.8,-1.6,1.2,1.6,46);});
// 25 mom asks
shot(41.9,43.7,(t,l)=>{table.visible=true;pose(mom,t);place(mom,-2.7,0,0.6,0.75);angry(mom);talk={m:mom.P.mouth,a:41.9,b:43.4,base:0.35};
  mom.P.armR.rotation.set(-1.4,0,-0.2);
  const h=wp(mom.P.head);const d=new THREE.Vector3(Math.sin(0.75),0,Math.cos(0.75));setCam(h.x+d.x*(1.25-l*0.15),h.y+0.02,h.z+d.z*(1.25-l*0.15),h.x,h.y-0.02,h.z,40);
  pops.push({txt:'?!',x:760,y:440,size:120,col:'#ff3b3b',rot:0.12});});
// 26 you did
shot(43.7,44.6,(t,l)=>{table.visible=true;pose(guy,t,{idle:false});place(guy,-0.7,0,2.8,-2.3);guy.P.cap.visible=true;guy.P.medal.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  const h=wp(guy.P.head);const d=new THREE.Vector3(Math.sin(-2.3),0,Math.cos(-2.3));setCam(h.x+d.x*1.0,h.y+0.03,h.z+d.z*1.0,h.x,h.y,h.z,40);
  pops.push({txt:'💧',x:700,y:560,size:90,col:'#7cc8ff',rot:0});pops.push({txt:'...',x:540,y:420,size:120,col:'#fff',rot:0});});
// 27 follow on couch
shot(44.6,48.6,(t,l)=>{pose(guy,t);place(guy,LX-0.5,-0.1,-1.85,0);sitPose(guy);guy.P.cap.visible=true;guy.P.medal.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));
  box1.position.set(LX-0.5,0.53,-0.6);box1.rotation.set(0,0.3,0);
  setCam(LX-0.5,1.35,1.6-l*0.2,LX-0.5,1.3,-1.8,46);follow=l;});
