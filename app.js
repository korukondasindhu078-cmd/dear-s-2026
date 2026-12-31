// Wishing Garden address (the #phrase is added from the recap link).
const GARDEN="https://korukondasindhu078-cmd.github.io/dear-s-wishing-garden/";
const $=id=>document.getElementById(id);
const show=id=>document.querySelectorAll("section").forEach(s=>s.classList.toggle("on",s.id===id));
const wait=s=>new Promise(r=>{let t=0,last=performance.now();(function tick(now){if(!document.hidden)t+=Math.min(now-last,100)/1000;last=now;t>=s?r():requestAnimationFrame(tick)})(last)});
try{navigator.audioSession.type="playback"}catch(e){}
const sting=new Audio("in.mp3");sting.preload="auto";
const cold=$("cold"),main=$("main");
const play=()=>{sting.currentTime=0;sting.play().catch(()=>{})};
async function intro(){const box=$("emblem");box.innerHTML="";const letters=[];
for(const word of ["DEAR","S"]){const w=box.appendChild(document.createElement("div"));w.className="w";
for(const c of word){const l=w.appendChild(document.createElement("span"));l.className="l";
for(let z=0;z<14;z++){const i=l.appendChild(document.createElement("i"));i.textContent=c;i.style.transform=`translateZ(${-z*2}px)`}
const face=l.appendChild(document.createElement("b"));face.textContent=c;face.style.transform="translateZ(1px)";letters.push(l)}}
const T={duration:4830,fill:"forwards"};
$("glow").animate([{opacity:0},{opacity:.6,offset:.1},{opacity:1,offset:.6},{opacity:.7,offset:.88},{opacity:0}],T);
letters.forEach((l,n)=>{const s=(n-2)*.018,side=n%2?1:-1;l.animate([
{opacity:0,transform:"translate3d(0,-95vh,200px) rotateX(85deg) rotateZ("+side*25+"deg)",offset:0},
{opacity:0,transform:"translate3d(0,-95vh,200px) rotateX(85deg) rotateZ("+side*25+"deg)",offset:.1+s},
{opacity:1,transform:"translate3d(0,6vh,260px) rotateX(-55deg) scaleY(1.8)",offset:.29+s},
{opacity:1,transform:"translate3d(0,-2vh,90px) rotateY("+side*75+"deg) scaleX(.5) skewY("+side*18+"deg)",offset:.4+s},
{opacity:1,transform:"translate3d(0,0,20px) rotateY("+side*-28+"deg) scaleY(.85)",offset:.5+s},
{opacity:1,transform:"translate3d(0,0,0) rotateY(-12deg)",offset:.6+s},
{opacity:1,transform:"translate3d(0,0,40px) rotateY(10deg)",offset:.89},
{opacity:0,transform:"translate3d(0,0,500px) rotateY(10deg)"}],T)});
$("sweep").animate([{transform:"translateX(-400%) rotate(14deg)",offset:0},{transform:"translateX(-400%) rotate(14deg)",offset:.54},{transform:"translateX(450%) rotate(14deg)",offset:.76},{transform:"translateX(450%) rotate(14deg)"}],T);
play("in",{vol:.9,fade:.05});await wait(4.83)}
// Phones may refuse to start sound on their own; a tap then carries on from the same place.
function start(v){v.play().catch(()=>{$("again").hidden=false;$("again").onclick=()=>{$("again").hidden=true;v.play()}})}
for(const v of [cold,main]){v.onwaiting=()=>$("wait").hidden=false;v.onplaying=v.oncanplay=()=>$("wait").hidden=true;
v.onerror=()=>{$("wait").hidden=true;$("again").hidden=false;$("again").textContent="Couldn’t load. Tap to retry";$("again").onclick=()=>location.reload()}}
async function intermission(){show("intro");await intro();cold.hidden=true;main.hidden=false;show("film");start(main)}
$("open").onclick=()=>show("letter");
$("begin").onclick=()=>{$("begin").disabled=true;
// unlock both sounds during the tap, as iPhone requires
for(const m of [sting,main]){m.muted=true;m.play().then(()=>{m.pause();m.currentTime=0;m.muted=false}).catch(()=>m.muted=false)}
show("film");start(cold);cold.onended=intermission};
document.addEventListener("visibilitychange",()=>{if(document.hidden)[cold,main,sting].forEach(m=>{m.was=!m.paused&&!m.ended;m.pause()});else [cold,main,sting].forEach(m=>m.was&&m.play().catch(()=>{}))});
main.onended=()=>finale();
new Image().src="garden-bg.jpg";
async function finale(){
show("closing");await wait(6);
show("post");await wait(4.5); // the pause that feels like the end
const p=$("ps");
for(const [text,hold] of [["Wait...",1.6],["You thought that was all?",2.2],["We’ve only turned the page.",2.8]]){
p.textContent=text;p.style.opacity=1;await wait(.8+hold);p.style.opacity=0;await wait(1)}
show("dawn");await wait(1);
for(let i=0;i<16;i++){const d=document.createElement("i");d.style.cssText=`left:${6+(i*37)%88}%;--s:${5+(i*7)%9}px;animation-delay:${(i*.28).toFixed(2)}s;animation-duration:${6+i%4}s`;$("lights").append(d)}
await wait(1.5);$("scene").style.opacity=1;await wait(4);
if(!GARDEN)return;
// The secret phrase travels from the recap link to the garden, so it never sits in this code.
const url=GARDEN+location.hash;$("enter").href=url;$("enter").hidden=false;
await wait(1.2);$("dawn").classList.add("leaving");await wait(1.2);location.assign(url)}
addEventListener("pageshow",e=>{if(e.persisted)$("dawn").classList.remove("leaving")});
