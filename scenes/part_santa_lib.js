
// =================== VIDEO 9: SANTA ===================
const santa=makeGuy({shirt:'#d8202c',pants:'#d8202c',hair:'#ffffff',geek:false,hairStyle:'short',shoe:'#111',skin:'#f5cfa6'});
allP.push(santa);
{const h=santa.P.head;const wm=mat('#ffffff',{r:0.9});
 [[0,-0.25,0.22,0.24],[-0.18,-0.18,0.2,0.17],[0.18,-0.18,0.2,0.17],[0,-0.4,0.15,0.2],[-0.12,-0.36,0.18,0.15],[0.12,-0.36,0.18,0.15]].forEach(([x,y,z,r])=>mesh(sph(r,14),wm,[x,y,z],h));
 const mo=mesh(cap(0.04,0.14),wm,[0,-0.1,0.31],h);mo.rotation.z=Math.PI/2;
 const hat=new THREE.Group();hat.position.set(0,0.22,-0.02);h.add(hat);mesh(new THREE.ConeGeometry(0.33,0.6,24),mat('#d8202c',{r:0.8}),[0.05,0.3,-0.08],hat).rotation.z=-0.35;
 mesh(new THREE.TorusGeometry(0.32,0.07,10,30),wm,[0,0,0],hat).rotation.x=Math.PI/2;mesh(sph(0.09,12),wm,[0.25,0.55,-0.12],hat);
 mesh(new THREE.CylinderGeometry(0.29,0.29,0.1,24),mat('#1a1a1a'),[0,0.85,0],santa.g).scale.z=0.75;mesh(rbox(0.14,0.12,0.04,0.02),new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.6,roughness:0.3}),[0,0.85,0.21],santa.g);
 santa.P.torso.scale.set(1.25,1,1.0);[-1,1].forEach(s=>mesh(rbox(0.6,0.07,0.06,0.03),wm,[0,0.6+0*s,0.2],santa.g));}
// reindeer
function makeDeer(body='#8a5a32',antlers=true,nose='#3a2a1a'){const g=new THREE.Group();scene.add(g);const bm=mat(body,{r:0.8});
  mesh(cap(0.28,0.8),bm,[0,0.95,0],g).rotation.x=Math.PI/2;const legs=[];[[-0.18,0.4],[0.18,0.4],[-0.18,-0.4],[0.18,-0.4]].forEach(([x,z])=>{const p=new THREE.Group();p.position.set(x,0.8,z);g.add(p);mesh(cap(0.06,0.6),bm,[0,-0.4,0],p);legs.push(p);});
  const head=new THREE.Group();head.position.set(0,1.45,0.65);g.add(head);mesh(cap(0.1,0.35),bm,[0,-0.15,-0.05],head).rotation.x=0.6;mesh(rbox(0.28,0.28,0.42,0.12),bm,[0,0.05,0.12],head);
  const n=mesh(sph(0.07,12),mat(nose,{e:nose==='#ff2a2a'?'#ff0000':'#000000',ei:1.5}),[0,0.02,0.35],head);
  [-0.08,0.08].forEach(x=>{mesh(sph(0.05),mat('#fff'),[x,0.13,0.27],head);mesh(sph(0.028),mat('#111'),[x,0.13,0.31],head);});[-1,1].forEach(s=>{const e=mesh(cap(0.04,0.1),bm,[s*0.17,0.15,0.02],head);e.rotation.z=s*1.2;});
  if(antlers){[-1,1].forEach(s=>{const a=mesh(cap(0.025,0.3),mat('#c9a46a'),[s*0.12,0.38,0],head);a.rotation.z=-s*0.4;const b=mesh(cap(0.02,0.16),mat('#c9a46a'),[s*0.2,0.45,0.06],head);b.rotation.z=-s*1.1;});}
  else{const mane=mesh(rbox(0.06,0.3,0.4,0.03),mat('#2a1a10'),[0,1.35,0.4],g);mane.rotation.x=0.6;}
  mesh(sph(0.08),mat(antlers?'#f4f4f4':body),[0,1.05,-0.6],g);g.userData={legs,head,nose:n};return g;}
