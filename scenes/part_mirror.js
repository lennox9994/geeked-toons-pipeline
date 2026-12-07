
// =================== VIDEO 5: MIRROR ===================
const refl=makeGuy({shirt:'#1d1d1f',pants:'#23365e',hair:'#5a3519'});
const gf=makeGuy({shirt:'#e85a7a',pants:'#e85a7a',hair:'#f2c05a',geek:false,hairStyle:'short',shoe:'#e85a7a'});
const ss1=makeGuy({shirt:'#141414',pants:'#141414',hair:'#141414',geek:false,hairStyle:'bald',shoe:'#111',shades:true,tie:'#141414',skin:'#c99068',nose:'#b97d58'});
const ss2=makeGuy({shirt:'#141414',pants:'#141414',hair:'#3a2a1a',geek:false,hairStyle:'short',shoe:'#111',shades:true,tie:'#141414'});
const allP=[guy,cop,pilot,dad,refl,gf,ss1,ss2];
// girlfriend long hair + dress + lashes
[[-0.22,-0.3,-0.12],[0.22,-0.3,-0.12],[0,-0.3,-0.25],[-0.3,-0.12,0.02],[0.3,-0.12,0.02]].forEach(([x,y,z])=>mesh(cap(0.1,0.45),mat('#f2c05a',{r:0.6}),[x,y,z],gf.P.head));
mesh(new THREE.ConeGeometry(0.5,0.75,32),mat('#e85a7a',{r:0.6}),[0,0.55,0],gf.g);
mesh(sph(0.04),mat('#ff7a9a'),[0,-0.17,0.31],gf.P.head).scale.set(1.6,0.6,0.6);
// reflection tie + briefcase
const rtie=mesh(rbox(0.09,0.32,0.03,0.02),mat('#c8202c'),[0,1.12,0.2],refl.g);rtie.visible=false;
const brief=new THREE.Group();scene.add(brief);mesh(rbox(0.4,0.3,0.1,0.03),mat('#5a3519'),[0,0,0],brief);mesh(new THREE.TorusGeometry(0.06,0.015,8,16,Math.PI),mat('#3a2010'),[0,0.16,0],brief);
const shirtMat=guy.P.torso.material;
// hoodie (flying cloth)
const hoodie=mesh(rbox(0.6,0.5,0.15,0.08),mat('#1d1d1f',{r:0.8}),[0,-60,0]);
// sign
const signT=canvasTex(512,320,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.strokeStyle='#111';g.lineWidth=12;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#111';g.font='900 110px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText("THAT'S",256,110);g.fillText('ME',256,230);});
const sign=new THREE.Group();scene.add(sign);mesh(new THREE.BoxGeometry(0.8,0.5,0.02),new THREE.MeshStandardMaterial({map:signT}),[0,0,0],sign);mesh(new THREE.CylinderGeometry(0.02,0.02,0.8,8),mat('#8a5a32'),[0,-0.6,-0.02],sign);
// pigeon
const pigeon=new THREE.Group();scene.add(pigeon);
{const gm=mat('#8f97a6',{r:0.7});const body=mesh(sph(0.3,24),gm,[0,0.42,0],pigeon);body.scale.set(0.8,0.8,1.2);
 const head=new THREE.Group();head.position.set(0,0.78,0.2);pigeon.add(head);mesh(sph(0.16,20),mat('#6f7a8c'),[0,0,0],head);
 const nk=mesh(sph(0.15,16),mat('#5fa88a',{r:0.3}),[0,-0.12,0.05],pigeon);nk.position.set(0,0.62,0.18);
 mesh(new THREE.ConeGeometry(0.04,0.12,12),mat('#e8a040'),[0,-0.02,0.17],head).rotation.x=Math.PI/2;
 [-0.07,0.07].forEach(x=>{mesh(sph(0.045),mat('#fff'),[x,0.04,0.12],head);mesh(sph(0.025),mat('#e8602a'),[x,0.04,0.155],head);});
 const wings=[];[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*0.22,0.5,0);pigeon.add(p);const w=mesh(sph(0.2,16),mat('#7a8396'),[s*0.06,0,-0.05],p);w.scale.set(0.35,0.7,1.1);wings.push(p);});
 [-0.08,0.08].forEach(x=>mesh(cap(0.02,0.16),mat('#e8a040'),[x,0.1,0],pigeon));
 const tail=mesh(sph(0.15,12),gm,[0,0.4,-0.38],pigeon);tail.scale.set(0.8,0.3,1);
 pigeon.userData={head,wings};}
