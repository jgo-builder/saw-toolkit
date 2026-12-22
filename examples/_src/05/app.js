/* Staffing Impact Briefing (Quick tier) */
var HELPK={
 visits:{t:"Weekly visits",d:"Visits in a typical week across all three sites. The change moves visits between days and sites; the total stays the same.",a:"h-how"},
 wait:{t:"Wait time",d:"Average minutes from check-in until the visit starts. 'After' is a projection.",ex:["24 → 18 min means about 6 minutes less waiting per visit"],a:"g-wait"},
 wpv:{t:"Work per visit",d:"Staff minutes for one visit: check-in, prep, the visit and wrap-up.",a:"g-wpv"},
 fte:{t:"FTE needed",d:"Weekly visits × minutes per visit ÷ 60 ÷ 32 productive hours. Compare with FTE on staff.",ex:["1,240 × 38 ÷ 60 ÷ 32 = 24.5 FTE"],a:"g-fte"},
 train:{t:"Training hours",d:"One-time hours to cross-train staff who will cover the new Wednesday PM block.",a:"g-xt"},
 site:{t:"Site",d:"North, Central or South.",a:"v-brief"},
 staff:{t:"FTE on staff",d:"Full-time equivalents on the schedule today.",a:"g-fte"},
 before:{t:"Before",d:"Today's schedule (a typical week).",a:"s2"},
 after:{t:"After",d:"With Central open Wednesday PM and part of North's Tue/Thu load moved there (projected).",a:"s2"},
 gap:{t:"Gap",d:"FTE on staff minus FTE needed. Negative means short-staffed.",ex:["−1.4 means about one and a half people short"],a:"s5"},
 step:{t:"Step",d:"One part of a visit, in order.",a:"s4"},
 status:{t:"Status",d:"Changed: moves under the plan. Needs review: an open item to decide. Unchanged: stays as is.",a:"s2"},
 finding:{t:"Finding",d:"One thing the change affects.",a:"s2"},
 prod:{t:"Productive hours",d:"32 hours a week per FTE here.",a:"g-prod"},
 pm:{t:"PM",d:"Afternoon; here the new Wednesday 1–6 PM block at Central.",a:"g-pm"}};
