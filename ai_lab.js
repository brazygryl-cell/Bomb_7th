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
