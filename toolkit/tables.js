/* SAW toolkit: click-to-sort tables. Header markup: <th data-sort><span class="thd" data-hk="col:x" tabindex="0">Label</span></th>
   Works with popups.js (long-press on a header opens its definition instead of sorting). Numbers ignore $ , % signs. */
(function(){
  const num=s=>{const t=String(s).replace(/[$,%\s]/g,"");return t!==""&&!isNaN(t)?parseFloat(t):null};
  function sortBy(th){
    const table=th.closest("table"),i=[...th.parentNode.children].indexOf(th),dir=th.dataset.dir==="asc"?"desc":"asc";
    th.parentNode.querySelectorAll("th").forEach(h=>{if(h!==th)delete h.dataset.dir});th.dataset.dir=dir;
    th.setAttribute("aria-sort",dir==="asc"?"ascending":"descending");
    const m=dir==="asc"?1:-1,body=table.tBodies[0];
    [...body.rows].filter(r=>!r.classList.contains("tot")).sort((a,b)=>{
      const x=a.cells[i]?a.cells[i].innerText:"",y=b.cells[i]?b.cells[i].innerText:"",nx=num(x),ny=num(y);
      return (nx!==null&&ny!==null?nx-ny:x.localeCompare(y,undefined,{numeric:true}))*m;
    }).forEach(r=>body.insertBefore(r,body.querySelector("tr.tot")));
  }
  document.addEventListener("click",e=>{const th=e.target.closest&&e.target.closest("th[data-sort]");if(th&&!e.defaultPrevented)sortBy(th)});
  document.addEventListener("keydown",e=>{const th=e.target.closest&&e.target.closest("th[data-sort]");if(th&&(e.key==="Enter"||e.key===" ")){e.preventDefault();sortBy(th)}});
  window.SAW=Object.assign(window.SAW||{},{sortBy});
})();
