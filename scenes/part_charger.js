
// =================== VIDEO 8: CHARGER (full) ===================
const curveC=new THREE.CatmullRomCurve3([new THREE.Vector3(LXc+1.6,0.3,-2.95),new THREE.Vector3(LXc+1.2,0.05,-1.8),new THREE.Vector3(LXc+0.3,0.6,-0.6),new THREE.Vector3(LXc-0.17,1.65,-0.1)]);
mesh(new THREE.TubeGeometry(curveC,40,0.02,8),mat('#f4f4f4'),[0,0,0],plugCable);mesh(rbox(0.12,0.16,0.06,0.02),mat('#f4f4f4'),[LXc+1.6,0.3,-2.92]);
const boomRing=mesh(new THREE.TorusGeometry(1,0.08,10,48),mat('#ffffff',{t:true,op:0.7,e:'#ffffff',ei:0.6}),[0,-60,0]);boomRing.castShadow=false;
// Tokyo (x=1880)
const TKX=1880;
{const g=mesh(new THREE.PlaneGeometry(40,40),mat('#3a3a48',{r:0.6}),[TKX,0,-5]);g.rotation.x=-Math.PI/2;g.castShadow=false;
 const ncol=['#ff3fa4','#3fd8ff','#ffd23f','#7aff5a','#ff8a1f'];
 for(let i=0;i<10;i++){const s=i%2?1:-1,z=-2-Math.floor(i/2)*4,h=7+(i*3)%5;mesh(rbox(3,h,3.5,0.1),mat(['#4a3a5a','#3a4a6a','#5a4a4a'][i%3]),[TKX+s*4,h/2,z]);
  for(let k=0;k<3;k++)mesh(new THREE.PlaneGeometry(0.6,1.8),mat(ncol[(i+k)%5],{e:ncol[(i+k)%5],ei:1.6}),[TKX+s*2.48,2+k*1.9,z+((k%2)-0.5)]).rotation.y=-s*Math.PI/2;}}
const vend=new THREE.Group();vend.position.set(TKX-1.6,0,-3);vend.rotation.y=0.5;scene.add(vend);
{const vm=mat('#e33b4c',{r:0.4});mesh(rbox(1.4,2.4,0.1,0.04),vm,[0,1.2,-0.4],vend);[-0.65,0.65].forEach(x=>mesh(rbox(0.1,2.4,0.9,0.04),vm,[x,1.2,0],vend));mesh(rbox(1.4,0.2,0.9,0.04),vm,[0,2.3,0],vend);mesh(rbox(1.4,0.55,0.9,0.04),vm,[0,0.28,0],vend);mesh(rbox(0.3,1.6,0.9,0.04),vm,[0.52,1.4,0],vend);}mesh(new THREE.PlaneGeometry(1.0,1.6),new THREE.MeshStandardMaterial({color:'#cfefff',transparent:true,opacity:0.3}),[-0.12,1.4,0.46],vend);
for(let r=0;r<4;r++)for(let c=0;c<4;c++)mesh(new THREE.CylinderGeometry(0.06,0.06,0.22,10),mat(['#3fd8ff','#ffd23f','#7aff5a','#ff8a1f'][c],{r:0.3}),[-0.5+c*0.25,0.8+r*0.38,0.2],vend);
mesh(rbox(0.2,0.5,0.05,0.02),mat('#222'),[0.52,1.4,0.46],vend);
const coin=mesh(new THREE.CylinderGeometry(0.06,0.06,0.015,16),new THREE.MeshStandardMaterial({color:'#e0b64a',metalness:0.7,roughness:0.2}),[0,-60,0]);coin.rotation.x=Math.PI/2;
const KEYSET4=new Set(['CHARGER','EAR.','BATTERY.','FLY','PIGEON','LOSES.','SOUND','BARRIER,','WIFI','BARRIER.','TEXTS.','TEACHER','MOM.','TOKYO,','VENDING','MACHINE.','ROBOT','DOLLARS.','PERCENT.','SKY,','BED.','MOM','WALL?','FOLLOW,','GEEKED','HUNDRED','EVERYONE\'S']);
const FOLLOW_A4=28.9,FOLLOW_C4=29.8;
let chatMode=0,wifiK=0;
function zapC(t){for(let i=0;i<3;i++)pops.push({txt:'BZZT',x:200+((t*700+i*300)%700),y:620+((i*230+t*400)%500),size:70,col:'#fff27a',rot:(i-1)*0.2});}
function flyPose(t,x,y,z,ry){pose(guy,t,{idle:false});place(guy,x,y,z,ry,-1.3);guy.P.armR.rotation.set(0,0,-3.0);guy.P.armL.rotation.set(0,0,0.2);shirtGlow(1);aura.position.copy(wp(guy.g,0,1.1,0));}
// 1 plug in
shot(0,2.6,(t,l)=>{plugCable.visible=true;pose(guy,t,{idle:false});place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);guy.P.head.rotation.z=-0.2;if(t>2.0)guy.P.eyes.forEach(o=>{o.lid.rotation.x=-0.6;o.brow.position.y=0.16;});
  const h=wp(guy.P.head);setCam(h.x+0.5,h.y+0.15,h.z+1.9-l*0.3,h.x,h.y+0.15,h.z,46);if(t>2.05)pops.push({txt:'*PLUG*',x:540,y:640,size:110,col:'#fff',rot:-0.08});});
