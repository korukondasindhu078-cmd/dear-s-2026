const $=id=>document.getElementById(id);
const show=id=>document.querySelectorAll("section").forEach(s=>s.classList.toggle("on",s.id===id));
const AC=new (window.AudioContext||window.webkitAudioContext)();
const sound={},blobs={};
async function get(path){const r=await fetch(path);if(!r.ok)throw new Error(path);return r}
// Everything is downloaded before the title can be tapped, so nothing buffers mid-film.
const ready=Promise.all([
...["in","s1","s2","s3","s4","s5","rw"].map(async n=>{const b=await(await get(`${n}.mp3`)).arrayBuffer();sound[n]=await AC.decodeAudioData(b)}),
..."a b c d e f g h i j k l m n o rewind".split(" ").map(async k=>{blobs[k]=URL.createObjectURL(await(await get(`${k}.mp4`)).blob())})]);
function play(name,{vol=.22,fade=1.5,loop=false,at=0,dur}={}){const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=sound[name];s.loop=loop;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+fade);s.connect(g).connect(AC.destination);s.start(t,at,loop?undefined:dur);
return{stop(f=1.2){const n=AC.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+f);s.stop(n+f+.05)}}}
let score=null;
function music(n){score&&score.stop();score=n?play(n,{loop:true}):null}
// Pausing the audio clock and videos together keeps them in step when the app is left.
let resume=[];
document.addEventListener("visibilitychange",()=>{if(document.hidden){AC.suspend();resume=[...document.querySelectorAll("video")].filter(v=>!v.paused&&!v.ended);resume.forEach(v=>v.pause())}else{AC.resume();resume.forEach(v=>v.play())}});
const wait=s=>new Promise(r=>{let t=0,last=performance.now();(function tick(now){if(!document.hidden)t+=Math.min(now-last,100)/1000;last=now;t>=s?r():requestAnimationFrame(tick)})(last)});
