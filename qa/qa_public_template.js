const {chromium,devices}=require('playwright-core');
 const _cfg=(()=>{try{return JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'config.json'),'utf8'))}catch(e){return {}}})();
 const _esc=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const _acct=_esc(_cfg.account_name_check||'<account>');
 const _priv=[...(_cfg.private_terms||[]).map(_esc),_acct].join('|');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const fs=require('fs'),os=require('os'),path=require('path');
 const src=require('path').join(__dirname,'..','templates','template.html');
 const out=require('path').join(__dirname,'out')+'/';require('fs').mkdirSync(out,{recursive:true});
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'saw-public-'));
 fs.copyFileSync(src,path.join(dir,'template.html'));
 const url='file://'+dir+'/template.html';
 const res={};
 for(const [name,opt] of [['desktop',{viewport:{width:1366,height:768}}],['iphone',devices['iPhone 13']]]){
  const ctx=await b.newContext({...opt,offline:true});const p=await ctx.newPage();
  const errs=[],net=[];
  p.on('pageerror',e=>errs.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('request',r=>{const u=r.url();if(!u.startsWith('data:')&&u.split('#')[0]!==url)net.push(u)});
  await p.goto(url);await p.waitForTimeout(500);
  await p.screenshot({path:out+name+'.png',fullPage:true});
  const fsMetrics=await p.evaluate(()=>({
    body:getComputedStyle(document.body).fontSize,
    td:getComputedStyle(document.querySelector('td')).fontSize,
    fontFamily:getComputedStyle(document.body).fontFamily,
    hscroll:document.documentElement.scrollWidth>innerWidth,
    title:document.title,
    hasPrivate:new RegExp('+JSON.stringify(_priv)+','i').test(document.documentElement.innerHTML)
  }));
  const el=p.locator('[data-hk="status"]').first();
  if(name==='desktop'){await el.hover();await p.waitForTimeout(400)}else{await el.tap();await p.waitForTimeout(300)}
  const hov=await p.evaluate(()=>{const h=document.getElementById('hov');const r=h.getBoundingClientRect();return{shown:!h.hidden,inView:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,text:h.innerText.slice(0,60)}});
  await p.screenshot({path:out+name+'-popup.png'});
  await p.keyboard.press('Escape');
  await p.locator('th[data-sort].n').click();
  const first=await p.evaluate(()=>document.querySelector('#t1 tbody tr td.n').innerText);
  await p.goto(url+'#g-example');await p.waitForTimeout(200);
  const helpShown=await p.evaluate(()=>!document.getElementById('help').hidden&&document.getElementById('hxIndex').children.length);
  res[name]={errs,net,fs:fsMetrics,hov,sortFirst:first,helpIndexItems:helpShown};
  if(name==='desktop'){await p.goto(url);await p.emulateMedia({media:'print'});await p.pdf({path:out+'print.pdf',format:'Letter'});}
  await ctx.close();
 }
 console.log(JSON.stringify(res,null,1));
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
