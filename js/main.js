const $=s=>document.querySelector(s);
const rv=$("#rvid");$("#rplay").addEventListener("click",()=>{$("#reel").classList.add("on");rv.controls=true;rv.play().catch(()=>{})});
const root=document.documentElement;
try{const s=localStorage.getItem("theme");if(s)root.dataset.theme=s}catch(_){}
$("#tgl").addEventListener("click",()=>{const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
root.dataset.theme=dark?"light":"dark";try{localStorage.setItem("theme",root.dataset.theme)}catch(_){}});
const els=document.querySelectorAll(".rv");els.forEach(e=>{const sb=[...e.parentNode.children].filter(c=>c.classList.contains("rv"));e.style.setProperty("--d",Math.min(sb.indexOf(e),8)*.08+"s")});
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add("in"));
const fd=$("#fdlg");
document.querySelectorAll(".shot").forEach(b=>b.addEventListener("click",()=>{const im=b.querySelector("img");$("#fimg").src=im.src;$("#fimg").alt=im.alt;$("#fcap").textContent=b.querySelector(".tr").firstChild.textContent;fd.showModal()}));
$("#fclose").addEventListener("click",()=>fd.close());
fd.addEventListener("click",e=>{if(e.target===fd)fd.close()});
const vids=[...document.querySelectorAll(".reel video,.vwrap video")];
vids.forEach(v=>v.addEventListener("play",()=>vids.forEach(o=>o!==v&&o.pause())));
document.querySelectorAll(".vwrap").forEach(w=>w.querySelector(".play").addEventListener("click",()=>{const v=w.querySelector("video");w.classList.add("on");v.controls=true;v.play().catch(()=>{})}));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{const d=document.getElementById(b.dataset.open);d.showModal();d.scrollTop=0;document.documentElement.style.overflow="hidden"}));
document.querySelectorAll(".cdlg").forEach(d=>{d.querySelector(".cx").addEventListener("click",()=>d.close());d.addEventListener("close",()=>{d.querySelectorAll("video").forEach(v=>v.pause());document.documentElement.style.overflow=""})});
(()=>{const els=document.querySelectorAll(".cnt");const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const run=el=>{const to=+el.dataset.to;if(reduce){el.textContent=to;return}const t0=performance.now(),d=2200;
const step=t=>{const k=Math.min((t-t0)/d,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
if("IntersectionObserver" in window&&!reduce){els.forEach(e=>e.textContent="0");const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){run(x.target);io.unobserve(x.target)}}),{threshold:.6});els.forEach(e=>io.observe(e))}})();
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[role=button]")){e.preventDefault();e.target.click()}});
const pr=document.createElement("div");pr.id="prog";document.body.appendChild(pr);const hd=document.querySelector("header");let tk=false;
const onS=()=>{tk=false;const h=document.documentElement.scrollHeight-innerHeight;pr.style.transform="scaleX("+(h>0?Math.min(scrollY/h,1):0)+")";hd.classList.toggle("scrolled",scrollY>12)};
addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
const nl=[...document.querySelectorAll("nav a[href^='#']")],nm=new Map(nl.map(a=>[a.getAttribute("href").slice(1),a]));
if("IntersectionObserver" in window){const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){nl.forEach(a=>a.classList.remove("act"));const a=nm.get(x.target.id);a&&a.classList.add("act")}}),{rootMargin:"-45% 0px -50% 0px"});nm.forEach((a,id)=>{const s=document.getElementById(id);s&&so.observe(s)})}
(()=>{
const cv=document.createElement("canvas");cv.id="stars";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
const cx=cv.getContext("2d"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W=0,H=0,S=[],sh=null,next=performance.now()+5000;
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const cols=["207,230,255","207,230,255","207,230,255","156,203,242","156,203,242","245,230,192"];
function draw(t){cx.clearRect(0,0,W,H);const sy=scrollY;
for(const s of S){const y=(((s.y-t*s.v-sy*s.dp)%H)+H)%H,al=s.a*(reduce?1:.55+.45*Math.sin(t*.001*s.s+s.p))*1.05;
cx.beginPath();cx.fillStyle="rgba("+s.c+","+al+")";cx.arc(s.x,y,s.r,0,6.283);cx.fill();
if(s.r>1.05){cx.beginPath();cx.fillStyle="rgba("+s.c+","+al*.18+")";cx.arc(s.x,y,s.r*3,0,6.283);cx.fill()}}
if(reduce)return;
if(!sh&&t>next)sh={x:W*.1+Math.random()*W*.8,y:Math.random()*H*.35,t0:t};
if(sh){const k=(t-sh.t0)/1000;if(k>1){sh=null;next=t+7000+Math.random()*7000}else{const x=sh.x+k*380,y=sh.y+k*190,g=cx.createLinearGradient(x,y,x-90,y-45);g.addColorStop(0,"rgba(220,238,255,"+.55*(1-k)+")");g.addColorStop(1,"rgba(220,238,255,0)");cx.strokeStyle=g;cx.lineWidth=1.4;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-90,y-45);cx.stroke()}}}
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
const n=Math.max(60,Math.min(240,Math.round(W*H/7500)));
S=Array.from({length:n},()=>{const q=Math.random();return{x:Math.random()*W,y:Math.random()*H,r:.45+q*1.45,a:.28+Math.random()*.55,s:.6+Math.random()*1.6,p:Math.random()*6.28,v:.004+q*.02,dp:.02+q*.16,c:cols[Math.floor(Math.random()*cols.length)]}});
if(reduce)draw(0)}
size();addEventListener("resize",size);
if(!reduce){const loop=t=>{if(isDark())draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{const d=document.getElementById(b.dataset.open);d&&d.prepend(cv)}));
document.querySelectorAll(".cdlg").forEach(d=>d.addEventListener("close",()=>document.body.prepend(cv)));
})();

