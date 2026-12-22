/* Claims Matching Workbook (Full tier) */
var HELPK={
 claim:{t:"Claim ID",d:"The claim this line belongs to. IDs are in the CLM-20000 range.",a:"h-how"},
 vendor:{t:"Vendor",d:"Which source the line came from.",a:"v-setup"},
 date:{t:"Date",d:"Service date from the extract.",a:"v-build"},
 item:{t:"Item",d:"What was supplied. Claim ID + item is the key used to find a line number in prior finals.",a:"h-how"},
 qty:{t:"Qty",d:"Quantity from the extract. Required; an empty qty makes the row Blank.",a:"g-blank"},
 amt:{t:"Amount",d:"Dollar amount from the extract. Required. If it differs from prior finals by more than $1.00 the row is an Exception.",ex:["Extract $42.10 vs prior $48.00 → Exception"],a:"g-exc"},
 line:{t:"Line number",d:"The item's position on its claim, 1 to 999. Each line number can be used once per claim.",ex:["CLM-20004 already has lines 1 and 2, so the next is 3"],a:"g-line"},
 status:{t:"Status",d:"Matched, Needs line, Filled, Exception, Blank or Excluded. Hover any status pill for its meaning.",a:"h-gl"},
 note:{t:"Reason",d:"Why the row needs review.",a:"v-review"},
 prior:{t:"Prior amount",d:"The amount on the same claim and item in prior finals.",a:"g-pf"},
 sources:{t:"Source files",d:"The two extracts and the prior-finals file this workbook reads.",a:"v-setup"},
 map:{t:"Column mapping",d:"Tells Build which header in each file holds each field, since every source names its columns differently.",ex:["Extract B calls the claim ID 'ClaimNo'"],a:"v-setup"},
 queue:{t:"Queue",d:"Rows with no line number yet. The badge in the menu counts them.",a:"v-queue"},
 runs:{t:"Generated runs",d:"Each time you generate files: when, who, and the counts.",a:"v-gen"},
 audit:{t:"Audit log",d:"Every change: when, who (self-reported) and what. Undo reverses the last one.",a:"v-data"},
 field:{t:"Field",d:"What the workbook needs from each file.",a:"v-setup"},
 final:{t:"Final lines",d:"Matched and Filled rows. These go in the final file.",a:"v-gen"},
 left:{t:"Left out",d:"Rows still in the Queue or Review. They go in the exceptions file instead.",a:"v-gen"},
 "s-Matched":{t:"Matched",d:"The line number came from prior finals.",a:"g-matched"},
 "s-Needs line":{t:"Needs line",d:"No line number yet; this row is in the Queue.",a:"g-needs"},
 "s-Filled":{t:"Filled",d:"Someone typed the line number in the Queue.",a:"g-filled"},
 "s-Exception":{t:"Exception",d:"The amount differs from prior finals by more than $1.00.",a:"g-exc"},
 "s-Blank":{t:"Blank",d:"Quantity or amount is empty in the source.",a:"g-blank"},
 "s-Excluded":{t:"Excluded",d:"Left out of the final file on purpose.",a:"g-excl"}};
