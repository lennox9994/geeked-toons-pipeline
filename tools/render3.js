const {chromium}=require('playwright');const fs=require('fs');
const [,,from,to,outdir]=process.argv;
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.addInitScript(`window.WORDS=${fs.readFileSync(process.env.WF||'words.json')};window.ENV=${fs.readFileSync(process.env.EF||'env.json')};window.PV='${process.env.PV||'a'}';`);
 await p.goto('http://localhost:8765/'+(process.env.PG||'index.html'));await p.waitForFunction('window.READY===true',null,{timeout:60000});
 fs.mkdirSync(outdir,{recursive:true});
 for(let f=+from;f<+to;f++){const d=await p.evaluate(f=>window.renderFrame(f),f);
   fs.writeFileSync(`${outdir}/f${String(f).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
 await b.close();})();
