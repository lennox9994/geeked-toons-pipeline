const {chromium}=require('playwright');const fs=require('fs');
const [,,page,envf,frame,out,l1,l2,l3]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.addInitScript(`window.WORDS=[];window.ENV=${fs.readFileSync(envf)};window.THUMB=(ctx,dt)=>{dt(${JSON.stringify(l1)},540,1330,104,'#ffffff',-0.04);dt(${JSON.stringify(l2)},540,1470,124,'#ffe23a',-0.04);dt(${JSON.stringify(l3)},540,1590,58,'#ffffff',-0.03);};`);
await p.goto('http://localhost:8765/'+page);await p.waitForFunction('window.READY===true');
const d=await p.evaluate(f=>window.renderFrame(f),+frame);fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close();})();