(function(){
var S,$,$$,esc,fs="All";
var D={prod:32,
 sites:[{s:"North",staff:10.0,b:520,a:470,wait:27},{s:"Central",staff:8.0,b:430,a:500,wait:21},{s:"South",staff:5.5,b:290,a:270,wait:19}],
 days:["Mon","Tue","Wed","Thu","Fri"],dB:[260,290,180,285,225],dA:[260,250,260,245,225],
 waitB:[24,25,23,26,24,25,24,26,25,24,25,24],waitA:[24,25,23,26,24,25,21,19,18,17,17,17],
 steps:[["Check-in",6,6],["Prep",9,8],["Visit",15,15],["Wrap-up",8,7]],
 find:[["Central opens Wednesday 1–6 PM","Changed","New block takes about 80 visits a week"],["North Tuesday volume drops","Changed","About 40 visits move to Central"],["North Thursday volume drops","Changed","About 40 visits move to Central"],["Phones forward to Central Wed PM","Needs review","Confirm the call tree before go-live"],["Central parking on Wednesdays","Needs review","Lot is shared with a neighbor on Wednesdays"],["South schedule","Unchanged","No change; small volume drift only"]],
 train:{people:6,hours:8},
 ck:["Confirm the Wednesday PM roster","Schedule cross-training sessions","Update the phone tree","Post the new hours at all three sites","Review wait time after four weeks"]};
function sum(a){return a.reduce(function(x,y){return x+y},0)}
var mB=sum(D.steps.map(function(x){return x[1]})),mA=sum(D.steps.map(function(x){return x[2]}));
function fte(v,m){return v*m/60/D.prod}
var visits=sum(D.sites.map(function(x){return x.b})),staff=sum(D.sites.map(function(x){return x.staff}));
var fB=sum(D.sites.map(function(x){return fte(x.b,mB)})),fA=sum(D.sites.map(function(x){return fte(x.a,mA)}));
var wB=Math.round(sum(D.waitB.slice(6))/6),wA=Math.round(sum(D.waitA.slice(6))/6);
function th(k,t,sort,cls){var c=((cls||"")+(k?" thd":"")).trim();return'<th'+(sort?' data-sort="'+sort+'"':"")+(c?' class="'+c+'"':"")+(k?' tabindex=0 data-hk="'+k+'"':"")+">"+esc(t)+"</th>"}
function f1(v){return v.toFixed(1)}
function sg(v){return(v>=0?"+":"−")+Math.abs(v).toFixed(1)}
function kpi(k,l,b,a,d,cls){return'<div class="kpi '+(cls||"")+'" tabindex=0 data-hk="'+k+'"><div class=l><span class=thd>'+l+'</span></div><div class=v>'+b+(a!=null?' <span class=arrow>→</span> '+a:"")+'</div><div class=d>'+d+"</div></div>"}
function ckKey(){return"staffing-briefing-ck"}
function rAll(){
 $("#keyTxt").innerHTML="Opening Central on Wednesday afternoons spreads the Tuesday and Thursday peaks. Projected wait drops from <b>"+wB+" to "+wA+" minutes</b>, staff time per visit falls from "+mB+" to "+mA+" minutes, and the three sites need <b>"+f1(fA)+" FTE</b> against "+f1(staff)+" on staff. Central needs about one more person on Wednesdays, covered by cross-training "+D.train.people+" North staff.";
 $("#kpis").innerHTML=kpi("visits","Weekly visits",S.fmt(visits),null,"Same total before and after")+kpi("wait","Wait time (min)",wB,wA,"Projected, weeks 7–12","good")+kpi("wpv","Work per visit (min)",mB,mA,"Staff minutes per visit","good")+kpi("fte","FTE needed",f1(fB),f1(fA),f1(staff)+" FTE on staff",fA<=staff?"good":"warn")+kpi("train","Training hours",D.train.people*D.train.hours,null,D.train.people+" people × "+D.train.hours+" hours, one time");
 $("#t1").innerHTML="<thead><tr>"+th("site","Site","t")+th("visits","Weekly visits","n","n")+th("staff","FTE on staff","n","n")+th("wait","Wait (min)","n","n")+"</tr></thead><tbody>"+D.sites.map(function(x){return"<tr><td><b>"+x.s+"</b></td><td class=n>"+x.b+"</td><td class=n>"+f1(x.staff)+"</td><td class=n>"+x.wait+"</td></tr>"}).join("")+"<tr class=tot><td>Total</td><td class=n>"+visits+"</td><td class=n>"+f1(staff)+"</td><td class=n>"+wB+"</td></tr></tbody>";
 $("#c1").innerHTML=S.bars({labels:D.sites.map(function(x){return x.s}),series:[{name:"Weekly visits",color:"var(--b)",vals:D.sites.map(function(x){return x.b})}],ylab:"Visits",title:"Weekly visits by site",h:230,max:600});
 $("#c2").innerHTML=S.bars({labels:D.days,series:[{name:"Before",color:"#94a3b8",vals:D.dB},{name:"After (projected)",color:"#4338ca",vals:D.dA}],ylab:"Visits",title:"Visits by weekday, before and after",h:250,max:320});
 rFind();
 $("#c3").innerHTML=S.line({labels:D.waitB.map(function(_,i){return"Wk "+(i+1)}),series:[{name:"Without change",color:"#94a3b8",vals:D.waitB},{name:"With change (projected)",color:"#4338ca",dash:true,vals:D.waitA}],ylab:"Minutes",min:10,max:30,fmt:function(v){return S.fmt(v,0)},title:"Average wait by week",h:250});
 $("#t4").innerHTML="<thead><tr>"+th("step","Step","t")+th("before","Before (min)","n","n")+th("after","After (min)","n","n")+"</tr></thead><tbody>"+D.steps.map(function(x){return"<tr><td>"+x[0]+"</td><td class=n>"+x[1]+"</td><td class=n>"+x[2]+"</td></tr>"}).join("")+"<tr class=tot><td><span class=tip-term tabindex=0 data-hk=wpv>Work per visit</span></td><td class=n>"+mB+"</td><td class=n>"+mA+"</td></tr></tbody>";
 $("#fteMath").innerHTML="FTE needed = weekly visits × minutes per visit ÷ 60 ÷ <span class=tip-term tabindex=0 data-hk=prod>"+D.prod+" productive hours</span><br>Before: "+visits+" × "+mB+" ÷ 60 ÷ "+D.prod+" = <b>"+f1(fB)+" FTE</b><br>After: "+visits+" × "+mA+" ÷ 60 ÷ "+D.prod+" = <b>"+f1(fA)+" FTE</b>";
 $("#t5").innerHTML="<thead><tr>"+th("site","Site","t")+th("staff","FTE on staff","n","n")+th("before","Needed before","n","n")+th("after","Needed after","n","n")+th("gap","Gap after","n","n")+"</tr></thead><tbody>"+D.sites.map(function(x){var g=x.staff-fte(x.a,mA);return"<tr><td><b>"+x.s+"</b></td><td class=n>"+f1(x.staff)+"</td><td class=n>"+f1(fte(x.b,mB))+"</td><td class=n>"+f1(fte(x.a,mA))+"</td><td class=n><span class='pill "+(g<-0.5?"bad":g<0?"warn":"good")+"'>"+sg(g)+"</span></td></tr>"}).join("")+"<tr class=tot><td>Total</td><td class=n>"+f1(staff)+"</td><td class=n>"+f1(fB)+"</td><td class=n>"+f1(fA)+"</td><td class=n>"+sg(staff-fA)+"</td></tr></tbody>";
 $("#fteNote").textContent="North ends up with spare capacity and Central runs short; moving about 1.0 FTE from North to Central on Wednesdays closes most of the gap.";
 $("#trTxt").innerHTML="To cover the new Wednesday <span class=tip-term tabindex=0 data-hk=pm>PM</span> block, "+D.train.people+" North staff cross-train at Central for "+D.train.hours+" hours each: <b>"+D.train.people*D.train.hours+" hours</b> one time, spread over three weeks so no day loses more than one person.";
 var ck=JSON.parse(localStorage.getItem(ckKey())||"{}");$("#ckl").innerHTML=D.ck.map(function(t,i){return'<label class=ck><input type=checkbox data-ck="'+i+'"'+(ck[i]?" checked":"")+"> "+esc(t)+"</label>"}).join("");
 $("#pasteTxt").textContent=pasteText();
 $("#method").innerHTML=["Volumes are a typical week per site.","Minutes per visit come from a time study of 40 visits.","The wait projection assumes wait scales with the peak-day load; it is an estimate, not a forecast.","Productive hours per FTE are set at 32 a week for every site."].map(function(t){return"<li>"+t+"</li>"}).join("");
 $("#openq").innerHTML=["Will patients accept Central on Wednesday afternoons instead of North?","Does South's volume drift need its own plan?","Who approves the phone-tree change?"].map(function(t){return"<li>"+t+"</li>"}).join("");
 $("#srcs").innerHTML=["Weekly volume extract, Nov 2026","Time study, Oct 2026","Staffing roster, Dec 1, 2026"].map(function(t){return"<li>"+t+"</li>"}).join("")}
function rFind(){var l=D.find.filter(function(x){return fs==="All"||x[1]===fs});$("#tF").innerHTML="<thead><tr>"+th("finding","Finding","t")+th("status","Status","t")+th("","Notes","t")+"</tr></thead><tbody>"+l.map(function(x){return"<tr><td>"+esc(x[0])+"</td><td><span class='pill "+(x[1]==="Changed"?"good":x[1]==="Needs review"?"warn":"")+"'>"+x[1]+"</span></td><td>"+esc(x[2])+"</td></tr>"}).join("")+"</tbody>";$$("[data-fs]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.fs===fs)})}
function pasteText(){return"Staffing impact\n- Central opens Wednesday 1–6 PM; part of North's Tue/Thu load moves there.\n- Projected wait: "+wB+" → "+wA+" min. Staff time per visit: "+mB+" → "+mA+" min.\n- FTE needed: "+f1(fB)+" → "+f1(fA)+" (on staff: "+f1(staff)+").\n- Training: "+D.train.people+" people × "+D.train.hours+" h = "+D.train.people*D.train.hours+" h one time."}
window.APP={slug:"staffing-briefing",name:"Staffing Impact Briefing",version:"1.0.0",build:"Dec 4, 2026 3:00 PM",tier:"Quick",schema:1,
 render:function(){},renderAll:function(){rAll()},
 init:function(){S=window.SAW;$=S.$;$$=S.$$;esc=S.esc;
  document.addEventListener("click",function(e){var b=e.target.closest("[data-fs]");if(b){fs=b.dataset.fs;rFind();return}
   if(e.target.closest("#expAll"))$$("details.sec").forEach(function(d){d.open=true});if(e.target.closest("#colAll"))$$("details.sec").forEach(function(d){d.open=false});
   if(e.target.closest("#ckClear")){localStorage.removeItem(ckKey());$$("[data-ck]").forEach(function(c){c.checked=false});S.toast("Checkmarks cleared")}
   if(e.target.closest("#copyBtn")){var t=pasteText();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){S.toast("Summary copied")},function(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");S.toast("Summary copied")}catch(x){S.toast("Select the text and copy it")}a.remove()})}});
  document.addEventListener("change",function(e){var c=e.target.closest("[data-ck]");if(c){var ck=JSON.parse(localStorage.getItem(ckKey())||"{}");ck[c.dataset.ck]=c.checked;localStorage.setItem(ckKey(),JSON.stringify(ck))}})}};
})();
