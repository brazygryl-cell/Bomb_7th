const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const sectionMeta=[
  ["🔔","BELL RINGER"],["🎯","TARGET"],["🧠","VOCAB"],["📝","LECTURE NOTES"],["✍🏾","GUIDED NOTES"],["🔎","DAILY RESEARCH"],["🧪","WEEKLY LAB"],["✅","CFU"],["🚪","EXIT TICKET"]
];

const weekVisuals=[
  "images/week2_train.png",
  "images/week2_train.png",
  "images/week3_model_er.png",
  "images/week4_human_loop.png",
  "images/week5_data_detective.png",
  "images/week6_graph_crime.png",
  "images/week7_ai_expo.png"
];
const weekEyebrows=[
  "WEEK 1 // AI CHAOS",
  "WEEK 2 // TRAINING ROOM",
  "WEEK 3 // MODEL ER",
  "WEEK 4 // HUMAN IN THE LOOP",
  "WEEK 5 // DATA DETECTIVE BUREAU",
  "WEEK 6 // GRAPH CRIME LAB",
  "WEEK 7 // HUMAN-CENTERED AI EXPO"
];
const weekArtLabels=[
  "WEEK 1 • RAW AI CHAOS",
  "WEEK 2 • AI WITH STRUCTURE",
  "WEEK 3 • DIAGNOSE THE DATA",
  "WEEK 4 • HUMAN REVISION",
  "WEEK 5 • DATA FIRST",
  "WEEK 6 • PURPOSEFUL DESIGN",
  "WEEK 7 • HUMAN-DIRECTED"
];
const weekWorkloadLabels=[
  ["5 DAYS","CARD SORT","CLASSIFIER","WRITTEN DEFENSE","CFU"],
  ["4 DAYS + 1 OFF","ACCURACY MATH","TRAIN/TEST","OVERFITTING","EVIDENCE CLAIM"],
  ["4 DAYS + 1 OFF","BIAS AUDIT","LABEL RESCUE","FEATURE SURGERY","ER ROTATION"],
  ["5 DAYS","HUMAN REVIEW","PROMPT CLINIC","REVISION","EVIDENCE COURT"],
  ["5 DAYS","SURVEY DESIGN","CLEANING LOG","PERCENTAGES","DATA STORY"],
  ["4 DAYS + 1 OFF","GRAPH TYPES","AXIS CRIME","CHERRY-PICKING","REDESIGN"],
  ["4 DAYS + 1 OFF","DATASET BUILD","TESTING","2 VISUALS","LIVE DEFENSE"]
];

