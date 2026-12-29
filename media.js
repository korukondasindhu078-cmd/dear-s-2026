const $=id=>document.getElementById(id);
const show=id=>document.querySelectorAll("section").forEach(s=>s.classList.toggle("on",s.id===id));
const AC=new (window.AudioContext||window.webkitAudioContext)();
// iPhone: let the recap be heard even with the ring switch on silent (newer Safari).
try{navigator.audioSession.type="playback"}catch(e){}
const sound={},blobs={},jobs={};
// Downloads one file. Gives up only if no data arrives for 15 seconds.
async function fetchFile(path){const stop=new AbortController();let timer;const alive=()=>{clearTimeout(timer);timer=setTimeout(()=>stop.abort(),15000)};
try{alive();const r=await fetch(path,{signal:stop.signal});if(!r.ok)throw new Error(r.status+" "+path);
if(!r.body)return await r.blob();const reader=r.body.getReader(),parts=[];
for(;;){const{done,value}=await reader.read();if(done)break;parts.push(value);alive()}
return new Blob(parts,{type:r.headers.get("content-type")||""})}finally{clearTimeout(timer)}}
const isSound=n=>/^(in|rw|s\d)$/.test(n);
// Each file is requested once; one retry, and a failure never stops the film.
function need(n){return jobs[n]||(jobs[n]=(async()=>{const path=n+(isSound(n)?".mp3":".mp4");
for(let t=0;t<2;t++){try{const b=await fetchFile(path);
if(isSound(n))sound[n]=await AC.decodeAudioData(await new Response(b).arrayBuffer());else blobs[n]=URL.createObjectURL(b);return true}
catch(e){console.warn(path,e.message)}}return false})())}
const SCENES=[["in","s1","a","b","c","d"],["s2","e","f","g","h","i","j"],["s3","k"],["s4","l","m","n"],["s5","o"],["rw","rewind"]];
// One file at a time, scene by scene, so a slow phone isn't pulled in many directions.
let queue=Promise.resolve();
function prepare(i){return SCENES[i]&&(SCENES[i].job||(SCENES[i].job=queue=queue.then(async()=>{for(const n of SCENES[i])await need(n)})))}
// Waits for a download, showing the indicator only if it takes noticeably long. Never waits forever.
async function hold(job,max=30){let done=false;job.then(()=>done=true);await Promise.race([job,wait(.5)]);if(done)return;
$("wait").hidden=false;await Promise.race([job,wait(max)]);$("wait").hidden=true}
function play(name,{vol=.22,fade=1.5,loop=false,at=0,dur}={}){if(!sound[name])return{stop(){}};const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=sound[name];s.loop=loop;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+fade);s.connect(g).connect(AC.destination);s.start(t,at,loop?undefined:dur);
return{stop(f=1.2){const n=AC.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+f);s.stop(n+f+.05)}}}
let score=null;
let track=null;
function music(n){score&&score.stop();track=n;score=n?play(n,{loop:true}):null;
if(n&&!sound[n])need(n).then(ok=>{if(ok&&track===n)score=play(n,{loop:true})})}
// Pausing the audio clock and videos together keeps them in step when the app is left.
let resume=[];
document.addEventListener("visibilitychange",()=>{if(document.hidden){AC.suspend();resume=[...document.querySelectorAll("video")].filter(v=>!v.paused&&!v.ended);resume.forEach(v=>v.pause())}else{AC.resume();resume.forEach(v=>v.play())}});
const wait=s=>new Promise(r=>{let t=0,last=performance.now();(function tick(now){if(!document.hidden)t+=Math.min(now-last,100)/1000;last=now;t>=s?r():requestAnimationFrame(tick)})(last)});
