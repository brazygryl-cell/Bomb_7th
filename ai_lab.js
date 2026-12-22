const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));

const weeks={
1:{label:"WEEK 1 • AI IS NOT MAGIC",days:[
{d:"MON 1/4",t:"AI OR NOT?",g:"I can distinguish AI from simple automation and explain what makes a system 'intelligent.'",b:"Which of these feels most like AI: calculator, autocorrect, Netflix recommendations, or a light switch? Explain.",i:"Define AI, automation, prediction, and pattern recognition using familiar examples.",w:"Classify 10 technologies as AI, automation, both, or neither. Defend the tricky ones.",y:"Human Sorting Lab: groups receive technology cards and physically sort them into categories, then revise after discussion.",c:"Hold up AI / Automation / Both / Neither cards for 5 rapid examples.",e:"Name one thing AI can do that simple automation cannot.",m:"Printed tech cards, category signs, sticky notes."},
{d:"TUE 1/5",t:"FEATURES & LABELS",g:"I can identify features and labels in a simple machine-learning problem.",b:"If you wanted a computer to tell cats from dogs, what information would it need?",i:"Model features vs. labels with pet cards.",w:"Build a class feature list for a mystery creature classifier.",y:"Feature Hunt: teams inspect image/object cards and choose which traits would actually help classify them.",c:"Teacher names a trait; students vote useful feature / useless feature.",e:"Write one feature and one label for a spam detector.",m:"Creature cards, markers, feature/label sorting mats."},
{d:"WED 1/6",t:"BE THE CLASSIFIER",g:"I can use training examples to infer a classification rule and predict a new example.",b:"Can you learn a rule without being told the rule?",i:"Model 4 labeled examples and think aloud about patterns.",w:"Class solves a hidden-rule mystery together.",y:"Human AI Challenge: each group gets training cards and must classify mystery cards without seeing the answer key.",c:"Groups explain which feature they believe matters most.",e:"What evidence did your group use to make its prediction?",m:"Training-card envelopes, test cards, answer keys."},
{d:"THU 1/7",t:"WHEN AI GUESSES WRONG",g:"I can explain why a prediction can be reasonable and still be wrong.",b:"If an AI is 90% accurate, does that mean every answer is trustworthy?",i:"Show examples of confident-but-wrong AI outputs.",w:"Analyze the generated image on the home screen and list visual errors.",y:"AI Fail Gallery: groups rotate through flawed outputs and tag each as impossible, inconsistent, misleading, or uncertain.",c:"Each group shares its funniest failure and the evidence.",e:"Why should people check AI output even when it looks polished?",m:"AI-fail images, sticky-note labels, chart paper."},
{d:"FRI 1/8",t:"MINI MODEL CHALLENGE",g:"I can create a simple rule-based classifier and test it on new examples.",b:"What makes a rule too broad?",i:"Model a 3-feature snack classifier.",w:"Class helps improve a rule that misclassifies examples.",y:"Teams invent a tiny classifier for games, snacks, animals, or music and challenge another team to break it.",c:"Opponent must find one example that exposes a weak rule.",e:"What would you change in your classifier after testing?",m:"Blank classification cards, markers, challenge slips."}
]},
2:{label:"WEEK 2 • TRAIN IT / TEST IT",days:[
{d:"MON 1/11",t:"TRAINING VS. TEST DATA",g:"I can explain why a model needs separate training and testing examples.",b:"Would it be fair to give someone the exact test questions while they study?",i:"Compare training data to practice and test data to an unseen quiz.",w:"Split a sample card deck into training and test sets.",y:"Teams train another group on labeled examples, then secretly test them on unseen cards.",c:"Did accuracy drop on unseen examples? Why?",e:"Why shouldn't test data be used to teach the model first?",m:"Labeled card sets, envelopes marked TRAIN and TEST."},
{d:"TUE 1/12",t:"ACCURACY SCORE",g:"I can calculate model accuracy from test results.",b:"A model got 8 of 10 predictions correct. Is that good enough?",i:"Teach accuracy = correct predictions ÷ total predictions × 100.",w:"Calculate 3 quick examples together.",y:"Run yesterday's test again and calculate each team's accuracy on a scoreboard.",c:"Teams explain one wrong prediction.",e:"What does an accuracy score tell us—and what does it not tell us?",m:"Calculators, score sheets, test cards."},
{d:"WED 1/13",t:"MORE DATA, BETTER MODEL?",g:"I can test whether adding varied training examples improves predictions.",b:"Is more data always better data?",i:"Show a tiny vs. varied dataset.",w:"Predict which model will generalize better.",y:"Round 2 Training: teams receive extra varied examples and retest the same classifier.",c:"Compare first and second accuracy.",e:"Did more data help? Use numbers as evidence.",m:"Expanded training decks, accuracy trackers."},
{d:"THU 1/14",t:"OVERFITTING—KID VERSION",g:"I can explain why memorizing examples is different from learning a useful pattern.",b:"Can someone ace practice questions but fail when the questions look different?",i:"Introduce 'memorizing the training set' vs. learning general features.",w:"Spot which rule is too specific.",y:"Memory Trap Game: teams get near-duplicate test examples designed to expose memorization.",c:"Identify one rule that needs to become more general.",e:"Why can perfect training performance still be a problem?",m:"Near-duplicate cards, rule sheets."},
{d:"FRI 1/15",t:"NO SCHOOL",g:"Administrative Day — no student instruction.",b:"",i:"",w:"",y:"",c:"",e:"",m:"District closed to students.",off:true}
]},
3:{label:"WEEK 3 • MODEL ER",days:[
{d:"MON 1/18",t:"NO SCHOOL",g:"Dr. Martin Luther King Jr. Day — schools/offices closed.",b:"",i:"",w:"",y:"",c:"",e:"",m:"District closed.",off:true},
{d:"TUE 1/19",t:"BIAS: WHAT'S MISSING?",g:"I can identify when a dataset does not represent enough different examples.",b:"If you only survey basketball players, can you claim to know the whole school's favorite sport?",i:"Define sampling bias using school-friendly examples.",w:"Audit a fictional dataset for missing groups.",y:"Model ER Case #1: repair an unfair dataset by choosing which missing examples to add.",c:"Explain one missing group and why it matters.",e:"How can missing data create unfair predictions?",m:"Case-file envelopes, dataset cards, repair forms."},
{d:"WED 1/20",t:"BAD LABELS",g:"I can explain how incorrect labels teach a model the wrong pattern.",b:"What happens if the answer key itself is wrong?",i:"Show mislabeled training examples.",w:"Find 3 bad labels together.",y:"Label Rescue: teams inspect a dataset, flag suspicious labels, and justify corrections.",c:"Teams defend one relabeling decision.",e:"Why are labels part of the data quality problem?",m:"Mislabeled card decks, red correction stickers."},
{d:"THU 1/21",t:"IRRELEVANT FEATURES",g:"I can separate useful predictive features from irrelevant ones.",b:"Should shoe color help predict whether someone likes math?",i:"Explain correlation vs. irrelevant coincidence at a basic level.",w:"Sort features into useful / questionable / irrelevant.",y:"Feature Surgery: remove weak features from a broken classifier and retest it.",c:"Name one removed feature and why.",e:"What makes a feature relevant to a prediction?",m:"Feature cards, scissors or removable sticky labels."},
{d:"FRI 1/22",t:"MODEL ER TRIAGE",g:"I can diagnose whether a model problem comes from data size, bias, labels, or features.",b:"Which would you check first: the model or the data?",i:"Review 4 failure types.",w:"Diagnose one sample case as a class.",y:"ER Rotation: four stations, four broken models, four diagnoses.",c:"Teams receive one surprise case to diagnose in 60 seconds.",e:"Write your personal troubleshooting order for bad AI.",m:"Four station folders, diagnosis boards, timer."}
]},
4:{label:"WEEK 4 • DATA DETECTIVES",days:[
{d:"MON 1/25",t:"COLLECT REAL DATA",g:"I can design a harmless class survey that produces usable data.",b:"What makes a survey question easy to graph?",i:"Model clear categories and avoid personal/sensitive questions.",w:"Improve 3 messy survey questions.",y:"Groups choose a safe topic and collect class responses.",c:"Teacher checks categories before collection begins.",e:"What would make your survey results hard to use?",m:"Clipboards or Google Forms, tally sheets."},
{d:"TUE 1/26",t:"CLEAN THE MESS",g:"I can identify blanks, duplicates, inconsistent spelling, and impossible values.",b:"Are 'Minecraft,' 'minecraft,' and 'Mine Craft' three categories?",i:"Demonstrate cleaning a messy mini dataset.",w:"Clean 8 rows together.",y:"Data Cleaning Relay: teams race to fix a deliberately messy dataset correctly.",c:"Spot-check one cleaned category.",e:"Why should data be cleaned before graphing?",m:"Messy data sheets or spreadsheet copies, highlighters."},
{d:"WED 1/27",t:"EARLY DISMISSAL • QUICK DATA LAB",g:"I can summarize a dataset with totals and percentages.",b:"Which tells you more: 12 students or 60% of students?",i:"Quick model: count → total → percent.",w:"Calculate one class percentage.",y:"Fast Data Snapshot: each group turns one cleaned category into counts + percentages.",c:"One-minute table check.",e:"Write one accurate sentence describing your data.",m:"Calculators, cleaned datasets.",early:true},
{d:"THU 1/28",t:"FIND THE PATTERN",g:"I can distinguish a pattern in data from a claim the data cannot support.",b:"If students who sleep more scored higher once, did sleep cause the score?",i:"Introduce pattern vs. causation in simple terms.",w:"Evaluate 3 claims: supported / unsupported.",y:"Evidence Court: teams receive a dataset and must approve or reject claims.",c:"State the exact evidence behind one approved claim.",e:"Write one claim your data supports and one it does not.",m:"Claim cards, datasets, YES/NO paddles."},
{d:"FRI 1/29",t:"DATA STORY CHALLENGE",g:"I can summarize a dataset using a headline, evidence, and a limitation.",b:"What makes a headline misleading?",i:"Model a responsible data headline.",w:"Rewrite a dramatic bad headline.",y:"Teams create a one-page 'Data Story' from their class dataset.",c:"Gallery walk: tag one strong evidence statement.",e:"What limitation should readers know?",m:"Chart paper or slides, markers."}
]},
5:{label:"WEEK 5 • GRAPH CRIME SCENE",days:[
{d:"MON 2/1",t:"PICK THE RIGHT GRAPH",g:"I can choose a graph type that matches the question and data.",b:"Would you use a line graph for favorite snacks?",i:"Review bar, line, pie, scatter with purpose—not decoration.",w:"Match 6 datasets to graph types.",y:"Graph Match Relay: teams physically race dataset cards to the correct graph station.",c:"Explain one match.",e:"Which graph is best for categories? For change over time?",m:"Graph-type station signs, dataset cards."},
{d:"TUE 2/2",t:"GRAPH CRIME: CROPPED AXES",g:"I can explain how axis choices can exaggerate differences.",b:"Can two numbers look dramatically different even when they are close?",i:"Show full vs. cropped axis examples.",w:"Compare visual impression to actual difference.",y:"Crime Scene #1: teams mark the misleading element and redraw the graph.",c:"What changed when the axis started at zero?",e:"How can an axis manipulate a viewer?",m:"Bad graph printouts, rulers, graph paper."},
{d:"WED 2/3",t:"GRAPH CRIME: BAD SCALES & LABELS",g:"I can identify missing labels, inconsistent scales, and confusing units.",b:"What information must every graph tell the viewer?",i:"Model title, axes, units, intervals, legend.",w:"Repair one incomplete graph.",y:"Evidence Tagging: teams place 'crime tape' labels on every graph error they find.",c:"Count and defend each identified error.",e:"List 3 things every clear graph needs.",m:"Printed graphs, sticky flags, yellow tape strips."},
{d:"THU 2/4",t:"GRAPH CRIME: CHERRY-PICKING",g:"I can explain how selecting only part of a dataset can change the story.",b:"If I show only your best quiz score, does that describe your whole quarter?",i:"Model full timeline vs. selected dates.",w:"Compare two headlines from the same data.",y:"Headline Trap: groups match cherry-picked graphs to the full dataset and expose the trick.",c:"Which missing data changed the story most?",e:"Why should viewers ask what data is missing?",m:"Graph pairs, headline cards."},
{d:"FRI 2/5",t:"GRAPH CRIME FINAL CASE",g:"I can investigate and redesign a misleading visualization.",b:"What is the first thing you inspect on an unfamiliar graph?",i:"Review the Graph Crime checklist.",w:"Solve one final case together.",y:"Teams receive one mystery graph, write a crime report, and rebuild it correctly.",c:"2-minute case presentation.",e:"What makes a visualization trustworthy?",m:"Mystery graph folders, graph paper or spreadsheet tools."}
]},
6:{label:"WEEK 6 • BUILD YOUR AI BOOTH",days:[
{d:"MON 2/8",t:"CHOOSE YOUR SMART SYSTEM",g:"I can define a classification or recommendation problem and identify its needed data.",b:"What should your system predict or recommend?",i:"Show 6 booth examples and model one problem statement.",w:"Turn vague ideas into testable problems.",y:"Teams choose Game Match, Pet Match, Movie Mood, Spam Detector, Outfit AI, Music Match, or pitch another safe idea.",c:"Teacher approves problem + output.",e:"What exactly will your model output?",m:"Project choice cards, planning sheet."},
{d:"TUE 2/9",t:"BUILD THE TRAINING SET",g:"I can create labeled training examples with useful features.",b:"How many examples would make your model believable?",i:"Model a small but varied training table.",w:"Create 3 examples together.",y:"Teams build their own training set and define features/labels.",c:"Peer audit: identify one missing type of example.",e:"What kind of example do you still need?",m:"Spreadsheet or index cards, feature checklist."},
{d:"WED 2/10",t:"TEST + SCORE YOUR MODEL",g:"I can test unseen examples and calculate accuracy.",b:"What counts as a fair test?",i:"Review unseen test data and accuracy.",w:"Test one sample model.",y:"Teams swap test cases with another group and record predictions.",c:"Calculate accuracy before changing the model.",e:"What failed most often?",m:"Test-case cards, calculators, scoring sheet."},
{d:"THU 2/11",t:"VISUALIZE + BIAS CHECK",g:"I can create two useful visualizations and identify one limitation or bias risk.",b:"What graph would help a visitor understand your model fastest?",i:"Model one useful graph and one bias-warning statement.",w:"Critique sample booth visuals.",y:"Teams build 2 graphs and a 'DO NOT OVERTRUST THIS MODEL' warning card.",c:"Teacher checks graphs match the data.",e:"What could make your model wrong or unfair?",m:"Spreadsheet/chart tools, poster materials."},
{d:"FRI 2/12",t:"NO SCHOOL",g:"Administrative Day — no student instruction.",b:"",i:"",w:"",y:"",c:"",e:"",m:"District closed to students.",off:true}
]}
};

