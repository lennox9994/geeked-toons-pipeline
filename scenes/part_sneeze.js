
// =================== VIDEO 7: SNEEZE (full) ===================
const bride=makeGuy({shirt:'#ffffff',pants:'#ffffff',hair:'#6a3a1e',geek:false,hairStyle:'short',shoe:'#ffffff'});
const priest=makeGuy({shirt:'#1a1a1a',pants:'#1a1a1a',hair:'#bdbdbd',geek:false,hairStyle:'bald',shoe:'#111',glasses:true});
allP.push(bride,priest);
[[-0.22,-0.3,-0.12],[0.22,-0.3,-0.12],[0,-0.3,-0.25],[-0.3,-0.12,0.02],[0.3,-0.12,0.02]].forEach(([x,y,z])=>mesh(cap(0.1,0.45),mat('#6a3a1e',{r:0.6}),[x,y,z],bride.P.head));
mesh(new THREE.ConeGeometry(0.62,1.1,32),mat('#ffffff',{r:0.5}),[0,0.55,0],bride.g);const veil=mesh(new THREE.SphereGeometry(0.42,24,16,0,Math.PI*2,0,Math.PI*0.6),mat('#ffffff',{t:true,op:0.6}),[0,0.05,-0.05],bride.P.head);
mesh(rbox(0.1,0.05,0.03,0.01),mat('#ffffff'),[0,1.3,0.2],priest.g);
// guy suit extras
const suit=new THREE.Group();guy.g.add(suit);mesh(new THREE.ConeGeometry(0.12,0.4,3),mat('#ffffff'),[0,1.18,0.19],suit).rotation.z=Math.PI;[-1,1].forEach(s=>{const b=mesh(new THREE.ConeGeometry(0.05,0.1,8),mat('#c8202c'),[s*0.05,1.33,0.22],suit);b.rotation.z=s*Math.PI/2;});suit.visible=false;
// camel
const camel=new THREE.Group();scene.add(camel);
{const cm=mat('#d9a95a',{r:0.8});mesh(rbox(0.8,0.7,1.6,0.3),cm,[0,1.6,0],camel);[0.35,-0.35].forEach(z=>mesh(sph(0.38,16),cm,[0,2.05,z],camel));
 [[-0.25,0.6],[0.25,0.6],[-0.25,-0.6],[0.25,-0.6]].forEach(([x,z])=>mesh(new THREE.CylinderGeometry(0.09,0.08,1.3,10),cm,[x,0.65,z],camel));
 const nk=mesh(cap(0.15,0.8),cm,[0,2.2,0.9],camel);nk.rotation.x=0.6;const head=new THREE.Group();head.position.set(0,2.65,1.25);camel.add(head);mesh(rbox(0.3,0.3,0.55,0.12),cm,[0,0,0.1],head);
 [-0.1,0.1].forEach(x=>{mesh(sph(0.06),mat('#fff'),[x,0.08,0.22],head);mesh(sph(0.03),mat('#111'),[x,0.08,0.27],head);const l=mesh(new THREE.SphereGeometry(0.065,12,8,0,Math.PI*2,0,Math.PI/2),cm,[x,0.08,0.22],head);l.rotation.x=0.5;});
 [-1,1].forEach(s=>mesh(cap(0.03,0.08),cm,[s*0.13,0.18,-0.1],head));const cmth=mesh(sph(0.06),mat('#5a1a12'),[0,-0.1,0.37],head);cmth.scale.set(1.6,0.3,0.5);camel.userData={head,cmth};}