const rudolph=makeDeer('#8a5a32',true,'#ff2a2a');
const team=[0,1,2,3].map(()=>makeDeer('#9a6a3a',true));
const horse=makeDeer('#5a3a22',false);
// sleigh
const sleigh=new THREE.Group();scene.add(sleigh);
{const rm=mat('#c8202c',{r:0.4}),gm=new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.6,roughness:0.3});mesh(rbox(1.2,0.6,1.8,0.2),rm,[0,0.75,0],sleigh);mesh(rbox(1.2,0.9,0.3,0.15),rm,[0,1.05,-0.8],sleigh);
 [-0.55,0.55].forEach(x=>{mesh(rbox(0.06,0.06,2.2,0.03),gm,[x,0.2,0.1],sleigh);const c=mesh(new THREE.TorusGeometry(0.2,0.03,8,16,Math.PI),gm,[x,0.4,1.2],sleigh);c.rotation.y=Math.PI/2;});
 const sack=mesh(sph(0.45,16),mat('#8a5a32',{r:0.9}),[0,1.25,-0.45],sleigh);sack.scale.set(1,1.2,0.9);}
const bigSack=new THREE.Group();scene.add(bigSack);{const s=mesh(sph(1.1,20),mat('#8a5a32',{r:0.9}),[0,1.0,0],bigSack);s.scale.set(1,1.15,1);for(let i=0;i<5;i++)mesh(rbox(0.4,0.4,0.4,0.05),mat(['#e33b4c','#3fae5a','#3b7be3','#f2c230','#b05aff'][i]),[-0.4+i*0.2,2.0+(i%2)*0.2,0.1*(i%3)],bigSack);}
const gift=new THREE.Group();scene.add(gift);mesh(rbox(0.6,0.4,0.6,0.04),mat('#3b7be3'),[0,0,0],gift);mesh(new THREE.BoxGeometry(0.62,0.42,0.1),mat('#f2c230'),[0,0,0],gift);mesh(new THREE.BoxGeometry(0.1,0.42,0.62),mat('#f2c230'),[0,0,0],gift);
const vomit=[];for(let i=0;i<20;i++)vomit.push(mesh(sph(0.12,8),mat(['#7aff5a','#c8ff5a','#5ad86a'][i%3],{r:0.4}),[0,-60,0]));
const snow=[];for(let i=0;i<80;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.03,6,6),new THREE.MeshBasicMaterial({color:'#ffffff'}));scene.add(s);snow.push(s);}
function snowfall(cx,cy,cz,t,w=8){snow.forEach((s,i)=>{const ph=((t*0.18+i*0.0137)%1);s.position.set(cx+((i*0.731)%1-0.5)*w,cy+4-ph*6,cz+((i*0.377)%1-0.5)*w);});}
// christmas living room additions (LX=-30)
const xmas=new THREE.Group();scene.add(xmas);
{const tree=new THREE.Group();tree.position.set(LXc+3.4,0,-1.7);xmas.add(tree);mesh(new THREE.CylinderGeometry(0.12,0.15,0.4,10),mat('#5a3519'),[0,0.2,0],tree);
 [[1.0,1.0,0.8],[0.8,0.9,1.4],[0.55,0.8,1.95]].forEach(([r,h,y])=>mesh(new THREE.ConeGeometry(r,h,16),mat('#2f7a3a',{r:0.8}),[0,y,0],tree));
 const star=mesh(new THREE.OctahedronGeometry(0.15),mat('#ffd23f',{e:'#ffc000',ei:1.5}),[0,2.45,0],tree);
 for(let i=0;i<22;i++){const a=i*2.4,y=0.6+(i/22)*1.7,r=0.95-(y-0.4)*0.42;mesh(sph(0.055,8),mat(['#ff3b3b','#ffd23f','#3fd8ff','#7aff5a'][i%4],{e:['#ff3b3b','#ffd23f','#3fd8ff','#7aff5a'][i%4],ei:1.4}),[Math.cos(a)*r,y,Math.sin(a)*r],tree);}
 for(let i=0;i<4;i++)mesh(rbox(0.35,0.3,0.35,0.04),mat(['#e33b4c','#3b7be3','#f2c230','#b05aff'][i]),[-0.5+i*0.35,0.15,0.75+(i%2)*0.2],tree);
 const fp=new THREE.Group();fp.position.set(LXc-3.0,0,-2.75);xmas.add(fp);const brick=mat('#a84a32',{r:0.9});mesh(rbox(1.7,1.4,0.5,0.04),brick,[0,0.7,0],fp);mesh(rbox(0.9,0.8,0.1,0.03),mat('#1a1410'),[0,0.5,0.22],fp);mesh(rbox(2.0,0.14,0.65,0.04),mat('#7a4a2a'),[0,1.45,0.05],fp);mesh(rbox(1.0,1.6,0.45,0.04),brick,[0,2.3,-0.05],fp);
 [-0.5,0,0.5].forEach((x,i)=>{mesh(rbox(0.22,0.3,0.08,0.04),mat(['#d8202c','#3fae5a','#d8202c'][i]),[x,1.2,0.32],fp);mesh(rbox(0.24,0.08,0.09,0.03),mat('#ffffff'),[x,1.36,0.32],fp);});
 const fire=mesh(new THREE.ConeGeometry(0.25,0.5,12),mat('#ff8a1f',{e:'#ff6000',ei:1.6,t:true,op:0.9}),[0,0.4,0.15],fp);xmas.userData.fire=fire;
 const fl=new THREE.PointLight(0xffa050,4,5,1.5);fl.position.set(LXc-3.0,0.8,-2.0);xmas.add(fl);}
