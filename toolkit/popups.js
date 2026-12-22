/* SAW toolkit: hover/tap popups. Copied unchanged from the hover-popups draft skill
.
   Needs: <div id="tip" hidden></div><div id="hov" role="tooltip" hidden></div> and a global HELPK map.
   Short tip: data-tip="text".  Rich card: data-hk="key" + HELPK[key]={t,d,ex:[],src,a}. */
window.HELPK = window.HELPK || {};
(function(){
  const tip=document.getElementById("tip"), hov=document.getElementById("hov");
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
  let hovT=null, hovFor=null, tipAt=0, lpT=null, lpDone=false, skipFocus=false, pinnedClosed=null, openAtPointer=false;

  function stickyBottom(){
    let b=0;
    for (const s of ["#topnav","#subnav","#filters","header",".brandbar"]){
      const e=document.querySelector(s); if(!e||e.hidden) continue;
      const p=getComputedStyle(e).position;
      if(p!=="sticky"&&p!=="fixed") continue;
      const r=e.getBoundingClientRect();
      if(r.height&&r.top<innerHeight/2&&r.bottom>b) b=r.bottom;
    }
    return b;
  }
  function place(el, r, cur){
    const top0=Math.max(8, stickyBottom()+6), avail=innerHeight-top0-8;
    el.style.maxHeight=avail+"px"; el.style.overflowY="auto";
    const hh=Math.min(el.offsetHeight, avail);
    let x, y;
    if(cur){
      x=Math.min(innerWidth-el.offsetWidth-10, cur.x+14);
      y=cur.y+18+hh>innerHeight ? cur.y-hh-10 : cur.y+18;
      if(y<top0) y=top0;
    } else {
      x=r.left; y=r.bottom+6;
      if(x+el.offsetWidth>innerWidth-8) x=Math.max(8, innerWidth-el.offsetWidth-8);
      if(y+hh>innerHeight-8){ const up=r.top-hh-6; y=up>=top0?up:Math.max(top0, innerHeight-8-hh); }
      if(y<top0) y=top0;
    }
    el.style.left=x+"px"; el.style.top=y+"px";
  }
  function showTip(t, ev){
    tip.textContent=t.dataset.tip; tip.hidden=false;
    place(tip, t.getBoundingClientRect(), ev ? {x:ev.clientX, y:ev.clientY} : null);
  }
  function hideTip(){ tip.hidden=true; }
  function showHov(el){
    const k=el.dataset.hk, h=HELPK[k]; if(!h) return;
    hov.innerHTML=`<h4>${esc(h.t||k)}</h4>${h.d?`<div>${h.d}</div>`:""}${(h.ex||[]).map(x=>`<div class="ex">${esc(x)}</div>`).join("")}${h.src||h.a?`<div class="src">${esc(h.src||"")}${h.a?` · <a href="#${esc(h.a)}">More in Glossary</a>`:""}</div>`:""}`;
    hov.hidden=false; hovFor=el; el.setAttribute("aria-expanded","true");
    pinnedClosed=null;
    place(hov, el.getBoundingClientRect());
  }
  function hideHov(){
    clearTimeout(hovT);
    if(hovFor) hovFor.setAttribute("aria-expanded","false");
    hov.hidden=true; hovFor=null;
  }

  document.addEventListener("mousemove", e=>{
    const t=e.target.closest && e.target.closest("[data-tip]");
    if(!t){ hideTip(); return; }
    showTip(t, e);
  });
  document.addEventListener("mouseover", e=>{
    const el=e.target.closest && e.target.closest("[data-hk]");
    if(el){
      if(el===pinnedClosed) return;
      clearTimeout(hovT); hovT=setTimeout(()=>showHov(el), 220);
    } else if(!e.target.closest("#hov")){
      if(!e.target.closest("[data-hk],[data-tip]")) pinnedClosed=null;
      clearTimeout(hovT); hovT=setTimeout(hideHov, 250);
    }
  });
  document.addEventListener("focusin", e=>{
    if(skipFocus){ skipFocus=false; return; }
    const el=e.target.closest && e.target.closest("[data-hk],[data-tip]");
    if(el && el.dataset.hk) showHov(el);
    else if(el && el.dataset.tip) showTip(el);
    else if(!e.target.closest("#hov")) hideHov();
  });
  document.addEventListener("pointerdown", e=>{
    const el=e.target.closest && e.target.closest("[data-hk]");
    openAtPointer=!!(el && hovFor===el && !hov.hidden);
  }, true);
  document.addEventListener("click", e=>{
    if(e.target.closest("#hov a")){ hideHov(); return; }
    if(e.target.closest("#hov")) return;
    if(e.target.closest("th[data-sort]") && !lpDone) return;
    const el=e.target.closest("[data-hk],[data-tip]");
    if(el && el.dataset.hk){
      if(openAtPointer){ hideHov(); pinnedClosed=el; return; }
      showHov(el); return;
    }
    if(el && el.dataset.tip){
      if(!tip.hidden && tip.textContent===el.dataset.tip && Date.now()-tipAt>600) hideTip();
      else { tipAt=Date.now(); showTip(el); }
      return;
    }
    hideHov(); hideTip();
  });
  document.addEventListener("keydown", e=>{
    if(e.key==="Escape" && (!hov.hidden || !tip.hidden)){
      const f=hovFor; hideHov(); hideTip();
      if(f){ skipFocus=true; f.focus(); }
      e.preventDefault();
    }
  });
  document.addEventListener("touchstart", e=>{
    const s=e.target.closest && e.target.closest("th .thd");
    lpDone=false; clearTimeout(lpT);
    if(s) lpT=setTimeout(()=>{ lpDone=true; showHov(s); }, 500);
  }, {passive:true});
  document.addEventListener("touchend", ()=>clearTimeout(lpT), {passive:true});
  document.addEventListener("touchmove", ()=>clearTimeout(lpT), {passive:true});
  document.addEventListener("click", e=>{
    if(e.target.closest("th[data-sort]") && lpDone){ lpDone=false; e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
