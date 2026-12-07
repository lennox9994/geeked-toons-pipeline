
// =================== VIDEO 3: SHUFFLE ===================
const mom=makeGuy({shirt:'#d8547e',pants:'#4a4f63',hair:'#6a3a1e',geek:false,hairStyle:'bun',shoe:'#f4f4f4'});
const band=[['#f6d24a'],['#2a1a10'],['#c9622a'],['#1a1a1a']].map(([h],i)=>makeGuy({shirt:'#f4f4f4',pants:'#f4f4f4',hair:h,geek:false,hairStyle:'short',shoe:'#e8e8e8',skin:i==2?'#c99068':'#f5cfa6',nose:i==2?'#b97d58':'#efb98c'}));
const guitarist=makeGuy({shirt:'#141414',pants:'#141414',hair:'#141414',geek:false,hairStyle:'short',shoe:'#111'});
const diva=makeGuy({shirt:'#8a1c2c',pants:'#8a1c2c',hair:'#e0b64a',geek:false,hairStyle:'bun',shoe:'#8a1c2c'});
const allP=[guy,cop,pilot,dad,mom,...band,guitarist,diva];
// long hair guitarist
[[-0.2,-0.35,-0.15],[0.2,-0.35,-0.15],[0,-0.35,-0.25],[-0.3,-0.2,0],[0.3,-0.2,0]].forEach(([x,y,z])=>{const h=mesh(cap(0.09,0.5),mat('#141414',{r:0.7}),[x,y,z],guitarist.P.head);});
const guitar=new THREE.Group();guitarist.g.add(guitar);guitar.position.set(0.05,0.95,0.32);guitar.rotation.z=0.6;
mesh(rbox(0.42,0.32,0.08,0.06),mat('#c8202c',{r:0.3}),[0,0,0],guitar);mesh(rbox(0.07,0.6,0.04,0.02),mat('#2a1a10'),[0.0,0.45,0],guitar);
// diva: viking helmet + dress
{const hm=new THREE.Group();hm.position.set(0,0.2,0);diva.P.head.add(hm);const gold=new THREE.MeshStandardMaterial({color:'#d9b04a',metalness:0.6,roughness:0.3});
 mesh(new THREE.SphereGeometry(0.37,32,16,0,Math.PI*2,0,Math.PI/2),gold,[0,0,0],hm);
 [-1,1].forEach(s=>{const h=mesh(new THREE.ConeGeometry(0.08,0.4,16),mat('#f4ead6'),[s*0.38,0.18,0],hm);h.rotation.z=-s*0.7;});
 mesh(new THREE.ConeGeometry(0.62,1.05,32),mat('#8a1c2c',{r:0.6}),[0,0.5,0],diva.g);}
// headphones on guy
const hp=new THREE.Group();guy.P.head.add(hp);
{const bk=mat('#1d1d1f',{r:0.35}),pad=mat('#e0303c',{r:0.5});const band_=mesh(new THREE.TorusGeometry(0.37,0.035,10,32,Math.PI),bk,[0,0.02,0],hp);
 [-1,1].forEach(s=>{const c=mesh(new THREE.CylinderGeometry(0.13,0.13,0.08,24),bk,[s*0.36,0,0],hp);c.rotation.z=Math.PI/2;mesh(new THREE.CylinderGeometry(0.1,0.1,0.02,24),pad,[s*0.41,0,0],hp).rotation.z=Math.PI/2;});}
hp.visible=false;
// cowboy hat, banana sticker
const hat=new THREE.Group();hat.position.set(0,0.27,0);guy.P.head.add(hat);
mesh(new THREE.CylinderGeometry(0.55,0.55,0.03,32),mat('#9a6a3a',{r:0.7}),[0,0,0],hat);mesh(new THREE.CylinderGeometry(0.26,0.3,0.28,24),mat('#9a6a3a',{r:0.7}),[0,0.14,0],hat);mesh(new THREE.CylinderGeometry(0.305,0.305,0.05,24),mat('#3a2010'),[0,0.04,0],hat);hat.visible=false;
const sticker=mesh(new THREE.CylinderGeometry(0.07,0.07,0.01,20),mat('#ffd93a',{r:0.4}),[0.1,0.2,0.29],guy.P.head);sticker.rotation.x=Math.PI/2-0.6;sticker.visible=false;
const record=new THREE.Group();scene.add(record);mesh(new THREE.CylinderGeometry(0.2,0.2,0.015,32),new THREE.MeshStandardMaterial({color:'#f2c230',metalness:0.7,roughness:0.2}),[0,0,0],record).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(0.05,0.05,0.02,16),mat('#c8202c'),[0,0,0],record).rotation.x=Math.PI/2;
const mic=new THREE.Group();scene.add(mic);mesh(cap(0.03,0.2),mat('#222'),[0,0,0],mic);mesh(sph(0.05),mat('#9a9a9a',{r:0.3}),[0,0.15,0],mic);
// phone (shuffle + battery textures)
function phoneTx(dead){return canvasTex(256,480,(g,w,h)=>{if(dead){g.fillStyle='#111';g.fillRect(0,0,w,h);g.strokeStyle='#ff3b3b';g.lineWidth=10;g.strokeRect(68,180,110,60);g.fillRect(178,198,10,24);g.fillStyle='#ff3b3b';g.fillRect(76,188,10,44);g.font='900 40px sans-serif';g.textAlign='center';g.fillText('0%',128,310);return;}
  g.fillStyle='#16181d';g.fillRect(0,0,w,h);g.fillStyle='#8a5ad8';g.fillRect(28,40,200,200);g.fillStyle='#fff';g.font='900 64px sans-serif';g.textAlign='center';g.fillText('♪',128,170);
  g.font='900 26px sans-serif';g.fillText('MY PLAYLIST',128,290);g.fillStyle='#2fe07a';g.font='900 30px sans-serif';g.fillText('SHUFFLE ON',128,350);g.fillStyle='#fff';g.beginPath();g.arc(128,420,34,0,7);g.fill();g.fillStyle='#16181d';g.beginPath();g.moveTo(118,402);g.lineTo(146,420);g.lineTo(118,438);g.fill();});}
