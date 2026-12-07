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
assert "vs+'px" in over and "KEYSET" in over
story='\n'.join(open(p).read() for p in parts)
rf=r"""
let flashTint=null;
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
