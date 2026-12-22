/* SAW toolkit (optional, Level 3 "self-saving"): the page writes out a new copy of itself with the current state inside.
   State lives in <script type="application/json" id="saw-state">{"format":"saw:<app>","version":1,"data":{}} (closing script tag)
   (inert JSON, never a JS literal). On load it is validated; a bad or newer block falls back to empty state with a banner.
   Approach after the SFWA spec's Level 3 (iamsingle.app/docs). */
(function(){
  const el=()=>document.getElementById("saw-state");
  function load(format,maxVersion){
    try{const o=JSON.parse(el().textContent||"{}");
      if(o.format!==format||(o.version||0)>maxVersion||typeof o.data!=="object")throw new Error("mismatch");return o.data}
    catch(e){const warn=()=>{const b=document.createElement("div");b.className="banner warn";
      b.textContent="Saved data in this file could not be read, so the page started empty. Your earlier copies are unchanged.";
      (document.querySelector("main")||document.body).prepend(b)};
      if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",warn);else warn();return {}}
  }
  async function saveCopy(format,version,data,baseName){
    el().textContent=JSON.stringify({format,version,saved:new Date().toISOString(),data}).replace(/</g,"\\u003c");
    const html="<!DOCTYPE html>\n"+document.documentElement.outerHTML;
    const stamp=new Date().toLocaleString("sv-SE").slice(0,16).replace(/[ :]/g,"-");
    const name=(baseName||"saved")+"-"+stamp+".html";          /* versioned file name; never overwrites silently */
    if("showSaveFilePicker" in window){try{const h=await showSaveFilePicker({suggestedName:name,types:[{description:"HTML",accept:{"text/html":[".html"]}}]});
      const w=await h.createWritable();await w.write(html);await w.close();return}catch(e){if(e.name==="AbortError")return}}
    SAW.download(name,html,"text/html");
  }
  window.SAW=Object.assign(window.SAW||{},{loadState:load,saveCopy});
})();