const PT1=phoneTx(false),PT2=phoneTx(true);
const phone=new THREE.Group();scene.add(phone);mesh(rbox(0.1,0.19,0.015,0.012),mat('#111',{r:0.2}),[0,0,0],phone);
const phoneScr=mesh(new THREE.PlaneGeometry(0.088,0.165),new THREE.MeshStandardMaterial({map:PT1,emissive:'#ffffff',emissiveMap:PT1,emissiveIntensity:0.7}),[0,0,0.009],phone);phoneScr.castShadow=false;
// shards + simple crowd
const shardM=mat('#bfe8ff',{t:true,op:0.85,e:'#9fd0ff',ei:0.4});const shards=[];for(let i=0;i<24;i++)shards.push(mesh(new THREE.BoxGeometry(0.3,0.3,0.03),shardM,[0,-60,0]));
const fans=[];const fanCols=['#3b7be3','#e33b4c','#3fae5a','#f2a33a','#8a5ad8','#2ab0c9','#e85aa8','#f4f4f4'];
for(let i=0;i<16;i++){const g=new THREE.Group();scene.add(g);mesh(cap(0.22,0.45),mat(fanCols[i%8],{r:0.7}),[0,0.65,0],g);mesh(sph(0.24),mat(i%3?'#f5cfa6':'#c99068'),[0,1.32,0],g);
  [-1,1].forEach(s=>{const a=mesh(cap(0.07,0.35),mat(fanCols[i%8]),[s*0.28,1.15,0],g);a.rotation.z=s*2.6;});
  [-0.09,0.09].forEach(x=>mesh(sph(0.04),mat('#111'),[x,1.36,0.21],g));g.userData.i=i;fans.push(g);}
function hideFans(){fans.forEach(f=>{f.position.set(0,-60,0);f.rotation.set(0,0,0);});}
function placeFans(cx,cz,ry,t,mode,l=0){fans.forEach((f,i)=>{const row=Math.floor(i/8),col=i%8;f.position.set(cx+(col-3.5)*0.75+row*0.35,0,cz+row*0.9);f.rotation.set(0,ry,0);
  if(mode==='jump')f.position.y=Math.abs(Math.sin(t*9+i))*0.25;
  if(mode==='faint'){const k=ease((l-i*0.025)*2.2);f.rotation.x=-k*1.45;}});}

// ---------- BEDROOM (x=-60) ----------
const BX=-60;
const bfloor=mesh(new THREE.PlaneGeometry(12,12),mat('#b98b5e',{r:0.8}),[BX,0,0]);bfloor.rotation.x=-Math.PI/2;bfloor.castShadow=false;
const bwall=mesh(new THREE.PlaneGeometry(12,6),mat('#a9cbe8',{r:0.9}),[BX,3,-3]);bwall.castShadow=false;
const bwall2=mesh(new THREE.PlaneGeometry(12,6),mat('#9bbfdf',{r:0.9}),[BX-4.5,3,0]);bwall2.rotation.y=Math.PI/2;bwall2.castShadow=false;
mesh(rbox(2.2,0.35,3.0,0.08),mat('#8a5a32'),[BX-1.0,0.25,-1.4]);mesh(rbox(2.0,0.3,2.8,0.12),mat('#ffffff'),[BX-1.0,0.55,-1.4]);
mesh(rbox(2.05,0.12,1.9,0.1),mat('#4f6fc9',{r:0.9}),[BX-1.0,0.75,-0.95]);mesh(rbox(1.0,0.22,0.5,0.1),mat('#f4f4f4'),[BX-1.0,0.8,-2.55]);
mesh(rbox(2.3,1.3,0.15,0.06),mat('#8a5a32'),[BX-1.0,0.65,-2.95]);
[['#e33b4c',-2.6],['#f2c230',0.4],['#3fae5a',1.4]].forEach(([c,x],i)=>mesh(rbox(0.8,1.1,0.03,0.02),mat(c,{r:0.8}),[BX+x,2.3+(i%2)*0.2,-2.97]));
const bdoorPivot=new THREE.Group();bdoorPivot.position.set(BX+3.1,0,-2.95);scene.add(bdoorPivot);mesh(rbox(1.0,2.1,0.08,0.04),mat('#f4f4f0'),[-0.5,1.05,0],bdoorPivot);mesh(sph(0.05),mat('#e0b64a',{r:0.3}),[-0.85,1.0,0.07],bdoorPivot);
const bigHP=new THREE.Group();bigHP.position.set(BX-0.6,0.95,-0.5);scene.add(bigHP);
{const bk=mat('#1d1d1f',{r:0.35});mesh(new THREE.TorusGeometry(0.42,0.05,10,32,Math.PI),bk,[0,0.15,0],bigHP);[-1,1].forEach(s=>{const c=mesh(new THREE.CylinderGeometry(0.18,0.18,0.12,24),bk,[s*0.42,0.1,0],bigHP);c.rotation.z=Math.PI/2;mesh(new THREE.CylinderGeometry(0.14,0.14,0.02,24),mat('#e0303c'),[s*0.49,0.1,0],bigHP).rotation.z=Math.PI/2;});}
bigHP.rotation.set(0,0.4,0);bigHP.visible=false;

