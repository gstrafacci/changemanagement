const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [html,out]=process.argv.slice(2);fs.mkdirSync(out+'/frames',{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+html);await p.waitForTimeout(500);
await p.addStyleTag({content:'body{display:block!important}#palco{width:1080px!important;height:1920px!important;position:fixed!important;left:0;top:0}#capa,.barra{display:none!important}'});
const wav=await p.evaluate(()=>window.__anim.audioOffline());fs.writeFileSync(out+'/audio.wav',Buffer.from(wav,'base64'));console.log('audio ok');
const el=await p.$('#palco');const N=720;const t0=Date.now();
for(let q=0;q<=N;q++){await p.evaluate(q=>window.__anim.desenha(Math.min(q/12,window.__anim.DUR),q),q);await el.screenshot({path:`${out}/frames/${String(q).padStart(4,'0')}.png`});if(q%60===0)console.log(q,((Date.now()-t0)/1000).toFixed(0)+'s');}
console.log('errors',errs);await b.close();})();
