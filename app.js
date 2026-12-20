const KEY = "washy-oazz-project-v1";
const defaults = {
  title: "THE LAST BROADCAST – Transmission 001: Adresa",
  story: `Ve dvě čtrnáct ráno se v celém městě samy zapnuly televize.\n\nNa obrazovce se objevilo nouzové hlášení.\n\n„Zůstaňte uvnitř. Ať se ozve kdokoli, neotvírejte dveře.“\n\nObraz na chvíli zhasl.\n\nO třicet sekund později se vysílání obnovilo.\n\nTentokrát se na obrazovce objevil název ulice.\n\nPak číslo domu.\n\nByla to adresa ředitele televizní stanice.\n\nZavolal policii.\n\nNež mu někdo stačil odpovědět, hlášení se změnilo.\n\n„Oprava: událost už začala.“\n\nZa jeho zády se zapnula televize.\n\nUkazovala místnost, ve které právě stál.\n\nA přímo za ním stála ještě jedna postava.`,
  tasks: [
    ["script","Scénář dokončen"],
    ["review","Scénář zkontrolován"],
    ["voice","České namluvení hotové"],
    ["visuals","Obrazové scény připravené"],
    ["edit","Video sestaveno a zkontrolováno"],
    ["publish","Video nahráno na YouTube"]
  ],
  checked: {},
  updated: null
};
let state = load();
const $ = id => document.getElementById(id);
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(defaults)}}
function persist(){state.title=$("episodeTitle").value;state.story=$("story").value;state.updated=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(state));$("savedAt").textContent="Uloženo "+new Date(state.updated).toLocaleTimeString("cs-CZ",{hour:"2-digit",minute:"2-digit"});$("saveState").textContent="● Uloženo lokálně";renderTasks()}
function renderTasks(){
 const root=$("tasks");root.innerHTML="";
 state.tasks.forEach(([id,label])=>{const row=document.createElement("label");row.className="task"+(state.checked[id]?" done":"");const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!state.checked[id];cb.addEventListener("change",()=>{state.checked[id]=cb.checked;persist()});const span=document.createElement("span");span.textContent=label;row.append(cb,span);root.append(row)});
 const n=state.tasks.filter(([id])=>state.checked[id]).length;$("progress").textContent=`${n} / ${state.tasks.length}`;
 $("statusText").textContent=n===state.tasks.length?"Epizoda připravena":n===0?"Projekt připraven":`Rozpracováno: ${n} z ${state.tasks.length}`;
}
function hydrate(){$("episodeTitle").value=state.title;$("story").value=state.story;renderTasks();if(state.updated)$("savedAt").textContent="Naposledy "+new Date(state.updated).toLocaleString("cs-CZ")}
function handoff(){persist();const prompt=`Pokračujeme v projektu Washy Oazz. Vyrábíme český analog horror pro YouTube. Navazuj pouze na uložený stav a nevymýšlej, že něco bylo provedeno.\n\nEPIZODA: ${state.title}\n\nSCÉNÁŘ:\n${state.story}\n\nSTAV ÚKOLŮ:\n${state.tasks.map(([id,label])=>`${state.checked[id]?"[x]":"[ ]"} ${label}`).join("\n")}\n\nPravidla: šetři bezplatné limity, před placenou službou vždy vyžádej souhlas, nic nepublikuj bez schválení hotového videa. Na konci práce vrať aktualizovaný stav, aby šel uložit do paměti projektu.`;navigator.clipboard.writeText(prompt).then(()=>alert("Kontext zkopírován. Vlož ho do nového okna ChatGPT nebo Claude." )).catch(()=>alert(prompt))}
$("saveBtn").addEventListener("click",persist);
$("copyBtn").addEventListener("click",handoff);
$("episodeTitle").addEventListener("input",()=>{ $("saveState").textContent="● Neuložené změny";});
$("story").addEventListener("input",()=>{ $("saveState").textContent="● Neuložené změny";});
$("exportBtn").addEventListener("click",()=>{persist();const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="washy-oazz-memory.json";a.click();URL.revokeObjectURL(a.href)});
$("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());if(!incoming.title||!Array.isArray(incoming.tasks))throw Error("bad");state={...defaults,...incoming};persist();hydrate();alert("Záloha obnovena.")}catch{alert("Soubor není platná záloha Washy Oazz.")}});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
hydrate();