// ---------- RANCH (x=460) ----------
const RX=460;
const rground=mesh(new THREE.PlaneGeometry(60,60),mat('#c9c46a',{r:0.95}),[RX,0,-10]);rground.rotation.x=-Math.PI/2;rground.castShadow=false;
{const barn=new THREE.Group();barn.position.set(RX-4,0,-9);scene.add(barn);mesh(rbox(6,4,5,0.1),mat('#c2332c'),[0,2,0],barn);
 const sh=new THREE.Shape();sh.moveTo(-3.3,0);sh.lineTo(3.3,0);sh.lineTo(0,2.2);sh.lineTo(-3.3,0);mesh(new THREE.ExtrudeGeometry(sh,{depth:5.4,bevelEnabled:false}),mat('#7a2a22'),[0,4,-2.7],barn);
 mesh(rbox(2,2.6,0.08,0.04),mat('#f4f4f0'),[0,1.3,2.53],barn);[0.6,-0.6].forEach(r=>{const x=mesh(new THREE.BoxGeometry(0.12,2.9,0.05),mat('#f4f4f0'),[0,1.3,2.58],barn);x.rotation.z=r;});}
for(let i=0;i<14;i++){mesh(new THREE.CylinderGeometry(0.07,0.07,1.1,8),mat('#8a5a32'),[RX-6+i*1.2,0.55,-3]);}
[0.45,0.85].forEach(y=>mesh(new THREE.BoxGeometry(16,0.1,0.05),mat('#8a5a32'),[RX+1.8,y,-3]));
[[3,-5],[5,-6],[4.2,-4.2]].forEach(([x,z])=>{const h=mesh(new THREE.CylinderGeometry(0.6,0.6,1,20),mat('#e8c25a',{r:0.9}),[RX+x,0.6,z]);h.rotation.z=Math.PI/2;});
const spotTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#fafafa';g.fillRect(0,0,w,h);g.fillStyle='#1a1a1a';[[60,60,40],[180,90,50],[110,190,45],[220,220,30],[20,180,25]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*0.8,0.4,0,7);g.fill();});});
const cow=new THREE.Group();scene.add(cow);
{const cm=new THREE.MeshStandardMaterial({map:spotTex,roughness:0.7});mesh(rbox(0.75,0.7,1.5,0.25),cm,[0,1.0,0],cow);
 const legs=[];[[-0.25,0.5],[0.25,0.5],[-0.25,-0.5],[0.25,-0.5]].forEach(([x,z])=>{const p=new THREE.Group();p.position.set(x,0.7,z);cow.add(p);mesh(cap(0.09,0.5),cm,[0,-0.32,0],p);mesh(new THREE.CylinderGeometry(0.1,0.1,0.1,12),mat('#2a2a2a'),[0,-0.65,0],p);legs.push(p);});
 const head=new THREE.Group();head.position.set(0,1.35,0.85);cow.add(head);mesh(rbox(0.5,0.5,0.55,0.18),cm,[0,0,0],head);
 const snout=mesh(rbox(0.52,0.3,0.25,0.12),mat('#f2a6a8'),[0,-0.15,0.3],head);[-0.1,0.1].forEach(x=>mesh(sph(0.035),mat('#5a2a2a'),[x,-0.12,0.43],head));
 [-1,1].forEach(s=>{const h=mesh(new THREE.ConeGeometry(0.05,0.22,12),mat('#f4ead6'),[s*0.22,0.3,0],head);h.rotation.z=-s*0.5;const e=mesh(sph(0.09),cm,[s*0.32,0.1,-0.05],head);e.scale.set(1.4,0.6,0.8);});
 [-0.12,0.12].forEach(x=>{mesh(sph(0.065),mat('#fff',{r:0.3}),[x,0.1,0.26],head);mesh(sph(0.035),mat('#111'),[x,0.1,0.31],head);});
 const cmouth=mesh(sph(0.08),mat('#5a1a12'),[0,-0.25,0.42],head);cmouth.scale.set(1.2,0.2,0.4);
 const tail=mesh(cap(0.03,0.5),cm,[0,1.0,-0.8],cow);tail.rotation.x=0.4;
 cow.userData={legs,head,cmouth,tail};}

