function ffPvCss(){if(document.getElementById("ffPvCss"))return;var s=document.createElement("style");s.id="ffPvCss";s.textContent=[
"#ffApp .ffsim{margin-top:11px;padding-top:11px;border-top:1px dashed rgba(127,127,127,.3)}",
"#ffApp .ffsim .hd{font-size:12.5px;font-weight:700;opacity:.8;margin-bottom:8px}",
"#ffApp .ffsim .cols{display:flex;align-items:center;gap:8px;direction:rtl}",
"#ffApp .ffsim .c{flex:1;text-align:center;border-radius:12px;padding:8px 4px;background:rgba(127,127,127,.09)}",
"#ffApp .ffsim .c small{display:block;font-size:11.5px;opacity:.7;margin-bottom:2px}",
"#ffApp .ffsim .c b{font-size:clamp(14px,4.4vw,18px);font-weight:800;font-variant-numeric:tabular-nums;direction:ltr;display:inline-block}",
"#ffApp .ffsim .c.af{background:rgba(255,171,1,.13);box-shadow:inset 0 0 0 1px rgba(255,171,1,.55)}",
"#ffApp .ffsim .c.af b{color:#FFAB01}",
"#ffApp .ffsim .ar{font-size:18px;color:#FFAB01;flex:none}",
"#ffApp .ffsim .bar{height:7px;border-radius:7px;background:rgba(127,127,127,.18);margin-top:10px;overflow:hidden}",
"#ffApp .ffsim .bar i{display:block;height:100%;width:0;border-radius:7px;background:linear-gradient(90deg,#FFAB01,#FFD166);transition:width 1.4s cubic-bezier(.2,.8,.2,1)}",
"#ffApp .ffsim .pl{font-size:12.5px;margin-top:7px;font-weight:700;color:#22A06B}",
"#ffApp .ffsim .nt{font-size:11px;opacity:.6;margin-top:4px}",
"#ffApp [data-now]{overflow:hidden;position:relative}",
"#ffApp [data-now]::after{content:'';position:absolute;top:0;bottom:0;width:45%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);animation:ffpvSh 3.6s ease-in-out 1.2s infinite;pointer-events:none}",
"#ffApp [data-now].ffnud{animation:ffpvNd .6s ease 2}",
"@keyframes ffpvSh{0%{left:-60%}28%,100%{left:130%}}",
"@keyframes ffpvNd{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}",
"@media (prefers-reduced-motion:reduce){#ffApp [data-now]::after{display:none}#ffApp [data-now].ffnud{animation:none}#ffApp .ffsim .bar i{transition:none}}"
].join("");document.head.appendChild(s)}
function ffPvNum(n){n=+n||0;if(n>=1e6)return(Math.round(n/1e5)/10+"").replace(/[.]0$/,"")+"M";if(n>=1e4)return(Math.round(n/100)/10+"").replace(/[.]0$/,"")+"K";return n.toLocaleString("en-US")}
function ffPvLQ(b){var s=b.textContent.replace(/,/g,""),m=s.match(/([0-9]+(?:[.][0-9]+)?)[ ]*(ألف|الف|k|مليون|m)?[ ]*(?:متابع|مشترك|follower|subscriber)/i)||s.trim().match(/^([0-9]+(?:[.][0-9]+)?)[ ]*(ألف|الف|k|مليون|m)?/i);if(!m)return 0;var n=+m[1],u=(m[2]||"").toLowerCase();/ألف|الف|^k$/.test(u)&&(n*=1e3);/مليون|^m$/.test(u)&&(n*=1e6);return n>=10?Math.round(n):0}
function ffPvQty(t,sel){var q=0;[].forEach.call(t.querySelectorAll("[data-opt]"),function(o){if(q||o.offsetParent===null)return;if(o.getAttribute("data-multi")==="1"){[].forEach.call(o.querySelectorAll("button[data-v].on"),function(b){q+=ffPvLQ(b)});return}var b=sel&&sel[o.getAttribute("data-opt")];b=b&&b.isConnected&&b.classList.contains("on")?b:o.querySelector("button[data-v].on");b&&(q=ffPvLQ(b))});return q}
function ffPvCount(el,from,to,ms){var t0=null,red=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(red){el.textContent=Math.round(to).toLocaleString("en-US");return}function st(ts){t0=t0||ts;var p=Math.min(1,(ts-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=Math.round(from+(to-from)*e).toLocaleString("en-US");p<1&&el.isConnected?requestAnimationFrame(st):el.textContent=Math.round(to).toLocaleString("en-US")}requestAnimationFrame(st)}
function ffPv(t,e){try{
ffPvCss();var nm=String(e.name||""),FOL=/متابع|مشترك|followers|subscribers/i.test(nm)&&!/لايك|إعجاب|اعجاب|مشاهد|تعليق|للبيع|حساب جاهز/.test(nm),UN=/سناب|snap|يوتيوب|youtube/i.test(nm)?"مشترك":"متابع";
var cur=null,box=null,SEL={};
function sim(){if(!FOL||!box||!box.isConnected)return;var s=box.querySelector(".ffsim");s&&s.remove();if(!cur||cur.followers==null||(!cur.followers&&/سناب|snap/i.test(nm)))return;var q=ffPvQty(t,SEL);if(!q)return;var a=+cur.followers,z=a+q;
box.insertAdjacentHTML("beforeend",'<div class="ffsim"><div class="hd">محاكاة حسابك بعد الطلب</div><div class="cols"><div class="c"><small>الحين</small><b>'+a.toLocaleString("en-US")+'</b></div><span class="ar">←</span><div class="c af"><small>بعد الطلب</small><b data-to>'+a.toLocaleString("en-US")+'</b></div></div><div class="bar"><i></i></div><div class="pl">+'+q.toLocaleString("en-US")+" "+UN+" جديد"+(a>=50&&q/a>=.01?" (زيادة "+(q/a*100>=1000?"أكثر من 10 أضعاف":Math.round(q/a*100)+"٪")+")":"")+'</div><div class="nt">تقديري حسب الباقة المختارة، والوصول يكون خلال مدة التنفيذ</div></div>');
var bx=box.querySelector(".ffsim"),bi=bx.querySelector(".bar i");requestAnimationFrame(function(){bi.style.width="100%"});ffPvCount(bx.querySelector("[data-to]"),a,z,1400)}
t.addEventListener("ffpv",function(ev){var j=ev.detail||{};box=ev.target.querySelector?ev.target.querySelector(".ffpv"):null;cur=j.kind==="video"?null:j;sim();if(cur&&!cur.private){var bn=t.querySelector("[data-now]");bn&&(bn.classList.remove("ffnud"),void bn.offsetWidth,bn.classList.add("ffnud"))}});
t.addEventListener("click",function(ev){var bt=ev.target.closest("[data-opt] button[data-v]");if(!bt)return;SEL[bt.closest("[data-opt]").getAttribute("data-opt")]=bt;setTimeout(sim,30)});
}catch(z){}}