// crowd
const crowdP=[];const ccols=['#3b7be3','#e33b4c','#3fae5a','#f2a33a','#8a5ad8','#2ab0c9','#e85aa8','#f4f4f4','#c9a24a','#4a4f63'];
for(let i=0;i<14;i++){const g=new THREE.Group();scene.add(g);mesh(cap(0.22,0.45),mat(ccols[i%10],{r:0.7}),[0,0.65,0],g);mesh(sph(0.24),mat(i%3?'#f5cfa6':'#c99068'),[0,1.32,0],g);
  [-1,1].forEach(s=>{const a=mesh(cap(0.07,0.35),mat(ccols[i%10]),[s*0.28,1.15,0],g);a.rotation.z=s*2.6;});[-0.09,0.09].forEach(x=>mesh(sph(0.04),mat('#111'),[x,1.36,0.21],g));crowdP.push(g);}
function hideCrowd(){crowdP.forEach(c=>c.position.set(0,-60,0));}
const signTex2=(txt,bg,fg,w=512,h=128)=>canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='900 '+Math.floor(h*0.55)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4);});

// ---------- BATHROOM with walk-through mirror (x=780) ----------
const BRX=780;const MZ=-2;// mirror plane
const tile2=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#bfe3ea';g.fillRect(0,0,w,h);g.strokeStyle='#9cc8d2';g.lineWidth=5;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke();}});
tile2.wrapS=tile2.wrapT=THREE.RepeatWrapping;tile2.repeat.set(3,2);
const wallM=new THREE.MeshStandardMaterial({map:tile2,roughness:0.5,side:THREE.DoubleSide});
const flr=mesh(new THREE.PlaneGeometry(6,10),mat('#e9eef2',{r:0.4}),[BRX,0,-1]);flr.rotation.x=-Math.PI/2;flr.castShadow=false;
// wall with hole: opening x[-0.6,0.6], y[1.0,2.3]
[[-1.8,2.4,1.8],[1.8,2.4,1.8]].forEach(([x,w])=>{const p=mesh(new THREE.PlaneGeometry(2.4,4),wallM,[BRX+x,2,MZ]);p.castShadow=false;});
mesh(new THREE.PlaneGeometry(1.2,1.0),wallM,[BRX,0.5,MZ]).castShadow=false;mesh(new THREE.PlaneGeometry(1.2,1.7),wallM,[BRX,3.15,MZ]).castShadow=false;
const frame=new THREE.Group();frame.position.set(BRX,1.65,MZ);scene.add(frame);const fm=mat('#d9b04a',{r:0.3});
[[0,0.69,1.32,0.08],[0,-0.69,1.32,0.08],[-0.64,0,0.08,1.46],[0.64,0,0.08,1.46]].forEach(([x,y,w,h])=>mesh(rbox(w,h,0.1,0.03),fm,[x,y,0],frame));
const glassP=mesh(new THREE.PlaneGeometry(1.2,1.3),new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:0.12,roughness:0.05,depthWrite:false}),[BRX,1.65,MZ+0.01]);glassP.castShadow=false;
// mirrored room behind
const back=mesh(new THREE.PlaneGeometry(6,4),wallM,[BRX,2,MZ-3.6]);back.castShadow=false;
[-3,3].forEach(x=>{const p=mesh(new THREE.PlaneGeometry(3.6,4),wallM,[BRX+x,2,MZ-1.8]);p.rotation.y=Math.PI/2;p.castShadow=false;});
[-3,3].forEach(x=>{const p=mesh(new THREE.PlaneGeometry(6,4),wallM,[BRX+x,2,MZ+3]);p.rotation.y=Math.PI/2;p.castShadow=false;});
const sinkM=mat('#ffffff',{r:0.25});[MZ+0.3,MZ-0.3].forEach(z=>{mesh(rbox(0.9,0.2,0.5,0.08),sinkM,[BRX-1.15,0.85,z]);mesh(new THREE.CylinderGeometry(0.1,0.13,0.75,16),sinkM,[BRX-1.15,0.4,z]);});
const towel=mesh(rbox(0.5,0.7,0.05,0.03),mat('#f2a33a',{r:0.9}),[BRX+1.6,1.5,MZ+0.04]);mesh(rbox(0.5,0.7,0.05,0.03),mat('#f2a33a',{r:0.9}),[BRX+1.6,1.5,MZ-0.04]);
const bLight=new THREE.PointLight(0xfff4e0,8,7,1.2);bLight.position.set(BRX,3,MZ+1.2);scene.add(bLight);const bLight2=new THREE.PointLight(0xfff4e0,6,7,1.2);bLight2.position.set(BRX,3,MZ-1.2);scene.add(bLight2);
// bathroom door (side wall, real side) + hallway outside
const bdoor=mesh(rbox(0.08,2.1,1.0,0.04),mat('#f4f4f0'),[BRX+2.96,1.05,0.6]);
const hall=mesh(new THREE.PlaneGeometry(6,6),mat('#c48654',{r:0.7}),[BRX+6,0,0.6]);hall.rotation.x=-Math.PI/2;hall.castShadow=false;
const hallW=mesh(new THREE.PlaneGeometry(6,4),mat('#f4dbb0',{r:0.9}),[BRX+6,2,-1.8]);hallW.castShadow=false;
// ---------- BANK facade (street set, x=SX+7.5 side) + OFFICE (x=880) ----------
const plaza=mesh(new THREE.PlaneGeometry(24,16),mat('#d9d4c8',{r:0.8}),[880,0,22]);plaza.rotation.x=-Math.PI/2;plaza.castShadow=false;
const bank=new THREE.Group();bank.position.set(880,0,20);scene.add(bank);
{const wm=mat('#eceae4',{r:0.6});mesh(rbox(8,5,3,0.08),wm,[0,2.5,-1.5],bank);for(let i=0;i<5;i++)mesh(new THREE.CylinderGeometry(0.22,0.26,3.6,14),wm,[-2.4+i*1.2,1.8,0.3],bank);
 mesh(rbox(7,0.5,1.2,0.05),wm,[0,3.85,0.2],bank);mesh(new THREE.PlaneGeometry(3,0.7),new THREE.MeshStandardMaterial({map:signTex2('BANK','#1c2a4a','#e0b64a')}),[0,4.45,0.82],bank);
 mesh(rbox(1.3,2.3,0.06,0.04),mat('#3a2a1a'),[0,1.15,0.02],bank);}