// ---------- STAGE (x=540) ----------
const GX=540;
const stageBack=mesh(new THREE.PlaneGeometry(24,12),mat('#3a1a6a',{r:0.9}),[GX,6,-4]);stageBack.castShadow=false;
const stageFloor=mesh(rbox(12,0.6,6,0.05),mat('#2a2a35',{r:0.6}),[GX,0.3,-1]);
const hall=mesh(new THREE.PlaneGeometry(30,30),mat('#2a2030',{r:0.9}),[GX,0,8]);hall.rotation.x=-Math.PI/2;hall.castShadow=false;
const beamM=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.18,depthWrite:false});
const beams=[];[-4,-1.3,1.3,4].forEach((x,i)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(1.1,7,24,1,true),beamM.clone());c.position.set(GX+x,3.9,-1);scene.add(c);beams.push(c);});
const stageWins=[];for(let i=0;i<8;i++){const w=mesh(rbox(1.6,1.6,0.06,0.05),mat('#bfe3ff',{e:'#8fc8ff',ei:0.6}),[GX-8.4+i*2.4,7.5,-3.9]);w.castShadow=false;stageWins.push(w);}
const flames=[];[-5,-3,3,5].forEach(x=>{const f=mesh(new THREE.ConeGeometry(0.35,1.4,16),mat('#ff7a1f',{e:'#ff5a00',ei:1.6,t:true,op:0.9}),[GX+x,1.3,0.9]);f.castShadow=false;flames.push(f);});
const curtains=new THREE.Group();scene.add(curtains);for(let i=0;i<24;i++){const c=mesh(new THREE.CylinderGeometry(0.28,0.28,9,12),mat('#a3161e',{r:0.8}),[GX-11.5+i*1.0,4.5,-3.6],curtains);c.castShadow=false;}
const chand=new THREE.Group();scene.add(chand);{const gold=new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.6,roughness:0.3});
 mesh(new THREE.TorusGeometry(0.9,0.06,10,40),gold,[0,0,0],chand).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(0.5,0.05,10,30),gold,[0,0.4,0],chand).rotation.x=Math.PI/2;
 for(let i=0;i<10;i++){const a=i/10*6.28;mesh(sph(0.08,10),mat('#fff2b0',{e:'#ffd970',ei:1.5}),[Math.cos(a)*0.9,0.12,Math.sin(a)*0.9],chand);}
 mesh(new THREE.CylinderGeometry(0.02,0.02,3,6),gold,[0,1.9,0],chand);}
// ---------- PLAYGROUND (x=620) ----------
const KX2=620;
const pground=mesh(new THREE.PlaneGeometry(40,40),mat('#9fe0a0',{r:0.95}),[KX2,0,-5]);pground.rotation.x=-Math.PI/2;pground.castShadow=false;
['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#b197fc'].forEach((c,i)=>{const r=mesh(new THREE.TorusGeometry(5.5-i*0.35,0.18,12,60,Math.PI),mat(c,{r:0.6}),[KX2,0,-7]);r.castShadow=false;});
[[-5,6,-9],[4,7,-10],[0,8.5,-12]].forEach(([x,y,z])=>{[0,0.8,-0.8].forEach(d=>mesh(sph(0.8+Math.abs(d)*0.2,16),mat('#ffffff'),[KX2+x+d,y,z]));});
const banana=new THREE.Group();scene.add(banana);
{const ym=mat('#ffd93a',{r:0.5});const b1=mesh(cap(0.42,1.3),ym,[0,1.4,0],banana);const b2=mesh(cap(0.32,0.5),ym,[0,2.45,-0.15],banana);b2.rotation.x=-0.4;mesh(cap(0.07,0.15),mat('#5a3a1a'),[0,2.85,-0.35],banana).rotation.x=-0.8;
 [-0.13,0.13].forEach(x=>{mesh(sph(0.1),mat('#fff',{r:0.3}),[x,1.95,0.36],banana);mesh(sph(0.055),mat('#111'),[x,1.95,0.44],banana);});
 const sm=mesh(new THREE.TorusGeometry(0.12,0.03,8,20,Math.PI),mat('#5a1a12'),[0,1.72,0.4],banana);sm.rotation.z=Math.PI;
 const arms=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.4,1.55,0);banana.add(p);mesh(cap(0.08,0.55),ym,[0,-0.35,0],p);mesh(sph(0.12),mat('#ffffff'),[0,-0.72,0],p);arms.push(p);});
 [-0.18,0.18].forEach(x=>{mesh(cap(0.09,0.4),ym,[x,0.35,0],banana);mesh(rbox(0.22,0.12,0.32,0.05),mat('#3b7be3'),[x,0.07,0.06],banana);});
 banana.userData.arms=arms;}

