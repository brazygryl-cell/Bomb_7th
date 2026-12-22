const $=(s)=>document.querySelector(s);
const $$=(s)=>Array.from(document.querySelectorAll(s));
let progress=8;

function bump(amount=12){
  progress=Math.min(100,progress+amount);
  $("#meterFill").style.width=progress+"%";
  if(progress<35){$("#modelStatus").textContent="TRAINING";$("#meterText").textContent="The model is still learning patterns.";}
  else if(progress<70){$("#modelStatus").textContent="TESTING";$("#meterText").textContent="Better — now test whether the pattern holds.";}
  else if(progress<100){$("#modelStatus").textContent="QUESTION IT";$("#meterText").textContent="High confidence does not automatically mean a fair model.";}
  else{$("#modelStatus").textContent="LAB COMPLETE";$("#meterText").textContent="You trained it, tested it, and questioned it.";}
}

$$("[data-jump]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelector(btn.dataset.jump)?.scrollIntoView({behavior:"smooth",block:"start"});
}));

$("#fullscreenBtn")?.addEventListener("click",()=>{
  if(!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});

$$(".predict-btn").forEach(btn=>btn.addEventListener("click",()=>{
  const box=$("#predictionResult");
  if(btn.dataset.predict==="danger"){
    box.textContent="Reasonable prediction — every horned training example was labeled DANGER. But our data is too limited to know whether HORNS or SIZE caused the pattern.";
    box.className="result-box good"; bump(16);
  }else{
    box.textContent="Possible, but the training examples do not support SAFE very well. Ask what feature the model seems to be using.";
    box.className="result-box bad";
  }
}));

$$(".diagnosis").forEach(btn=>btn.addEventListener("click",()=>{
  const box=$("#diagnosisResult");
  if(btn.dataset.answer==="right"){
    box.textContent="✅ Correct. The model only saw one tiny, biased slice of reality. Add more varied examples before making a claim.";
    box.className="result-box good"; bump(18);
  }else{
    box.textContent="🚨 Not enough evidence. Diagnose the DATA before blaming the computer or claiming cause-and-effect.";
    box.className="result-box bad";
  }
}));

$$(".crime-choice").forEach(btn=>btn.addEventListener("click",()=>{
  const box=$("#crimeResult");
  if(btn.dataset.crime==="right"){
    box.textContent="CASE SOLVED: 98 vs 96 is only a 2-point gap, but starting the axis at 95 makes the difference look enormous.";
    box.className="result-box good"; bump(18);
  }else{
    box.textContent="Not the crime. Look at how the graph changes the visual size of the difference.";
    box.className="result-box bad";
  }
}));


/* ---- V2 HYPERACTIVE SCREEN EVENTS ---- */
const tickerMessages=[
  "MODEL BOOTING... CHECK YOUR TRAINING DATA.",
  "BIAS ALERT: YOUR MODEL ONLY KNOWS WHAT YOU SHOW IT.",
  "NEW DATA PACKET RECEIVED.",
  "GRAPH CRIME UNIT REPORTING FOR DUTY.",
  "CLASSIFIER CONFIDENCE: SUSPICIOUSLY HIGH 👀",
  "REMINDER: PRETTY GRAPH ≠ GOOD DATA.",
  "MODEL ER IS ACCEPTING EMERGENCY CASES.",
  "TRAIN IT. TEST IT. QUESTION IT.",
  "OUTLIER DETECTED. DO NOT PANIC.",
  "DATA CLEANING CREW NEEDED."
];
const signals=["TRAINING DATA DETECTED","NEW TEST SET LOADED","OUTLIER FOUND","BIAS CHECK REQUIRED","MODEL NEEDS MORE DATA","PATTERN FOUND"];
const tasks=["CLASSIFY SOMETHING","CLEAN THE DATA","TEST THE MODEL","FIX THE GRAPH","CHECK THE LABELS","QUESTION THE RESULT"];
const alerts=["LOW CHAOS","MEDIUM CHAOS","BIAS WARNING","GRAPH CRIME","MODEL PANIC","DATA DRAMA"];
const moods=["CONFUSED 🤨","OVERCONFIDENT 😎","SUSPICIOUS 👀","LEARNING 🧠","BROKEN 💀","LOCKED IN 🤖"];
const stickers=["🤖","📊","🧠","⚡","💾","🕵️","🚨","✨","📈","❓"];

let tickerIndex=0;
function rotateTicker(){
  const el=$("#liveTicker");
  if(!el) return;
  tickerIndex=(tickerIndex+1)%tickerMessages.length;
  el.textContent=tickerMessages[tickerIndex];
}
function cyclePulseBoard(){
  const s=$("#pulseSignal"),t=$("#pulseTask"),a=$("#pulseAlert"),m=$("#pulseMood");
  if(s)s.textContent=signals[Math.floor(Math.random()*signals.length)];
  if(t)t.textContent=tasks[Math.floor(Math.random()*tasks.length)];
  if(a)a.textContent=alerts[Math.floor(Math.random()*alerts.length)];
  if(m)m.textContent=moods[Math.floor(Math.random()*moods.length)];
}
function spawnSticker(){
  const el=document.createElement("div");
  el.className="random-sticker";
  el.textContent=stickers[Math.floor(Math.random()*stickers.length)];
  el.style.left=(5+Math.random()*88)+"vw";
  el.style.top=(10+Math.random()*72)+"vh";
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),900);
}
function miniFlash(){
  document.body.classList.remove("alert-flash");
  void document.body.offsetWidth;
  document.body.classList.add("alert-flash");
}
setInterval(rotateTicker,1400);
setInterval(cyclePulseBoard,1100);
setInterval(spawnSticker,950);
setInterval(miniFlash,4200);

document.addEventListener("click",e=>{
  if(e.target.matches("button")){
    spawnSticker();
    const box=e.target.closest("section")?.querySelector(".result-box");
    if(box){
      box.classList.remove("flash-good","flash-bad");
      setTimeout(()=>box.classList.add(box.classList.contains("good")?"flash-good":"flash-bad"),0);
    }
  }
});
