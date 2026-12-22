const {chromium,devices}=require('playwright-core');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const fs=require('fs'),os=require('os'),path=require('path');const out=path.join(__dirname,'out')+'/';fs.mkdirSync(out,{recursive:true});const dir=fs.mkdtempSync(path.join(os.tmpdir(),'saw-empty-'));fs.copyFileSync(path.join(__dirname,'..','toolkit','template.html'),path.join(dir,'template.html'));const url='file://'+dir+'/template.html'; /* SFWA L1: copy alone into an empty folder */
 const res={};
 for(const [name,opt] of [['desktop',{viewport:{width:1366,height:768}}],['iphone',devices['iPhone 13']]]){
  const ctx=await b.newContext({...opt,offline:true});const p=await ctx.newPage();
  const errs=[],net=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('request',r=>{const u=r.url();if(!u.startsWith('data:')&&u.split('#')[0]!==url)net.push(u)}); /* zero requests besides the document */
  await p.goto(url);await p.waitForTimeout(500);
  await p.screenshot({path:out+name+'.png',fullPage:true});
  const fs=await p.evaluate(()=>({body:getComputedStyle(document.body).fontSize,td:getComputedStyle(document.querySelector('td')).fontSize,font:getComputedStyle(document.body).fontFamily,hscroll:document.documentElement.scrollWidth>innerWidth}));
  // popup: hover/tap a header def near right edge
  const el=p.locator('[data-hk="carc"]').first();
  if(name==='desktop'){await el.hover();await p.waitForTimeout(400)}else{await el.tap();await p.waitForTimeout(300)}
  const hov=await p.evaluate(()=>{const h=document.getElementById('hov');const r=h.getBoundingClientRect();return{shown:!h.hidden,inView:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,text:h.innerText.slice(0,40)}});
  await p.screenshot({path:out+name+'-popup.png'});
  // sort
  await p.keyboard.press('Escape');
  await p.locator('th[data-sort].n').click();const first=await p.evaluate(()=>document.querySelector('#t1 tbody tr td.n').innerText);
  // help nav
  await p.goto(url+'#g-example');await p.waitForTimeout(200);const helpShown=await p.evaluate(()=>!document.getElementById('help').hidden&&document.getElementById('hxIndex').children.length);
  res[name]={errs,net,fs,hov,sortFirst:first,helpIndexItems:helpShown};
  if(name==='desktop'){await p.goto(url);await p.emulateMedia({media:'print'});await p.pdf({path:out+'print.pdf',format:'Letter'});}
  await ctx.close();
 }
 // L3: corrupt embedded state -> page starts empty with a banner, no white screen
 const l3=fs.readFileSync(process.env.SAW_L3||path.join(__dirname,'..','toolkit','template-level3.html'),'utf8').replace('id="saw-state">{}','id="saw-state">{corrupt');fs.writeFileSync(path.join(dir,'l3.html'),l3);
 {const ctx=await b.newContext({offline:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+dir+'/l3.html');await p.evaluate(()=>SAW.loadState('saw:x',1));await p.waitForTimeout(200);res.level3_corrupt={errs,banner:await p.isVisible('.banner.warn'),kpiVisible:await p.isVisible('.kpi'),state:await p.evaluate(()=>JSON.stringify(SAW.loadState('saw:x',1)))};await ctx.close()}
 console.log(JSON.stringify(res,null,1));await b.close();
})();