const weeks=[
{num:1,name:"AI Is Not Magic",tag:"Spot the nonsense.",color:"#ff7bb8",soft:"#ffe3f0",art:"Generated Fast. Checked Never.",artSub:"Obvious AI weirdness is the hook. Students learn to inspect instead of admire.",days:[
d("MON • JAN 4","AI OR NOT?","Separate AI, automation, and ordinary software.", "Which uses more 'intelligence': a calculator, autocorrect, Netflix recommendations, or a light switch? Defend one choice.",
["Artificial Intelligence|A system designed to perform tasks that normally require human judgment.","Automation|A fixed process that runs when a condition occurs.","Prediction|A model's best estimate based on patterns in data.","Pattern|A relationship or repeated feature found in examples."],
["Compare a thermostat, calculator, recommendation system, and image generator.","Model the question: Does the system adapt or make a prediction from data?","Show why 'uses a computer' does not automatically mean AI."],
"Sort 12 technology cards into AI / automation / both / neither. Your group must write a one-sentence defense for every card another group challenges.",
"Technology card sort: score 1 point for correct placement and 1 point for defending the evidence.",
q("Which example most clearly depends on patterns learned from data?",["A light switch","A timer","A recommendation system","A calculator"],2,"Recommendation systems use past data to predict what a user may want."),
"Write a two-sentence rule your group could use to decide whether a new technology counts as AI.","Printed technology cards, category signs, notebooks."),
d("TUE • JAN 5","FEATURES + LABELS","Identify useful features and labels in a classification problem.","If you wanted a computer to tell cats from dogs, what information would it actually need?",
["Feature|A measurable trait used to make a prediction.","Label|The known category attached to a training example.","Classification|Assigning an example to a category.","Irrelevant Feature|A trait that does not help solve the prediction problem."],
["Model pet cards with size, ears, fur, color, and label.","Cross out features that do not help the task.","Explain that useful features depend on the question being asked."],
"Build a feature table for a fictional 'Safe Website / Suspicious Website' classifier. Choose 6 features, reject 3 weak ones, and justify every rejection.",
"Feature Auction: teams receive 20 fake credits and bid on the features they think are most useful. Highest bid must defend why.",
q("For a spam detector, which feature is probably least useful?",["Contains a suspicious link","Sender is unknown","Message asks for login info","Text color is blue"],3,"Text color usually does not meaningfully predict whether a message is spam."),
"Name one feature that sounds useful at first but could mislead a model. Explain why.","Feature cards, bid tokens or paper credits, chart paper."),
d("WED • JAN 6","BE THE CLASSIFIER","Infer a hidden rule from labeled training examples and predict unseen examples.","Can you learn a rule if nobody tells you the rule?",
["Training Data|Examples used to teach a model.","Test Data|New examples used after training.","Rule|The pattern a classifier appears to use.","Generalize|Apply a learned pattern to a new example."],
["Show 6 labeled creature cards.","Think aloud about several possible rules instead of jumping to one.","Use a new test card to see which rule survives."],
"Human AI Challenge: use 8 training cards to infer a rule. Classify 6 unseen cards. Record every prediction before checking the answers.",
"Accuracy race: compute correct ÷ 6 × 100. Teams must explain each miss before changing the rule.",
q("Why should the test cards stay hidden during training?",["They are prettier","They check whether the rule works on unseen examples","They make training faster","They replace labels"],1,"A real test checks generalization to examples the model did not memorize."),
"Your first rule was ____. After testing, I changed it because ____.","Training/test card envelopes, calculators."),
d("THU • JAN 7","CONFIDENTLY WRONG","Explain why polished output can still contain errors.","If an AI answer sounds confident, what evidence should make you trust it?",
["Hallucination|Generated information that sounds plausible but is unsupported or false.","Verification|Checking a claim against evidence.","Confidence|How certain a system appears or estimates itself to be.","Source|Where information or evidence comes from."],
["Describe an imagined AI image of a five-legged dog beside a chair with impossible geometry.","Model checking anatomy, text, objects, and charts separately.","Contrast 'looks professional' with 'is accurate.'"],
"AI Fail Gallery: rotate through flawed generated outputs. Tag each error as visual, factual, data-related, or impossible to verify. Every tag needs a reason.",
"Pick the most convincing wrong output and explain why someone might believe it.",
q("What is the safest response to a polished AI answer with no source?",["Believe it","Reject all AI forever","Verify the important claims","Only check spelling"],2,"Verification is the key habit; appearance and fluency are not evidence."),
"Why can a professional-looking answer be more dangerous than an obviously bad one?","Flawed AI image printouts/screens, sticky-note tags."),
d("FRI • JAN 8","MINI MODEL BATTLE","Build, test, and revise a simple classifier.","What makes a classification rule too broad or too specific?",
["False Positive|The model predicts YES when the correct answer is NO.","False Negative|The model predicts NO when the correct answer is YES.","Threshold|A cutoff used to make a decision.","Revision|A change based on evidence from testing."],
["Model a snack classifier with 3 features.","Demonstrate one false positive and one false negative.","Change one rule and retest instead of changing everything at once."],
"Teams build a 3-feature classifier for games, snacks, pets, or music. Another team receives 8 test cards and tries to break it.",
"Challenge round: each opponent earns a point for every example your model misclassifies and must explain why.",
q("Which revision is best after one false positive?",["Change every rule","Identify which feature caused the mistake and revise one rule","Delete the test example","Call the model accurate anyway"],1,"Controlled revision lets you see which change actually improves performance."),
"Report your model's accuracy and one known weakness in complete sentences.","Index cards, markers, calculators.")
]},
{num:2,name:"Train It / Test It",tag:"Accuracy ≠ perfection.",color:"#ff9f43",soft:"#fff0d8",art:"More Data. Still Not Wisdom.",artSub:"The site is still loud, but the visual errors are less ridiculous as students learn how models actually learn.",days:[
d("MON • JAN 11","TRAIN VS TEST","Explain why training and test data must be separated.","Would it be fair if your teacher gave you the exact test while you studied?",
["Training Set|Examples used to fit or learn a pattern.","Test Set|Held-out examples used to evaluate performance.","Leakage|When information from the test set improperly influences training.","Evaluation|Measuring how well a model performs."],
["Split a 20-card dataset into training and test piles.","Show why looking at the answers first ruins the test.","Model a clean test procedure."],
"Create a 12-card training set and 6-card test set for a category your group chooses. Another group must be able to use your labels without asking you what you meant.",
"Swap sets. Train for 5 minutes, test for 3, then lock predictions before checking.",
q("What is data leakage?",["A broken Chromebook","Test information influencing training","A missing graph title","A duplicated label"],1,"Leakage makes evaluation less trustworthy because the model has indirectly seen the test."),
"Explain why a model that scores 100% on leaked test data may still fail in real life.","Card sets, envelopes, answer sheets."),
d("TUE • JAN 12","ACCURACY MATH","Calculate and interpret model accuracy.","A model got 17 of 20 predictions correct. Is that 'good'? What else would you want to know?",
["Accuracy|Correct predictions divided by total predictions.","Error Rate|Incorrect predictions divided by total predictions.","Sample Size|The number of examples being evaluated.","Baseline|A simple result used for comparison."],
["Calculate 17/20 = 85%.","Compare 9/10 and 90/100: same percentage, very different evidence.","Show why a high score on five examples proves very little."],
"Complete a 10-problem accuracy lab. Then use yesterday's model results to calculate accuracy, error rate, and number of mistakes.",
"Accuracy scoreboard: rank models, then challenge whether the ranking is fair based on sample size.",
q("A model got 45 correct out of 50. What is its accuracy?",["45%","50%","90%","95%"],2,"45 ÷ 50 = .90 = 90%."),
"Write one reason accuracy alone cannot prove a model is fair or useful.","Calculators, accuracy practice sheet, prior test results."),
d("WED • JAN 13","MORE DATA, BETTER MODEL?","Test whether additional varied examples improve performance.","Is more data always better data?",
["Diversity|Including meaningfully different examples.","Duplicate|A repeated example that adds little new information.","Coverage|How much of the real problem space appears in the data.","Noise|Errors or irrelevant variation in data."],
["Compare 100 duplicated examples with 20 varied examples.","Model how duplicates can inflate confidence without adding coverage.","Predict which test cases will still fail."],
"Round 2: add 8 deliberately varied examples to your training set. Retest on a fresh test set and compare accuracy before vs after.",
"Write a 4-sentence evidence claim using both accuracy scores and at least one specific example.",
q("Which addition improves a training set most?",["20 copies of the same example","Examples that cover previously missing cases","Random unrelated data","More labels with spelling mistakes"],1,"Coverage improves when training includes cases the model previously did not see."),
"Did more data help your model? Use your numbers, not your feelings.","Expanded card sets, calculators, comparison table."),
d("THU • JAN 14","MEMORIZATION TRAP","Distinguish memorization from generalization.","Can someone memorize every practice problem and still fail a new version?",
["Overfitting|Learning training examples too specifically instead of a general pattern.","Generalization|Performing well on new unseen examples.","Similarity|How closely a new example resembles training data.","Robustness|Continuing to work when examples change."],
["Show a rule that memorizes exact wording.","Change one small detail and watch it fail.","Model a broader feature-based rule."],
"Memory Trap Lab: classify near-duplicate examples, then slightly altered examples. Track where performance drops.",
"Teams rewrite one overly-specific rule into a more general rule and defend the tradeoff.",
q("A model is perfect on training data but poor on new data. What is the likely problem?",["Underlining","Overfitting","Better labels","More storage"],1,"Overfitting means the model learned the training examples too narrowly."),
"Describe one sign that a classifier may be memorizing instead of learning.","Near-duplicate test cards, rule sheets."),
off("FRI • JAN 15","ADMINISTRATIVE DAY","No student instruction.")
]},
{num:3,name:"Model ER",tag:"Diagnose the data.",color:"#ffd84a",soft:"#fff6ca",art:"The Problem Might Be the Dataset.",artSub:"Caution colors replace neon chaos. Students now look for missing groups, bad labels, and irrelevant features.",days:[
off("MON • JAN 18","MLK DAY","Schools/offices closed."),
d("TUE • JAN 19","BIAS: WHO'S MISSING?","Identify sampling bias and explain who is underrepresented.","If you survey only basketball players, can you claim to know the whole school's favorite sport?",
["Bias|A systematic pattern that can produce unfair or distorted results.","Sample|The group actually included in the data.","Population|The larger group a conclusion is meant to describe.","Representation|How well the sample reflects the population."],
["Compare a lunch survey taken only in one club vs across the school.","Name who is missing.","Model a cautious conclusion that does not overclaim."],
"Model ER Case #1: audit a fictional dataset and create a repair plan listing 5 missing or underrepresented examples.",
"Bias Board: every group posts one 'WHO IS MISSING?' sticky and one consequence.",
q("Which sample best represents all 7th graders?",["Only honor-roll students","Only athletes","A varied random sample across classes","Only students in one lunch"],2,"A varied sample across classes is more likely to represent the whole grade."),
"Write a claim the biased dataset cannot support, then rewrite it cautiously.","Case-file packets, sticky notes, audit form."),
d("WED • JAN 20","BAD LABELS","Explain how incorrect labels corrupt model learning.","What happens if the answer key is wrong?",
["Label Error|A training example assigned the wrong category.","Ground Truth|The best available correct answer used for evaluation.","Quality Control|Checking data for mistakes before use.","Ambiguity|When an example reasonably fits more than one category."],
["Show 10 training examples with 3 mislabeled.","Model how one bad label can distort a pattern.","Separate true mistakes from genuinely ambiguous cases."],
"Label Rescue: inspect 24 examples, flag suspected label errors, and write evidence for every correction. You may not 'fix' a label without justification.",
"Groups compare disagreements and classify them as error vs ambiguity.",
q("Why is an ambiguous example different from a mislabeled example?",["Ambiguous examples can reasonably fit multiple categories","Mislabeled examples are always longer","Ambiguous examples are fake","There is no difference"],0,"Ambiguity is about uncertainty in the example; mislabeling is a data error."),
"Which is more dangerous: a visible missing label or a confident wrong label? Explain.","Mislabeled card deck, red correction stickers."),
d("THU • JAN 21","USEFUL VS IRRELEVANT FEATURES","Evaluate whether a feature is relevant to the prediction problem.","Should shoe color help predict whether someone likes math?",
["Correlation|Two variables change together.","Causation|One factor directly produces a change in another.","Proxy|A feature that indirectly stands in for another trait.","Relevance|How useful a feature is to the prediction goal."],
["Compare relevant and absurd features.","Explain that correlation does not automatically mean causation.","Show how a proxy feature can accidentally encode unfair information."],
"Feature Surgery: remove 4 weak or risky features from a fictional admissions/recommendation model. Write a defense for keeping the remaining features.",
"Red-team another group's feature list: identify one feature that could create unfairness or nonsense.",
q("Which statement is safest?",["Correlation proves cause","A useful feature should connect to the prediction goal and be justified","More features always improve a model","Any available data should be used"],1,"Features should be relevant and justified; more is not automatically better."),
"Name one feature you would refuse to use in a model and explain why.","Feature cards, scissors/sticky labels, audit sheet."),
d("FRI • JAN 22","MODEL ER TRIAGE","Diagnose whether a failure comes from sample bias, labels, features, or insufficient data.","When an AI system fails, what should you inspect before blaming 'the AI'?",
["Diagnosis|Identifying the most likely cause of a failure.","Evidence|Specific observations supporting a conclusion.","Intervention|A deliberate change made to improve the system.","Retest|Evaluate again after a change."],
["Review the four failure types.","Model one case from symptom → evidence → diagnosis → intervention → retest.","Emphasize one change at a time."],
"ER Rotation: 4 stations, 4 broken models. At each station write symptom, evidence, diagnosis, repair, and retest plan.",
"Final triage: 90-second surprise case. Groups must agree on one diagnosis and one first intervention.",
q("What is the strongest troubleshooting move?",["Change everything","Choose one evidence-supported intervention and retest","Ignore the failure","Use a prettier chart"],1,"Controlled changes make it possible to learn what actually fixed the problem."),
"Write your personal AI troubleshooting order in five steps.","Four case folders, station sheets, timer.")
]},
{num:4,name:"Human in the Loop",tag:"Revise with purpose.",color:"#9bdc65",soft:"#eaffda",art:"Human Judgment Enters the Room.",artSub:"The visuals become calmer. Students compare raw output with human revision and explain every change.",days:[
d("MON • JAN 25","HUMAN REVIEW","Explain why human review is part of responsible AI use.","What decisions should never be accepted just because a model says so?",
["Human-in-the-loop|A process where people review, correct, or approve model decisions.","Oversight|Monitoring a system's behavior and consequences.","Appeal|A way to challenge or review a decision.","Accountability|Responsibility for the outcome."],
["Show an AI recommendation with a human review checkpoint.","Discuss low-stakes vs high-stakes decisions.","Model how review adds context a model may not have."],
"Decision Ladder: rank 12 AI uses from low-stakes to high-stakes and assign the amount of human oversight each should require.",
"Defend your top 3 highest-oversight choices in writing.",
q("Which use most clearly requires strong human oversight?",["Playlist recommendation","Autocorrect suggestion","Medical diagnosis support","Wallpaper generator"],2,"Health decisions can have serious consequences and require expert review."),
"Why does 'human in the loop' matter even when accuracy is high?","Decision cards, oversight ladder sheet."),
d("TUE • JAN 26","PROMPT ≠ THINKING","Analyze how human instructions shape generative AI output.","If two people use the same AI but get different results, what might explain the difference?",
["Prompt|Instructions or context given to a generative model.","Constraint|A requirement that limits acceptable output.","Iteration|Refining a prompt or output based on evidence.","Evaluation Criteria|Rules used to judge whether an output is good enough."],
["Compare vague vs constrained prompts.","Show how better instructions improve relevance but do not guarantee truth.","Model a prompt revision log."],
"Prompt Clinic: revise 5 weak prompts for clarity, audience, format, constraints, and evidence requirements. Then rank which revision is strongest and why.",
"Peer review with a 5-part prompt checklist.",
q("What does a stronger prompt improve most reliably?",["Truthfulness automatically","Clarity of the requested task","Internet access","Model intelligence"],1,"Clearer instructions improve task alignment, not guaranteed factual accuracy."),
"Write one thing prompting can improve and one thing prompting cannot guarantee.","Prompt cards, revision checklist."),
d("WED • JAN 27","EARLY DISMISSAL • BEFORE/AFTER","Compare raw AI output with human revision and justify changes.","Which is stronger: an original draft with flaws or an edited draft with evidence-based revisions?",
["Draft|An initial version meant to be improved.","Revision|A purposeful change to improve quality.","Criteria|Standards used to judge work.","Attribution|Explaining what came from a tool and what a person changed."],
["Show a short before/after example.","Highlight changes in accuracy, clarity, tone, and organization.","Explain attribution expectations."],
"Rapid Revision Lab: improve one flawed AI paragraph or graphic. Mark every human change and label the reason: accuracy, clarity, evidence, audience, or design.",
"Partner must identify at least 3 visible human decisions.",
q("What makes a revision meaningful?",["It changes the font","It responds to a specific problem or criterion","It makes the work longer","It hides the original"],1,"A meaningful revision solves an identified issue."),
"Name the most important human change you made and why.","Before/after samples, highlighters, revision key."),
d("THU • JAN 28","EVIDENCE COURT","Distinguish supported claims from unsupported conclusions.","If two variables rise together, what can you safely claim?",
["Claim|A statement that can be supported or challenged.","Evidence|Data or observations used to support a claim.","Reasoning|The explanation connecting evidence to the claim.","Limitation|A reason the conclusion may not apply broadly."],
["Model claim-evidence-reasoning with a small dataset.","Reject a causation claim unsupported by the data.","Add a limitation statement."],
"Evidence Court: groups receive a dataset and 8 claims. Approve, reject, or revise each claim, citing exact numbers.",
"One group prosecutes a weak claim; another defends only with evidence.",
q("Which statement is strongest?",["The graph proves X caused Y","In this dataset, X and Y increased together","X always causes Y","The model knows why"],1,"The data can support an observed relationship without proving cause."),
"Write one cautious claim and one limitation from today's data.","Claim cards, dataset, CER organizer."),
d("FRI • JAN 29","HUMAN EDITOR CHALLENGE","Produce a polished revision that documents AI contribution and human decisions.","What makes work feel human-directed instead of tool-directed?",
["Curation|Selecting the strongest material for a purpose.","Voice|The distinctive way a person communicates.","Synthesis|Combining ideas into a coherent new whole.","Transparency|Clearly explaining tool use and changes."],
["Show a chaotic AI draft and a curated human version.","Model deleting unnecessary content, reorganizing ideas, and checking claims.","Show a simple AI-use note."],
"Editor Sprint: transform an overgenerated one-page output into a concise, accurate product for a specific audience. Maximum 50% of the original wording may remain.",
"Gallery walk: peers label where they see human judgment.",
q("Which action best demonstrates human authorship?",["Copying the whole output","Selecting, checking, reorganizing, and rewriting based on criteria","Changing one color","Removing the AI-use note"],1,"Human authorship is visible in the decisions and revisions."),
"Identify three decisions in your final version that a tool did not make for you.","Messy draft packet, editing checklist.")
]},
{num:5,name:"Data Detective Bureau",tag:"Make the evidence visible.",color:"#58d7ee",soft:"#dcf8ff",art:"Data Takes Center Stage.",artSub:"AI imagery fades back. The page becomes a cleaner analysis workspace because students now care more about evidence than spectacle.",days:[
d("MON • FEB 1","DESIGN A GOOD SURVEY","Create a survey question that produces usable, ethical class data.","What makes a survey question impossible to graph well?",
["Categorical Data|Values placed into named groups.","Numerical Data|Values represented by numbers.","Leading Question|A question worded to push respondents toward an answer.","Response Option|A choice provided to a respondent."],
["Compare good and bad survey questions.","Model mutually clear categories.","Exclude personal/sensitive data."],
"Teams design a 5-question safe survey around games, school preferences, tech habits, or project choices. Every question must state its data type.",
"Survey audit: another team must identify one ambiguity, missing option, or leading phrase.",
q("Which question is most graphable?",["Why is coding awesome?","What is your favorite project type: build, code, research, presentation?","Tell me about yourself","Do you agree school is too long?"],1,"Clear categories produce structured data."),
"Revise one of your questions based on peer feedback.","Survey planning sheet, Chromebooks or paper."),
d("TUE • FEB 2","COLLECT + CLEAN","Identify duplicates, blanks, inconsistent categories, and impossible values.","Are 'Minecraft,' 'minecraft,' and 'Mine Craft' three different categories?",
["Cleaning|Correcting or standardizing data before analysis.","Missing Value|A response that was not recorded.","Duplicate|The same record entered more than once.","Standardize|Make equivalent values follow the same format."],
["Demonstrate a messy dataset.","Show how cleaning decisions can change totals.","Keep a cleaning log instead of silently changing data."],
"Data Cleaning Relay: repair a 30-row messy dataset, then clean your own survey responses. Document every change.",
"Teams exchange cleaned data and try to find one missed issue.",
q("Why keep a cleaning log?",["To make the sheet longer","To document how raw data changed","To hide mistakes","To avoid percentages"],1,"A cleaning log makes data handling transparent."),
"List two cleaning decisions your group made and how they affected the dataset.","Messy dataset, spreadsheet or printed table."),
d("WED • FEB 3","SUMMARIZE THE DATA","Calculate totals, percentages, and simple averages appropriately.","Which tells readers more: 12 students or 60% of students?",
["Frequency|How many times a value occurs.","Percentage|A part out of 100.","Mean|The numerical average.","Median|The middle value after ordering data."],
["Model frequency table and percentage calculations.","Compare mean vs median on a skewed example.","Choose summaries based on data type."],
"Complete a 12-question data summary set, then calculate at least 5 summary statistics from your team's dataset.",
"Check totals: categorical percentages should be explainable and totals should make sense.",
q("15 of 25 students chose gaming. What percentage is that?",["15%","25%","60%","75%"],2,"15 ÷ 25 = .60 = 60%."),
"Write two numerical findings from your data without interpreting them yet.","Calculators, spreadsheets, summary practice."),
d("THU • FEB 4","PATTERN VS CLAIM","Write evidence-based claims without overreaching.","If students who sleep more scored higher in one dataset, did sleep cause the score?",
["Trend|A general direction visible in data.","Outlier|A value far from most others.","Association|A relationship observed between variables.","Limitation|A reason to be cautious about a conclusion."],
["Model a scatter pattern without claiming cause.","Identify an outlier.","Add a limitation sentence."],
"Evidence Court returns: write 4 claims from your dataset—2 supported, 1 unsupported, 1 deliberately exaggerated. Another team must identify which is which.",
"Cross-examination: reviewers must cite exact values.",
q("What can a class survey usually support?",["Universal claims about all people","Claims about the surveyed sample","Proof of causation","Perfect predictions"],1,"The safest conclusion is about the sample actually measured."),
"Write one supported claim and one limitation.","Team dataset, claim cards."),
d("FRI • FEB 5","DATA STORY","Create a concise data story with evidence, visualization plan, and limitations.","What makes a headline accurate instead of dramatic?",
["Headline|A short statement summarizing a key finding.","Context|Background needed to interpret data.","Annotation|A note added to explain an important point in a visual.","Audience|The people the communication is designed for."],
["Model a responsible headline.","Show how context changes interpretation.","Draft an annotation for one key value."],
"Build a one-page Data Story: headline, 3 numerical findings, 1 limitation, and a plan for two different graphs.",
"Peer editor must challenge any claim that lacks a number.",
q("Which headline is most responsible?",["EVERYONE LOVES CODING","In our 25-student sample, 60% preferred coding projects","Coding is objectively best","Data proves coding causes happiness"],1,"It names the sample and reports the actual percentage."),
"Write your final headline and the number that supports it.","Chart paper or slides, dataset.")
]},
{num:6,name:"Graph Crime Lab",tag:"Charts can lie politely.",color:"#8f79ff",soft:"#ece8ff",art:"Cleaner Visuals. Harder Questions.",artSub:"The art is now controlled and purposeful. Students focus on how design choices shape interpretation.",days:[
d("MON • FEB 8","PICK THE RIGHT GRAPH","Choose graph types based on data and question.","Would you use a line graph for favorite snacks?",
["Bar Graph|Compares categories.","Line Graph|Shows change across an ordered sequence, often time.","Pie Chart|Shows parts of one whole when categories are few.","Scatter Plot|Shows relationships between two numerical variables."],
["Match four questions to four graph types.","Explain why graph choice depends on the question.","Show one wrong graph choice and why it hides the pattern."],
"Graph Match Relay: sort 20 dataset/question cards to the best graph type, then write a one-sentence reason for each.",
"Challenge another team's three weakest matches.",
q("Best graph for monthly temperature over a year?",["Pie","Line","Scatter","Pictograph"],1,"Time is ordered, so a line graph clearly shows change."),
"Choose one graph type your group misused today and explain the correction.","Graph station signs, data cards."),
d("TUE • FEB 9","CROPPED AXIS CRIME","Explain how axis ranges can exaggerate differences.","Can 98 and 96 look dramatically different?",
["Axis|A scale used to position values.","Scale|The numerical intervals shown on an axis.","Baseline|The starting reference point.","Distortion|A design choice that changes how differences appear."],
["Show 98 vs 96 on a 0–100 axis and 95–100 axis.","Calculate the actual 2-point difference.","Discuss when nonzero baselines require explanation."],
"Crime Scene #1: inspect 8 graphs and rank them from fair to misleading. Redesign the two worst.",
"Write a 'viewer warning' for one graph.",
q("Why can a cropped axis mislead?",["It changes the raw numbers","It can visually magnify small differences","It adds categories","It always starts at zero"],1,"The numbers stay the same, but their visual difference can appear much larger."),
"Describe one situation where a nonzero baseline should be clearly labeled and justified.","Bad graph packet, rulers, graph paper."),
d("WED • FEB 10","SCALE + LABEL CRIMES","Identify missing labels, inconsistent intervals, and unit problems.","What must a reader know before trusting a graph?",
["Interval|The amount between scale marks.","Unit|The measurement used, such as dollars or percent.","Legend|A key explaining visual categories.","Title|A concise statement of what the graph shows."],
["Show a graph with three simultaneous problems.","Model a systematic graph audit.","Separate cosmetic preferences from factual clarity."],
"Evidence Tagging: place crime labels on 10 graphs. Each tag must name the error and explain the consequence.",
"Score 1 point for finding a real problem, lose 1 for calling a color preference a data crime.",
q("Which omission most directly blocks interpretation?",["No decorative border","No units on a numerical axis","No emoji","No 3D effect"],1,"Without units, the values may be meaningless."),
"Write your 5-item graph audit checklist.","Printed graph set, crime-tag stickers."),
d("THU • FEB 11","CHERRY-PICKING","Explain how selecting only part of a dataset can manipulate a story.","If I show only your best quiz score, did I describe your quarter?",
["Cherry-picking|Selecting evidence that supports one story while ignoring relevant evidence.","Time Window|The period included in an analysis.","Context|Information needed to interpret a result.","Selection Bias|Distortion caused by how data is chosen."],
["Show full trend vs selected dates.","Write two opposite headlines from the same dataset.","Ask what information each headline hides."],
"Headline Trap: pair 6 cherry-picked graphs with the full dataset. Rewrite every misleading headline.",
"Groups create one deliberately misleading graph and swap with another group to expose it.",
q("What question best exposes cherry-picking?",["Is the font nice?","What relevant data is missing?","Is the title short?","Does the graph use blue?"],1,"Missing relevant data is the central concern."),
"Name one piece of context that can completely change a graph's story.","Graph pairs, headline cards."),
off("FRI • FEB 12","ADMINISTRATIVE DAY","No student instruction.")
]},
{num:7,name:"Human-Centered AI Expo",tag:"Build something worth trusting.",color:"#ffffff",soft:"#f7f7f7",art:"Human Decisions Take the Lead.",artSub:"The site is intentionally cleaner now. The flashy AI aesthetic has faded because students should be able to explain the system, not hide behind it.",days:[
off("MON • FEB 15","PRESIDENT'S DAY","Schools/offices closed."),
d("TUE • FEB 16","PROJECT LAUNCH","Define a useful classification/recommendation problem and success criteria.","What should your system actually help someone decide?",
["User|The person the system is designed to help.","Use Case|The specific situation where the system will be used.","Success Criteria|Measurable conditions for a successful solution.","Constraint|A limit the design must respect."],
["Show Game Match, Pet Match, Movie Mood, Spam Detector, Outfit AI, Music Match.","Model a strong problem statement.","Set criteria: testable, explainable, safe, enough data."],
"Teams choose or pitch a system. Submit problem statement, user, output, 5–8 features, label structure, and 3 success criteria.",
"Teacher conference: no team builds until the problem and data plan are approved.",
q("Which project statement is strongest?",["Make an AI","Recommend a game category using genre, multiplayer, difficulty, and session-length preferences","Do something with data","Make a cool chatbot"],1,"It names the task, output, and useful features."),
"Write your team's exact prediction/recommendation question.","Project planning packet, Chromebooks."),
d("WED • FEB 17","BUILD THE DATASET","Create a varied labeled training set and a separate test set.","How many examples are enough to expose a weak rule?",
["Schema|The planned fields/columns in a dataset.","Record|One complete example or row.","Validation|Checking that data follows expected rules.","Holdout Set|Test examples reserved from training."],
["Model a clean dataset schema.","Require consistent labels and varied examples.","Create a 70/30-ish training/test split appropriate to the small project."],
"Teams build at least 24 labeled examples: minimum 16 training + 8 held-out test examples. Complete a quality audit before testing.",
"Peer dataset audit checks missing values, inconsistent labels, duplicates, and weak coverage.",
q("Why hold out test examples?",["To make the spreadsheet shorter","To evaluate on examples not used to create the rules","To hide mistakes","To remove labels"],1,"Held-out examples make the test more meaningful."),
"Name one gap your peer audit found and how you repaired it.","Spreadsheet or index cards, audit checklist."),
d("THU • FEB 18","TEST + VISUALIZE + AUDIT","Calculate accuracy, create two useful visualizations, and document model limitations.","What result would make you redesign your model before presenting it?",
["Performance|How well the model meets evaluation criteria.","Error Analysis|Studying wrong predictions for patterns.","Visualization|A graphical representation of data.","Limitation|A known weakness or boundary of the system."],
["Model test table with predicted vs actual.","Calculate accuracy and identify repeated error type.","Choose two graphs that answer different questions."],
"Run all 8+ test examples. Calculate accuracy. Complete error analysis. Create two different visualizations. Write a 3-item bias/limitation warning.",
"Teacher checkpoint requires evidence before teams move to booth design.",
q("What should happen after a model gets 6/8 correct?",["Call it perfect","Calculate 75%, inspect the two misses, and decide whether revision is needed","Delete the two misses","Only report the six correct"],1,"Errors are evidence, not inconveniences."),
"State your accuracy, biggest error pattern, and one limitation.","Test table, calculator, graphing tool."),
d("FRI • FEB 19","AI EXPO","Defend a model using evidence, demonstrate it live, and respond to critique.","What would convince a visitor that your model deserves limited trust?",
["Transparency|Explaining how a system works and what data it uses.","Demonstration|Showing the system working on a real example.","Defense|Using evidence to justify design choices.","Feedback|Information from users used for improvement."],
["Model a 90-second booth pitch.","Show what must be visible: problem, features, training data, test data, accuracy, graphs, limitations.","Model answering a hard visitor question without bluffing."],
"AI Booth Expo: every visitor supplies an input, receives a prediction, checks the explanation, and rates the model's usefulness and trustworthiness. Every team member must defend one design decision.",
"Final score includes live demo, data quality, accuracy evidence, two visualizations, limitation statement, and individual explanation.",
q("Which final claim is most responsible?",["Our AI is always right","Our model scored 82% on 11 held-out tests and struggles most with ___","AI proved our idea","No limitations found"],1,"Responsible reporting includes the test evidence and a known limitation."),
"Final reflection: What did you trust about AI in Week 1 that you would question now?","Booth materials, devices, rubric, visitor rating slips.")
]}
];

