import sys
out=sys.argv[1];parts=sys.argv[2:]
L=open('part_rest.js').read().split('\n')
lib='\n'.join(L[0:137]); helpers='\n'.join(L[186:216]); over='\n'.join(L[402:441])
ins=r"""  if(o.hairStyle==='bun'){mesh(sph(0.16),hair,[0,0.3,-0.16],head);}
  if(o.tie){mesh(rbox(0.09,0.32,0.03,0.02),mat(o.tie),[0,1.12,0.2],g);}
  if(o.shades){[-0.125,0.125].forEach(x=>mesh(rbox(0.2,0.12,0.03,0.04),mat('#0b0b0b',{r:0.15}),[x,0.06,0.35],head));mesh(new THREE.BoxGeometry(0.08,0.02,0.02),mat('#0b0b0b'),[0,0.08,0.35],head);}
  // crowns"""
lib=lib.replace("  // crowns",ins,1)
helpers=helpers.replace("function hidePeople(){people.forEach","function hidePeople(){allP.forEach")
over=over.replace("KEY.has","KEYSET.has").replace("t>58.15","t>FOLLOW_C+0.15").replace("(t-57.2)/0.8","(t-FOLLOW_A)/(FOLLOW_C-FOLLOW_A)").replace("(t>58.0&&t<58.25)","(t>FOLLOW_C&&t<FOLLOW_C+0.25)")
over=over.replace("function drawHud(h){ctx.save();ctx.font='900 104px M';const vw=ctx.measureText(h.val).width;","function drawHud(h){ctx.save();let vs=104;ctx.font='900 104px M';let vw=ctx.measureText(h.val).width;if(vw>820){vs=Math.floor(104*820/vw);vw=820;}")
over=over.replace("ctx.fillStyle='#fff';ctx.font='900 104px M';ctx.fillText(h.val,W/2,y+135);","ctx.fillStyle='#fff';ctx.font='900 '+vs+'px M';ctx.fillText(h.val,W/2,y+135);")
over=over.replace("ctx.translate(W/2,1180)","ctx.translate(W/2,CAPY)").replace("x=(W-w)/2,y=300;","x=(W-w)/2,y=HUDY;")
assert "CAPY" in over and "HUDY" in over
assert "vs+'px" in over and "KEYSET" in over
story='\n'.join(open(p).read() for p in parts)
rf=r"""
let flashTint=null;
let CAPY=1180,HUDY=300;window.EXTRA_FACES=window.EXTRA_FACES||[];
function faceCircles(){const out=[];const v=new THREE.Vector3(),u=new THREE.Vector3(),q=new THREE.Vector3();cam.updateMatrixWorld();
  const right=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0);
  const add=(o,r)=>{if(!o)return;let vis=true;o.traverseAncestors(a=>{if(a.visible===false)vis=false;});if(!vis||o.visible===false)return;o.getWorldPosition(v);if(v.y<-20)return;
    o.getWorldScale(q);const wr=r*q.x;u.copy(v).sub(cam.position);if(u.dot(new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion))<0.05)return;
    const c=v.clone().project(cam);const e=v.clone().addScaledVector(right,wr).project(cam);const cx=(c.x+1)/2*W,cy=(1-c.y)/2*H,rr=Math.abs(e.x-c.x)/2*W;
    if(cx+rr<0||cx-rr>W||cy+rr<0||cy-rr>H)return;out.push({x:cx,y:cy,r:rr*1.1});};
  allP.forEach(p=>add(p.P.head,0.4));window.EXTRA_FACES.forEach(f=>add(f.o,f.r));return out;}
function ovl(rc,fs){let a=0;fs.forEach(f=>{const dx=Math.max(rc.x0-f.x,0,f.x-rc.x1),dy=Math.max(rc.y0-f.y,0,f.y-rc.y1);const d=Math.hypot(dx,dy);if(d<f.r)a+=(f.r-d)*Math.min(f.r*2,rc.x1-rc.x0);});return a;}
function pick(cands,mk,fs,extra=[]){let best=null,bs=1e18;for(const c of cands){const rc=mk(c);let sc=ovl(rc,fs);extra.forEach(e=>{if(rc.x0<e.x1&&rc.x1>e.x0&&rc.y0<e.y1&&rc.y1>e.y0)sc+=1e6;});if(sc===0)return c;if(sc<bs){bs=sc;best=c;}}return best;}
function layoutOverlays(t){const fs=faceCircles();const taken=[];
  if(hud){HUDY=pick([300,140,1330],y=>({x0:200,x1:880,y0:y,y1:y+250}),fs);taken.push({x0:200,x1:880,y0:HUDY,y1:HUDY+250});}
  pops.forEach(p=>{const n=p.txt.split('\n').length;const hh=n*p.size*1.1+(p.bubble?200:p.size*0.4);const ww=Math.min(1000,p.txt.split('\n').reduce((m,s)=>Math.max(m,s.length),0)*p.size*0.62+(p.bubble?100:0));
    const mk=y=>({x0:p.x-ww/2,x1:p.x+ww/2,y0:y-hh/2,y1:y+hh/2});const ys=[p.y,520,700,1420,1250,900,380,1580];const ny=pick(ys,mk,fs,taken);p.y=ny;taken.push(mk(ny));});
  let w=null;for(const x of WORDS){if(t>=x[1]-0.02)w=x;else break;}
  const cw=w?Math.min(940,w[0].length*76):400;CAPY=pick([1180,1420,960,760,1560,560],y=>({x0:540-cw/2,x1:540+cw/2,y0:y-75,y1:y+75}),fs,taken);
  window.LASTFACES=fs;}

window.renderFrame=function(f){
  const t=f/FPS;pops=[];hud=null;talk=null;shake=0;speedLines=false;follow=null;flashTint=null;
  scene.background.set('#f3dfb8');hemi.color.set('#fff8ee');hemi.groundColor.set('#b08a6a');hemi.intensity=0.85;sun.color.set('#fff1dc');sun.intensity=2.1;fill.intensity=0.45;scene.environmentIntensity=0.3;sunAt(0,0,0);
  hidePeople();allP.forEach(p=>{p.g.scale.setScalar(1);p.P.mouth.scale.set(1.1,0.35,0.4);});
  resetTears();hideCars();booms.forEach(b=>b.position.y=-50);fridgeAt(0.55,0,-0.6,0,1,0);doorOpen(0);straps.visible=false;book.visible=false;glass.visible=false;fFace.visible=false;blanket.visible=false;
  RESET(t);
  const sh=S.find(s=>t>=s.a&&t<s.b)||S[S.length-1];
  const l=Math.min(1,(t-sh.a)/(sh.b-sh.a));
  sh.fn(t,l);
  if(talk){const on=t>talk.a&&t<talk.b;const v=on?Math.min(1,env(t)*9):0;talk.m.scale.y=talk.base+v*0.9;}
  const since=t-sh.a;if(since<0.12)cam.position.x+=(0.12-since)*0.15;
  if(shake){cam.position.x+=Math.sin(t*90)*shake;cam.position.y+=Math.cos(t*77)*shake;}
  renderer.render(scene,cam);
  ctx.drawImage(renderer.domElement,0,0,W,H);
  if(flashTint){ctx.fillStyle=flashTint;ctx.fillRect(0,0,W,H);}
  if(speedLines){ctx.save();ctx.strokeStyle='rgba(255,255,255,0.7)';ctx.lineCap='round';for(let i=0;i<14;i++){const y=(i*137+((t*2400)%1920))%1920;const x=(i*311)%1080;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+260,y);ctx.stroke();}ctx.restore();}
  if(typeof POSTDRAW==='function')POSTDRAW(t);
  layoutOverlays(t);
  if(hud)drawHud(hud);
  pops.forEach(p=>drawText(p.txt,p.x,p.y,p.size,p.col,p.rot,p.alpha??1,p.bubble));
  if(follow!==null)drawFollow(follow,t);
  caption(t);if(window.THUMB){window.THUMB(ctx,drawText);return out.toDataURL('image/jpeg',0.93);}
  return out.toDataURL('image/jpeg',0.9);
};
document.fonts.load('900 50px M').then(()=>document.fonts.load('800 50px M')).then(()=>{window.READY=true;});
</script></body></html>
"""
open(out,'w').write(open('part_assets.html').read()+lib+"\n"+helpers+"\n"+story+"\n"+over+"\n"+rf)