const spray=[];for(let i=0;i<14;i++)spray.push(mesh(sph(0.04,8),mat('#bfe8ff',{t:true,op:0.8}),[0,-60,0]));
// desert (x=1720)
const DSX=1720;
{const g=mesh(new THREE.PlaneGeometry(80,80),mat('#e8c27a',{r:0.95}),[DSX,0,-10]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 [[-8,-14,6],[7,-18,8],[15,-10,5],[-16,-8,5]].forEach(([x,z,r])=>{const d=mesh(sph(r,20),mat('#e0b46a',{r:0.95}),[DSX+x,-r*0.6,z]);d.scale.y=0.6;d.castShadow=false;});
 const py=mesh(new THREE.ConeGeometry(5,5,4),mat('#d9a95a',{r:0.9}),[DSX-4,2.5,-24]);py.rotation.y=Math.PI/4;py.castShadow=false;
 [[3,-4],[-3,-6]].forEach(([x,z])=>{mesh(cap(0.18,1.2),mat('#4fae4a'),[DSX+x,0.8,z]);[-1,1].forEach(s=>{const a=mesh(cap(0.1,0.4),mat('#4fae4a'),[DSX+x+s*0.28,1.0,z],);a.rotation.z=s*0.3;});});}
// wedding in Italy (x=1800)
const WDX=1800;
{const g=mesh(new THREE.PlaneGeometry(40,40),mat('#a6d28a',{r:0.9}),[WDX,0,0]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const carpet=mesh(new THREE.PlaneGeometry(1.4,12),mat('#c8202c',{r:0.9}),[WDX,0.01,3]);carpet.rotation.x=-Math.PI/2;carpet.castShadow=false;
 const arch=mesh(new THREE.TorusGeometry(1.8,0.12,10,40,Math.PI),mat('#ffffff'),[WDX,0,-1.4]);for(let i=0;i<14;i++){const a=i/13*Math.PI;mesh(sph(0.16,10),mat(['#ff9ab8','#ffffff','#ffd23f'][i%3]),[WDX+Math.cos(a)*1.8,Math.sin(a)*1.8,-1.3]);}
 for(let r=0;r<3;r++)[-1,1].forEach(s=>mesh(rbox(2.2,0.45,0.5,0.06),mat('#f4ead6'),[WDX+s*1.9,0.25,2.5+r*1.6]));
 for(let i=0;i<8;i++){mesh(new THREE.ConeGeometry(0.45,4,12),mat('#2f6a3a',{r:0.9}),[WDX-9+i*2.6,2,-8]);}
 mesh(rbox(10,4,0.5,0.1),mat('#f2c59a'),[WDX+9,2,-10]);mesh(new THREE.ConeGeometry(3,1.5,4),mat('#c8562c'),[WDX+9,4.7,-10]).rotation.y=Math.PI/4;}

const KEYSET3=new Set(['SNEEZE','BRAZIL.','CARNIVAL','SAMBA','KING.','ANTARCTICA,','PENGUIN','TEN.','DESERT,','CAMEL','SNEEZES','WEDDING','ITALY.','GROOM.','ALTAR,','SUIT.','MOM','MARRIED?','FOLLOW,','GEEKED','HOME,']);
const FOLLOW_A3=29.2,FOLLOW_C3=30.1;
function sneezeUp(t,a,b,p){const k=ease((t-a)/(b-a));p.P.head.rotation.x=-0.35*k;p.P.eyes.forEach(o=>o.lid.rotation.x=0.2+0.5*k);p.P.mouth.scale.set(1.3,0.4+0.8*k,0.5);}
function achoo(t,t0,p){p.P.head.rotation.x=0.4;p.P.mouth.scale.set(2,2,0.6);flashW=Math.max(0,1-(t-t0)/0.4);shake=0.05;pops.push({txt:'ACHOO!!',x:540,y:620,size:170,col:'#ffd23f',rot:-0.1});}
function faceCam(p,d=1.6,up=0){const h=wp(p.P.head);const dir=new THREE.Vector3(Math.sin(p.g.rotation.y),0,Math.cos(p.g.rotation.y));setCam(h.x+dir.x*d+0.2,h.y-0.05+up*0.5,h.z+dir.z*d,h.x,h.y-0.15+up,h.z,42);}
function danceCrowd(t){crowdP.forEach((c,i)=>{const col=i%6,row=Math.floor(i/6);c.position.set(CX-3+col*1.2,Math.abs(Math.sin(t*9+i))*0.3,1.2+row*1.3);c.rotation.y=Math.PI+Math.sin(t*6+i)*0.4;});}
// 1 build-up
shot(0,2.4,(t,l)=>{pose(guy,t,{idle:false});place(guy,LXc-0.5,0,0.2,0);sneezeUp(t,0.3,2.3,guy);faceCam(guy,1.7-l*0.4);
  if(t>0.9)pops.push({txt:'AH...',x:420,y:640,size:100,col:'#fff',rot:-0.1});if(t>1.6)pops.push({txt:'AH...',x:700,y:780,size:110,col:'#fff',rot:0.1});});
// 2 achoo -> brazil
shot(2.4,3.9,(t,l)=>{if(t<2.85){pose(guy,t,{idle:false});place(guy,LXc-0.5,0,0.2,0);achoo(t,2.4,guy);faceCam(guy,1.4);}
  else{sky3();sunAt(CX,0,0);const k=(t-2.85)/1.05;pose(guy,t,{idle:false});place(guy,CX,6-k*4.5,-1.5,0,k*6);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);setCam(CX+3,4,7,CX,2.5,-1.5,50);confetti(CX,-1,t);swirlK=1-k;hud={title:'NEW LOCATION',val:'BRAZIL',sub:'BY SNEEZE'};}});
// 3 carnival
shot(3.9,5.9,(t,l)=>{sky3();scene.background.set('#ffb85a');sunAt(CX,0,0);pose(guy,t,{idle:false});place(guy,CX,0.9,-1.0,0);const k=Math.sin(t*9);guy.P.armL.rotation.set(0,0,1.4+0.6*k);guy.P.armR.rotation.set(0,0,-1.4+0.6*k);guy.g.rotation.y=Math.sin(t*5)*0.4;guy.P.eyes.forEach(o=>o.lid.rotation.x=0);
  danceCrowd(t);confetti(CX,0,t);setCam(CX+0.5,2.4,6.5-l*0.5,CX,1.6,-0.5,50);pops.push({txt:'SAMBA!',x:540,y:620,size:130,col:'#ff3fa4',rot:-0.08});});
// 4 samba king
shot(5.9,7.9,(t,l)=>{sky3();scene.background.set('#ffb85a');sunAt(CX,0,0);pose(guy,t);place(guy,CX,0.9,-1.0,0);guy.P.goldCrown.visible=t>6.3;guy.P.armL.rotation.set(0,0,2.4);guy.P.armR.rotation.set(0,0,-2.4);danceCrowd(t);confetti(CX,0,t);
  const h=wp(guy.P.head);setCam(h.x+0.3,h.y+0.1,h.z+2.4,h.x,h.y+0.3,h.z,48);hud=t>6.4?{title:'NEW TITLE',val:'SAMBA KING',sub:'OF BRAZIL'}:null;});
// 5 sneeze again
shot(7.9,9.2,(t,l)=>{sky3();scene.background.set('#ffb85a');sunAt(CX,0,0);pose(guy,t,{idle:false});place(guy,CX,0.9,-1.0,0);guy.P.goldCrown.visible=true;confetti(CX,0,t);
  if(t<8.75){sneezeUp(t,7.9,8.75,guy);pops.push({txt:'oh no...',x:540,y:700,size:84,col:'#fff',rot:-0.05});}else achoo(t,8.75,guy);faceCam(guy,1.6);});
// 6 antarctica
shot(9.2,11.9,(t,l)=>{scene.background.set('#bfe8ff');hemi.color.set('#e8f6ff');sunAt(AX2,0,0);swirlK=Math.max(0,1-(t-9.2)*2);pose(guy,t,{idle:false});place(guy,AX2-0.6,0,0,0.5);guy.P.goldCrown.visible=true;guy.P.armL.rotation.set(-1.2,0,-0.9);guy.P.armR.rotation.set(-1.2,0,0.9);guy.g.position.x+=Math.sin(t*50)*0.015;
  penguin.position.set(AX2+0.9,0,0.2);penguin.rotation.y=-0.6;penguin.scale.setScalar(1.3);setCam(AX2+0.1,1.6,4.6,AX2+0.1,1.2,0,48);hud={title:'NEW LOCATION',val:'ANTARCTICA',sub:'-40°C'};pops.push({txt:'*SHIVER*',x:540,y:700,size:90,col:'#bfe8ff',rot:-0.06});});
// 7 penguin 2/10
shot(11.9,13.4,(t,l)=>{scene.background.set('#bfe8ff');hemi.color.set('#e8f6ff');sunAt(AX2,0,0);pose(guy,t,{idle:false});place(guy,AX2-0.6,0,0,0.5);guy.P.goldCrown.visible=true;
  penguin.position.set(AX2+0.9,0,0.2);penguin.rotation.y=-0.6;penguin.scale.setScalar(1.3);setCam(AX2+1.9,1.4,2.2,AX2+0.9,1.4,0.2,44);hud={title:'JUDGE: PENGUIN',val:'2/10',sub:'BAD LANDING'};});
// 8 sneeze again (antarctica)
shot(13.4,15.0,(t,l)=>{scene.background.set('#bfe8ff');hemi.color.set('#e8f6ff');sunAt(AX2,0,0);pose(guy,t,{idle:false});place(guy,AX2-0.6,0,0,0.5);guy.P.goldCrown.visible=true;
  if(t<14.2)sneezeUp(t,13.4,14.2,guy);else achoo(t,14.2,guy);faceCam(guy,1.6);});
// 9 desert, camel sneezes back
shot(15.0,17.6,(t,l)=>{sky3();scene.background.set('#ffd89a');sunAt(DSX,0,0);swirlK=Math.max(0,1-(t-15)*2);pose(guy,t,{idle:false});place(guy,DSX-0.7,0,0.3,0.7);guy.P.goldCrown.visible=true;
  camel.position.set(DSX+0.9,0,-0.6);camel.rotation.y=-1.6;const s=t>16.4;camel.userData.head.rotation.x=s?0.4:-0.3*ease((t-15.6)/0.7);camel.userData.cmth.scale.y=s?1.2:0.3;
  if(s){spray.forEach((d,i)=>{const ph=(t-16.4)*1.6;d.position.copy(wp(camel.userData.head,0,-0.05,0.4)).add(new THREE.Vector3(-ph*1.2-Math.sin(i)*0.2,Math.cos(i*1.7)*ph*0.4,Math.sin(i*2.3)*ph*0.4));});guy.P.eyes.forEach(o=>o.lid.rotation.x=0.9);flashW=Math.max(0,0.6-(t-16.4));pops.push({txt:'ACHOO!',x:760,y:560,size:120,col:'#ffd23f',rot:0.1});}
  setCam(DSX+0.4,2.4,6.6-l*0.4,DSX+0.3,2.1,-0.2,52);hud={title:'NEW LOCATION',val:'DESERT',sub:'+48°C'};});
// 10 wedding in Italy
shot(17.6,20.4,(t,l)=>{sky3();sunAt(WDX,0,0);if(t<18.6){pose(guy,t,{idle:false});place(guy,DSX-0.7,0,0.3,0.7);guy.P.goldCrown.visible=true;achoo(t,17.9,guy);faceCam(guy,1.6);sunAt(DSX,0,0);scene.background.set('#ffd89a');return;}
  swirlK=Math.max(0,1-(t-18.6)*2);pose(guy,t);place(guy,WDX+0.45,0,-0.6,-0.4);suit.visible=true;guy.P.goldCrown.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.4);
  pose(bride,t);place(bride,WDX-0.45,0,-0.6,0.4);pose(priest,t);place(priest,WDX,0,-1.6,0);
  crowdP.forEach((c,i)=>{const s=i%2?1:-1;c.position.set(WDX+s*(1.3+(i%3)*0.5),0,2.8+Math.floor(i/4)*1.6);c.rotation.y=Math.PI;});
  setCam(WDX+0.3,1.9,5.4-l*0.5,WDX,1.6,-0.8,48);hud={title:'LOCATION: ITALY',val:'WEDDING',sub:'GUEST?'};});
