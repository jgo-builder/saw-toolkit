/* SAW toolkit (optional, Standard+ tiers): small offline data helpers.
   - SAW.prefs: per-browser settings in localStorage (filters, last view). Never store private or sensitive data here.
   - SAW.download / exportJSON / importJSON / exportCSV: hand files to and from the user. No network.
   - SAW.folder: File System Access data folder (Edge/Chrome), handle remembered in IndexedDB. Pattern from
     Edge asks for one click to re-grant each session. */
(function(){
  const KEY=(document.body&&document.body.dataset.app||"saw").replace(/\W+/g,"-")+":prefs";
  const prefs={get(k,d){try{const o=JSON.parse(localStorage.getItem(KEY)||"{}");return k in o?o[k]:d}catch(e){return d}},
    set(k,v){try{const o=JSON.parse(localStorage.getItem(KEY)||"{}");o[k]=v;localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}};
  function download(name,text,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:type||"application/octet-stream"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
  const csvCell=v=>{v=v==null?"":String(v);return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  function exportCSV(name,rows,cols){cols=cols||Object.keys(rows[0]||{});download(name,"\ufeff"+[cols.map(csvCell).join(",")].concat(rows.map(r=>cols.map(c=>csvCell(r[c])).join(","))).join("\r\n"),"text/csv")}
  function tableToCSV(table,name){const rows=[...table.rows].map(r=>[...r.cells].map(c=>csvCell(c.innerText.trim())).join(","));download(name||"table.csv","\ufeff"+rows.join("\r\n"),"text/csv")}
  const exportJSON=(name,obj)=>download(name,JSON.stringify(obj,null,2),"application/json");
  function importJSON(){return new Promise((res,rej)=>{const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=()=>{const f=i.files[0];if(!f)return rej(new Error("No file"));f.text().then(t=>res(JSON.parse(t))).catch(rej)};i.click()})}
  const idb=(mode,fn)=>new Promise((res,rej)=>{const r=indexedDB.open("saw-handles",1);r.onupgradeneeded=()=>r.result.createObjectStore("h");r.onsuccess=()=>{const tx=r.result.transaction("h",mode);const q=fn(tx.objectStore("h"));tx.oncomplete=()=>res(q&&q.result);tx.onerror=()=>rej(tx.error)};r.onerror=()=>rej(r.error)});
  const folder={
    supported:()=>"showDirectoryPicker" in window,
    async pick(){const h=await window.showDirectoryPicker({mode:"readwrite"});await idb("readwrite",s=>s.put(h,KEY));return h},
    async reconnect(){const h=await idb("readonly",s=>s.get(KEY));if(!h)return null;if(await h.queryPermission({mode:"readwrite"})==="granted"||await h.requestPermission({mode:"readwrite"})==="granted")return h;return null},
    async read(h,name){try{return await (await (await h.getFileHandle(name)).getFile()).text()}catch(e){return null}},
    async write(h,name,text){const old=await folder.read(h,name);if(old!=null){const b=await h.getDirectoryHandle("backups",{create:true});const st=new Date().toISOString().replace(/[:.]/g,"-");const w0=await (await b.getFileHandle(name+"."+st+".bak",{create:true})).createWritable();await w0.write(old);await w0.close()}
      const w=await (await h.getFileHandle(name,{create:true})).createWritable();await w.write(text);await w.close()}   /* backs up before overwrite */
  };
  /* Level 2 (portable): one documented, versioned JSON file holds the complete user state.
     Envelope: {format:"saw:<app>", version:<int>, exported:<ISO time>, exportedCT:<text>, data:{...}}.
     Document the data fields in the page's Help > About & data format section. */
  const FORMAT="saw:"+KEY.replace(/:prefs$/,"");
  function exportState(data,version){const now=new Date();exportJSON(FORMAT.replace(/^saw:/,"")+"-data-"+now.toISOString().slice(0,10)+".json",
    {format:FORMAT,version:version||1,exported:now.toISOString(),exportedCT:(window.SAW&&SAW.ct?SAW.ct(now):""),data})}
  async function importState(maxVersion,migrate){const o=await importJSON();
    if(!o||o.format!==FORMAT)throw new Error("This file is not a "+FORMAT+" export.");
    if((o.version||1)>(maxVersion||1))throw new Error("This export is from a newer version ("+o.version+"). Update the page first.");
    return migrate?migrate(o.data,o.version||1):o.data}
  window.SAW=Object.assign(window.SAW||{},{prefs,download,exportCSV,tableToCSV,exportJSON,importJSON,exportState,importState,folder});
})();