function d(date,topic,mission,bell,vocab,model,youdo,lab,cfu,exit,materials){
 return {date,topic,mission,bell,vocab:vocab.map(x=>x.split("|")),model,youdo,lab,cfu,exit,materials,off:false};
}
function off(date,topic,mission){return {date,topic,mission,bell:"",vocab:[],model:[],youdo:"",lab:"",cfu:null,exit:"",materials:"",off:true}}
function q(prompt,choices,correct,explain){return {prompt,choices,correct,explain}}

const expandedNotes=[["AI is a broad category of systems that perform tasks associated with human intelligence. Machine learning is a subset that learns patterns from examples; generative AI produces new content from learned patterns. A fixed-rule thermostat can automate a task without learning. A recommendation model estimates what a user may like, rather than knowing their thoughts. Ask what information enters the system, what process occurs, and what output appears.","A feature is an input characteristic, such as ear shape or size. A label is the target category, such as dog or cat. In supervised learning, examples pair features with known labels. Color alone may be unreliable because both cats and dogs can be black. Features should be selected for the task, not simply because they are available.","A classifier assigns an input to a category. A decision rule might classify creatures with wings as flying creatures, but penguins reveal why this rule is imperfect. Compare multiple candidate rules against labeled examples. Test on unfamiliar examples before deciding which rule generalizes. Record mistakes rather than hiding them.","Generative AI predicts plausible content from learned patterns; plausibility is not proof of accuracy. An image may contain five-legged dogs, impossible reflections or inconsistent text. A fluent answer may invent a source. Inspect anatomy, geometry, claims and numbers separately. Verify factual claims using reliable independent evidence; confidence is not a guarantee.","A false positive occurs when a model predicts the target class when it is absent; a false negative occurs when it misses the target. For a spam detector, a legitimate email marked spam is a false positive. Spam allowed into the inbox is a false negative. Compare the consequences, revise one rule, and test again using comparable examples."],["Training data helps establish a model's patterns; test data measures performance on unseen examples. With 20 cards, use 14 for training and 6 for testing as an illustrative split. Do not inspect test labels while designing the rule. If you repeatedly tune using the same test set, it stops being an independent evaluation; reserve fresh examples for a final check.","Accuracy = correct predictions ÷ total predictions × 100. If 17 of 20 are correct, accuracy is 85% and error rate is 15%. A model that predicts the majority class every time may appear accurate on imbalanced data. For 90 cats and 10 dogs, always predicting cat earns 90% but misses every dog. Inspect performance by category as well as overall accuracy.","More data helps only when it adds useful, representative information. Repeating one identical image 100 times does not teach a model about new angles or breeds. Diversity, accurate labels and relevant examples matter. Compare coverage across categories and identify missing conditions before collecting additional examples.","Overfitting means a model fits training examples too closely and performs poorly on unfamiliar data. Memorizing exact sentences is different from learning a general pattern. Compare training and test accuracy: 100% training and 50% test accuracy is a warning sign. Simplify the rule, improve data variety and evaluate on fresh examples.",null],[null,"Sampling bias occurs when data systematically underrepresents part of the population. A survey of gaming club members cannot automatically describe the entire school. Identify the target population, who was sampled and who was excluded. Collect broader evidence or narrow the claim to the group actually surveyed.","Incorrect labels teach the wrong association. If three of ten dog images are labeled cat, the model receives conflicting examples. Audit labels against a consistent definition, record corrections and flag ambiguous cases for review. Do not relabel an example just to make the model score better.","Relevant features help predict the target for a defensible reason. A pet classifier may use physical characteristics; the owner's favorite color is unlikely to help. A proxy is an indirect substitute for another characteristic and can introduce unfair patterns. Correlation is association, not proof of causation. Compare results with and without questionable features.","Diagnose errors systematically: inspect the sample, labels, features and amount or diversity of data. State the observed symptom, cite evidence, propose a repair and predict its effect. Change one factor where practical, then retest on comparable unseen examples. A higher score alone does not establish that every group benefits."],["Human-in-the-loop systems include human judgment at important stages. A model can suggest a result while a person checks context, accuracy and consequences. Higher-stakes decisions need stronger safeguards. Reviewers should be able to reject or revise outputs rather than simply approve everything.","A prompt specifies the task, context, constraints and expected output. Compare 'make a poster' with 'make a poster for seventh graders, three facts, readable headings, no invented statistics.' Prompting changes the input at inference time; it does not ordinarily retrain the model. Better instructions improve relevance but verification remains necessary.","Revision involves checking factual accuracy, clarity, audience, organization and accessibility. Compare the original and revised output and explain why each change improves it. Preserve correct information, remove unnecessary effects and disclose AI assistance according to classroom expectations.","A claim is a conclusion, evidence is the supporting observation or measurement, and reasoning explains the connection. If 12 of 20 respondents prefer a game, report 60% of those respondents, not 60% of all students. State sample limitations and avoid causal conclusions unsupported by the study.","Editing is more than changing colors or correcting spelling. Check the purpose, remove redundant content, verify facts and organize information around the audience. Document what AI produced, what humans changed and why. A simpler design can communicate more effectively than a visually impressive but confusing one."],["Define the question before collecting data. Use neutral wording and mutually exclusive response categories where appropriate. Avoid leading questions and unnecessary personal information. Pilot the question with a few people to check interpretation; specify who is being surveyed and how responses will be counted.","Data cleaning identifies duplicates, missing values, inconsistent formats and impossible entries. Standardize equivalent categories without erasing meaningful differences. Do not automatically treat missing responses as zero. Keep original data and a log of changes so another person can reproduce the cleaned dataset.","Frequency counts occurrences; relative frequency divides a count by the total. For 8 of 20 responses, the percentage is 40%. Mean is sum divided by count; median is the middle sorted value. For 2, 3, 3, 4, 18, the mean is 6 and median is 3. Choose a summary appropriate to the data and explain outliers.","A pattern describes an observed relationship, not necessarily a cause. An outlier differs substantially from other values and should be investigated rather than automatically deleted. Other variables may explain an association. Use precise language such as 'in our sample' and identify what additional evidence would strengthen the claim.","A data story connects a question, evidence, visual and conclusion. A headline should accurately describe the finding without exaggeration. Include units, sample size and relevant context. Explain one important pattern, one limitation and one reasonable next question."],["Bar charts compare categories; line graphs show change over ordered time; scatterplots show relationships between two numeric variables; pie charts show parts of a meaningful whole. Choose based on the question, not decoration. Label axes and units and use a title that accurately states what is measured.","A truncated axis can exaggerate visual differences. Values 98 and 96 differ by two units, regardless of the graph's appearance. Bar charts generally need a zero baseline because length represents magnitude. A nonzero line-chart axis can be useful when clearly labeled and justified. Compare the numerical difference with the visual impression.","Audit title, source, units, axis labels, intervals, legend and plotted values. Unequal intervals displayed at equal distances distort relationships. Missing units make interpretation ambiguous. Decorative 3D effects can alter apparent size. Correct factual and scale problems before making cosmetic changes.","Cherry-picking means selectively showing evidence that favors a conclusion while omitting relevant context. A rising week can occur within a declining month. Compare the selected period with the full relevant period and explain the selection. A responsible headline acknowledges contradictory evidence.",null],[null,"Define the user, problem, input features, output labels and success criteria. A recommendation model might suggest a game from genre, difficulty and play-time preferences. Keep the problem narrow enough to test and avoid sensitive personal data. Explain how predictions will be generated and evaluated.","A dataset schema defines columns and allowed values. Use one row per example, consistent feature formats and clear labels. Include varied examples across categories and reserve test examples before developing rules. Record the split and avoid duplicates across training and testing.","Record each test input, expected label, predicted label and whether it was correct. Calculate accuracy using every valid test case. Group errors by type and inspect patterns. Create two complementary visuals, such as category counts and correct versus incorrect predictions. State limitations and avoid claiming performance beyond the tested conditions.","A strong demonstration explains the problem, inputs, rule or model, test evidence and limitations. Report the actual denominator with accuracy. Invite an unfamiliar example and explain the output without bluffing. Distinguish what the model can do from what it cannot reliably do; propose a realistic next improvement."]];