const plate=new THREE.Group();scene.add(plate);mesh(new THREE.CylinderGeometry(0.2,0.17,0.03,24),mat('#ffffff'),[0,0,0],plate);const cookies=[];for(let i=0;i<4;i++)cookies.push(mesh(new THREE.CylinderGeometry(0.07,0.07,0.02,16),mat('#c98a3a'),[Math.cos(i*1.6)*0.09,0.025,Math.sin(i*1.6)*0.09],plate));
const crumbs=[];for(let i=0;i<10;i++)crumbs.push(mesh(sph(0.015,6),mat('#c98a3a'),[Math.cos(i)*0.1,0.02,Math.sin(i*1.3)*0.1],plate));
const handCookie=mesh(new THREE.CylinderGeometry(0.07,0.07,0.02,16),mat('#c98a3a'),[0,-60,0]);
const soot=[];for(let i=0;i<12;i++)soot.push(mesh(sph(0.25,10),mat('#3a3a3a',{t:true,op:0.7}),[0,-60,0]));
const bowl=new THREE.Group();scene.add(bowl);mesh(new THREE.CylinderGeometry(0.16,0.1,0.12,20,1,true),mat('#f4f4f4',{r:0.3}),[0,0.06,0],bowl).material.side=THREE.DoubleSide;for(let i=0;i<10;i++)mesh(sph(0.03,6),mat('#f2c230'),[Math.cos(i*2.1)*0.08,0.1,Math.sin(i*2.1)*0.08],bowl);
const ktable=new THREE.Group();ktable.position.set(-1.9,0,1.9);scene.add(ktable);mesh(rbox(1.4,0.08,0.9,0.04),mat('#a0663a'),[0,0.78,0],ktable);[[-0.6,-0.35],[0.6,-0.35],[-0.6,0.35],[0.6,0.35]].forEach(([x,z])=>mesh(new THREE.CylinderGeometry(0.04,0.04,0.78,8),mat('#7a4a2a'),[x,0.39,z],ktable));
const roofHole=[];for(let i=0;i<12;i++)roofHole.push(mesh(rbox(0.4,0.06,0.3,0.02),mat('#c2463a'),[0,-60,0]));
// Paris (x=2000)
const PRX=2000;
{const g=mesh(new THREE.PlaneGeometry(60,60),mat('#2a3a4a',{r:0.9}),[PRX,0,-10]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const em=mat('#c98a3a',{r:0.5,e:'#ffb050',ei:0.6});const t=new THREE.Group();t.position.set(PRX,0,-8);scene.add(t);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([x,z])=>{const l=mesh(new THREE.BoxGeometry(0.35,6,0.35),em,[x*1.6,3,z*1.6],t);l.rotation.z=x*0.25;l.rotation.x=-z*0.25;});
 [[5.5,3.2],[9,1.8],[12,1.0]].forEach(([y,w])=>mesh(new THREE.BoxGeometry(w,0.25,w),em,[0,y,0],t));mesh(new THREE.CylinderGeometry(0.1,0.5,6,4),em,[0,9,0],t);mesh(new THREE.CylinderGeometry(0.05,0.08,2,6),em,[0,13,0],t);
 for(let i=0;i<10;i++){const s=i%2?1:-1;mesh(rbox(3,3+(i%3),3,0.1),mat('#e8dcc0',{e:'#ffd890',ei:0.08}),[PRX+s*(7+(i%3)*3),1.5,-4-Math.floor(i/2)*4]);}}
