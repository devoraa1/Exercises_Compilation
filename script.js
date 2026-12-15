(() => {
"use strict";
const DIGITS="0123456789", ALPHABET="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-", DEAD="q_dead";
const transitions=new Map(), accepting=new Set(); let serial=0;
function add(from, chars, to){if(!transitions.has(from))transitions.set(from,new Map());for(const c of chars)transitions.get(from).set(c,to);}
function state(prefix){return prefix+(++serial);}
function step(from,chars,prefix){const to=state(prefix);add(from,chars,to);return to;}
function chain(from,chars,count,prefix){let q=from;for(let i=0;i<count;i++)q=step(q,chars,prefix);return q;}
function year(prefix,label){let q=step(prefix,"-",label+"Dash");q=chain(q,DIGITS,4,label+"Year");return step(q,"-",label+"AfterYear");}
function accept(q){accepting.add(q);}
const el=step(step("q0","E","qE"),"L","qEL");
let q=year(el,"EL");accept(chain(q,DIGITS,5,"ELSerial"));
const cl=step(step("q0","C","qC"),"L","qCL");
q=chain(year(cl,"CL"),DIGITS,5,"CLSerial");q=step(q,"-","CLSizeDash");
accept(step(q,"S","CLSizeS"));accept(step(q,"M","CLSizeM"));accept(step(q,"L","CLSizeL"));
let x=step(q,"X","CLSizeX");accept(step(x,"S","CLSizeXS"));accept(step(x,"L","CLSizeXL"));
const fd=step(step("q0","F","qF"),"D","qFD");
q=year(fd,"FD");let m0=step(q,"0","FDMonth0"),m1=step(q,"1","FDMonth1");
m0=step(m0,"123456789","FDMonthValid0");m1=step(m1,"012","FDMonthValid1");
const md=state("FDMonthDash");add(m0,"-",md);add(m1,"-",md);accept(chain(md,DIGITS,4,"FDSerial"));
const bk=step(step("q0","B","qB"),"K","qBK");
q=step(chain(year(bk,"BK"),DIGITS,4,"BKSerial"),"-","BKEditionDash");
accept(step(step(q,"P","BKP"),"B","BKPB"));accept(step(step(q,"H","BKH"),"C","BKHC"));
const fu=step(step("q0","F","qF"),"U","qFU");
q=step(chain(year(fu,"FU"),DIGITS,4,"FUSerial"),"-","FUMaterialDash");
accept(step(step(q,"W","FUW"),"D","FUWD"));accept(step(step(q,"M","FUM"),"T","FUMT"));accept(step(step(q,"P","FUP"),"L","FUPL"));

function runDFA(input){let current="q0";const trace=[];for(let i=0;i<input.length;i++){const from=current,ch=input[i];current=current===DEAD?DEAD:(transitions.get(current)?.get(ch)||DEAD);trace.push({step:i+1,symbol:ch===" "?"␠":ch,from,to:current,dead:current===DEAD});}return{accepted:accepting.has(current),finalState:current,trace};}
function explain(input,r){
 if(!input)return"Enter a product code before running the analyzer.";
 if(input!==input.toUpperCase())return"Use uppercase letters only. Lowercase characters are not in the defined alphabet.";
 if([...input].some(c=>!ALPHABET.includes(c)))return"Input contains a character outside the alphabet (A–Z, 0–9, hyphen). Spaces are not allowed.";
 if(r.finalState===DEAD){
  if(!/^(EL|CL|FD|BK|FU)-/.test(input))return"Unknown product prefix. Start with EL, CL, FD, BK, or FU.";
  if(input.startsWith("FD-")&&/FD-\d{4}-(00|1[3-9]|[2-9]\d)/.test(input))return"Food month must be from 01 through 12.";
  if(input.startsWith("CL-")&&/-([A-Z]+)$/.test(input)&&!/(XS|S|M|L|XL)$/.test(input))return"Clothing size must be XS, S, M, L, or XL.";
  if(input.startsWith("BK-")&&/-([A-Z]+)$/.test(input)&&!/(PB|HC)$/.test(input))return"Book edition must be PB or HC.";
  if(input.startsWith("FU-")&&/-([A-Z]+)$/.test(input)&&!/(WD|MT|PL)$/.test(input))return"Furniture material must be WD, MT, or PL.";
  return"One or more fields do not match the required format. Check the prefix, hyphens, and exact digit counts.";
 }
 return"Input ended before reaching an accepting state. Check that all required fields are present.";
}
const tests=[
["Electronics","EL-2026-00125",true],["Clothing","CL-2026-00025-XL",true],["Food","FD-2026-08-0125",true],["Books","BK-2026-0125-HC",true],["Furniture","FU-2026-0125-WD",true],
["Invalid month","FD-2026-13-0125",false],["Invalid size","CL-2026-00025-XX",false],["Invalid edition","BK-2026-0125-AB",false],["Invalid material","FU-2026-0125-WW",false],["Short serial","EL-2026-0012",false],["Extra character","EL-2026-0012A",false],["Lowercase","cl-2026-00125",false],["Month 00","FD-2026-00-0125",false]
];
const $=id=>document.getElementById(id);let total=0,acceptedCount=0,history=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function traceView(input,r){$("traceInput").textContent=input||"—";$("steps").textContent=r.trace.length+" STEPS";$("trace").innerHTML=r.trace.length?r.trace.map(t=>`<tr class="${t.dead?"dead":""}"><td>${t.step}</td><td>${esc(t.symbol)}</td><td>${esc(t.from)}</td><td>${esc(t.to)}</td></tr>`).join(""):'<tr><td colspan="4" class="empty">No symbols to process.</td></tr>';}
function renderHistory(){$("historyList").innerHTML=history.length?history.map(h=>`<div class="history-row"><code>${esc(h.input||"(empty input)")}</code><small>${h.time}</small><b class="${h.ok?"ok":"no"}">${h.ok?"ACCEPTED":"REJECTED"}</b></div>`).join(""):'<div class="history-empty">No validations yet. Analyze a code to start your history.</div>';}
function analyze(input=$("code").value){const r=runDFA(input),message=r.accepted?"The code reached an accepting state and belongs to the language.":explain(input,r);total++;if(r.accepted)acceptedCount++;$("total").textContent=String(total).padStart(2,"0");$("accepted").textContent=String(acceptedCount).padStart(2,"0");traceView(input,r);const box=$("result");box.className="result "+(r.accepted?"accepted":"rejected");$("resultIcon").textContent=r.accepted?"✓":"×";$("resultTitle").textContent=r.accepted?"Code accepted":"Code rejected";$("resultText").textContent=message;$("resultBadge").textContent=r.accepted?"ACCEPTED":"REJECTED";history.unshift({input,ok:r.accepted,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});history=history.slice(0,8);renderHistory();return r;}
function renderTests(){$("testGrid").innerHTML=tests.map((t,i)=>`<div class="test-card" data-index="${i}"><div class="test-label"><span>${String(i+1).padStart(2,"0")} · ${t[0]}</span><span>${t[2]?"✓":"×"}</span></div><code>${esc(t[1])}</code><div class="outcome">READY TO RUN</div></div>`).join("");document.querySelectorAll(".test-card").forEach(card=>card.addEventListener("click",()=>{const t=tests[Number(card.dataset.index)];$("code").value=t[1];analyze(t[1]);$("analyzer").scrollIntoView({behavior:"smooth"});}));}
function runTests(){let passed=0;tests.forEach((t,i)=>{const ok=runDFA(t[1]).accepted===t[2];if(ok)passed++;const card=document.querySelector(`[data-index="${i}"]`);card.classList.toggle("pass",ok);card.classList.toggle("fail",!ok);card.querySelector(".outcome").textContent=ok?(t[2]?"PASS · ACCEPTED":"PASS · REJECTED"):"FAIL · UNEXPECTED RESULT";card.style.borderColor=ok?"#6de0a366":"var(--red)";});$("testSummary").textContent=`${passed} / ${tests.length} test cases passed. ${passed===tests.length?"The DFA matches all expected results.":"Review the failing test cases."}`;}
$("analyze").addEventListener("click",()=>analyze());$("code").addEventListener("keydown",e=>{if(e.key==="Enter")analyze();});$("clear").addEventListener("click",()=>{$("code").value="";$("code").focus();});$("sample").addEventListener("click",()=>{const sample=tests[Math.floor(Math.random()*5)][1];$("code").value=sample;analyze(sample);});$("runTests").addEventListener("click",runTests);$("clearHistory").addEventListener("click",()=>{history=[];renderHistory();});$("theme").addEventListener("click",()=>{document.body.classList.toggle("light");$("theme").textContent=document.body.classList.contains("light")?"☾":"☼";});
renderTests();
window.ProductCodeDFA={runDFA,transitions,accepting,alphabet:ALPHABET,tests};
})();