// 2 charging
shot(2.6,4.7,(t,l)=>{plugCable.visible=true;pose(guy,t,{idle:false});place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  aura.position.copy(wp(guy.g,0,1.1,0));aura.scale.setScalar(1+0.1*Math.sin(t*20));shirtGlow(Math.min(1,l*1.5));shake=0.02;zapC(t);
  setCam(LXc+0.4,1.6,3.2-l*0.4,LXc,1.5,-0.1,48);const p=Math.min(100,Math.floor(ease(l*1.2)*99)+1);hud={title:'BATTERY',val:p+'%',sub:p<100?'CHARGING...':'FULLY CHARGED'};});
// 3 fly
shot(4.7,6.1,(t,l)=>{sky3();const z=-10-(t-4.7)*12;sunAt(SX,4,z);flyPose(t,SX,5,z,FF);setCam(SX+2.0,5.7,z+2.0,SX,5,z-0.3,48);speedLines=true;pops.push({txt:'WHOOSH',x:540,y:620,size:120,col:'#fff',rot:-0.08});});
// 4 pigeon race
shot(6.1,8.5,(t,l)=>{sky3();const z=-30-(t-6.1)*12;sunAt(SX,4,z);flyPose(t,SX,5,z,FF);const lag=t<7.2?0:(t-7.2)*3.5;pigeon.position.set(SX-1.3,5.3-Math.max(0,lag-2)*0.3,z+0.2+lag);pigeon.rotation.set(0.3,FF,0);pigeon.scale.setScalar(1.6);pigeon.userData.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*(0.6+0.8*Math.sin(t*30)));
  setCam(SX+2.6,5.6,z-2.4,SX-0.5,5.1,z+0.6,50);speedLines=true;hud=t>7.5?{title:'RACE RESULT',val:'YOU WIN',sub:'PIGEON: EXHAUSTED'}:null;});
// 5 sound barrier
shot(8.5,10.6,(t,l)=>{sky3();scene.background.set('#6fc0ff');const z=-60-(t-8.5)*25;sunAt(SX,8,z);flyPose(t,SX,9,z,FF);const k=Math.max(0,(t-9.6)*1.5);boomRing.position.set(SX,9.4,z+1.2);boomRing.scale.setScalar(0.5+k*4);boomRing.material.opacity=Math.max(0,0.8-k*0.5);
  setCam(SX+3.2,9.6,z+4.2,SX,9.2,z,52);speedLines=true;if(t>9.6){pops.push({txt:'BOOM',x:540,y:640,size:150,col:'#fff',rot:-0.1});shake=0.03;}hud={title:'SPEED',val:'MACH 1',sub:'SOUND BARRIER'};});