// ---------- helpers ----------
function stageMode(m){stageBack.material.color.set(m==='band'?'#4a1a8a':m==='metal'?'#2a0a0a':'#2a0a14');
  beams.forEach((b,i)=>{b.visible=m!=='opera';b.material.color.set(m==='band'?['#ff5ad8','#5ad8ff','#ffe05a','#8aff5a'][i]:'#ff3a1a');});
  flames.forEach(f=>f.visible=m==='metal');curtains.visible=m==='opera';stageWins.forEach(w=>w.visible=m==='metal');}
function stageLight(){scene.background.set('#120a1e');hemi.color.set('#d8c8ff');hemi.groundColor.set('#30203a');hemi.intensity=0.7;sun.intensity=1.6;scene.environmentIntensity=0.2;}
function sky2(){scene.background.set('#8fd3ff');hemi.color.set('#ffffff');hemi.groundColor.set('#8a9a5a');}
let badge=null,bait=null,swirl=0,flashTint=null;
const KEY3=new Set(['SHUFFLE','PLAYLIST,','HEADPHONES','COUNTRY','COW','HARMONY.','BOY','BAND.','FIFTH','SPIN.','FANS','HEAVY','METAL.','MIC.','STADIUM','KIDS\'','BANANA','OPERA.','VIKING','HIGHER.','CHANDELIER','OVATION.','BATTERY','BED,','COWBOY','GOLD','MOM','REPEAT','HOURS.','FOLLOW,','GEEKED','SONG.','EXPLODES.']);
const FOLLOW_A=54.6,FOLLOW_C=55.5;
const BAIT_A=26.2,BAIT_B=27.7;

// ================= SHOTS =================
function onBed(t){pose(guy,t);place(guy,BX-1.0,0.0,-1.75,0);sitPose(guy);hp.visible=true;}
shot(0,1.2,(t,l)=>{onBed(t);guy.P.armR.rotation.set(-1.1,0,0.35);phone.position.copy(wp(guy.g,0.12,1.12,0.42));phone.rotation.set(-0.5,0,0);
  setCam(BX-0.6,1.35,0.9-l*0.15,BX-1.0,1.2,-1.75,46);});
shot(1.2,2.4,(t,l)=>{onBed(t);guy.P.armR.rotation.set(-1.1,0,0.35);phone.position.copy(wp(guy.g,0.12,1.12,0.42));phone.rotation.set(-0.5,0,0);
  const p=phone.position;setCam(p.x+0.02,p.y+0.24-l*0.03,p.z+0.42-l*0.05,p.x,p.y-0.08,p.z,40);pops.push({txt:'*TAP*',x:540,y:380,size:96,col:'#2fe07a',rot:-0.06});});
shot(2.4,4.9,(t,l)=>{const k=ease((t-2.9)/1.6);onBed(t);hp.visible=false;bigHP.visible=true;
  guy.g.scale.setScalar(Math.max(0.02,1-k));guy.g.position.lerp(new THREE.Vector3(BX-0.6,0.9,-0.5),k);guy.g.rotation.y=k*14;
  setCam(BX+0.6,1.6,1.6,BX-0.7,1.0,-0.9,46);swirl=k;
  if(t>3.2)pops.push({txt:'SHLOOP',x:540,y:400,size:120,col:'#c39bff',rot:-0.1});});
// SONG 1 ranch
function cowWalk(t,x,z,ry){cow.position.set(x,0,z);cow.rotation.y=ry;cow.userData.legs.forEach((p,i)=>p.rotation.x=Math.sin(t*7+(i%2?Math.PI:0)+(i>1?Math.PI:0))*0.4);cow.userData.tail.rotation.z=Math.sin(t*5)*0.3;}
function rider(t){const c=cow;const s=wp(c,0,1.12,-0.05);pose(guy,t,{idle:false});place(guy,s.x,s.y-0.62,s.z,c.rotation.y+Math.PI);sitPose(guy);guy.P.legL.rotation.z=-0.5;guy.P.legR.rotation.z=0.5;hat.visible=true;guy.P.armR.rotation.set(0,0,-2.6+0.3*Math.sin(t*8));}
shot(4.9,7.4,(t,l)=>{sky2();sunAt(RX,0,-4);badge='1/5';cowWalk(t,RX+1-l*1.2,-1,-Math.PI/2);rider(t);
  setCam(RX-1.5+l*0.4,2.2,6.5,RX,1.5,-2.5,50);pops.push({txt:'YEEHAW',x:540,y:400,size:120,col:'#ffd23f',rot:-0.08});});
shot(7.4,9.5,(t,l)=>{sky2();sunAt(RX,0,-1);badge='1/5';cowWalk(t,RX+0.5-l*1.0,-1,-Math.PI/2);rider(t);
  setCam(RX+0.2-l*1.0,1.6,2.4,RX-0.2-l*1.0,1.5,-1,44);});