(function(){
var S,$,$$,esc,bF="All";
var ST=["Matched","Needs line","Filled","Exception","Blank","Excluded"],CLS={"Matched":"good","Filled":"good","Needs line":"","Exception":"bad","Blank":"warn","Excluded":""};
var FIELDS={A:["claim","date","item","qty","amt"],B:["claim","date","item","qty","amt"],P:["claim","item","line","amt"]};
var FN={claim:"Claim ID",date:"Date",item:"Item",qty:"Qty",amt:"Amount",line:"Line number"};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sampleFiles(){var r=rng(7),items=["Glove box (M)","Label roll","Toner cartridge","Cleaning wipes","Storage bin","Cable kit","Tape roll","Batteries (AA, 24)","Clipboard","Hand soap refill"];
 var A=[],B=[],P=[],n=0;
 for(var c=0;c<22&&n<40;c++){var claim="CLM-"+(20001+c),src=c%2?"B":"A",k=1+Math.floor(r()*3),used={};
  for(var j=0;j<k&&n<40;j++){var it=items[Math.floor(r()*items.length)];if(used[it])it=items[(items.indexOf(it)+3)%items.length];used[it]=1;var q=1+Math.floor(r()*6),a=Math.round((8+r()*90)*q*100)/100,d="2026-11-"+String(2+Math.floor(r()*26)).padStart(2,"0");a=Math.round(a*100)/100;
   var row={claim:claim,date:d,item:it,qty:q,amt:a};n++;
   if(src==="A")A.push({"Claim ID":claim,"Service Date":d,"Item":it,"Qty":q,"Amount":a.toFixed(2)});else B.push({"ClaimNo":claim,"Date":d,"Description":it,"Units":q,"Total":a.toFixed(2)});
   if(n<=28)P.push({"Claim ID":claim,"Item":it,"Line":j+1,"Amount":(n%7===3?(a+6.5):a).toFixed(2)})}}
 // two blanks
 if(A[5])A[5].Qty="";if(B[8])B[8].Total="";
 return{A:A,B:B,P:P}}
function srcMeta(f){return[{key:"A",file:"extract-a.csv",vendor:"Harbor Supply Co.",headers:Object.keys(f.A[0]||{}),n:f.A.length},{key:"B",file:"extract-b.csv",vendor:"Northwind Parts",headers:Object.keys(f.B[0]||{}),n:f.B.length},{key:"P",file:"prior-finals.csv",vendor:"Earlier runs",headers:Object.keys(f.P[0]||{}),n:f.P.length}]}
function guess(h,f){var g={claim:/claim/i,date:/date/i,item:/item|desc/i,qty:/qty|unit|quant/i,amt:/amount|total|amt/i,line:/line/i}[f];return h.filter(function(x){return g.test(x)})[0]||""}
function autoMap(src){var m={};src.forEach(function(s){m[s.key]={};FIELDS[s.key].forEach(function(f){m[s.key][f]=guess(s.headers,f)})});return m}
function num(v){if(v===""||v==null)return null;var x=parseFloat(String(v).replace(/[$,]/g,""));return isNaN(x)?null:x}
function build(raw,map,old){var fin={};(raw.P||[]).forEach(function(p){var m=map.P;fin[p[m.claim]+"|"+p[m.item]]={line:parseInt(p[m.line],10),amt:num(p[m.amt])}});
 var keep={};(old||[]).forEach(function(o){if(o.status==="Filled"||o.status==="Excluded"||o.fixed)keep[o.claim+"|"+o.item]=o});
 var rows=[];["A","B"].forEach(function(k){var m=map[k],vendor=k==="A"?"Harbor Supply Co.":"Northwind Parts";(raw[k]||[]).forEach(function(x,i){var row={id:k+i,claim:String(x[m.claim]||""),src:k,vendor:vendor,date:String(x[m.date]||""),item:String(x[m.item]||""),qty:num(x[m.qty]),amt:num(x[m.amt]),line:null,status:"",note:""};
  var f=fin[row.claim+"|"+row.item],o=keep[row.claim+"|"+row.item];
  if(o){row.line=o.line;row.status=o.status;row.note=o.note;if(o.fixed){row.qty=o.qty;row.amt=o.amt;row.fixed=1}if(o.accepted){row.status="Matched";row.line=f?f.line:o.line;row.accepted=1}else if(o.status!=="Excluded"&&o.status!=="Filled")o=null}
  if(!o){if(row.qty==null||row.amt==null){row.status="Blank";row.note=(row.qty==null?"Qty":"Amount")+" is empty in "+(k==="A"?"extract-a.csv":"extract-b.csv")}
   else if(f&&f.amt!=null&&Math.abs(f.amt-row.amt)>1){row.status="Exception";row.line=f.line;row.prior=f.amt;row.note="Amount differs from prior finals by $"+Math.abs(f.amt-row.amt).toFixed(2)}
   else if(f){row.status="Matched";row.line=f.line}else row.status="Needs line"}
  rows.push(row)})});return rows}
function sample(){var f=sampleFiles(),src=srcMeta(f),map=autoMap(src);var st={sample:true,sources:src,map:map,raw:f,rows:[],runs:[],built:"2026-12-01T15:10:00Z"};st.rows=build(f,map,[]);return st}
function empty(){return{sample:false,sources:[],map:{},raw:{A:[],B:[],P:[]},rows:[],runs:[],built:null}}
function cnt(st,s){return st.rows.filter(function(r){return r.status===s}).length}
function th(k,t,sort,cls){var c=((cls||"")+(k?" thd":"")).trim();return'<th'+(sort?' data-sort="'+sort+'"':"")+(c?' class="'+c+'"':"")+(k?' tabindex=0 data-hk="'+k+'"':"")+">"+esc(t)+"</th>"}
function pill(s){return"<span class='pill "+CLS[s]+" tip-term' tabindex=0 data-hk='s-"+s+"'>"+s+"</span>"}
function money(v){return v==null?"<span class=muted>—</span>":S.money(v)}
function emptyHTML(){return'<div class=empty>No rows yet. Load files on Build, or load the example data.<div class=row style="justify-content:center;margin-top:10px"><button type=button class=pri data-act=loadDemo>Load example data</button></div></div>'}
function steps(id){var st=S.state,mapped=st.sources.length&&st.sources.every(function(s){return FIELDS[s.key].every(function(f){return st.map[s.key]&&st.map[s.key][f]})});var d={setup:mapped,build:st.rows.length>0,queue:st.rows.length&&!cnt(st,"Needs line"),review:st.rows.length&&!cnt(st,"Blank")&&!cnt(st,"Exception"),gen:st.runs.length>0};
 return[["setup","Setup"],["build","Build"],["queue","Queue"],["review","Review"],["gen","Generate"]].map(function(x,i){return'<a href="#'+x[0]+'" class="'+(x[0]===id?"on ":"")+(d[x[0]]?"done":"")+'"><span class=k>'+(d[x[0]]?"✓":i+1)+"</span>"+x[1]+"</a>"}).join("")}
function badges(){var st=S.state,q=cnt(st,"Needs line"),r=cnt(st,"Blank")+cnt(st,"Exception");[["#qBadge",q],["#rBadge",r]].forEach(function(b){var e=$(b[0]);if(!e)return;if(e.textContent!==String(b[1])&&e.textContent!==""){e.classList.add("bump");setTimeout(function(){e.classList.remove("bump")},250)}e.textContent=b[1];e.classList.toggle("zero",!b[1]);e.setAttribute("aria-label",b[1]+" left")})}
function rSetup(){var st=S.state;$("#steps1").innerHTML=steps("setup");
 $("#srcList").innerHTML=st.sources.length?st.sources.map(function(s){return'<div class=filecard><div class=ic>'+(s.file.split(".").pop().toUpperCase())+'</div><div class=grow><b>'+esc(s.file)+'</b><div class=muted>'+esc(s.vendor)+" · "+s.n+" rows · "+s.headers.length+" columns</div></div><span class='pill good'>Mapped</span></div>"}).join(""):emptyHTML();
 $("#mapT").innerHTML=st.sources.length?"<thead><tr>"+th("field","Field","t")+st.sources.map(function(s){return"<th>"+esc(s.file)+"</th>"}).join("")+"</tr></thead><tbody>"+["claim","date","item","qty","amt","line"].map(function(f){return"<tr><td><span class=tip-term tabindex=0 data-hk="+f+">"+FN[f]+"</span></td>"+st.sources.map(function(s){if(FIELDS[s.key].indexOf(f)<0)return"<td class=muted>not used</td>";var v=(st.map[s.key]||{})[f]||"";return'<td><label class=sr for="m-'+s.key+f+'">'+esc(s.file)+" "+FN[f]+'</label><select id="m-'+s.key+f+'" data-map="'+s.key+'|'+f+'"><option value="">(pick a column)</option>'+s.headers.map(function(h){return"<option"+(h===v?" selected":"")+">"+esc(h)+"</option>"}).join("")+"</select></td>"}).join("")+"</tr>"}).join("")+"</tbody>":"<tbody><tr><td class=empty>Load files first.</td></tr></tbody>"}
function rBuild(){var st=S.state;$("#steps2").innerHTML=steps("build");
 $("#bK").innerHTML=st.rows.length?[["Rows",st.rows.length,""],["Matched",cnt(st,"Matched"),"good"],["Needs line",cnt(st,"Needs line"),""],["Review",cnt(st,"Blank")+cnt(st,"Exception"),"warn"]].map(function(k){return'<div class="kpi '+k[2]+'" style="min-height:90px"><div class=l>'+k[0]+'</div><div class=v>'+k[1]+"</div></div>"}).join(""):"<p class=muted>Nothing built yet.</p>";
 $("#bF").innerHTML=["All"].concat(ST).map(function(s){return"<option"+(s===bF?" selected":"")+">"+s+"</option>"}).join("");
 var l=st.rows.filter(function(r){return bF==="All"||r.status===bF});
 $("#bT").innerHTML=st.rows.length?"<thead><tr>"+th("claim","Claim ID","t")+th("vendor","Vendor","t")+th("date","Date","t")+th("item","Item","t")+th("qty","Qty","n","n")+th("amt","Amount","n","n")+th("line","Line","n","n")+th("status","Status","t")+"</tr></thead><tbody>"+l.map(function(r){return"<tr><td><code>"+esc(r.claim)+"</code></td><td>"+esc(r.vendor)+"</td><td>"+esc(r.date)+"</td><td>"+esc(r.item)+"</td><td class=n>"+(r.qty==null?"<span class=muted>—</span>":r.qty)+"</td><td class=n>"+money(r.amt)+"</td><td class=n>"+(r.line||"<span class=muted>—</span>")+"</td><td>"+pill(r.status)+"</td></tr>"}).join("")+"</tbody>":"<tbody><tr><td>"+emptyHTML()+"</td></tr></tbody>"}
function rQueue(){var st=S.state;$("#steps3").innerHTML=steps("queue");var l=st.rows.filter(function(r){return r.status==="Needs line"});$("#qCount").textContent=l.length+" left";
 $("#qT").innerHTML="<thead><tr>"+th("claim","Claim ID","t")+th("vendor","Vendor","t")+th("item","Item","t")+th("qty","Qty","n","n")+th("amt","Amount","n","n")+th("line","Line number","n","n")+"</tr></thead><tbody>"+(l.length?l.map(function(r){var used=st.rows.filter(function(x){return x.claim===r.claim&&x.line}).map(function(x){return x.line});return"<tr><td><code>"+esc(r.claim)+"</code></td><td>"+esc(r.vendor)+"</td><td>"+esc(r.item)+"</td><td class=n>"+r.qty+"</td><td class=n>"+money(r.amt)+'</td><td class=n><label class=sr for="ln-'+r.id+'">Line number for '+esc(r.claim)+" "+esc(r.item)+'</label><input class=ln id="ln-'+r.id+'" data-ln="'+r.id+'" inputmode=numeric placeholder="'+(used.length?"next "+(Math.max.apply(null,used)+1):"line #")+'"></td></tr>'}).join(""):"<tr><td colspan=6 class=empty><b class=ok>✓ Queue is empty.</b> Every row has a line number. <a href=#review>Go to Review</a></td></tr>")+"</tbody>"}
function rReview(){var st=S.state;$("#steps4").innerHTML=steps("review");var l=st.rows.filter(function(r){return r.status==="Blank"||r.status==="Exception"});
 $("#rT").innerHTML="<thead><tr>"+th("claim","Claim ID","t")+th("item","Item","t")+th("status","Status","t")+th("note","Reason","t")+th("amt","Amount","n","n")+th("prior","Prior amount","n","n")+"<th>Action</th></tr></thead><tbody>"+(l.length?l.map(function(r){var act=r.status==="Exception"?'<button type=button class=sm data-acc="'+r.id+'">Accept source amount</button> ':'<label class=sr for="fx-'+r.id+'">Fix '+(r.qty==null?"qty":"amount")+'</label><input id="fx-'+r.id+'" class=ln style="width:90px" placeholder="'+(r.qty==null?"qty":"amount")+'" data-fix="'+r.id+'"> ';return"<tr><td><code>"+esc(r.claim)+"</code></td><td>"+esc(r.item)+"</td><td>"+pill(r.status)+"</td><td>"+esc(r.note)+"</td><td class=n>"+money(r.amt)+"</td><td class=n>"+money(r.prior)+"</td><td>"+act+'<button type=button class=sm data-excl="'+r.id+'">Exclude</button></td></tr>'}).join(""):"<tr><td colspan=7 class=empty><b class=ok>✓ Nothing to review.</b> <a href=#gen>Go to Generate</a></td></tr>")+"</tbody>"}
function finals(st){return st.rows.filter(function(r){return r.status==="Matched"||r.status==="Filled"})}
function leftout(st){return st.rows.filter(function(r){return r.status==="Needs line"||r.status==="Blank"||r.status==="Exception"})}
function rGen(){var st=S.state;$("#steps5").innerHTML=steps("gen");var f=finals(st),lo=leftout(st);
 $("#gK").innerHTML=[["final","Final lines",f.length,"good"],["left","Left out",lo.length,lo.length?"warn":"good"],["s-Excluded","Excluded",cnt(st,"Excluded"),""]].map(function(k){return'<div class="kpi '+k[3]+'" style="min-height:90px" tabindex=0 data-hk="'+k[0]+'"><div class=l><span class=thd>'+k[1]+'</span></div><div class=v>'+k[2]+"</div></div>"}).join("");
 $("#gWarn").innerHTML=!st.rows.length?"<span class=muted>Build rows first.</span>":lo.length?"<span class='pill warn'>"+lo.length+" rows still in Queue or Review</span> They'll go in the exceptions file, not the final file.":"<span class='pill good'>All rows settled</span>";
 $("#gRun").disabled=!st.rows.length;$("#gRun").title=st.rows.length?"":"Build rows first";
 var d=S.today();$("#gFiles").innerHTML=[["claims-final-"+d+".csv",f.length+" lines: Claim ID, Line, Item, Qty, Amount, Vendor, Date"],["exceptions-"+d+".csv",lo.length+" rows with the reason"]].map(function(x){return'<div class=filecard><div class=ic>CSV</div><div class=grow><b>'+x[0]+'</b><div class=muted>'+x[1]+"</div></div></div>"}).join("")+'<p class=muted>'+(S.folder&&S.folder.h?"Writes to the output folder inside your app folder.":"No app folder, so these download.")+"</p>";
 $("#gT").innerHTML="<thead><tr><th>When</th><th>Who</th>"+th("final","Final lines","n","n")+th("left","Left out","n","n")+"<th>Files</th></tr></thead><tbody>"+(st.runs.length?st.runs.slice().reverse().map(function(r){return"<tr><td>"+S.when(r.when)+"</td><td>"+esc(r.who)+"</td><td class=n>"+r.f+"</td><td class=n>"+r.lo+"</td><td>"+esc(r.files.join(", "))+"</td></tr>"}).join(""):"<tr><td colspan=5 class=empty>No runs yet.</td></tr>")+"</tbody>"}
function rData(){$("#whoIn").value=localStorage.getItem("saw-who")||"";$("#auditT").innerHTML="<thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead><tbody>"+(S.audit.length?S.audit.slice().reverse().slice(0,40).map(function(e){return"<tr><td>"+S.when(e.when)+"</td><td>"+esc(e.who)+"</td><td>"+esc(e.what)+"</td></tr>"}).join(""):"<tr><td colspan=3 class=empty>No changes yet.</td></tr>")+"</tbody>"}
function csvOf(rows,cols){return"\ufeff"+[cols.map(function(c){return c[0]}).join(",")].concat(rows.map(function(r){return cols.map(function(c){var v=c[1](r);v=v==null?"":String(v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(",")})).join("\r\n")}
function generate(){var st=S.state,d=S.today(),f=finals(st),lo=leftout(st);
 var a=csvOf(f,[["Claim ID",function(r){return r.claim}],["Line",function(r){return r.line}],["Item",function(r){return r.item}],["Qty",function(r){return r.qty}],["Amount",function(r){return r.amt.toFixed(2)}],["Vendor",function(r){return r.vendor}],["Date",function(r){return r.date}]]);
 var b=csvOf(lo,[["Claim ID",function(r){return r.claim}],["Item",function(r){return r.item}],["Status",function(r){return r.status}],["Reason",function(r){return r.note||"No line number yet"}]]);
 var files=[["claims-final-"+d+".csv",a],["exceptions-"+d+".csv",b]];
 var h=S.folder&&S.folder.h;var done=function(where){S.apply("Generated "+f.length+" final lines, "+lo.length+" left out",function(s){s.runs.push({when:new Date().toISOString(),who:S.who(),f:f.length,lo:lo.length,files:files.map(function(x){return x[0]})})});S.toast("Files written "+where,2400)};
 if(h){h.getDirectoryHandle("output",{create:true}).then(function(o){return Promise.all(files.map(function(x){return o.getFileHandle(x[0],{create:true}).then(function(fh){return fh.createWritable()}).then(function(w){return w.write(x[1]).then(function(){return w.close()})})}))}).then(function(){done("to the output folder")},function(){files.forEach(function(x){S.download(x[0],x[1],"text/csv")});done("to Downloads (folder write failed)")})}
 else{files.forEach(function(x){S.download(x[0],x[1],"text/csv")});done("to Downloads")}}
var pending={};
function loadFile(k,file){S.readTable(file).then(function(t){var rows=Array.isArray(t)?t:t.rows||t;if(!rows.length)throw new Error("empty");var hdr,objs;if(Array.isArray(rows[0])){hdr=rows[0].map(String);objs=rows.slice(1).filter(function(r){return r.some(function(c){return String(c).trim()})}).map(function(r){var o={};hdr.forEach(function(h,i){o[h]=r[i]==null?"":r[i]});return o})}else{objs=rows;hdr=Object.keys(rows[0])}pending[k]={file:file.name,rows:objs,headers:hdr};S.toast(file.name+": "+objs.length+" rows read")}).catch(function(){S.dlg("Can't read that file","<p>Use a CSV or XLSX file with a header row.</p>")})}
function previewBuild(raw,src,map,label){var old=S.state.rows,rows=build(raw,map,old);var c={};rows.forEach(function(r){c[r.status]=(c[r.status]||0)+1});
 S.dlg("Build preview","<p>"+esc(label)+"</p><table><thead><tr><th>Status</th><th class=n>Now</th><th class=n>After build</th></tr></thead><tbody>"+ST.map(function(s){return"<tr><td>"+s+"</td><td class=n>"+cnt(S.state,s)+"</td><td class=n>"+(c[s]||0)+"</td></tr>"}).join("")+"</tbody></table><p class=muted>Line numbers you filled are kept. You can Undo this.</p>",[["Build "+rows.length+" rows","pri",function(){S.apply("Built "+rows.length+" rows",function(s){s.raw=raw;s.sources=src;s.map=map;s.rows=rows;s.built=new Date().toISOString()})}]])}
window.APP={slug:"claims-workbook",name:"Claims Matching Workbook",version:"1.0.0",build:"Dec 4, 2026 5:00 PM",tier:"Full",schema:1,sample:sample,empty:empty,
 count:function(d){return(d.rows||[]).length+" claim rows, "+(d.runs||[]).length+" runs"},
 hasSample:function(st){return st.sample},clearSample:function(st){var e=empty();for(var k in st)delete st[k];Object.assign(st,e)},
 render:function(id){badges();({setup:rSetup,build:rBuild,queue:rQueue,review:rReview,gen:rGen,data:rData}[id]||function(){})()},
 renderAll:function(){badges();rSetup();rBuild();rQueue();rReview();rGen();rData()},
 init:function(){S=window.SAW;$=S.$;$$=S.$$;esc=S.esc;
  document.addEventListener("change",function(e){var t=e.target,b;
   if(t.id==="bF"){bF=t.value;rBuild();return}
   if(t.dataset.map){var p=t.dataset.map.split("|"),v=t.value;S.apply("Mapped "+p[0]+" "+FN[p[1]]+" to "+(v||"(none)"),function(s){s.map[p[0]]=s.map[p[0]]||{};s.map[p[0]][p[1]]=v;s.rows=build(s.raw,s.map,s.rows)});return}
   if(t.id==="fA"&&t.files[0])loadFile("A",t.files[0]);if(t.id==="fB"&&t.files[0])loadFile("B",t.files[0]);if(t.id==="fP"&&t.files[0])loadFile("P",t.files[0]);
   if(t.id==="whoIn")localStorage.setItem("saw-who",t.value.trim()||"Demo user")});
  function fill(inp){var id=inp.dataset.ln,v=inp.value.trim();if(!v)return;var n=Number(v),r=S.state.rows.filter(function(x){return x.id===id})[0];if(!r||r.status!=="Needs line")return;
   if(!/^\d+$/.test(v)||n<1||n>999){inp.classList.add("bad");S.toast("Line number must be a whole number from 1 to 999",2200);return}
   if(S.state.rows.some(function(x){return x.claim===r.claim&&x.line===n&&x.id!==id})){inp.classList.add("bad");S.toast(r.claim+" already has line "+n,2200);return}
   S.apply("Filled line "+n+" for "+r.claim+" "+r.item,function(s){s.rows.forEach(function(x){if(x.id===id){x.line=n;x.status="Filled"}})})}
  document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.ln){e.preventDefault();fill(e.target)}if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.fix){e.preventDefault();fix(e.target)}});
  document.addEventListener("focusout",function(e){if(e.target.dataset&&e.target.dataset.ln&&e.target.value.trim())fill(e.target)});
  document.addEventListener("input",function(e){if(e.target.classList.contains("ln"))e.target.classList.remove("bad")});
  function fix(inp){var id=inp.dataset.fix,v=num(inp.value);if(v==null||v<=0){inp.classList.add("bad");S.toast("Enter a number above 0");return}S.apply("Fixed a blank on row "+id,function(s){s.rows.forEach(function(x){if(x.id===id){if(x.qty==null)x.qty=v;else x.amt=v;x.fixed=1;x.note="";var p=(s.raw.P||[]).filter(function(q){return q[s.map.P.claim]===x.claim&&q[s.map.P.item]===x.item})[0];if(p){x.line=parseInt(p[s.map.P.line],10);x.status="Matched"}else x.status="Needs line"}})})}
  document.addEventListener("click",function(e){var t=e.target,b;
   if(b=t.closest("[data-acc]")){var id=b.dataset.acc;S.apply("Accepted source amount on row "+id,function(s){s.rows.forEach(function(x){if(x.id===id){x.status="Matched";x.fixed=1;x.accepted=1;x.note="Source amount accepted"}})});return}
   if(b=t.closest("[data-excl]")){var id2=b.dataset.excl;S.apply("Excluded row "+id2,function(s){s.rows.forEach(function(x){if(x.id===id2){x.status="Excluded";x.note="Excluded in Review"}})});return}
   if(t.closest("#gRun")){var lo=leftout(S.state).length;if(lo)S.dlg("Generate with rows left?","<p>"+lo+" rows are still in the Queue or Review. They'll be listed in the exceptions file and left out of the final file.</p>",[["Generate anyway","pri",generate]]);else generate();return}
   if(t.closest("#bSample")){var f=sampleFiles(),src=srcMeta(f);previewBuild(f,src,autoMap(src),"Rebuild from the three bundled files (extract-a.csv, extract-b.csv, prior-finals.csv).");return}
   if(t.closest("#bRun")){var st=S.state;var raw={A:pending.A?pending.A.rows:st.raw.A,B:pending.B?pending.B.rows:st.raw.B,P:pending.P?pending.P.rows:st.raw.P};if(!raw.A.length&&!raw.B.length){S.dlg("Nothing to build","<p>Pick at least one extract file first, or click <b>Rebuild from bundled files</b>.</p>");return}
    var src=[["A","Extract A"],["B","Extract B"],["P","Prior finals"]].map(function(x){var p=pending[x[0]],o=st.sources.filter(function(s){return s.key===x[0]})[0]||{};return{key:x[0],file:p?p.file:(o.file||x[1]),vendor:o.vendor||x[1],headers:p?p.headers:(o.headers||[]),n:raw[x[0]].length}});
    var map=autoMap(src);src.forEach(function(s){if(!pending[s.key]&&st.map[s.key])map[s.key]=st.map[s.key]});
    var miss=src.filter(function(s){return raw[s.key].length&&FIELDS[s.key].some(function(f){return!map[s.key][f]})});if(miss.length){S.state.sources=src;S.state.raw=raw;S.state.map=map;S.save();S.dlg("Map the columns first","<p>Some columns couldn't be matched by name in "+esc(miss.map(function(s){return s.file}).join(", "))+". Pick them on Setup, then build again.</p>",[["Open Setup","pri",function(){location.hash="setup";S.rerender()}]]);return}
    previewBuild(raw,src,map,"Build from "+src.filter(function(s){return s.n}).map(function(s){return s.file+" ("+s.n+")"}).join(", ")+".");pending={};return}
  })}};
})();
