const decks=[...document.querySelectorAll("#stage video")];let live=0;
function load(v,k){if(v.dataset.k===k)return v.ready;v.dataset.k=k;v.ready=new Promise((ok,no)=>{v.oncanplaythrough=ok;v.onerror=no;setTimeout(ok,4000);v.src=blobs[k];v.load()});return v.ready}
// Plays clips back to back: the next one is decoded on the hidden deck while this one runs.
async function reel(keys){$("stage").style.opacity=1;
for(let i=0;i<keys.length;i++){const next=decks[1-live];try{await load(next,keys[i])}catch(e){console.error("clip",keys[i]);continue}
next.currentTime=0;const done=new Promise(r=>{next.onended=r});await next.play();next.classList.add("live");decks[live].classList.remove("live");live=1-live;
if(keys[i+1]){const spare=decks[1-live];setTimeout(()=>load(spare,keys[i+1]).catch(()=>{}),300)}
await done}
$("stage").style.opacity=0}
async function line(text,extra=0){const p=$("line");p.textContent=text;p.style.opacity=1;await wait(.9+1.6+text.split(" ").length*.34+extra);p.style.opacity=0;await wait(.9+.45)}
const words=async(...all)=>{$("film").classList.remove("cap");for(const t of all)await line(...[].concat(t))};
// Footage with captions below it: one line at a time, never on top of a face.
async function shot(keys,...captions){$("film").classList.toggle("cap",captions.length>0);
await Promise.all([reel([...keys]),(async()=>{for(const t of captions)await line(t)})()]);await wait(.3)}
async function chapter(track,pause=1){music(null);await wait(pause+1.2);music(track);await wait(.6)}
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
async function film(){
await chapter("s1",0);
await words("It began with two people who already knew each other…","but perhaps hadn’t quite realised how much there was still to discover.");
await shot("ab","What started with a few conversations gradually became a story of its own.");
await shot("c","And before long, there was a little more to look forward to in an ordinary day.");
await words("New feelings.","A few firsts.",["And the beginning of something neither of us had quite planned.",1]);await shot("d");
await chapter("s2");
await shot("e","Of course, it wasn’t all sweet conversations and perfect timing.");
await words("There were arguments over absolutely nothing…","moments of being dramatic for no particular reason…","and enough teasing to keep both sides occupied.");
await shot("fgh","Somehow, we managed to turn the smallest things into entire conversations.","And the most random moments into inside jokes.");
await shot("ij");
await chapter("s3",1.8);
await words("We didn’t get every moment right.","We didn’t always understand each other straight away.");
await shot("k","But there was a lot more to this story than the difficult chapters.");
await words("There was laughter.","There was comfort.","There were little efforts that meant more than they probably looked.",["And there were moments when simply having each other around was enough.",1.2]);
await chapter("s4",1.4);
await shot("lmn","Looking back, it’s strange how all these little scenes…","the conversations, the chaos, the unexpected turns…","somehow became one whole year.");
await words(["A year we couldn’t have scripted.",1],["A year we certainly couldn’t have predicted.",1.6]);
await chapter("s5",1.8);
await shot("o");await wait(1);
await words("And after everything this year had to offer…",["somehow, it all comes down to moments like these.",1],["Maybe that’s what made this year ours.",2.5]);
music(null);await wait(1.5);
play("rw",{vol:.5,fade:.05,dur:2}); // once, never looped
await reel(["rewind"]);
await wait(1.8);
await words("And that’s how the 2026 season…",["…came to an end.",1]);
}
$("open").disabled=true;
ready.then(()=>$("open").disabled=false).catch(e=>{console.error(e);document.querySelector("#title span").textContent="A FILE IS MISSING — RELOAD"});
$("open").onclick=async()=>{$("open").disabled=true;AC.resume();decks.forEach(v=>v.play().catch(()=>{}));load(decks[1],"a").catch(()=>{});
show("intro");await wait(1);await intro();show("film");await film()};
