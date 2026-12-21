const KEY = "washy-oazz-project-v2";
const defaults = {
  title: "THE LAST BROADCAST – Transmission 001: Adresa",
  premise: "Televizní stanice začne vysílat nouzová hlášení, která předpovídají události v konkrétních domech.",
  format: "short", mood: "Analogový / VHS",
  story: `Ve dvě čtrnáct ráno se v celém městě samy zapnuly televize.

Na obrazovce se objevilo nouzové hlášení.

„Zůstaňte uvnitř. Ať se ozve kdokoli, neotvírejte dveře.“

Obraz na chvíli zhasl.

O třicet sekund později se vysílání obnovilo. Tentokrát se na obrazovce objevil název ulice. Pak číslo domu.

Byla to adresa ředitele televizní stanice.

Zavolal policii. Než mu někdo stačil odpovědět, hlášení se změnilo.

„Oprava: událost už začala.“

Za jeho zády se zapnula televize. Ukazovala místnost, ve které právě stál.

A přímo za ním stála ještě jedna postava.`,
  tasks: [["script","Scénář dokončen"],["review","Scénář zkontrolován"],["voice","Namluvení hotové"],["visuals","Obrazové materiály připravené"],["edit","Video sestaveno"],["sound","Zvuk a titulky zkontrolovány"],["publish","Video nahráno na YouTube"]],
  checked: {}, scenes: [], updated: null
};
let state = load();
const $ = id => document.getElementById(id);
function load(){try{const saved=localStorage.getItem(KEY)||localStorage.getItem("washy-oazz-project-v1");return saved?{...structuredClone(defaults),...JSON.parse(saved)}:structuredClone(defaults)}catch{return structuredClone(defaults)}}
function syncInputs(){state.title=$("episodeTitle").value;state.premise=$("premise").value;state.format=$("format").value;state.mood=$("mood").value;state.story=$("story").value}
function persist(){syncInputs();state.updated=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(state));$("savedAt").textContent="Uloženo "+new Date(state.updated).toLocaleTimeString("cs-CZ",{hour:"2-digit",minute:"2-digit"});$("saveState").textContent="● Uloženo lokálně";renderTasks()}
function markDirty(){$("saveState").textContent="● Neuložené změny";clearTimeout(markDirty.timer);markDirty.timer=setTimeout(persist,700)}
function renderTasks(){const root=$("tasks");root.replaceChildren();state.tasks.forEach(([id,label])=>{const row=document.createElement("label");row.className="task"+(state.checked[id]?" done":"");const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!state.checked[id];cb.addEventListener("change",()=>{state.checked[id]=cb.checked;persist()});const span=document.createElement("span");span.textContent=label;row.append(cb,span);root.append(row)});const n=state.tasks.filter(([id])=>state.checked[id]).length;$("progress").textContent=`${n} / ${state.tasks.length}`;$("statusText").textContent=n===state.tasks.length?"Epizoda připravena":n===0?"Projekt připraven":`Rozpracováno: ${n} z ${state.tasks.length}`}
function download(name,content,type="text/plain;charset=utf-8"){const blob=new Blob(["\ufeff",content],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function safeName(s){return (s||"washy-oazz").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)||"washy-oazz"}
function makeDraft(){const p=$("premise").value.trim();if(!p){alert("Nejdřív napiš základní nápad příběhu.");$("premise").focus();return}const long=$("format").value==="long";const opening=$("mood").value==="Nouzové vysílání"?"POZOR. Následující zpráva je určena všem obyvatelům.":"Toto vysílání nebylo naplánováno.";
const lines=long?[
"Záznam číslo 001. Čas přijetí: 02:14.",
opening,
p,
"Nejdřív si toho nikdo nevšímal. Obraz občas přeskočil a zvuk se na okamžik ztratil.",
"Pak se ve vysílání objevila informace, kterou nemohl znát žádný člověk ve studiu.",
"Operátor zkusil přenos vypnout. Obrazovka ale zůstala zapnutá.",
"Na monitoru se objevila další zpráva: „Jestli to sledujete, už jste součástí záznamu.“",
"V archivu se později našel poslední snímek. Studio bylo prázdné.",
"Vysílání přesto pokračovalo.",
"Záznam končí. Signál zůstává aktivní."
]:[
"Ve 02:14 se bez varování zapnul nouzový signál.",
opening,
p,
"Obraz se na okamžik rozpadl. Když se vrátil, na obrazovce už bylo něco jiného.",
"Moderátor ztichl. Tohle nebylo v připraveném scénáři.",
"Pak se ozval hlas: „Nedívejte se za sebe.“",
"Záznam skončil. Televize ale zůstala zapnutá."
];$("story").value=lines.join("\n\n");if(!$("episodeTitle").value.trim())$("episodeTitle").value="THE LAST BROADCAST – Transmission 001";markDirty();buildScenes()}
function buildScenes(){const text=$("story").value.trim();if(!text){alert("Nejdřív vlož scénář.");return}const chunks=text.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);const labels=["Úvodní obraz / establishing shot","Detail důležitého předmětu nebo místa","Hlavní informace / první zlom","Rušení signálu / přechod","Odhalení / nejdůležitější moment","Závěrečný obraz / dozvuk"];state.scenes=chunks.map((line,i)=>({text:line,visual:labels[Math.min(i,labels.length-1)],done:false}));renderScenes();persist()}
function renderScenes(){const root=$("sceneList");root.replaceChildren();$("sceneCount").textContent=state.scenes.length+" ZÁBĚRŮ";if(!state.scenes.length){const p=document.createElement("p");p.className="empty";p.textContent="Nejdřív vlož scénář a stiskni „Vytvořit plán scén“.";root.append(p);return}state.scenes.forEach((s,i)=>{const card=document.createElement("article");card.className="scene";const top=document.createElement("div");top.className="scene-top";const b=document.createElement("b");b.textContent="ZÁBĚR "+String(i+1).padStart(2,"0");const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!s.done;cb.setAttribute("aria-label","Záběr hotový");cb.addEventListener("change",()=>{s.done=cb.checked;persist()});top.append(b,cb);const quote=document.createElement("p");quote.textContent=s.text;const label=document.createElement("label");label.textContent="Co má být vidět";const field=document.createElement("textarea");field.rows=2;field.value=s.visual;field.addEventListener("input",()=>{s.visual=field.value;markDirty()});card.append(top,quote,label,field);root.append(card)})}
function sceneText(){return state.scenes.map((s,i)=>`ZÁBĚR ${i+1}\nVoiceover: ${s.text}\nObraz: ${s.visual}\nHotovo: ${s.done?"ano":"ne"}`).join("\n\n")}
function handoff(){syncInputs();const prompt=`Pokračujeme v projektu Washy Oazz – český analog horror pro YouTube.\nNÁZEV: ${state.title}\nNÁPAD: ${state.premise}\nFORMÁT: ${state.format}\nATMOSFÉRA: ${state.mood}\nSCÉNÁŘ:\n${state.story}\n\nPLÁN SCÉN:\n${sceneText()}\n\nÚKOLY:\n${state.tasks.map(([id,label])=>(state.checked[id]?"[x] ":"[ ] ")+label).join("\n")}\n\nNevydávej návrhy za hotové výstupy. Neutrácet kredity ani nic nepublikovat bez výslovného souhlasu.`;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(prompt).then(()=>alert("Podklady zkopírovány.")).catch(()=>download("washy-oazz-predani.txt",prompt));else download("washy-oazz-predani.txt",prompt)}
function hydrate(){$("episodeTitle").value=state.title;$("premise").value=state.premise;$("format").value=state.format;$("mood").value=state.mood;$("story").value=state.story;renderTasks();renderScenes();if(state.updated)$("savedAt").textContent="Naposledy "+new Date(state.updated).toLocaleString("cs-CZ")}
["episodeTitle","premise","format","mood","story"].forEach(id=>$(id).addEventListener("input",markDirty));
$("saveBtn").addEventListener("click",persist);$("generateBtn").addEventListener("click",makeDraft);$("buildScenesBtn").addEventListener("click",buildScenes);$("copyBtn").addEventListener("click",handoff);
$("clearBtn").addEventListener("click",()=>{if(!confirm("Opravdu začít nový prázdný projekt? Neuložený obsah bude nahrazen."))return;state={...structuredClone(defaults),title:"",premise:"",story:"",checked:{},scenes:[]};hydrate();persist()});
$("exportScenesBtn").addEventListener("click",()=>{syncInputs();download(safeName(state.title)+"-plan-scen.txt",sceneText()||"Plán scén zatím není vytvořen.")});
$("voiceBtn").addEventListener("click",()=>{const t=$("story").value.trim();if(!t){alert("Nejdřív napiš scénář.");return}if(!("speechSynthesis"in window)){alert("Tento prohlížeč nepodporuje hlasové čtení.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="cs-CZ";u.rate=.92;const voices=speechSynthesis.getVoices();const v=voices.find(x=>x.lang.toLowerCase().startsWith("cs"));if(v)u.voice=v;u.onstart=()=>$("voiceStatus").textContent="Přehrává se hlas zařízení…";u.onend=()=>$("voiceStatus").textContent="Namluvení dokončeno.";u.onerror=()=>$("voiceStatus").textContent="Hlas se nepodařilo přehrát.";speechSynthesis.speak(u)});
$("stopVoiceBtn").addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();$("voiceStatus").textContent="Přehrávání zastaveno."});
$("exportBtn").addEventListener("click",()=>{persist();download("washy-oazz-memory.json",JSON.stringify(state,null,2),"application/json")});
$("packBtn").addEventListener("click",()=>{persist();const content=`WASHY OAZZ STUDIO – PRODUKČNÍ PODKLADY\n\nNÁZEV: ${state.title}\nNÁPAD: ${state.premise}\nFORMÁT: ${state.format}\nATMOSFÉRA: ${state.mood}\n\nSCÉNÁŘ / VOICEOVER\n\n${state.story}\n\nPLÁN SCÉN\n\n${sceneText()}\n\nCHECKLIST\n${state.tasks.map(([id,label])=>(state.checked[id]?"[x] ":"[ ] ")+label).join("\n")}\n`;download(safeName(state.title)+"-produkce.txt",content)});
$("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());if(!incoming.title&&!incoming.story)throw Error("bad");state={...structuredClone(defaults),...incoming};persist();hydrate();alert("Záloha obnovena.")}catch{alert("Soubor není platná záloha Washy Oazz.")}e.target.value=""});
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
hydrate();

// --- Android-friendly video renderer (Canvas + MediaRecorder; no API or credits) ---
let renderStop = false;
let renderBusy = false;
const videoCanvas = document.getElementById("videoCanvas");
const renderCtx = videoCanvas?.getContext("2d");
const renderButton = document.getElementById("renderVideoBtn");
const cancelButton = document.getElementById("cancelVideoBtn");
const renderStatus = document.getElementById("renderStatus");
const renderProgress = document.getElementById("renderProgress");
const downloadVideo = document.getElementById("downloadVideo");
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,maxLines=4){
  const words=String(text||"").split(/\s+/);let line="",lines=[];
  for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}
  if(line)lines.push(line);lines=lines.slice(0,maxLines);
  lines.forEach((v,i)=>ctx.fillText(v,x,y+i*lineHeight));
}
function drawHorrorFrame(ctx,w,h,scene,index,total,elapsed,seconds){
  const t=elapsed/seconds;const pulse=.5+.5*Math.sin(elapsed*2.2+index);
  const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#151923");g.addColorStop(.52,"#080a10");g.addColorStop(1,"#240d13");
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.globalAlpha=.13;ctx.strokeStyle="#b9c3d6";ctx.lineWidth=1;
  for(let i=0;i<18;i++){const y=((i/18*h)+(elapsed*19)%h)%h;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  ctx.restore();
  ctx.save();ctx.globalAlpha=.08+pulse*.05;ctx.fillStyle="#e24d58";ctx.beginPath();ctx.arc(w*.5,h*.43,w*(.12+t*.12),0,Math.PI*2);ctx.fill();ctx.restore();
  ctx.fillStyle="#e24d58";ctx.font="bold "+Math.round(w*.035)+"px monospace";ctx.fillText("WASHY OAZZ // REC ●",w*.07,h*.075);
  ctx.fillStyle="#8792a5";ctx.font=Math.round(w*.025)+"px monospace";ctx.fillText("SIGNAL 001  |  FRAME "+String(index+1).padStart(2,"0")+"/"+String(total).padStart(2,"0"),w*.07,h*.11);
  const title=scene.visual||"ZÁZNAM";ctx.fillStyle="#e24d58";ctx.font="bold "+Math.round(w*.055)+"px sans-serif";wrapCanvasText(ctx,title.toUpperCase(),w*.08,h*.27,w*.84,Math.round(w*.07),2);
  ctx.fillStyle="#f1f1f3";ctx.font="600 "+Math.round(w*.045)+"px sans-serif";ctx.shadowColor="#000";ctx.shadowBlur=12;
  wrapCanvasText(ctx,scene.text,w*.08,h*.48,w*.84,Math.round(w*.064),5);ctx.shadowBlur=0;
  ctx.fillStyle="#9aa3b1";ctx.font=Math.round(w*.025)+"px monospace";ctx.fillText("PŘENOS SE NEPŘERUŠUJE",w*.08,h*.91);
  ctx.fillStyle="rgba(226,77,88,"+(.15+pulse*.18)+")";ctx.fillRect(0,0,w,Math.max(2,h*.004));
  if(Math.random()<.035){ctx.fillStyle="rgba(255,255,255,.12)";ctx.fillRect(0,Math.random()*h,w,Math.max(2,h*.008))}
}
async function renderFullVideo(){
  if(renderBusy)return;
  syncInputs();
  if(!state.story.trim()){alert("Nejdřív vytvoř scénář.");return}
  if(!state.scenes.length)buildScenes();
  if(!state.scenes.length){alert("Nejdřív vytvoř plán scén.");return}
  if(!videoCanvas?.captureStream||!window.MediaRecorder){alert("Tento prohlížeč nepodporuje export videa. Otevři studio v aktuálním Google Chrome na Androidu.");return}
  renderBusy=true;renderStop=false;renderButton.disabled=true;cancelButton.disabled=false;downloadVideo.hidden=true;renderProgress.style.width="0%";
  const ratio=document.getElementById("videoRatio").value;
  const seconds=Number(document.getElementById("sceneSeconds").value)||4;
  const w=ratio==="wide"?1280:720,h=ratio==="wide"?720:1280;
  videoCanvas.width=w;videoCanvas.height=h;
  const scenes=state.scenes.slice(0,18);
  const totalMs=scenes.length*seconds*1000;
  const stream=videoCanvas.captureStream(12);
  let audioContext=null;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(AC){
      audioContext=new AC();
      const destination=audioContext.createMediaStreamDestination();
      const osc=audioContext.createOscillator(),gain=audioContext.createGain(),filter=audioContext.createBiquadFilter();
      filter.type="lowpass";filter.frequency.value=170;osc.type="sawtooth";osc.frequency.value=48;gain.gain.value=.018;
      osc.connect(filter);filter.connect(gain);gain.connect(destination);osc.start();
      destination.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
      const resume=audioContext.resume();if(resume?.catch)resume.catch(()=>{});
    }
  }catch(e){console.warn("Ambient audio unavailable",e)}
  const mime=["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm"].find(t=>MediaRecorder.isTypeSupported(t))||"";
  let recorder;
  try{recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:1400000}:undefined)}
  catch(e){renderBusy=false;renderButton.disabled=false;cancelButton.disabled=true;renderStatus.textContent="Export se v tomto prohlížeči nepodařilo spustit. Zkus Chrome.";stream.getTracks().forEach(t=>t.stop());if(audioContext)audioContext.close().catch(()=>{});return}
  const chunks=[];
  let timer=null,started=0;
  const finish=()=>{if(timer!==null){clearInterval(timer);timer=null}if(recorder.state!=="inactive")recorder.stop()};
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  recorder.onerror=()=>{renderStatus.textContent="Chyba při nahrávání videa.";finish()};
  recorder.onstop=()=>{
    const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});
    if(blob.size){const url=URL.createObjectURL(blob);downloadVideo.href=url;downloadVideo.download=safeName(state.title)+"-video.webm";downloadVideo.hidden=false;renderStatus.textContent="Hotovo! Video je připravené ke stažení ("+(blob.size/1024/1024).toFixed(1)+" MB)."}
    else renderStatus.textContent="Export skončil bez video souboru. Zkus kratší video.";
    stream.getTracks().forEach(t=>t.stop());if(audioContext)audioContext.close().catch(()=>{});
    renderBusy=false;renderButton.disabled=false;cancelButton.disabled=true;
  };
  renderStatus.textContent="Spouštím export… nech studio otevřené a nezamykej telefon.";
  drawHorrorFrame(renderCtx,w,h,scenes[0],0,scenes.length,0,seconds);
  try{recorder.start(500)}catch(e){renderBusy=false;renderButton.disabled=false;cancelButton.disabled=true;renderStatus.textContent="Prohlížeč odmítl spustit nahrávání.";stream.getTracks().forEach(t=>t.stop());if(audioContext)audioContext.close().catch(()=>{});return}
  started=Date.now();
  timer=setInterval(()=>{
    const elapsed=Date.now()-started;
    const index=Math.min(scenes.length-1,Math.floor(elapsed/(seconds*1000)));
    const local=(elapsed%(seconds*1000))/1000;
    try{drawHorrorFrame(renderCtx,w,h,scenes[index],index,scenes.length,local,seconds)}
    catch(e){renderStatus.textContent="Chyba při vykreslování scény.";finish();return}
    renderProgress.style.width=Math.min(100,elapsed/totalMs*100)+"%";
    renderStatus.textContent="Vyrábím video… "+Math.min(100,Math.floor(elapsed/totalMs*100))+" %";
    if(renderStop||elapsed>=totalMs){if(!renderStop)renderProgress.style.width="100%";finish()}
  },100);
}
renderButton?.addEventListener("click",renderFullVideo);
cancelButton?.addEventListener("click",()=>{renderStop=true;renderStatus.textContent="Zastavuji export…"});
document.getElementById("copyAiPromptBtn")?.addEventListener("click",()=>{
  syncInputs();
  const prompt="Jsi scenárista českého analogového hororu pro YouTube. Vytvoř napínavý, originální a ne-grafický scénář v češtině.\nNÁZEV: "+state.title+"\nNÁPAD: "+state.premise+"\nFORMÁT: "+state.format+"\nATMOSFÉRA: "+state.mood+"\n\nVrať voiceover rozdělený do krátkých scén, ke každé přidej konkrétní obrazový prompt a krátký titulek. Neopisuj cizí příběhy.\n\nSoučasný scénář:\n"+state.story;
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(prompt).then(()=>alert("Zadání zkopírováno. Vlož ho do vybraného AI pomocníka.")).catch(()=>download("washy-oazz-ai-zadani.txt",prompt));
  else download("washy-oazz-ai-zadani.txt",prompt);
});