shot(9.5,11.6,(t,l)=>{sky2();sunAt(RX,0,-1);badge='1/5';cowWalk(t,RX,-1,0.3);rider(t);cow.userData.cmouth.scale.y=0.6+0.5*Math.abs(Math.sin(t*6));
  const h=wp(cow.userData.head);setCam(h.x+0.5,h.y+0.15,h.z+1.6,h.x,h.y+0.1,h.z,42);
  pops.push({txt:'♪ MOOO ♫',x:540,y:420,size:100,col:'#fff',rot:-0.06});hud={title:'HARMONY',val:'100%',sub:'PERFECT PITCH'};});
// SONG 2 boy band
function bandPose(t,spin){band.forEach((b,i)=>{pose(b,t);const x=[-2.4,-1.2,1.2,2.4][i];place(b,GX+x,0.6,-0.6,0);const k=Math.sin(t*8+i);b.P.armL.rotation.set(0,0,1.2+0.6*k);b.P.armR.rotation.set(0,0,-1.2-0.6*k);b.g.position.y+=Math.abs(k)*0.1;});
  pose(guy,t,{idle:false});place(guy,GX,0.6,-0.4,spin?t*14:0);hp.visible=false;guy.P.armL.rotation.set(0,0,0.9);guy.P.armR.rotation.set(0,0,-0.9);}
shot(11.6,13.8,(t,l)=>{stageLight();stageMode('band');sunAt(GX,0,0);badge='2/5';bandPose(t,false);guy.g.position.y=-50;
  setCam(GX,2.0,9-l*0.8,GX,1.6,-1,46);pops.push({txt:'♪ OOH BABY ♫',x:540,y:420,size:92,col:'#ff9ae8',rot:-0.06});});
shot(13.8,15.2,(t,l)=>{stageLight();stageMode('band');sunAt(GX,0,0);badge='2/5';bandPose(t,false);
  setCam(GX,1.7,4.4-l*0.3,GX,1.5,-0.6,44);hud={title:'NEW MEMBER',val:'#5',sub:'KNOWS 0 MOVES'};});
shot(15.2,17.4,(t,l)=>{stageLight();stageMode('band');sunAt(GX,0,0);badge='2/5';bandPose(t,true);
  setCam(GX+0.4,1.6,3.6,GX,1.5,-0.5,44);pops.push({txt:'SPIN',x:540,y:400,size:130,col:'#ffd23f',rot:Math.sin(t*10)*0.2});});
shot(17.4,19.2,(t,l)=>{stageLight();stageMode('band');sunAt(GX,0,5);badge='2/5';bandPose(t,true);placeFans(GX,4.2,Math.PI,t,'faint',l);
  setCam(GX+2.5,3.6,9.5,GX,0.8,4.2,48);hud={title:'FANS FAINTED',val:Math.floor(ease(l*1.3)*10000).toLocaleString('en-US'),sub:'MEDICS ON THE WAY'};});
// SONG 3 metal
function metal(t){stageLight();stageMode('metal');sunAt(GX,0,0);badge='3/5';flames.forEach((f,i)=>{f.scale.set(1,1+0.4*Math.sin(t*20+i),1);});}
shot(19.2,21.3,(t,l)=>{metal(t);pose(guitarist,t,{idle:false});place(guitarist,GX-0.9,0.6,-0.5,0.3);guitarist.P.head.rotation.x=0.4*Math.abs(Math.sin(t*9));guitarist.P.armR.rotation.set(-0.9,0,0.2+0.3*Math.sin(t*20));guitarist.P.armL.rotation.set(-1.2,0,-0.5);
  setCam(GX-0.2,1.8,5.5-l*0.5,GX-0.5,1.8,-0.5,46);pops.push({txt:'BRRRANG',x:540,y:400,size:110,col:'#ff5a3c',rot:-0.08});shake=0.02;});
shot(21.3,23.0,(t,l)=>{metal(t);pose(guitarist,t,{idle:false});place(guitarist,GX-0.9,0.6,-0.5,0.6);guitarist.P.armR.rotation.set(-1.4,0,0.1);
  pose(guy,t);place(guy,GX+0.5,0.6,-0.3,-0.8);guy.P.armL.rotation.set(-1.2,0,0.1);
  mic.position.copy(wp(guitarist.g,0.31,1.05,0.55).lerp(wp(guy.g,-0.31,1.05,0.5),ease(l*1.5)));mic.rotation.set(0,0,0.3);
  setCam(GX-0.1,1.6,3.6,GX-0.2,1.45,-0.4,44);});
shot(23.0,24.5,(t,l)=>{metal(t);pose(guy,t,{idle:false});place(guy,GX+0.5,0.6,-0.3,0);guy.P.armR.rotation.set(-2.0,0,0.2);mic.position.copy(wp(guy.g,0.08,1.62,0.42));
  guy.P.mouth.scale.set(2.2,2.6,0.8);guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});
  const h=wp(guy.P.head);setCam(h.x,h.y+0.05,h.z+1.25,h.x,h.y-0.05,h.z,42);shake=0.03;
  pops.push({txt:'AAAAAAA',x:540,y:400,size:140,col:'#ff3b3b',rot:-0.08});hud=null;});