// 11 you're the groom
shot(20.4,21.5,(t,l)=>{sky3();sunAt(WDX,0,0);pose(guy,t,{idle:false});place(guy,WDX+0.45,0,-0.6,-0.4);suit.visible=true;guy.P.goldCrown.visible=true;guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});
  pose(bride,t);place(bride,WDX-0.45,0,-0.6,0.4);bride.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);pose(priest,t);place(priest,WDX,0,-1.6,0);
  faceCam(guy,2.0,0.4);hud={title:'YOUR ROLE',val:'THE GROOM',sub:'SURPRISE'};pops.push({txt:'♥',x:300,y:900,size:110,col:'#ff5a7a',rot:-0.1});});
// 12 panic, sneeze at the altar
shot(21.5,23.0,(t,l)=>{sky3();sunAt(WDX,0,0);pose(guy,t,{idle:false});place(guy,WDX+0.45,0,-0.6,-0.4);suit.visible=true;guy.P.goldCrown.visible=true;pose(bride,t,{idle:false});place(bride,WDX-0.45,0,-0.6,0.4);pose(priest,t);place(priest,WDX,0,-1.6,0);
  if(t<22.2){sneezeUp(t,21.5,22.2,guy);guy.g.position.x+=Math.sin(t*40)*0.01;setCam(WDX+0.2,1.7,2.6,WDX,1.5,-0.8,46);pops.push({txt:'*PANIC*',x:540,y:640,size:110,col:'#ff3b3b',rot:-0.08});}else{achoo(t,22.2,guy);bride.P.eyes.forEach(o=>o.lid.rotation.x=-0.7);bride.P.mouth.scale.set(1.4,1.4,0.6);setCam(WDX+0.2,1.7,2.6,WDX,1.5,-0.8,46);}});
