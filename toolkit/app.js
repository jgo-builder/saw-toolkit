/* SAW toolkit: app shell. Section switching from the top nav, back-to-top button, local-time stamps, PRINT CURRENT VIEW.
   Sections: <section id="x" data-t="Title">; nav links: <a href="#x">.  One view at a time. */
(function(){
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const ct=d=>new Intl.DateTimeFormat("en-US",{month:"numeric",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"}).format(d);
  function show(id){
    const secs=$$("main > section[data-t]");if(!secs.length)return;
    const target=secs.find(s=>s.id===id)||secs[0];
    secs.forEach(s=>s.hidden=s!==target);
    $$("#topnav a[href^='#']").forEach(a=>a.classList.toggle("cur",a.getAttribute("href")==="#"+target.id));
    document.title=(target.dataset.t?target.dataset.t+" · ":"")+(document.body.dataset.app||document.title.split(" · ").pop());
  }
  function route(){
    const h=decodeURIComponent(location.hash.slice(1));if(!h){show("");return}
    const el=document.getElementById(h);if(!el)return;
    const sec=el.closest("main > section[data-t]");show(sec?sec.id:h);
    if(sec&&el!==sec)setTimeout(()=>el.scrollIntoView({block:"start"}),0); else window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",route);
  document.addEventListener("DOMContentLoaded",()=>{
    route();
    $$("[data-ct-now]").forEach(e=>e.textContent=ct(new Date()));
    const b=document.createElement("button");b.id="toTop";b.type="button";b.className="noprint";b.title="Back to the top";b.setAttribute("aria-label","Back to the top of this page");b.textContent="↑";b.hidden=true;
    b.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});document.body.appendChild(b);
    window.addEventListener("scroll",()=>{b.hidden=window.scrollY<400},{passive:true});
    $$("[data-print]").forEach(x=>x.addEventListener("click",()=>window.print()));
  });
  window.SAW=Object.assign(window.SAW||{},{show,ct});
})();