shot(24.5,27.7,(t,l)=>{metal(t);stageWins.forEach(w=>w.visible=t<24.85);pose(guy,t,{idle:false});place(guy,GX+0.5,0.6,-0.3,0);guy.P.armR.rotation.set(-2.0,0,0.2);mic.position.copy(wp(guy.g,0.08,1.62,0.42));guy.P.mouth.scale.set(2,2.4,0.8);
  if(t>24.85)shards.forEach((s,i)=>{const ph=Math.min(1.4,(t-24.85)*1.1);const wx=GX-8.4+(i%8)*2.4;s.position.set(wx+Math.sin(i*1.7)*ph*2,7.5+Math.cos(i*2.3)*ph*1.5-ph*ph*3,-3.8+ph*(2+i%3));s.rotation.set(t*6+i,t*5+i*2,0);});
  setCam(GX+0.5,2.4,9.5,GX,4.2,-2,52);shake=t<26?0.06:0.02;
  pops.push({txt:'KABOOM',x:540,y:400,size:140,col:'#ff8a1f',rot:-0.1});});
// SONG 4 playground
function bananaDance(t,x,z){banana.position.set(x,Math.abs(Math.sin(t*6))*0.1,z);banana.rotation.z=Math.sin(t*6)*0.12;banana.userData.arms.forEach((a,i)=>a.rotation.set(0,0,(i?-1:1)*(1.2+0.8*Math.sin(t*8))));}
shot(27.7,29.4,(t,l)=>{sky2();scene.background.set('#ffd6f0');sunAt(KX2,0,-2);badge='4/5';bananaDance(t,KX2,-2.5);pose(guy,t);place(guy,KX2+1.4,0,-1.6,-0.5);
  setCam(KX2+0.3,1.8,5.6-l*0.4,KX2+0.3,1.7,-2,46);pops.push({txt:'♪ LA LA LA ♫',x:540,y:400,size:96,col:'#ff7ac8',rot:-0.06});});
shot(29.4,32.6,(t,l)=>{sky2();scene.background.set('#ffd6f0');sunAt(KX2,0,-2);badge='4/5';const k=ease((t-29.7)/0.5);
  banana.position.set(KX2+0.35*k,0,-2.5+0.6*k);banana.rotation.set(0,-0.3*k,0);banana.userData.arms.forEach((a,i)=>a.rotation.set(-1.2*k,0,(i?-1:1)*(0.4-0.2*k)));
  pose(guy,t,{idle:false});place(guy,KX2+0.6,0,-1.3,-0.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=0.05);guy.P.armL.rotation.set(0,0,0.05);guy.P.armR.rotation.set(0,0,-0.05);
  setCam(KX2+1.6,1.8,2.6-l*0.4,KX2+0.5,1.6,-1.6,44);
  const sec=Math.floor(ease(l*1.05)*277);hud={title:'HUG DURATION',val:Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),sub:'MINUTES'};});
// SONG 5 opera
function opera(t){stageLight();stageMode('opera');scene.background.set('#1a0a10');sunAt(GX,0,0);badge='5/5';}
shot(32.6,34.4,(t,l)=>{opera(t);chand.position.set(GX,6.5,1.5);pose(diva,t);place(diva,GX-0.8,0.6,-0.6,0.3);
  setCam(GX,2.6,10-l*0.8,GX,3,-1,48);});
shot(34.4,36.7,(t,l)=>{opera(t);chand.position.set(GX,6.5,1.5);pose(diva,t,{idle:false});place(diva,GX-0.8,0.6,-0.6,0.3);diva.P.armL.rotation.set(0,0,1.8);diva.P.armR.rotation.set(-0.6,0,-1.6);
  diva.P.mouth.scale.set(1.6,1.6+0.3*Math.sin(t*20),0.6);diva.P.head.rotation.x=-0.25;
  const h=wp(diva.P.head);setCam(h.x+0.5,h.y-0.1,h.z+1.8,h.x,h.y-0.2,h.z,42);if(t>35.6)pops.push({txt:'LAAAA',x:540,y:400,size:120,col:'#fff',rot:-0.06});});
shot(36.7,38.0,(t,l)=>{opera(t);chand.position.set(GX,6.5,1.5);pose(guy,t,{idle:false});place(guy,GX+0.6,0.6,-0.4,-0.2);guy.P.head.rotation.x=-0.3;guy.P.mouth.scale.set(1.8,2.4,0.7);guy.P.armL.rotation.set(0,0,1.5);guy.P.armR.rotation.set(0,0,-1.5);
  const h=wp(guy.P.head);setCam(h.x-0.3,h.y-0.15,h.z+1.6,h.x,h.y-0.15,h.z,42);
  pops.push({txt:'LAAAAAAAAA',x:540,y:400,size:Math.min(170,90+(t-36.7)*90),col:'#ffd23f',rot:-0.08});hud={title:'PITCH',val:'TOO HIGH',sub:'DOGS ARE BARKING'};});