// 13 teleport home in the suit
shot(23.0,25.5,(t,l)=>{swirlK=Math.max(0,1-(t-23)*2);pose(guy,t);place(guy,LXc-0.5,0,0.2,0.2);suit.visible=true;guy.P.goldCrown.visible=true;guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.2);
  setCam(LXc-0.2,1.8,3.2-l*0.4,LXc-0.4,1.8,0.2,46);if(t<23.8)pops.push({txt:'POOF',x:540,y:620,size:130,col:'#fff',rot:-0.08});else hud={title:'BACK HOME',val:'STILL IN SUIT',sub:'+ CROWN'};});
// 14 mom asks
shot(25.5,28.5,(t,l)=>{if(t<26.9){pose(mom,t);place(mom,LXc+1.6,0,0.6,-1.4);pose(guy,t);place(guy,LXc-0.5,0,0.2,1.2);suit.visible=true;guy.P.goldCrown.visible=true;setCam(LXc+0.4,1.7,3.6,LXc+0.5,1.3,0.4,48);}
  else{pose(mom,t);place(mom,LXc+1.6,0,0.6,-1.4);angry(mom);talk={m:mom.P.mouth,a:27.1,b:28.3,base:0.35};faceCam(mom,1.7);pops.push({txt:'?!',x:760,y:440,size:120,col:'#ff3b3b',rot:0.12});}});
// 15 follow
shot(28.5,32.6,(t,l)=>{pose(guy,t);place(guy,LXc-0.5,-0.1,-1.85,0);sitPose(guy);suit.visible=true;guy.P.goldCrown.visible=true;guy.P.armR.rotation.set(0,0,2.5+0.25*Math.sin(t*8));
  setCam(LXc-0.45,1.35,1.6-l*0.2,LXc-0.45,1.3,-1.8,46);follow=l;});
function RESET(t){RESET0(t);suit.visible=false;camel.position.set(0,-60,0);spray.forEach(s=>s.position.y=-60);}
const KEYSET=KEYSET3;const FOLLOW_A=FOLLOW_A3,FOLLOW_C=FOLLOW_C3;