// 6 wifi barrier
shot(10.6,12.0,(t,l)=>{sky3();scene.background.set('#5ab0ff');const z=-120-(t-10.6)*25;sunAt(SX,8,z);flyPose(t,SX,10,z,FF);setCam(SX+2.4,10.4,z+3.2,SX,10.1,z,52);speedLines=true;wifiK=Math.min(1,l*2);hud={title:'SPEED',val:'MACH 5G',sub:'WIFI BARRIER'};});
// 7 everyone's texts
shot(12.0,14.2,(t,l)=>{sky3();scene.background.set('#5ab0ff');const z=-160-(t-12)*20;sunAt(SX,8,z);flyPose(t,SX,10,z,FF);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  setCam(SX+1.4,10.6,z+2.0,SX,10.3,z,48);chatMode=1;});
// 8 teacher texting mom
shot(14.2,15.7,(t,l)=>{sky3();scene.background.set('#5ab0ff');chatMode=2;const z=-200;sunAt(SX,8,z);flyPose(t,SX,10,z,FF);setCam(SX+1.4,10.6,z+2.0,SX,10.3,z,48);});
// 9 Tokyo vending machine
shot(15.7,18.5,(t,l)=>{scene.background.set('#1a1030');hemi.intensity=0.7;sunAt(TKX,0,-2);
  if(t<16.9){flyPose(t,TKX+3-(t-15.7)*3.5,3.2-(t-15.7)*1.5,-1-(t-15.7)*1.2,-1.0);setCam(TKX+1.8,2.4,5.6,TKX-0.6,1.8,-2.4,54);pops.push({txt:'TOKYO',x:540,y:620,size:120,col:'#ff3fa4',rot:-0.06});}
  else{pose(guy,t,{idle:false});guy.g.scale.setScalar(0.42);place(guy,TKX-1.68,0.58,-3.0,0.5);guy.P.armL.rotation.set(0,0,2.4);guy.P.armR.rotation.set(0,0,-2.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);setCam(TKX-0.8,1.6,-1.0,TKX-1.65,1.25,-3.0,44);pops.push({txt:'*THUNK*',x:540,y:620,size:110,col:'#fff',rot:-0.08});}});
// 10 robot buys you for $3
shot(18.5,20.2,(t,l)=>{scene.background.set('#1a1030');hemi.intensity=0.7;sunAt(TKX,0,-2);pose(guy,t,{idle:false});guy.g.scale.setScalar(0.42);place(guy,TKX-1.68,0.58,-3.0,0.5);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.6);
  robo.position.set(TKX-0.1,0,-2.5);robo.rotation.y=-2.4;robo.scale.setScalar(0.55);robo.userData.rm.scale.y=0.4;coin.position.copy(wp(vend,0.52,1.4+0.1*Math.sin(t*6),0.6));
  setCam(TKX+1.2,1.7,0.6,TKX-1.0,1.3,-2.7,50);hud={title:'PRICE',val:'$3.00',sub:'SOLD TO: ROBOT'};pops.push({txt:'*CLINK*',x:760,y:700,size:80,col:'#ffd23f',rot:0.1});});
// 11 battery 1%, falling
shot(20.2,22.1,(t,l)=>{sky3();scene.background.set('#ffb27a');sunAt(SX,8,-20);pose(guy,t,{idle:false});place(guy,SX,10-l*6,-20,FF,l*4);guy.P.armL.rotation.set(0,0,2.6);guy.P.armR.rotation.set(0,0,-2.6);guy.P.mouth.scale.set(1.6,1.6,0.6);
  setCam(SX+3.4,9-l*4,-16.5,SX,8-l*5,-20,50);hud={title:'BATTERY',val:'1%',sub:'LOW POWER MODE'};pops.push({txt:'AAAAH',x:540,y:640,size:120,col:'#fff',rot:-0.06});});
// 12 into your bed
shot(22.1,25.0,(t,l)=>{const k=ease((t-22.2)/0.5);pose(guy,t,{idle:false});place(guy,LXc-1.35,0.88+(1-k)*2.2,-1.95,0);guy.g.rotation.set(0,0,-Math.PI/2*k);guy.P.armL.rotation.set(0,0,2.4);guy.P.armR.rotation.set(0,0,-2.4);guy.P.eyes.forEach(o=>o.lid.rotation.x=-0.5);
  setCam(LXc+0.8,2.0,1.8,LXc-0.6,1.0,-1.9,52);if(k>=1){shake=t<23.0?0.04:0;pops.push({txt:'THUD',x:540,y:640,size:130,col:'#fff',rot:-0.08});}});
