/* Billing-Code Change Briefing (Quick tier) */
var GL=[["Add","A new code. There was no code for this item before.","add"],["Change","A new code or unit replaces an old one for the same item.","chg"],["Discontinue","The code ends on the effective date. Use the replacement if one is listed.","dis"],["BU","Billing unit: how much of the item one code line covers.","bu"],["EFF","Effective date: the first day the new code applies. Jan 1, 2027 here.","eff"],["XW","Crosswalk: the old code that maps to the new one.","xw"],["SMP code","The code pattern used here: SMP plus four digits.","smp"]];
var ROWS=[
 ["Change","Supply kit, small","SMP-4107","1 kit","SMP-3107","1 kit","Code renumbered","Same item, new number; update the order screen."],
 ["Change","Dressing pack, large","SMP-4112","per 5 packs","SMP-3112","per pack","Unit changed","Bill in fives; round partial packs up."],
 ["Add","Home visit, first hour","SMP-5201","per hour","","","New service","Use for the first hour only."],
 ["Add","Home visit, each added 30 min","SMP-5202","per 30 min","","","New service","Bill with SMP-5201, not alone."],
 ["Discontinue","Test strip box (25)","","","SMP-2230","1 box","Replaced by a larger box","Use SMP-4230 from Jan 1."],
 ["Add","Test strip box (50)","SMP-4230","1 box","","","Replaces the 25-count box","XW from SMP-2230."],
 ["Change","Telehealth check-in","SMP-5110","per 15 min","SMP-5110","per 10 min","Unit changed","Same code, longer unit."],
 ["Discontinue","Paper consent packet","","","SMP-1904","1 packet","Moved to e-consent","No replacement; stop billing."],
 ["Change","Sterile tray, standard","SMP-4310","1 tray","SMP-3310","1 tray","Code renumbered","Old code rejected after Jan 31."],
 ["Add","Group class, 60 min","SMP-5305","per session","","","New service","Up to 8 people per session."],
 ["Discontinue","Fax delivery fee","","","SMP-0917","1 fax","Service retired","Remove from the fee list."],
 ["Change","Equipment loan, weekly","SMP-4502","per week","SMP-3502","per day","Unit changed","Seven days per unit; prorate the last week."]];