const dailyResearchPrompts=[
[
"Research two real products that use AI and two products that only automate fixed rules. For each: identify input, process, output, and one piece of evidence supporting your classification. Minimum 8 complete sentences.",
"Research one real image-classification system. Identify its features, labels, training examples, and one feature that could be misleading. Create a 6-row feature table.",
"Find a public example of a classifier making a mistake. Explain the likely rule or pattern it used, identify whether the error resembles a false positive or false negative, and propose one test case.",
"Locate one documented generative-AI error or hallucination. Record the claim/output, how it was verified as wrong, and why a person might have believed it. Use at least two sources.",
"Complete a one-page classifier worksheet: define false positive/false negative, calculate accuracy for 4 scenarios, then write one paragraph explaining which error would matter more in spam filtering and why."
],
[
"Research why machine-learning datasets are split into training, validation, and test data. Draw a labeled diagram and explain the purpose of each set in your own words.",
"Complete 12 accuracy/error-rate problems. Then research one case where a model had high overall accuracy but poor performance for a subgroup or class.",
"Compare two datasets: one large but repetitive, one smaller but varied. Write a CER response explaining which is more useful for training and why.",
"Research overfitting using one non-AI analogy and one machine-learning example. Create a T-chart: memorization vs generalization.",
null
],
[
null,
"Research sampling bias. Find one survey, poll, facial-recognition, hiring, or recommendation example where the sample did not represent the full population. Explain who was missing.",
"Create a 20-row labeling audit. Include 4 deliberately wrong labels and 2 ambiguous examples. Exchange with a partner and document disagreements.",
"Research proxy variables. Explain how ZIP code, device type, or purchasing history could indirectly represent another characteristic. Write one paragraph on risk.",
"Complete a Model ER case report: symptom, evidence, diagnosis, repair, predicted result, retest plan. Minimum one full page."
],
[
"Research one high-stakes use of AI. Identify where a human reviewer enters the process, what the reviewer can override, and what could happen if humans blindly approve outputs.",
"Compare three prompts for the same task: vague, specific, and constrained. Explain which elements improve output quality and which problems still require verification.",
"Take one AI-generated paragraph, image description, or layout and annotate at least 10 human revisions for accuracy, clarity, organization, tone, accessibility, or evidence.",
"Find a graph or claim online and write a CER analysis: claim, evidence, reasoning, and at least two limitations.",
"Complete a Human Editor worksheet: remove repetition, verify 3 facts, rewrite for a defined audience, and add an AI-use disclosure."
],
[
"Design five survey questions on a school-safe topic. Identify each as categorical or numerical and explain one possible source of bias in your survey.",
"Clean a 30-row messy dataset. Keep a cleaning log with original value, corrected value, and reason for each change.",
"Complete 12 data-summary problems using frequency, percentage, mean, and median. Show calculations.",
"Research correlation versus causation. Find one headline that implies causation and rewrite it using more accurate language.",
"Create a one-page data story from your cleaned data: headline, three findings with numbers, one limitation, and one next question."
],
[
"Research when to use bar, line, pie, and scatter plots. Find one real example of each and critique whether the graph type fits the question.",
"Find two graphs with cropped or unusual axes. Calculate the true numerical difference and explain how the visual changes perception.",
"Complete a graph audit worksheet on 8 visuals. Check title, source, units, scale, intervals, legend, labels, and plotted values.",
"Find one example of cherry-picked data or a misleading time window. Recreate the missing context in writing and rewrite the headline.",
null
],
[
null,
"Write a project proposal with user, problem, output, 5–8 features, labels, success criteria, and three constraints. Minimum one page.",
"Build and audit at least 24 labeled records. Include a training/test split and a written justification for how your examples cover the problem.",
"Run the full test set, calculate accuracy and error rate, group mistakes by type, create two visualizations, and write three limitations.",
"Final reflection: two paragraphs comparing what you believed about AI in Week 1 with what you now require before trusting a model."
]
];