// 13 mom asks
shot(25.0,28.2,(t,l)=>{plugCable.visible=true;if(t<26.2){pose(mom,t);place(mom,LXc+2.6,0,-2.3,-0.5);pose(guy,t);place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);setCam(LXc+0.6,1.8,3.2,LXc+1.2,1.3,-1.2,52);}
  else{pose(mom,t);place(mom,LXc+2.6,0,-2.3,-0.5);angry(mom);talk={m:mom.P.mouth,a:26.4,b:28.0,base:0.35};const h=wp(mom.P.head);const d=new THREE.Vector3(Math.sin(-0.5),0,Math.cos(-0.5));setCam(h.x+d.x*1.7,h.y+0.15,h.z+d.z*1.7,h.x,h.y+0.15,h.z,42);pops.push({txt:'?!',x:760,y:520,size:120,col:'#ff3b3b',rot:0.12});}});
// 14 follow
shot(28.2,32.0,(t,l)=>{plugCable.visible=true;pose(guy,t);place(guy,LXc,0,-0.1,0.2);guy.P.armL.rotation.set(-0.3,0,2.3);guy.P.armR.rotation.set(0,0,-2.5-0.25*Math.sin(t*8));
  setCam(LXc+0.3,1.6,2.6-l*0.2,LXc,1.5,-0.1,48);follow=l;});
function drawChats(t){if(chatMode===1){const msgs=['u up?','where are u','PIZZA??','send memes','bro','mom said no'];msgs.forEach((m,i)=>{const a=t*0.8+i*1.05;const x=540+Math.cos(a)*330,y=880+Math.sin(a)*420;ctx.save();ctx.font='800 44px M';const w=ctx.measureText(m).width+60;ctx.fillStyle=i%2?'#2fc15a':'#e9e9ef';ctx.beginPath();ctx.roundRect(x-w/2,y-40,w,80,36);ctx.fill();ctx.fillStyle=i%2?'#fff':'#111';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(m,x,y);ctx.restore();});}
  if(chatMode===2){ctx.save();ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fillRect(0,0,W,H);const x=170,y=420,w=740,h=760;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.roundRect(x,y,w,h,40);ctx.fill();ctx.fillStyle='#f2f2f6';ctx.fillRect(x,y+40,w,110);
    ctx.fillStyle='#111';ctx.font='900 48px M';ctx.textAlign='center';ctx.fillText('Mr. Johnson (Teacher)',540,y+110);ctx.textAlign='left';
    const bub=(txt,by,me)=>{ctx.font='800 40px M';const lines=txt.split('\n');const bw=Math.max(...lines.map(s=>ctx.measureText(s).width))+60;const bh=lines.length*52+30;const bx=me?x+w-bw-30:x+30;ctx.fillStyle=me?'#2f7fd8':'#e9e9ef';ctx.beginPath();ctx.roundRect(bx,by,bw,bh,30);ctx.fill();ctx.fillStyle=me?'#fff':'#111';lines.forEach((s,i)=>ctx.fillText(s,bx+30,by+58+i*52));};
    bub('Hi, your son hasn\'t\nbeen to class in\n3 weeks.',y+200,false);if(t>14.9)bub('he WHAT',y+430,true);if(t>15.3)bub('also he can fly??',y+560,false);ctx.restore();}}
function drawWifi(k){if(k<=0)return;ctx.save();ctx.strokeStyle='rgba(255,255,255,'+(0.85*k)+')';ctx.lineCap='round';for(let i=0;i<3;i++){ctx.lineWidth=40;ctx.beginPath();ctx.arc(540,1050,160+i*130,-Math.PI*0.75,-Math.PI*0.25);ctx.stroke();}ctx.fillStyle='rgba(255,255,255,'+k+')';ctx.beginPath();ctx.arc(540,1050,40,0,7);ctx.fill();ctx.restore();}
function POSTDRAW(t){POSTDRAW0(t);drawWifi(wifiK);drawChats(t);}
function RESET(t){RESET0(t);chatMode=0;wifiK=0;boomRing.position.y=-60;robo.scale.setScalar(1);coin.position.y=-60;guy.g.scale.setScalar(1);}
const KEYSET=KEYSET4;const FOLLOW_A=FOLLOW_A4,FOLLOW_C=FOLLOW_C4;