function nightSky(){scene.background.set('#0e1838');hemi.color.set('#9fb4ff');hemi.groundColor.set('#2a3550');hemi.intensity=0.55;sun.color.set('#b8c4ff');sun.intensity=0.8;scene.environmentIntensity=0.12;}
function flySleigh(x,y,z,ry,t,driver=true){sleigh.position.set(x,y,z);sleigh.rotation.set(0,ry,Math.sin(t*3)*0.06);
  team.forEach((d,i)=>{const off=new THREE.Vector3((i%2?0.55:-0.55),0.1+Math.sin(t*6+i)*0.08,1.9+Math.floor(i/2)*1.5).applyAxisAngle(new THREE.Vector3(0,1,0),ry);d.position.set(x+off.x,y+off.y,z+off.z);d.rotation.set(-0.15,ry,0);d.userData.legs.forEach((p,k)=>p.rotation.x=Math.sin(t*10+k)*0.6);});
  rudolph.position.copy(new THREE.Vector3(0,0.15,4.9).applyAxisAngle(new THREE.Vector3(0,1,0),ry).add(new THREE.Vector3(x,y,z)));rudolph.rotation.set(-0.15,ry,0);rudolph.userData.legs.forEach((p,k)=>p.rotation.x=Math.sin(t*10+k)*0.6);
  if(driver){pose(guy,t,{idle:false});const s=wp(sleigh,0,0.55,0.25);place(guy,s.x,s.y-0.62,s.z,ry);sitPose(guy);guy.P.armL.rotation.set(-1.3,0,0.1);guy.P.armR.rotation.set(0,0,-2.5+0.3*Math.sin(t*8));}}
const KEYSET5=new Set(['COOKIES','SANTA.','SANTA','CHIMNEY,','PLATE,','PISSED.','ARM','WRESTLE.','WIN.','CRIES.','RUDOLPH','FAINTS.','PRESENT','EARTH.','SLEIGH.','SLEIGH','EIFFEL','TOWER.','REINDEER','TOKYO.','BRAZIL','HORSE.','MAGIC,','ROOF.','CHRISTMAS','MOM','CEREAL?','FOLLOW,','GEEKED','NEXT.']);
const FOLLOW_A5=32.6,FOLLOW_C5=33.5;
function room(){scene.background.set('#1a2240');hemi.intensity=0.7;sun.intensity=1.4;xmas.visible=true;xmas.userData.fire.scale.set(1,1+0.25*Math.sin(tNow2*14),1);}
let tNow2=0;
function cozyPlate(){plate.position.set(LXc-0.5,0.5,-0.6);}