function lastInstructionalDayIndex(weekIndex){
  const days=weeks[weekIndex].days;
  for(let i=days.length-1;i>=0;i--) if(!days[i].off) return i;
  return -1;
}
function isWeeklyLabDay(){
  return currentDay===lastInstructionalDayIndex(currentWeek);
}
function guidedNoteQuestions(day){
  const terms=day.vocab.slice(0,4).map(v=>v[0]);
  return [
    "Define today's central idea in your own words without copying the vocabulary definition.",
    "Use "+(terms[0]||"one key term")+" and "+(terms[1]||"a second key term")+" correctly in one example.",
    "What common misconception could someone have about today's topic?",
    "What evidence would convince you that a model, dataset, or graph is trustworthy?",
    "Write one question you still have that could be researched."
  ];
}

let currentWeek=0,currentDay=0,currentSection=0,timerDefault=300,timerRemaining=300,timerInterval=null;

function show(id){$$(".screen").forEach(x=>x.classList.remove("active"));$(id)?.classList.add("active");window.scrollTo({top:0,behavior:"smooth"})}
function setWorld(w){
 currentWeek=w;
 const wk=weeks[w];
 document.body.dataset.week=String(wk.num);
 document.documentElement.style.setProperty("--world",wk.color);
 document.documentElement.style.setProperty("--world-soft",wk.soft);
 $("#statusText").textContent="MODEL STATUS: WEEK "+wk.num+" / 7";
 const stage=$("#aiStage");
 if(stage){
   stage.className="mascot-frame ai-stage week-art-"+wk.num;
 }
 const mapArt=$("#weekMapArt"), lessonArt=$("#lessonWeekArt");
 if(mapArt){mapArt.hidden=false;mapArt.src=weekVisuals[w];mapArt.onerror=()=>{mapArt.hidden=true};}
 if(lessonArt){lessonArt.hidden=false;lessonArt.src=weekVisuals[w];lessonArt.onerror=()=>{lessonArt.hidden=true};}
 const heroEyebrow=$("#weekHeroEyebrow"), heroTitle=$("#weekHeroTitle"), heroText=$("#weekHeroText"), artLabel=$("#lessonArtLabel"), workload=$("#weekWorkload");
 if(heroEyebrow) heroEyebrow.textContent=weekEyebrows[w];
 if(heroTitle) heroTitle.textContent=wk.name;
 if(heroText) heroText.textContent=wk.artSub;
 if(artLabel) artLabel.textContent=weekArtLabels[w];
 if(workload) workload.innerHTML=weekWorkloadLabels[w].map(x=>"<span>"+x+"</span>").join("");
 const artWeek=$("#artWeek"), artTitle=$("#artTitle"), artSubtitle=$("#artSubtitle");
 if(artWeek) artWeek.textContent="WEEK "+wk.num+" VISUAL";
 if(artTitle) artTitle.textContent=wk.art;
 if(artSubtitle) artSubtitle.textContent=wk.artSub;
}
function buildHome(){
 const p=$("#worldPreview");p.innerHTML="";
 weeks.forEach((w,i)=>{
   const b=document.createElement("button");b.className="world-chip";b.style.setProperty("--chip",w.soft);
   b.innerHTML="<span>WEEK "+w.num+"</span><strong>"+w.name+"</strong><small>"+w.tag+"</small>";
   b.onclick=()=>{setWorld(i);buildMap();show("#mapScreen")};p.appendChild(b);
 });
}
function buildMap(){
 const tabs=$("#worldTabs");tabs.innerHTML="";
 weeks.forEach((w,i)=>{
  const b=document.createElement("button");b.className="world-tab"+(i===currentWeek?" active":"");b.textContent="W"+w.num+" • "+w.name;
  b.onclick=()=>{setWorld(i);currentDay=0;buildMap()};tabs.appendChild(b);
 });
 const grid=$("#dayGrid");grid.innerHTML="";
 weeks[currentWeek].days.forEach((day,i)=>{
  const b=document.createElement("button");b.className="day-card"+(day.off?" off":"");
  const typeLabel=day.off?"":(i===lastInstructionalDayIndex(currentWeek)?"WEEKLY LAB":"LECTURE + RESEARCH");
  b.innerHTML="<span class='day-number'>DAY "+(i+1)+"</span><span class='date'>"+day.date+"</span><strong>"+day.topic+"</strong><p>"+day.mission+"</p>"+(!day.off?"<span class='game-tag'>"+typeLabel+"</span>":"");
  b.onclick=()=>{currentDay=i;currentSection=0;renderLesson();show("#lessonScreen")};grid.appendChild(b);
 });
}
function sectionsFor(day){
 if(day.off)return [
  {label:"NO SCHOOL",title:day.topic,html:"<p class='big-prompt'>"+day.mission+"</p>"}
 ];
 return [
  {label:"BELL RINGER",title:"Start with a claim.",html:"<p class='big-prompt'>"+day.bell+"</p><div class='work-box'>Write 3–5 complete sentences before discussion. You should be able to defend your claim.</div>"},
  {label:"TARGET",title:day.topic,html:"<p class='big-prompt'>"+day.mission+"</p><div class='work-box'><b>Today’s expectation:</b> take notes, participate in the guided example, complete the research/worksheet task, and answer the exit ticket independently.</div>"},
  {label:"VOCAB",title:"Terms you are responsible for using correctly.",html:"<div class='vocab-grid'>"+day.vocab.map(v=>"<div class='vocab-card'><b>"+v[0]+"</b><span>"+v[1]+"</span></div>").join("")+"</div><div class='work-box'>Notebook requirement: definition + your own example for every term.</div>"},
  {label:"LECTURE NOTES",title:"Core content • This is the part you need to know.",html:"<div class='teacher-notes lecture-heavy'><h3>Copy, annotate, and ask questions</h3><p>"+(expandedNotes[currentWeek][currentDay]||"")+"</p></div><h3>Teacher demonstration</h3><ol>"+day.model.map(x=>"<li>"+x+"</li>").join("")+"</ol><div class='lecture-callout'><b>Do not just copy.</b> Star anything that changes how you thought the system worked and write one question in the margin.</div>"},
  {label:"GUIDED NOTES",title:"Process the lecture before moving on.",html:"<ol class='guided-note-list'>"+guidedNoteQuestions(day).map(x=>"<li>"+x+"</li>").join("")+"</ol><div class='work-box'>These answers become your study guide. Complete sentences unless the question specifically asks for a list.</div>"},
  {label:"DAILY RESEARCH",title:"Research / worksheet assignment.",html:"<div class='research-sheet'><span class='research-stamp'>DAILY WORK</span><p class='big-prompt'>"+(dailyResearchPrompts[currentWeek][currentDay]||day.youdo)+"</p><hr><p><b>Minimum evidence:</b> use the notes plus your own calculations, examples, dataset, or sources. Do not submit an AI answer you cannot explain.</p></div>"},
  {label:isWeeklyLabDay()?"WEEKLY LAB":"PRACTICE",title:isWeeklyLabDay()?"Weekly lab • apply the whole week.":"Independent practice • no lab today.",html:isWeeklyLabDay()?"<p class='big-prompt'>"+day.lab+"</p><div class='lab-requirements'><b>Lab submission must include:</b><ol><li>your setup/data</li><li>predictions or calculations</li><li>results</li><li>at least one error or limitation</li><li>a short written conclusion using evidence</li></ol></div>":"<p class='big-prompt'>"+day.youdo+"</p><div class='work-box'>Today is lecture/research-based. Finish the worksheet or research task before starting anything else.</div>"},
  {label:"CFU",title:day.cfu.prompt,html:""},
  {label:"EXIT TICKET",title:"Prove what you learned without help.",html:"<p class='big-prompt'>"+day.exit+"</p><div class='work-box'><b>Materials / prep:</b> "+day.materials+"</div>"}
 ];
}
const lessonAlerts=[
["⚠ GENERATION.EXE NOT RESPONDING","CONFIDENCE: 999% / EVIDENCE: ???","429 TOO MANY REQUESTS","EXTRA LEGS ENABLED","SOURCE: TRUST ME BRO","404: RESTRAINT NOT FOUND"],
["TRAINING IN PROGRESS","WARNING: TEST DATA LOCKED","OVERFITTING RISK","ACCURACY ≠ CONFIDENCE"],
["DIAGNOSTIC MODE","BIAS AUDIT REQUIRED","LABEL MISMATCH"],
["HUMAN REVIEW ACTIVE","VERIFY BEFORE APPROVAL"],
["DATA QUALITY CHECK","REVIEW MISSING VALUES"],
["GRAPH AUDIT • CHECK AXES"],
["Human review • Evidence required"]
];
function renderLesson(){
 const day=weeks[currentWeek].days[currentDay], secs=sectionsFor(day), sec=secs[currentSection];
 $("#lessonDate").textContent=day.date;$("#lessonTopic").textContent=day.topic;$("#sectionLabel").textContent=sec.label;$("#lessonTitle").textContent=sec.title;$("#lessonContent").innerHTML=sec.html;
 $("#lessonOverload").innerHTML=lessonAlerts[currentWeek].map(t=>"<span>"+t+"</span>").join("");
 $("#sectionCount").textContent=(currentSection+1)+" / "+secs.length;
 const track=$("#progressTrack");track.innerHTML="";
 secs.forEach((s,i)=>{const b=document.createElement("button");b.className="progress-step"+(i===currentSection?" active":i<currentSection?" complete":"");b.innerHTML="<span>"+(sectionMeta[i]?.[0]||"•")+"</span>"+(sectionMeta[i]?.[1]||s.label);b.onclick=()=>{currentSection=i;renderLesson()};track.appendChild(b)});
 const mount=$("#gameMount");mount.hidden=true;mount.innerHTML="";
 if(!day.off && currentSection===7 && day.cfu){
  mount.hidden=false;
  mount.innerHTML="<div class='cfu-options'>"+day.cfu.choices.map((x,i)=>"<button data-cfu='"+i+"'>"+String.fromCharCode(65+i)+". "+x+"</button>").join("")+"</div><div class='game-result' id='cfuResult'>Choose the best answer.</div>";
  $$("[data-cfu]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.cfu);$("#cfuResult").textContent=(i===day.cfu.correct?"✅ Correct. ":"❌ Not yet. ")+day.cfu.explain});
 }
 if(!day.off && currentSection===6 && isWeeklyLabDay()){
  mount.hidden=false;
  mount.innerHTML="<button id='labStart'>START 12-MINUTE LAB TIMER</button><button id='labPrompt'>RANDOM DEFENSE PROMPT</button><div class='game-result' id='labResult'>Complete the weekly lab, document your evidence, then defend one decision.</div>";
  $("#labStart").onclick=()=>{timerDefault=720;timerRemaining=720;openTimer()};
  $("#labPrompt").onclick=()=>{const prompts=["What evidence supports that choice?","What would make your result less trustworthy?","What did your group change after testing?","Which example most challenged your rule?","What data is missing?","What would you test next?"];$("#labResult").textContent=prompts[Math.floor(Math.random()*prompts.length)]};
 }
 $("#prevSectionBtn").disabled=currentSection===0;$("#nextSectionBtn").textContent=currentSection===secs.length-1?"FINISH →":"NEXT →";
 renderTeacher(day);
}
function renderTeacher(day){
 $("#teacherContent").innerHTML="<div class='work-box'><b>Today:</b> "+day.mission+"</div><h3>Look for</h3><p>Students should justify choices with specific evidence, calculations, examples, or observed errors—not vague opinions.</p><h3>Materials</h3><p>"+(day.materials||"No student instruction.")+"</p><h3>Pressure move</h3><p>Ask: <b>How do you know?</b> Then ask: <b>What would make you change your mind?</b></p>";
}

$("#enterLabBtn")?.addEventListener("click",()=>{setWorld(0);buildMap();show("#mapScreen")});
$("#todayBtn")?.addEventListener("click",()=>{setWorld(0);currentDay=0;currentSection=0;renderLesson();show("#lessonScreen")});
$("#homeBtn")?.addEventListener("click",()=>show("#homeScreen"));
$("#mapHomeBtn")?.addEventListener("click",()=>show("#homeScreen"));
$("#backToMapBtn")?.addEventListener("click",()=>{buildMap();show("#mapScreen")});
$("#nextSectionBtn")?.addEventListener("click",()=>{const n=sectionsFor(weeks[currentWeek].days[currentDay]).length;if(currentSection<n-1){currentSection++;renderLesson()}else{buildMap();show("#mapScreen")}});
$("#prevSectionBtn")?.addEventListener("click",()=>{if(currentSection>0){currentSection--;renderLesson()}});
$("#resetGameBtn")?.addEventListener("click",()=>renderLesson());

function bindWeekJumpButtons(){
  $$("[data-week-jump]").forEach(btn=>{
    if(btn.dataset.bound==="1") return;
    btn.dataset.bound="1";
    btn.addEventListener("click",()=>{
      const w=Number(btn.dataset.weekJump);
      setWorld(w);
      currentDay=0;
      currentSection=0;
      buildMap();
      show("#mapScreen");
    });
  });
}

function drawer(id,open){const d=$(id);d.classList.toggle("open",open);d.setAttribute("aria-hidden",String(!open));$("#drawerScrim").hidden=!open}
$("#teacherBtn").onclick=()=>drawer("#teacherDrawer",true);$("#accessBtn").onclick=()=>drawer("#accessDrawer",true);$$(".close-drawer").forEach(b=>b.onclick=()=>drawer("#"+b.dataset.close,false));$("#drawerScrim").onclick=()=>{$$(".drawer").forEach(d=>d.classList.remove("open"));$("#drawerScrim").hidden=true};
$$(".toggle-control").forEach(b=>b.onclick=()=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));document.body.classList.toggle(b.dataset.setting.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),on)});
$("#presentBtn").onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();

