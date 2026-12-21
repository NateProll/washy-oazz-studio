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
  const sx=w/720, sy=h/1280, phase=elapsed/seconds, beat=elapsed*2.8, shot=index%6;
  const ink="#24140f", cream="#f7e3c2", orange="#e99a4e";
  const round=(x,y,ww,hh,r,fill,stroke=ink,lw=7)=>{ctx.beginPath();ctx.roundRect(x,y,ww,hh,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke()}};
  ctx.save();ctx.scale(sx,sy);
  const bg=ctx.createLinearGradient(0,0,0,1280);bg.addColorStop(0,shot===4?"#10141c":"#321b15");bg.addColorStop(.7,shot===4?"#29313a":"#754323");bg.addColorStop(1,"#21120e");ctx.fillStyle=bg;ctx.fillRect(0,0,720,1280);
  const zoom=1.04+Math.sin(phase*Math.PI)*.11, pan=Math.sin(phase*Math.PI*2)*22;
  ctx.save();ctx.translate(360+pan,650);ctx.scale(zoom,zoom);ctx.translate(-360,-650);
  ctx.fillStyle="#a56a39";ctx.fillRect(0,1010,720,270);ctx.strokeStyle="#c18a51";ctx.lineWidth=3;for(let y=1030;y<1280;y+=70){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(720,y);ctx.stroke()}
  round(-35,300,190,390,8,"#d4b68b",ink,10);ctx.fillStyle="#24384a";ctx.fillRect(-18,320,155,350);for(let y=335;y<670;y+=35){ctx.fillStyle=y%70?"#c99b68":"#e0c49a";ctx.fillRect(-14,y,147,25);ctx.strokeStyle="#75482c";ctx.lineWidth=3;ctx.strokeRect(-14,y,147,25)}
  ctx.beginPath();ctx.arc(495,360,48,0,Math.PI*2);ctx.fillStyle=cream;ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=ink;ctx.stroke();for(let a=0;a<12;a++){const q=a*Math.PI/6;ctx.beginPath();ctx.arc(495+Math.sin(q)*36,360-Math.cos(q)*36,2.5,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill()}ctx.strokeStyle=ink;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(495,360);ctx.lineTo(495+Math.sin(elapsed*1.1)*28,360-Math.cos(elapsed*1.1)*28);ctx.stroke();
  round(365,440,250,570,12,"#9a552b",ink,11);const doorOpen=Math.max(0,Math.sin(phase*Math.PI*2))*.55;ctx.save();ctx.translate(365,440);ctx.transform(1,0,-doorOpen*.35,1,0,0);ctx.fillStyle="#28130e";ctx.fillRect(15,15,215,550);ctx.restore();round(390,500,190,165,8,"#f1dfbd",ink,7);ctx.fillStyle="#5b3521";ctx.font="bold 27px sans-serif";ctx.textAlign="center";ctx.fillText(shot===3?"SIGNÁL":"NEOTVÍRAT",485,590);
  round(390,770,350,265,24,"#7994a0",ink,12);round(425,805,190,160,14,"#2b211b",ink,8);const flicker=Math.sin(elapsed*19)>.2;round(445,825,150,92,9,flicker?"#b64f30":"#222a31",ink,5);ctx.fillStyle=cream;ctx.font="bold 18px monospace";ctx.textAlign="center";ctx.fillText(shot===5?"ZA TEBOU":"LIVE",520,880);for(let j=0;j<5;j++){ctx.fillStyle="rgba(255,255,255,"+(.12+Math.random()*.18)+")";ctx.fillRect(447,832+j*15,146,3)}for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(465+j*48,940,12,0,Math.PI*2);ctx.fillStyle=["#e87943","#e9bd56","#8ac5a5"][j];ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=4;ctx.stroke()}
  const walk=Math.sin(beat), stride=walk*27, bob=Math.abs(Math.sin(beat))*13, cx=shot===1?250+phase*95:shot===2?285:shot===5?235:270, cy=765+bob;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(shot===2?Math.sin(phase*Math.PI)*-.16:0);ctx.strokeStyle=ink;ctx.lineWidth=30;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-35,105);ctx.lineTo(-53+stride,220);ctx.moveTo(35,105);ctx.lineTo(62-stride,220);ctx.stroke();round(-93+stride,205,82,28,14,"#f4e5cf",ink,6);round(25-stride,205,82,28,14,"#f4e5cf",ink,6);
  ctx.beginPath();ctx.moveTo(-70,-45);ctx.quadraticCurveTo(-110,-30,-112,70);ctx.lineTo(-85,125);ctx.quadraticCurveTo(0,150,88,120);ctx.lineTo(105,20);ctx.quadraticCurveTo(90,-35,60,-45);ctx.closePath();ctx.fillStyle=orange;ctx.fill();ctx.lineWidth=9;ctx.strokeStyle=ink;ctx.stroke();const armSwing=Math.sin(beat+Math.PI)*36;ctx.lineWidth=26;ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(-65,-5);ctx.lineTo(-115+armSwing,55);ctx.lineTo(-70+armSwing,80);ctx.moveTo(65,-5);ctx.lineTo(90-armSwing,55);ctx.lineTo(25-armSwing,78);ctx.stroke();ctx.beginPath();ctx.arc(-70+armSwing,80,17,0,Math.PI*2);ctx.fillStyle="#f0c99e";ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(25-armSwing,78,17,0,Math.PI*2);ctx.fill();ctx.stroke();round(-25,-75,50,45,12,"#eab98c",ink,6);
  const turn=shot===2?Math.sin(phase*Math.PI)*.65:shot===5?-.35:0;ctx.save();ctx.rotate(turn);ctx.beginPath();ctx.ellipse(0,-125,92,108,0,0,Math.PI*2);ctx.fillStyle="#f0c99e";ctx.fill();ctx.lineWidth=9;ctx.strokeStyle=ink;ctx.stroke();ctx.beginPath();ctx.moveTo(-88,-150);ctx.quadraticCurveTo(-105,-245,-25,-245);ctx.quadraticCurveTo(40,-275,88,-205);ctx.quadraticCurveTo(100,-175,80,-155);ctx.quadraticCurveTo(35,-195,-10,-180);ctx.quadraticCurveTo(-55,-165,-88,-150);ctx.fillStyle="#38251c";ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=7;ctx.stroke();const blink=Math.sin(elapsed*5)>.96;ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(-33,-128,21,blink?3:29,0,0,Math.PI*2);ctx.ellipse(35,-128,21,blink?3:29,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke();ctx.fillStyle="#39271d";ctx.beginPath();ctx.arc(-25,-123,10,0,Math.PI*2);ctx.arc(43,-123,10,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#39271d";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-55,-170);ctx.lineTo(-20,-180);ctx.moveTo(18,-180);ctx.lineTo(54,-170);ctx.stroke();ctx.beginPath();ctx.moveTo(-20,-65);ctx.quadraticCurveTo(0,shot===5?-48:-82,22,-65);ctx.stroke();ctx.restore();ctx.restore();
  if(shot===5||shot===4){const appear=shot===5?Math.min(1,phase*1.5):Math.max(0,(phase-.55)*2.2);ctx.globalAlpha=appear*.95;ctx.fillStyle="#100b0a";ctx.beginPath();ctx.ellipse(505,690,45,65,0,0,Math.PI*2);ctx.fill();ctx.fillRect(462,748,86,190);ctx.beginPath();ctx.moveTo(462,780);ctx.lineTo(420,930);ctx.lineTo(450,940);ctx.lineTo(505,825);ctx.lineTo(555,940);ctx.lineTo(585,930);ctx.lineTo(548,780);ctx.fill();ctx.globalAlpha=1}
  ctx.restore();
  if(shot===0||shot===3){ctx.fillStyle="rgba(255,210,150,.10)";ctx.fillRect(0,0,720,1280)}if(Math.random()<.22){ctx.fillStyle="rgba(255,235,205,.28)";ctx.fillRect(0,Math.random()*1000,720,5+Math.random()*9)}ctx.fillStyle="rgba(30,12,4,.13)";for(let y=0;y<1280;y+=5)ctx.fillRect(0,y,720,1);
  const caption=String(scene.text||"").replace(/\s+/g," ").trim();ctx.fillStyle="rgba(20,10,8,.86)";ctx.fillRect(24,1070,672,158);ctx.strokeStyle="#d18a4a";ctx.lineWidth=4;ctx.strokeRect(24,1070,672,158);ctx.fillStyle="#f0a45c";ctx.font="bold 20px monospace";ctx.textAlign="left";ctx.fillText("WASHY OAZZ  //  ZÁBĚR "+String(index+1).padStart(2,"0"),42,1050);ctx.fillStyle="#fff0d6";ctx.font="bold 29px sans-serif";wrapCanvasText(ctx,caption,48,1120,620,38,2);ctx.restore();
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