const OX=880;
const ofl=mesh(new THREE.PlaneGeometry(10,10),mat('#3a4a6a',{r:0.9}),[OX,0,0]);ofl.rotation.x=-Math.PI/2;ofl.castShadow=false;
const skyT=canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7ac8ff');gr.addColorStop(1,'#cfeaff');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.fillStyle=['#5a6a8a','#7a8aaa','#4a5a7a'][i%3];const bw=24+(i*13)%30,bh=80+(i*37)%140;g.fillRect(i*37,h-bh,bw,bh);}});
const owin=mesh(new THREE.PlaneGeometry(8,3.4),new THREE.MeshStandardMaterial({map:skyT,emissive:'#ffffff',emissiveMap:skyT,emissiveIntensity:0.5}),[OX,2.1,-3]);owin.castShadow=false;
mesh(rbox(2.4,0.1,1.1,0.04),mat('#5a3519'),[OX,0.8,-0.6]);[[-1.1,-0.5],[1.1,-0.5],[-1.1,0.5],[1.1,0.5]].forEach(([x,z])=>mesh(rbox(0.1,0.78,0.1,0.02),mat('#3a2010'),[OX+x,0.39,-0.6+z]));
const plate=mesh(new THREE.BoxGeometry(0.6,0.16,0.08),new THREE.MeshStandardMaterial({map:signTex2('CEO','#e0b64a','#1c2a4a',256,64)}),[OX,0.93,-0.1]);
mesh(rbox(0.8,1.4,0.2,0.1),mat('#1a1a1a'),[OX,1.3,-1.75]);mesh(rbox(0.8,0.15,0.7,0.06),mat('#1a1a1a'),[OX,0.55,-1.4]);
// ---------- TV STUDIO (x=940) ----------
const TX=940;
const tfl=mesh(new THREE.PlaneGeometry(14,14),mat('#2a2a35',{r:0.6}),[TX,0,2]);tfl.rotation.x=-Math.PI/2;tfl.castShadow=false;
const tback=mesh(new THREE.PlaneGeometry(14,7),mat('#2a5ad8',{r:0.8}),[TX,3.5,-3]);tback.castShadow=false;
const liveS=mesh(new THREE.PlaneGeometry(2.4,0.8),new THREE.MeshStandardMaterial({map:signTex2('● LIVE','#d8202c','#ffffff',512,160),emissive:'#ffffff',emissiveMap:signTex2('● LIVE','#d8202c','#ffffff',512,160),emissiveIntensity:0.5}),[TX,3.6,-2.95]);
mesh(rbox(2.6,1.0,0.8,0.05),mat('#f4f4f4'),[TX,0.5,-1.4]);
const tcam=new THREE.Group();tcam.position.set(TX+2.2,0,1.2);tcam.rotation.y=-2.6;scene.add(tcam);mesh(rbox(0.5,0.4,0.7,0.06),mat('#222'),[0,1.6,0],tcam);mesh(new THREE.CylinderGeometry(0.12,0.12,0.3,16),mat('#111'),[0,1.6,0.45],tcam).rotation.x=Math.PI/2;[0,2.1,4.2].forEach(a=>{const l=mesh(cap(0.03,1.3),mat('#555'),[Math.sin(a)*0.3,0.7,Math.cos(a)*0.3],tcam);l.rotation.set(Math.cos(a)*0.3,0,-Math.sin(a)*0.3);});