function renderTimer(){const m=Math.floor(timerRemaining/60),s=timerRemaining%60;$("#timerDisplay").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")}
function openTimer(){$("#timerOverlay").hidden=false;renderTimer()}function closeTimer(){clearInterval(timerInterval);timerInterval=null;$("#timerOverlay").hidden=true}
$("#timerBtn").onclick=openTimer;$("#timerCloseBtn").onclick=closeTimer;$("#timerResetBtn").onclick=()=>{clearInterval(timerInterval);timerInterval=null;timerRemaining=timerDefault;renderTimer()};
$$("[data-minutes]").forEach(b=>b.onclick=()=>{timerDefault=Number(b.dataset.minutes)*60;timerRemaining=timerDefault;renderTimer()});
$("#timerStartBtn").onclick=()=>{if(timerInterval){clearInterval(timerInterval);timerInterval=null;$("#timerStartBtn").textContent="START";return}$("#timerStartBtn").textContent="PAUSE";timerInterval=setInterval(()=>{if(timerRemaining>0){timerRemaining--;renderTimer()}else{clearInterval(timerInterval);timerInterval=null;$("#timerStartBtn").textContent="START"}},1000)};

document.addEventListener("keydown",e=>{if(e.key==="ArrowRight"&&$("#lessonScreen").classList.contains("active"))$("#nextSectionBtn").click();if(e.key==="ArrowLeft"&&$("#lessonScreen").classList.contains("active"))$("#prevSectionBtn").click();if(e.key.toLowerCase()==="t")$("#teacherBtn").click();if(e.key.toLowerCase()==="f")$("#presentBtn").click()});

function buildVocabulary(){
 const seen=new Set();
 $("#unitVocab").innerHTML=weeks.map(w=>{
 const terms=[];
 w.days.forEach(d=>d.vocab.forEach(v=>{const key=v[0].trim().toLowerCase();if(!seen.has(key)){seen.add(key);terms.push(v)}}));
 return "<section class='unit-vocab-group'><h3>Week "+w.num+" • "+w.name+"</h3><dl>"+terms.map(v=>"<dt>"+v[0]+"</dt><dd>"+v[1]+"</dd>").join("")+"</dl></section>";
 }).join("");
}
$("#vocabBtn").onclick=()=>{buildVocabulary();show("#vocabScreen")};
$("#vocabHomeBtn").onclick=()=>show("#homeScreen");
buildHome();
setWorld(0);
bindWeekJumpButtons();

$("#teacherShortcut")?.addEventListener("click",()=>drawer("#teacherDrawer",true));


/* ROBUST NAVIGATION DELEGATION */
document.addEventListener("click", (e)=>{
  const weekBtn=e.target.closest("[data-week-jump]");
  if(weekBtn){
    const w=Number(weekBtn.dataset.weekJump);
    if(Number.isInteger(w) && weeks[w]){
      setWorld(w);
      currentDay=0;
      currentSection=0;
      buildMap();
      show("#mapScreen");
    }
    return;
  }

  const labBtn=e.target.closest("[data-lab-week]");
  if(labBtn){
    const w=Number(labBtn.dataset.labWeek);
    const d=Number(labBtn.dataset.labDay);
    if(Number.isInteger(w) && weeks[w] && Number.isInteger(d) && weeks[w].days[d]){
      setWorld(w);
      currentDay=d;
      currentSection=6;
      renderLesson();
      show("#lessonScreen");
    }
  }
});