let currentWeek=1,currentDay=0;

function renderWeek(){
  const w=weeks[currentWeek];
  $("#weekLabel").textContent=w.label;
  $$(".week-tab").forEach(b=>b.classList.toggle("active",Number(b.dataset.week)===currentWeek));
  const grid=$("#dayGrid"); grid.innerHTML="";
  w.days.forEach((day,i)=>{
    const btn=document.createElement("button");
    btn.className="day-btn"+(i===currentDay?" active":"")+(day.off?" no-school":"");
    btn.innerHTML="<small>"+day.d+"</small><b>"+day.t+"</b>";
    btn.addEventListener("click",()=>{currentDay=i;renderWeek();renderDay();});
    grid.appendChild(btn);
  });
  renderDay();
}

function renderDay(){
  const day=weeks[currentWeek].days[currentDay];
  $("#dayDate").textContent=day.d;
  $("#dayTitle").textContent=day.t;
  $("#dayGoal").textContent=day.g;
  $("#dayBadge").textContent=day.off?"NO SCHOOL":"DAY "+(currentDay+1);
  $("#bellRinger").textContent=day.off?"—":day.b;
  $("#iDo").textContent=day.off?"—":day.i;
  $("#weDo").textContent=day.off?"—":day.w;
  $("#youDo").textContent=day.off?"—":day.y;
  $("#cfu").textContent=day.off?"—":day.c;
  $("#exitTicket").textContent=day.off?"—":day.e;
  $("#materials").textContent=day.m;
}

