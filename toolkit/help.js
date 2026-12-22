/* SAW toolkit: builds the Help A–Z index from every [id] heading/term inside #help, plus HELPK entries; live search filter. */
(function(){
  function build(){
    const idx=document.getElementById("hxIndex");if(!idx)return;
    const items=[];
    document.querySelectorAll("#help h3, #help dt[id]").forEach(h=>{const id=h.id||h.closest("[id]").id;items.push({l:h.textContent.trim(),id})});
    Object.entries(window.HELPK||{}).forEach(([k,v])=>{if(v&&v.t&&v.a)items.push({l:v.t,id:v.a})});
    const seen=new Set();const list=items.filter(i=>{const k=i.l.toLowerCase()+"|"+i.id;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>a.l.localeCompare(b.l));
    idx.innerHTML=list.map(i=>`<a href="#${i.id}">${i.l.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</a>`).join("");
    const s=document.getElementById("hxSearch");
    if(s)s.addEventListener("input",()=>{const q=s.value.toLowerCase();idx.querySelectorAll("a").forEach(a=>a.hidden=q&&!a.textContent.toLowerCase().includes(q))});
  }
  document.addEventListener("DOMContentLoaded",build);
})();