var HELPK={type:{t:"Type",d:"Add, Change or Discontinue. Tap a summary chip to filter by type.",a:"g-add"},item:{t:"Item",d:"The supply or service.",a:"h-what"},newc:{t:"New code",d:"The code to use from the effective date (SMP pattern).",a:"g-smp"},newu:{t:"New units",d:"How much one billing line covers after the change.",a:"g-bu"},oldc:{t:"Old code",d:"The code being replaced or ended. Blank for adds.",a:"g-xw"},oldu:{t:"Old units",d:"Billing unit before the change.",a:"g-bu"},why:{t:"Why it is here",d:"The reason this row is on the list.",a:"h-how"},notes:{t:"Notes",d:"What to do differently.",a:"h-how"}};
GL.forEach(function(g){HELPK["gl-"+g[2]]={t:g[0],d:g[1],a:"g-"+g[2]}});
ROWS.forEach(function(r){[[r[2],r[3],"new"],[r[4],r[5],"old"]].forEach(function(c){if(c[0]&&!HELPK["c-"+c[0]])HELPK["c-"+c[0]]={t:c[0],d:r[1]+", "+c[1]+". "+(c[2]==="new"?"Use from Jan 1, 2027.":"Ends or is replaced Jan 1, 2027."),ex:[r[6]],a:"g-smp"}})});
(function(){
var S,$,$$,esc,F={ty:"All",q:""};
var CK=["Update the order screen for 4 new code numbers","Update the price list for 3 unit changes","Remove 3 discontinued codes from the fee list","Tell the front desk about the two home-visit codes","Recheck open orders on Jan 2"];
function th(k,t,sort,cls){var c=((cls||"")+(k?" thd":"")).trim();return'<th'+(sort?' data-sort="'+sort+'"':"")+(c?' class="'+c+'"':"")+(k?' tabindex=0 data-hk="'+k+'"':"")+">"+esc(t)+"</th>"}
function hl(s){s=esc(s);if(!F.q)return s;var q=esc(F.q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return s.replace(new RegExp("("+q+")","ig"),"<mark class=hit>$1</mark>")}
function code(c){return c?'<code class="cd tip-term" tabindex=0 data-hk="c-'+c+'">'+hl(c)+"</code>":'<span class=muted>—</span>'}
function unit(u){return u?hl(u):'<span class=muted>—</span>'}
function cnt(t){return ROWS.filter(function(r){return r[0]===t}).length}
function match(r){var q=F.q.toLowerCase();return(F.ty==="All"||r[0]===F.ty)&&(!q||r.join(" ").toLowerCase().indexOf(q)>=0)}
function rTable(){var l=ROWS.filter(match);$("#fCount").textContent="Showing "+l.length+" of "+ROWS.length;
 $("#tC").innerHTML="<thead><tr>"+th("type","Type","t")+th("item","Item","t")+th("newc","New code","t")+th("newu","New units","t")+th("oldc","Old code","t")+th("oldu","Old units","t")+th("why","Why it is here","t")+th("notes","Notes","t")+"</tr></thead><tbody>"+(l.length?l.map(function(r){return"<tr><td><span class='ty "+r[0]+" tip-term' tabindex=0 data-hk='gl-"+{Add:"add",Change:"chg",Discontinue:"dis"}[r[0]]+"'>"+r[0]+"</span></td><td><b>"+hl(r[1])+"</b></td><td>"+code(r[2])+"</td><td>"+unit(r[3])+"</td><td class=old>"+code(r[4])+"</td><td class=old>"+unit(r[5])+"</td><td>"+hl(r[6])+"</td><td>"+hl(r[7])+"</td></tr>"}).join(""):"<tr><td colspan=8 class=empty>No rows match. <button type=button class=sm id=clr2>Clear search and filter</button></td></tr>")+"</tbody>";
 $$("[data-ty]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.ty===F.ty)})}
function rAll(){var a=cnt("Add"),c=cnt("Change"),d=cnt("Discontinue");
 $("#keyTxt").innerHTML="<b>"+ROWS.length+" codes</b> change on <span class=tip-term tabindex=0 data-hk=gl-eff>Jan 1, 2027</span>: "+a+" adds, "+c+" changes and "+d+" discontinuations. Three of the changes are <b>unit changes</b>, which affect pricing, not just the code number.";
 $("#chips").innerHTML=[["All","all",ROWS.length,"All rows"],["Add","add",a,"Add"],["Change","chg",c,"Change"],["Discontinue","dis",d,"Discontinue"]].map(function(x){return'<button type=button class="schip '+x[1]+'" data-ty="'+x[0]+'" aria-pressed='+(F.ty===x[0])+'><span class=n>'+x[2]+'</span><span class=t>'+x[3]+"</span></button>"}).join("");
 rTable();
 var ck=JSON.parse(localStorage.getItem("code-change-ck")||"{}");$("#ckl").innerHTML=CK.map(function(t,i){return'<label class=ck><input type=checkbox data-ck="'+i+'"'+(ck[i]?" checked":"")+"> "+esc(t)+"</label>"}).join("");
 $("#gl4").innerHTML=GL.map(function(g){return"<dt>"+esc(g[0])+"</dt><dd>"+esc(g[1])+"</dd>"}).join("");
 $("#glH").innerHTML=GL.map(function(g){return"<dt id=g-"+g[2]+">"+esc(g[0])+"</dt><dd>"+esc(g[1])+"</dd>"}).join("")}
window.APP={slug:"code-change-briefing",name:"Billing-Code Change Briefing",version:"1.0.0",build:"Dec 4, 2026 4:00 PM",tier:"Quick",schema:1,
 render:function(id){var on=id==="codes";$("#filterbar").hidden=!on},renderAll:function(){rAll()},
 init:function(){S=window.SAW;$=S.$;$$=S.$$;esc=S.esc;var t;
  $("#q").addEventListener("input",function(){clearTimeout(t);t=setTimeout(function(){F.q=$("#q").value.trim();rTable()},200)});
  document.addEventListener("click",function(e){var b=e.target.closest("[data-ty]");if(b){F.q=$("#q").value.trim();F.ty=b.dataset.ty;rTable();if(b.classList.contains("schip")){var s2=$("#s2");s2.open=true}return}
   if(e.target.closest("#clr2")){F={ty:"All",q:""};$("#q").value="";rTable()}
   if(e.target.closest("#expAll"))$$("details.sec").forEach(function(d){d.open=true});if(e.target.closest("#colAll"))$$("details.sec").forEach(function(d){d.open=false});
   if(e.target.closest("#ckClear")){localStorage.removeItem("code-change-ck");$$("[data-ck]").forEach(function(c){c.checked=false});S.toast("Checkmarks cleared")}
   if(e.target.closest("#copyCodes")){var txt=ROWS.filter(function(r){return r[2]}).map(function(r){return r[2]+"\t"+r[1]+"\t"+r[3]}).join("\n");(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){S.toast("New codes copied")},function(){var a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand("copy");S.toast("New codes copied")}catch(x){S.toast("Select the table and copy it")}a.remove()})}});
  document.addEventListener("change",function(e){var c=e.target.closest("[data-ck]");if(c){var ck=JSON.parse(localStorage.getItem("code-change-ck")||"{}");ck[c.dataset.ck]=c.checked;localStorage.setItem("code-change-ck",JSON.stringify(ck))}})}};
})();