$$(".week-tab").forEach(btn=>btn.addEventListener("click",()=>{
  currentWeek=Number(btn.dataset.week); currentDay=0; renderWeek();
}));

$("#revealFailBtn")?.addEventListener("click",()=>$("#failReveal").classList.toggle("hidden"));
$("#fullscreenBtn")?.addEventListener("click",()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.());

renderWeek();

const failHints={
  hands:"Look closely at the robot's hands and body parts. Generative AI often struggles with anatomy, counts, symmetry, and how parts connect.",
  text:"Inspect signs, labels, screens, and tiny writing. Generated images can imitate the look of text without consistently producing meaningful words.",
  objects:"Ask whether every object is physically possible and whether parts connect logically. AI can create an object that looks believable at first glance but makes no sense on inspection.",
  data:"Charts can look polished while using nonsense labels, impossible scales, or meaningless patterns. A professional-looking graph is not automatically valid evidence."
};
$$(".fail-check").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".fail-check").forEach(b=>b.classList.toggle("active",b===btn));
  $("#failHint").textContent=failHints[btn.dataset.fail];
}));
$("#jumpTodayBtn")?.addEventListener("click",()=>{
  currentWeek=1;currentDay=0;renderWeek();
  document.querySelector(".lesson-browser")?.scrollIntoView({behavior:"smooth",block:"start"});
});