shot(38.0,39.6,(t,l)=>{opera(t);const k=Math.min(1,(t-38.2)/0.5);chand.position.set(GX,6.5-k*k*5.6,1.5);chand.rotation.z=k*0.5;
  pose(diva,t,{idle:false});place(diva,GX-1.5,0.6,-0.6,0.3);diva.P.armL.rotation.set(0,0,2.6);diva.P.armR.rotation.set(0,0,-2.6);
  pose(guy,t,{idle:false});place(guy,GX+1.4,0.6,-0.4,-0.2);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);
  setCam(GX,2.4,7.6,GX,2.4,0,48);if(k>=1){shake=0.05;pops.push({txt:'CRASH!',x:540,y:400,size:140,col:'#ffd23f',rot:-0.1});}});
shot(39.6,41.0,(t,l)=>{opera(t);chand.position.set(GX,0.9,1.5);chand.rotation.z=0.5;placeFans(GX,4.0,Math.PI,t,'jump');
  pose(guy,t);place(guy,GX+0.6,0.6,-0.4,0);guy.P.armR.rotation.set(0,0,-2.4);pose(diva,t);place(diva,GX-0.8,0.6,-0.6,0.3);
  setCam(GX+0.4,2.2,1.6,GX,1.2,5,52);pops.push({txt:'BRAVO!',x:540,y:400,size:130,col:'#ffd23f',rot:-0.08});});
// battery dies
shot(41.0,42.6,(t,l)=>{scene.background.set('#0b0b0f');hemi.intensity=0.6;phone.position.set(BX,1.2,0);phone.rotation.set(0,0,0);phoneScr.material.map=PT2;phoneScr.material.emissiveMap=PT2;
  setCam(BX,1.2,0.38-l*0.04,BX,1.2,0,40);if(t>42.0)flashTint='rgba(0,0,0,0.85)';hud={title:'BATTERY',val:'0%',sub:'GOODBYE'};});
// spit out on bed
shot(42.6,44.4,(t,l)=>{bigHP.visible=true;const k=ease((t-42.7)/0.6);pose(guy,t,{idle:false});
  place(guy,lerp(BX-0.6,BX-1.0,k),lerp(0.9,0.62,k)+Math.sin(k*Math.PI)*0.9,lerp(-0.5,-0.9,k),k*6.28,k<1?-0.3:-Math.PI/2*0.98);if(k>=1){guy.g.position.y=0.95;}
  guy.g.scale.setScalar(Math.max(0.05,k));hat.visible=k>0.5;sticker.visible=k>0.5;
  setCam(BX+0.6,1.8,1.6,BX-0.8,0.8,-1.0,46);if(t>42.8)pops.push({txt:'PTOO!',x:540,y:400,size:130,col:'#c39bff',rot:-0.1});});
shot(44.4,47.3,(t,l)=>{onBed(t);hp.visible=true;hat.visible=true;sticker.visible=true;guy.P.armR.rotation.set(-1.2,0,0.3);record.position.copy(wp(guy.g,0.3,1.15,0.6));record.rotation.set(0,0,0);
  guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.25);const h=wp(guy.P.head);setCam(h.x+0.2,h.y-0.2,h.z+2.0-l*0.25,h.x,h.y-0.35,h.z,44);
  if(t>45.4)hud={title:'INVENTORY',val:'HAT · RECORD · 🍌',sub:'NO QUESTIONS'};});
// mom
shot(47.3,50.3,(t,l)=>{onBed(t);hat.visible=true;sticker.visible=true;record.position.copy(wp(guy.g,0.3,0.95,0.5));bdoorPivot.rotation.y=-ease((t-47.5)/0.6)*1.4;
  pose(mom,t);place(mom,BX+2.5,0,-2.3,-0.6);if(t>48.5){mom.P.head.rotation.z=0.25;}
  setCam(BX-0.3,1.8,3.2,BX+1.1,1.3,-1.8,50);if(t>48.5&&t<49.4)pops.push({txt:'...',x:760,y:400,size:120,col:'#fff',rot:0});});
shot(50.3,53.9,(t,l)=>{bdoorPivot.rotation.y=-1.4;pose(mom,t);place(mom,BX+2.5,0,-2.3,-0.6);angry(mom);talk={m:mom.P.mouth,a:50.3,b:53.4,base:0.35};mom.P.armR.rotation.set(-1.4,0,-0.2);
  const h=wp(mom.P.head);const d=new THREE.Vector3(Math.sin(-0.6),0,Math.cos(-0.6));setCam(h.x+d.x*(1.7-l*0.15),h.y+0.02,h.z+d.z*(1.7-l*0.15),h.x,h.y-0.08,h.z,40);
  if(t>51.7)hud={title:'ON REPEAT',val:'9 HOURS',sub:'SAME SONG'};});
shot(53.9,57.6,(t,l)=>{onBed(t);hat.visible=true;sticker.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));record.position.copy(wp(guy.g,-0.3,0.95,0.5));
  setCam(BX-0.9,1.45,1.6-l*0.2,BX-1.0,1.35,-1.75,46);follow=l;});
