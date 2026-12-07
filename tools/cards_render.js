// Usage: from a work folder that has html/*.html (made by a cards_layouts script): node cards_render.js -> png/*.png at 1080x1080
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:1});
fs.mkdirSync('png',{recursive:true});
for(const f of fs.readdirSync('html').sort()){await p.goto('file://'+process.cwd()+'/html/'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
await p.screenshot({path:'png/'+f.replace('.html','.png')});}
await b.close();})();
