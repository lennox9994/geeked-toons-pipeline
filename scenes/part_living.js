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

