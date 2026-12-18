const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

let soundsEnabled = true;
let audioCtx = null;
let currentLesson = 0;
let currentSlide = 0;
let lessonDefault = 180;
let lessonRemaining = 180;
let lessonInterval = null;
let garyPlayed = false;
const GARY_FALLBACK = 10.475;

const richerNotes = {
"What Is a Circuit?":[
"Electric current needs a complete loop. Electricity does not simply travel to a component and stop; it must have a return path.",
"A power source creates the electrical energy that moves through the circuit.",
"A load is the part that uses electrical energy to do work, such as producing light, sound, or motion.",
"An open circuit has a break somewhere in the path. A closed circuit has a complete path."
],
"LEDs, Polarity & Resistors":[
"An LED is a diode, which means current is designed to flow through it in one direction.",
"Polarity tells us which side of a component connects toward positive and which side connects toward negative.",
"A resistor limits current. Without enough resistance, too much current can damage an LED.",
"Troubleshooting an LED starts with power, polarity, resistor placement, and the connection path."
],
"Breadboard Basics":[
"A breadboard lets us prototype circuits without soldering permanent connections.",
"Inside the breadboard, groups of holes are connected by hidden metal strips.",
"Power rails usually run along the sides and are useful for distributing positive and negative power.",
"Terminal rows in the center connect small groups of holes. Placing both legs of a component in the same connected row can prevent the circuit from working as intended."
],
"Troubleshooting Lab":[
"Troubleshooting is a process, not random trial and error.",
"Change one variable at a time so you can tell which change actually fixed the problem.",
"Start with the simplest checks: power, complete path, polarity, placement, then component condition.",
"Evidence-based troubleshooting lets you explain why the circuit failed and why your fix worked."
],
"Inputs & Outputs":[
"An input sends information or a command into a system.",
"The system processes that input by changing the state of the circuit.",
"An output is the response the system produces, such as light, sound, or motion.",
"This is the same Input → Process → Output model used in computer systems."
],
"Switches & Control":[
"A switch controls whether a conductive path is complete.",
"When a switch opens, it interrupts the path. When it closes, it completes the path.",
"Control components let users change system behavior without rebuilding the circuit.",
"In the project, a defuse connection will work by interrupting the path that activates the alarm output."
],
"Buzzers & Alarm Outputs":[
"A buzzer converts electrical energy into sound, making it an audible output.",
"Alarm systems often combine audible and visual outputs because people notice different signals in different conditions.",
"A trigger is the event that causes an alarm output to activate.",
"A well-designed alarm has a clear input, a predictable output, and a controllable path."
],
"Multiple Outputs":[
"A circuit can have more than one output and more than one branch.",
"In a series path, components share one route for current. In parallel branches, current has separate paths.",
"Different outputs can represent different system states, such as SAFE, WARNING, and ALARM.",
"Designing branches carefully is important because one change may affect one output without shutting down the entire system."
],
"Mini Security Alarm Build":[
"Good engineering starts with a plan: identify the input, outputs, power source, and control path before building.",
"Testing should happen in stages. Confirm one part works before adding another.",
"Your written explanation should match the physical circuit you built.",
"A circuit is not finished when it works once; it is finished when you can explain, test, and reproduce its behavior."
],
"Reading Circuit Diagrams":[
"A schematic represents electrical connections using symbols instead of showing the exact physical appearance of the wires.",
"Diagrams make it easier to communicate, rebuild, and troubleshoot a circuit.",
"A useful schematic shows how components connect, not where they happen to sit on a desk.",
"Engineers use diagrams because a clear model is easier to analyze than a pile of wires."
],
"Defusal Logic":[
"Defusal is really controlled troubleshooting: trace the alarm path, identify the control point, and interrupt the correct connection.",
"Start from the output you want to stop and trace backward toward the power source.",
"Decoy wires should make a circuit challenging to analyze, but the circuit must still be logically understandable.",
"Guessing is risky. A strong defusal decision is supported by the circuit path and component roles."
],
"December Project Preview":[
"Your project must be challenging because of logic, not because the wiring is messy or unsafe.",
"Every team needs a real defuse path, at least two decoy connections, and a circuit diagram that accurately matches the build.",
"The builder team must be able to explain exactly what every important wire and component does.",
"The defusing team earns success by tracing the system and defending its reasoning before changing a connection."
]
};


function enrichContent(day, slide){
  let extra = "";
  if(slide.type === "Notes" && richerNotes[day.topic] && !slide.html.includes("copy-block")){
    extra += "<div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul>" +
      richerNotes[day.topic].map(x => "<li>"+x+"</li>").join("") +
      "</ul></div>";
  }
  if(slide.type === "Bell Ringer") extra += "<div class='fun-tip'>⏱ MISSION BRIEFING: Write first. Talk second. Be ready to defend your answer.</div>";
  if(slide.type === "Vocabulary") extra += "<div class='fun-tip'>🎴 VOCAB CHECK: Pick one word you could explain to a classmate without reading the definition.</div>";
  if(slide.type === "Activity") extra += "<div class='fun-tip'>🧰 BUILD RULE: Test one change at a time. Random wire-moving does not count as troubleshooting.</div>";
  if(slide.type === "Exit Ticket") extra += "<div class='fun-tip'>✅ FINAL CHECK: Use at least one vocabulary word from today.</div>";
  return slide.html + extra;
}

const stickerByType = {"Bell Ringer":"⏱️","Objective":"🎯","Vocabulary":"🧠","Notes":"✍️","Activity":"🛠️","Exit Ticket":"✅"};
const themeByType = {"Bell Ringer":"theme-bell","Objective":"theme-objective","Vocabulary":"theme-vocab","Notes":"theme-notes","Activity":"theme-activity","Exit Ticket":"theme-exit"};
const stageByType = {
  "Bell Ringer":"POWER SOURCE ONLINE",
  "Objective":"SWITCH CLOSED • MISSION SET",
  "Vocabulary":"CURRENT FLOWING • COMPONENT ID",
  "Notes":"CIRCUIT ENERGIZED • DATA TRANSFER",
  "Activity":"LOAD ENGAGED • BUILD MODE",
  "Exit Ticket":"FINAL DIAGNOSTIC • SYSTEM CHECK"
};

const lessons = [
{date:"MON • NOV 9",topic:"What Is a Circuit?",slides:[
{type:"Bell Ringer",title:"What makes electricity move?",html:"<p>In your notebook: What do you think must be present for a light to turn on?</p><p><b>Bonus:</b> What would happen if one wire were removed?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> identify the parts of a basic circuit and explain the difference between an open and closed circuit.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Circuit</b><br>A complete path electricity can travel through.</div><div class='note-card vocab'><b>Current</b><br>The flow of electric charge.</div><div class='note-card vocab'><b>Open Circuit</b><br>A broken path; current cannot complete the loop.</div><div class='note-card vocab'><b>Closed Circuit</b><br>A complete path; current can flow.</div></div>"},
{type:"Notes",title:"The basic circuit",html:"<ul><li><b>Power source:</b> provides electrical energy.</li><li><b>Conductive path:</b> wires carry current.</li><li><b>Load/output:</b> LED, buzzer, motor, etc.</li><li>Break the path anywhere → the circuit becomes open.</li></ul>"},
{type:"Activity",title:"Human Circuit Challenge",html:"<div class='note-card activity'><p>Each person represents a component. Create a complete path from power → wire → output → return path.</p><p>Ms. CJ will “break” one part. Your team identifies where the circuit became open.</p></div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'><p>1. What is the difference between an open and closed circuit?</p><p>2. Why can one missing connection stop the entire system?</p></div>",timer:true}
]},
{date:"TUE • NOV 10",topic:"LEDs, Polarity & Resistors",slides:[
{type:"Bell Ringer",title:"Why might an LED fail?",html:"<p>An LED is connected to a battery but does not light. List <b>two</b> possible reasons.</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> correctly identify LED polarity and explain why resistors are used in a circuit.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>LED</b><br>Light-emitting diode.</div><div class='note-card vocab'><b>Polarity</b><br>The correct positive/negative orientation.</div><div class='note-card vocab'><b>Anode</b><br>Positive side of an LED.</div><div class='note-card vocab'><b>Resistor</b><br>Limits current to protect components.</div></div>"},
{type:"Notes",title:"LED rules",html:"<ul><li>LEDs work in only one direction.</li><li>Long leg usually = anode (+).</li><li>Short leg usually = cathode (−).</li><li>A resistor limits current so the LED is not damaged.</li></ul>"},
{type:"Activity",title:"Build It",html:"<div class='note-card activity'>Build a working LED circuit. Then intentionally reverse the LED and record what changes. Troubleshoot before asking for help.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>What are two things you should check when an LED does not turn on?</div>",timer:true}
]},
{date:"THU • NOV 12",topic:"Breadboard Basics",slides:[
{type:"Bell Ringer",title:"Hidden connections",html:"<p>Why do you think a breadboard has so many holes? Are all the holes connected?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> identify breadboard rows and power rails and place components so they connect correctly.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Breadboard</b><br>A reusable board for building circuits without solder.</div><div class='note-card vocab'><b>Power Rail</b><br>Long connected row used for + or − power.</div><div class='note-card vocab'><b>Terminal Row</b><br>Short connected groups used for components.</div><div class='note-card vocab'><b>Jumper Wire</b><br>A wire used to connect points on the board.</div></div>"},
{type:"Notes",title:"Read the board before wiring",html:"<ul><li>Not every hole is connected.</li><li>Components must share connected rows to interact.</li><li>Power rails make distributing + and − easier.</li><li>Random placement causes invisible wiring errors.</li></ul>"},
{type:"Activity",title:"Breadboard Map",html:"<div class='note-card activity'>Use a printed breadboard map. Shade which holes are internally connected, then rebuild Tuesday’s LED circuit on the breadboard.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>Explain how breadboard holes are connected and why that matters when troubleshooting.</div>",timer:true}
]},
{date:"FRI • NOV 13",topic:"Troubleshooting Lab",slides:[
{type:"Bell Ringer",title:"Fix it without guessing",html:"<p>Put these in the order you would check them: polarity, power, wire placement, component condition.</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> troubleshoot a malfunctioning circuit using evidence instead of random changes.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Troubleshoot</b><br>Systematically identify and fix a problem.</div><div class='note-card vocab'><b>Fault</b><br>The specific problem causing failure.</div><div class='note-card vocab'><b>Test</b><br>A deliberate check used to gather evidence.</div><div class='note-card vocab'><b>Evidence</b><br>Observed information that supports a diagnosis.</div></div>"},
{type:"Notes",title:"Troubleshooting sequence",html:"<ol><li>Check power.</li><li>Trace the full path.</li><li>Check polarity.</li><li>Check component placement.</li><li>Change one thing at a time.</li><li>Retest.</li></ol>"},
{type:"Activity",title:"Circuit Doctor Rotation",html:"<div class='note-card activity'>Each group receives a broken circuit. Record: <b>Problem → Evidence → Fix → Result.</b> Rotate after repair.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>What troubleshooting strategy helped you locate the fault fastest today?</div>",timer:true}
]},
{date:"MON • NOV 16",topic:"Inputs & Outputs",slides:[
{type:"Bell Ringer",title:"Input → Process → Output",html:"<p>Label the parts of this system: <b>button → circuit → LED</b>.</p><p>Which part is the INPUT? Which part is the OUTPUT? What does the circuit do in between?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> explain how an input changes a circuit and produces an output, then test that relationship in a virtual circuit simulator.</div><div class='virtual-lab'><b>NO HARDWARE YET:</b> Today we model the system online before touching a real breadboard.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Input</b><br>An action or signal sent into a system.</div><div class='note-card vocab'><b>Process / Control</b><br>The part of the system that decides or changes what happens next.</div><div class='note-card vocab'><b>Output</b><br>The response the system produces.</div><div class='note-card vocab'><b>Signal</b><br>Information carried through a system.</div></div>"},
{type:"Notes",title:"See the system before you build it",html:"<div class='circuit-example'><div class='flow-node input-node'>INPUT<br><span>Switch / Button</span></div><div class='flow-arrow'>→</div><div class='flow-node process-node'>PROCESS<br><span>Path Opens / Closes</span></div><div class='flow-arrow'>→</div><div class='flow-node output-node'>OUTPUT<br><span>LED / Buzzer</span></div></div><div class='diagram-caption'>When the input changes, the circuit state changes. That new state controls the output.</div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>An input causes a change in the system.</li><li>The process/control determines whether current has a complete path.</li><li>The output communicates the result with light, sound, or motion.</li><li>Physical circuits follow the same Input → Process → Output model as computers.</li></ul></div>"},
{type:"Activity",title:"Virtual Lab: Controlled Output",html:"<div class='lab-links'><a class='lab-btn' href='https://www.tinkercad.com/circuits' target='_blank'>OPEN TINKERCAD CIRCUITS ↗</a><a class='lab-btn secondary' href='https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab' target='_blank'>BACKUP: PHET DC LAB ↗</a></div><div class='note-card activity'><b>MISSION:</b><ol><li>Create one power source.</li><li>Add one switch or control.</li><li>Add one light/LED output.</li><li>Run the simulation with the switch OPEN.</li><li>Run it again with the switch CLOSED.</li><li>Record exactly what changed.</li></ol><p><b>Do not just write “it turned on.”</b> Explain what happened to the electrical path.</p></div>"},
{type:"Exit Ticket",title:"System Check",html:"<div class='note-card exit'><p>Explain the circuit using all three terms: <b>input, process/control, output.</b></p><p>What evidence showed that the input controlled the output?</p></div>",timer:true}
]},
{date:"TUE • NOV 17",topic:"Switches & Control",slides:[
{type:"Bell Ringer",title:"How do you stop a circuit?",html:"<p>A buzzer is sounding. You are NOT allowed to remove the battery.</p><p>What could you change in the circuit to stop the sound?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> explain how a switch controls an electrical path and identify where a circuit can be interrupted to disable an output.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Control</b><br>A component that changes system behavior.</div><div class='note-card vocab'><b>Open Switch</b><br>Breaks the conductive path.</div><div class='note-card vocab'><b>Closed Switch</b><br>Completes the conductive path.</div><div class='note-card vocab'><b>Defuse Path</b><br>A connection whose interruption disables the alarm output.</div></div>"},
{type:"Notes",title:"A switch does not create power — it controls the path",html:"<div class='switch-demo'><div class='switch-case'><b>OPEN SWITCH</b><div class='wire-demo'><span class='battery-mini'>+ −</span><span class='wire-line'></span><span class='switch-open'>／ &nbsp; ●</span><span class='wire-line'></span><span class='bulb off'>LED OFF</span></div><small>Gap in path → no complete loop.</small></div><div class='switch-case'><b>CLOSED SWITCH</b><div class='wire-demo'><span class='battery-mini'>+ −</span><span class='wire-line'></span><span class='switch-closed'>●──●</span><span class='wire-line'></span><span class='bulb on'>LED ON</span></div><small>Complete path → output can activate.</small></div></div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Opening a switch creates a break.</li><li>Closing a switch completes a path.</li><li>A control component changes behavior without rebuilding the whole circuit.</li><li>A defuse path works by opening the correct alarm path.</li></ul></div>"},
{type:"Activity",title:"Virtual Lab: Find the Control Point",html:"<div class='lab-links'><a class='lab-btn' href='https://www.tinkercad.com/circuits' target='_blank'>TINKERCAD ↗</a><a class='lab-btn secondary' href='https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab' target='_blank'>PHET ↗</a></div><div class='note-card activity'><ol><li>Build power → switch → light → return.</li><li>Test OPEN and CLOSED.</li><li>Move the switch to a different location in the same series path.</li><li>Test again.</li><li>Answer: Does switch position in the same path change its ability to interrupt current?</li></ol><p><b>Challenge:</b> Identify two different places where opening the path would stop the output.</p></div>"},
{type:"Exit Ticket",title:"Control Logic",html:"<div class='note-card exit'>Why can opening one connection disable an alarm without disconnecting every component? Use the phrase <b>complete path</b>.</div>",timer:true}
]},
{date:"WED • NOV 18",topic:"Circuits & Components Master Overview",slides:[
{type:"Bell Ringer",title:"What makes a circuit a system?",html:"<p>A battery, LED, resistor, switch, and wires are sitting on a table.</p><p>Are they automatically a circuit? Explain what must happen before they become a working system.</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> identify the major parts of a circuit, explain the job of each component, and predict how the circuit changes when one part is removed, reversed, or opened.</div>"},
{type:"Vocabulary",title:"Core Circuit Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Power Source</b><br>Provides electrical energy.</div><div class='note-card vocab'><b>Conductor</b><br>Provides a path for current.</div><div class='note-card vocab'><b>Load / Output</b><br>Uses electrical energy to produce light, sound, or motion.</div><div class='note-card vocab'><b>Control</b><br>Changes whether or how current can move.</div><div class='note-card vocab'><b>Resistor</b><br>Limits current to protect or control components.</div><div class='note-card vocab'><b>Polarity</b><br>Correct positive/negative orientation of directional components.</div></div>"},
{type:"Notes",title:"The 4 jobs inside almost every circuit",html:"<div class='circuit-example'><div class='flow-node input-node'>POWER<br><span>Battery / Supply</span></div><div class='flow-arrow'>→</div><div class='flow-node process-node'>PATH<br><span>Wires / Breadboard</span></div><div class='flow-arrow'>→</div><div class='flow-node output-node'>LOAD<br><span>LED / Buzzer / Motor</span></div></div><div class='diagram-caption'>A working circuit also needs a RETURN PATH so current can complete the loop.</div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Power source = supplies electrical energy.</li><li>Conductive path = carries current through wires or breadboard connections.</li><li>Control = changes whether the path is open or closed.</li><li>Load/output = uses electrical energy to create an effect.</li><li>Return path = completes the loop back to the source.</li></ul></div>"},
{type:"Notes",title:"What each common component actually does",html:"<div class='note-grid'><div class='note-card'><b>🔋 Battery / Power Source</b><br>Creates the electrical potential that drives current through the circuit.</div><div class='note-card'><b>〰 Wire / Jumper</b><br>Connects electrical nodes and creates a conductive path.</div><div class='note-card'><b>⏻ Switch</b><br>Opens or closes the path. It controls current without creating power.</div><div class='note-card'><b>💡 LED</b><br>A directional output. Correct polarity matters.</div><div class='note-card'><b>▰ Resistor</b><br>Limits current. Often protects LEDs and controls electrical behavior.</div><div class='note-card'><b>🔊 Buzzer</b><br>Converts electrical energy into sound.</div><div class='note-card'><b>▦ Breadboard</b><br>Lets components connect through hidden metal strips without solder.</div><div class='note-card'><b>● Junction / Node</b><br>A point where connected conductors share the same electrical connection.</div></div>"},
{type:"Notes",title:"Meet the Kit • Wires, Power & Breadboard Parts",html:"<div class='note-grid'><div class='note-card'><b>🔌 Breadboard Power Supply Module</b><br>Plugs into the breadboard power rails and provides controlled power for the circuit. Our 9V battery connects to this module using the battery-to-DC adapter.</div><div class='note-card'><b>🔋 9V Battery + DC Adapter</b><br>The battery is the energy source. The snap adapter connects the battery to the power module. Do not connect random components directly across the 9V battery.</div><div class='note-card'><b>〰 Breadboard Jumper Wire</b><br>Short solid wires made to fit directly into breadboard holes. Use them to connect one node to another neatly.</div><div class='note-card'><b>🌈 Solderless Jumper Wire Set</b><br>Pre-cut, pre-bent breadboard wires in different lengths. “Solderless” means you can build temporary connections without melting or permanently attaching metal.</div><div class='note-card'><b>↔ F–M Dupont Wire</b><br>Female-to-male jumper wire. The male pin goes into a breadboard; the female end slides onto an exposed pin or header.</div><div class='note-card'><b>┃ 40-Pin Header</b><br>A strip of metal connector pins. Headers are used to create connection points for modules or Dupont wires. Not required for our first alarm build.</div></div><div class='fun-tip'>🧰 FIRST-DAY RULE: Most of your breadboard-to-breadboard connections will use the regular breadboard jumper wires. Do not grab every wire type just because it is in the box.</div>"},
{type:"Notes",title:"Meet the Kit • Capacitors",html:"<div class='note-grid'><div class='note-card'><b>⚡ Capacitor</b><br>A component that temporarily stores electrical charge and releases it later. Capacitors can smooth signals or help control timing.</div><div class='note-card'><b>🟠 10 pF / 22 pF Ceramic Capacitors</b><br>Very small-value capacitors. They are not polarized, so either leg can face either direction. These are mainly useful in high-frequency or signal circuits—not our main timer delay.</div><div class='note-card'><b>⚫ 10 µF Electrolytic Capacitor</b><br>A larger-value capacitor that CAN be useful in timing circuits. It is polarized, so positive and negative orientation matter.</div><div class='note-card'><b>⚫ 100 µF Electrolytic Capacitor</b><br>Stores more charge than the smaller capacitor and can create a more noticeable delay with a 555 timer. It is polarized.</div></div><div class='copy-block'><span class='copy-label'>POLARITY WARNING</span><ul><li>Ceramic capacitors: no + / − direction.</li><li>Electrolytic capacitors: polarity matters.</li><li>The stripe on an electrolytic capacitor usually marks the negative (−) side.</li><li>Never insert an electrolytic capacitor randomly.</li></ul></div>"},
{type:"Notes",title:"Meet the Kit • Buzzers, Sensors & Adjustable Parts",html:"<div class='note-grid'><div class='note-card'><b>🔊 Active Buzzer</b><br>Contains its own oscillator. Give it the correct DC power and it produces a tone. This is the easiest buzzer for our alarm output.</div><div class='note-card'><b>🎵 Passive Buzzer</b><br>Needs a changing signal or pulse to make sound. It can create different tones, but it is more advanced than the active buzzer.</div><div class='note-card'><b>☀ Photoresistor</b><br>A light-sensitive resistor. Its resistance changes as the amount of light changes. It could be used later for a light-triggered alarm.</div><div class='note-card'><b>🌡 Thermistor</b><br>A temperature-sensitive resistor. Its resistance changes with temperature. Optional advanced sensor—not required for the basic project.</div><div class='note-card'><b>🎚 Precision Potentiometer</b><br>An adjustable resistor. Turning the screw changes resistance. It can be used to fine-tune a timer, threshold, or signal.</div><div class='note-card'><b>↦ Diode</b><br>Allows current mainly in one direction. It can protect parts of a circuit from current flowing the wrong way.</div></div>"},
{type:"Notes",title:"Meet the Kit • Advanced Components",html:"<div class='note-grid'><div class='note-card'><b>555 NE555 Timer IC</b><br>An 8-pin integrated circuit used to create delays or repeating pulses. It will sit across the breadboard center gap so the pins stay on separate nodes.</div><div class='note-card'><b>PN2222 NPN Transistor</b><br>An electronically controlled switch. A small signal can control a larger current path. Useful when one part of a circuit needs to control another.</div><div class='note-card'><b>4N35 Optocoupler</b><br>Transfers a signal using light inside the component while electrically separating two circuit sections. Advanced; not needed for our basic build.</div><div class='note-card'><b>74HC595 IC</b><br>A shift register that lets a digital controller manage several outputs using only a few control lines. Advanced; not part of our required alarm build.</div><div class='note-card'><b>RGB LED</b><br>One package containing red, green, and blue light channels. Different combinations can make different colors. More complex than a standard two-leg LED.</div></div><div class='fun-tip'>🚦 COMPONENT ACCESS: You only receive advanced parts when your basic POWER → LED → SWITCH → BUZZER path works and Ms. CJ approves the next step.</div>"},
{type:"Notes",title:"Open vs. Closed: the rule that controls everything",html:"<div class='switch-demo'><div class='switch-case'><b>OPEN CIRCUIT</b><div class='wire-demo'><span class='battery-mini'>+ −</span><span class='wire-line'></span><span class='switch-open'>／ &nbsp; ●</span><span class='wire-line'></span><span class='bulb off'>OUTPUT OFF</span></div><small>There is a break. Current cannot complete the loop.</small></div><div class='switch-case'><b>CLOSED CIRCUIT</b><div class='wire-demo'><span class='battery-mini'>+ −</span><span class='wire-line'></span><span class='switch-closed'>●──●</span><span class='wire-line'></span><span class='bulb on'>OUTPUT ON</span></div><small>The path is complete. Current can travel through the system and return.</small></div></div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Open circuit = broken/incomplete path.</li><li>Closed circuit = complete path.</li><li>One missing connection can stop the whole series path.</li><li>Switches intentionally create open and closed states.</li></ul></div>"},
{type:"Notes",title:"Polarity: some components care which way they face",html:"<div class='compare-diagrams'><div class='series-card'><b>CORRECT LED DIRECTION</b><div class='simple-circuit'>Battery (+) → Resistor → ANODE → LED → CATHODE → Battery (−)</div><p>Current enters through the intended positive side and leaves through the negative side.</p></div><div class='parallel-card'><b>REVERSED LED</b><div class='simple-circuit'>Battery (+) → Resistor → CATHODE → LED → ANODE → Battery (−)</div><p>The LED may not light because its polarity is reversed.</p></div></div><div class='diagram-caption'>Not every component is directional, but LEDs are. That is why polarity is a troubleshooting check.</div>"},
{type:"Notes",title:"Breadboard logic: what you see is not what is connected",html:"<div class='note-card'><b>STANDARD PATTERN</b><br>A–E in the same numbered column share one node. F–J in the same numbered column share another node. The center gap separates the two sides. Power rails run lengthwise along the edges.</div><div class='simple-circuit'>A3 — B3 — C3 — D3 — E3 &nbsp;&nbsp; || CENTER GAP || &nbsp;&nbsp; F3 — G3 — H3 — I3 — J3</div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Adjacent holes are not automatically connected.</li><li>Rows/columns only matter because of hidden metal strips underneath.</li><li>A jumper placed one hole off can create an open circuit.</li><li>Both legs of a component in the same node may prevent it from working as intended.</li></ul></div>"},
{type:"Notes",title:"Inputs, controls, and outputs",html:"<div class='circuit-example'><div class='flow-node input-node'>INPUT<br><span>Button / Switch</span></div><div class='flow-arrow'>→</div><div class='flow-node process-node'>CONTROL<br><span>Path Opens / Closes</span></div><div class='flow-arrow'>→</div><div class='flow-node output-node'>OUTPUT<br><span>LED / Buzzer</span></div></div><div class='diagram-caption'>Circuit systems can be analyzed the same way as computer systems: Input → Process/Control → Output.</div>"},
{type:"Activity",title:"Activity: Circuit Component Investigation",html:"<div class='note-card activity'><p><b>NO WORKSHEET TODAY.</b> Work in teams of 3–4.</p><ol><li><b>Component Sort:</b> Ms. CJ gives your group component/name cards. Sort them into POWER, PATH, CONTROL, PROTECTION, and OUTPUT.</li><li><b>Build the Logic:</b> Arrange cards into a complete circuit path: power → path/control → protection → output → return.</li><li><b>Fault Round:</b> Ms. CJ removes, reverses, or moves ONE card. Your team must identify what changed and predict the effect.</li><li><b>Defend It:</b> Before changing anything, state: “We think ___ is the fault because ___.”</li><li><b>Boss Round:</b> Your group receives TWO faults at once. Find both without random guessing.</li></ol><p><b>Scoring:</b> 1 point correct component role • 1 point correct fault • 1 point evidence • 1 point correct repair. Highest team wins.</p></div>"},
{type:"Exit Ticket",title:"Final System Check",html:"<div class='note-card exit'><p>Name one component from each category: <b>power, path, control, protection, output.</b></p><p>Then explain which single category you would check first if an entire circuit suddenly stopped working and why.</p></div>",timer:true}
]},
{date:"THU • NOV 19",topic:"Multiple Outputs",slides:[
{type:"Bell Ringer",title:"Safe, warning, alarm",html:"<p>Design three system states using only lights:</p><p><b>SAFE = ? &nbsp;&nbsp; WARNING = ? &nbsp;&nbsp; ALARM = ?</b></p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> compare series and parallel paths and design multiple outputs that represent different system states.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Branch</b><br>A separate path current can travel through.</div><div class='note-card vocab'><b>Series</b><br>Components share one current path.</div><div class='note-card vocab'><b>Parallel</b><br>Components are placed on separate branches.</div><div class='note-card vocab'><b>System State</b><br>The current condition of a system.</div></div>"},
{type:"Notes",title:"Series vs. Parallel",html:"<div class='compare-diagrams'><div class='series-card'><b>SERIES: ONE PATH</b><div class='simple-circuit'>POWER → 🟢 → 🔴 → RETURN</div><p>One break can stop everything in that path.</p></div><div class='parallel-card'><b>PARALLEL: SEPARATE BRANCHES</b><div class='simple-circuit'>POWER → ● → 🟢 → RETURN<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘ 🔴 → RETURN</div><p>One branch can fail while another still works.</p></div></div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Series components share one path.</li><li>Parallel outputs have separate branches.</li><li>Branches allow outputs to behave independently.</li><li>Different outputs can communicate SAFE, WARNING, and ALARM states.</li></ul></div>"},
{type:"Activity",title:"Virtual Lab: Two Outputs",html:"<div class='lab-links'><a class='lab-btn' href='https://www.tinkercad.com/circuits' target='_blank'>TINKERCAD ↗</a><a class='lab-btn secondary' href='https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab' target='_blank'>PHET ↗</a></div><div class='note-card activity'><ol><li>Create one power source.</li><li>Add two light outputs.</li><li>First place them in one shared path.</li><li>Then redesign them on separate branches.</li><li>Disconnect ONE output branch.</li><li>Record what happens to the other output.</li></ol><p><b>Engineering question:</b> Which design is better for a system where one indicator should stay active even if the other branch fails?</p></div>"},
{type:"Exit Ticket",title:"Branch Reasoning",html:"<div class='note-card exit'>Green works. Red does not. What can you conclude about the power source, and what should you inspect next?</div>",timer:true}
]},
{date:"FRI • NOV 20",topic:"Mini Security Alarm Build",slides:[
{type:"Bell Ringer",title:"Design before simulation",html:"<p>Your virtual alarm must have a SAFE state and an ALARM state.</p><p>What input will cause the system to change states?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> design, simulate, test, troubleshoot, and explain a virtual security-alarm system using input, control, and multiple outputs.</div>"},
{type:"Vocabulary",title:"Engineering Review",html:"<div class='note-grid'><div class='note-card vocab'><b>Input</b><br>Starts or changes system behavior.</div><div class='note-card vocab'><b>Control Path</b><br>Determines whether the alarm output activates.</div><div class='note-card vocab'><b>Output</b><br>Communicates system state.</div><div class='note-card vocab'><b>Evidence</b><br>Observed results that support a diagnosis.</div></div>"},
{type:"Notes",title:"Model your alarm before the December build",html:"<div class='alarm-blueprint'><div class='blueprint-row'><span class='bp-box'>POWER</span><span>→</span><span class='bp-box'>INPUT / SWITCH</span><span>→</span><span class='bp-box danger'>CONTROL PATH</span></div><div class='blueprint-split'>↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘</div><div class='blueprint-row'><span class='bp-box safe'>SAFE OUTPUT</span><span class='bp-box alarm'>ALARM OUTPUT</span></div></div><div class='copy-block'><span class='copy-label'>✍ COPY THIS</span><ul><li>Plan before building: input, control, outputs, and power.</li><li>Test one stage at a time.</li><li>A real defuse point must interrupt the actual alarm path.</li><li>A decoy may look important, but it should not disable the true alarm output.</li><li>Your explanation must match the circuit behavior you actually tested.</li></ul></div>"},
{type:"Activity",title:"Virtual Security Alarm Challenge",html:"<div class='lab-links'><a class='lab-btn' href='https://www.tinkercad.com/circuits' target='_blank'>BUILD IN TINKERCAD ↗</a><a class='lab-btn secondary' href='https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab' target='_blank'>PHET BACKUP ↗</a></div><div class='note-card activity'><p><b>REQUIREMENTS</b></p><ol><li>One power source.</li><li>At least one switch/input.</li><li>At least two outputs or two clearly different states.</li><li>A SAFE/OFF state.</li><li>An ALARM/ON state.</li><li>One real control/defuse point.</li><li>One decoy connection or control that does NOT disable the alarm.</li></ol><p><b>TEST LOG:</b> Change one variable at a time and record what each test proves.</p></div>"},
{type:"Exit Ticket",title:"Engineering Defense",html:"<div class='note-card exit'><p>Explain your system using: <b>input, output, complete path, open circuit, evidence.</b></p><p>Identify the real defuse point and explain why the decoy does not work.</p></div>",timer:true}
]},
{date:"MON • NOV 23",topic:"Reading Circuit Diagrams",slides:[
{type:"Bell Ringer",title:"Why use a diagram?",html:"<p>What is easier to understand: a pile of wires or a labeled circuit diagram? Why?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> read and create a simple circuit diagram using standard symbols.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Schematic</b><br>A symbolic drawing of a circuit.</div><div class='note-card vocab'><b>Symbol</b><br>A simplified picture representing a component.</div><div class='note-card vocab'><b>Connection</b><br>A point where parts of a circuit join.</div><div class='note-card vocab'><b>Diagram</b><br>A visual model of how a system is arranged.</div></div>"},
{type:"Notes",title:"Read the system on paper",html:"<ul><li>Battery = power source</li><li>Line = wire/path</li><li>Resistor = current-limiting component</li><li>Switch = control</li><li>LED/buzzer = output</li></ul>"},
{type:"Activity",title:"Physical → Diagram",html:"<div class='note-card activity'>Draw the circuit you built Friday. Your diagram must match the real connections.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>How can a circuit diagram help someone troubleshoot a system they did not build?</div>",timer:true}
]},
{date:"TUE • NOV 24",topic:"Defusal Logic",slides:[
{type:"Bell Ringer",title:"Trace before touching",html:"<p>If you had to stop a buzzer without turning off all power, what path would you look for?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> trace a circuit and identify which connection controls the alarm output.</div>"},
{type:"Vocabulary",title:"Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Trace</b><br>Follow the path through a circuit.</div><div class='note-card vocab'><b>Decoy</b><br>A connection meant to distract from the correct one.</div><div class='note-card vocab'><b>Control Path</b><br>The path that determines whether an output activates.</div><div class='note-card vocab'><b>Defuse</b><br>Disable the alarm by interrupting the correct path.</div></div>"},
{type:"Notes",title:"Defusal is troubleshooting",html:"<ul><li>Do not guess.</li><li>Start at the buzzer and trace backward.</li><li>Identify which connection actually feeds the alarm.</li><li>Changing the wrong connection may create a penalty.</li></ul>"},
{type:"Activity",title:"Paper Defusal Challenge",html:"<div class='note-card activity'>Teams analyze sample diagrams and circle the connection they believe would disable the buzzer. Defend your choice before the answer is revealed.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>What evidence should you use before moving a wire in the December project?</div>",timer:true}
]},
{date:"WED • NOV 25",topic:"December Project Preview",slides:[
{type:"Bell Ringer",title:"Design a challenge",html:"<p>What would make a circuit challenging to defuse without making it impossible?</p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> sketch a safe timed alarm concept that includes a real defuse path and decoy connections.</div>"},
{type:"Vocabulary",title:"Project Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Alarm Path</b></div><div class='note-card vocab'><b>Defuse Path</b></div><div class='note-card vocab'><b>Decoy</b></div><div class='note-card vocab'><b>Secret Key</b></div></div>"},
{type:"Notes",title:"December rules",html:"<ul><li>6 teams.</li><li>No cutting wires.</li><li>At least one correct defuse connection.</li><li>At least two decoys.</li><li>Teams must understand and diagram their own circuit.</li><li>Teacher approval required before tournament use.</li></ul>"},
{type:"Activity",title:"Concept Sketch",html:"<div class='note-card activity'>Sketch your first alarm idea: input, outputs, alarm path, defuse path, and decoy connections. Do not build yet.</div>"},
{type:"Exit Ticket",title:"Exit Ticket",html:"<div class='note-card exit'>What part of your future alarm will another team have to reason through instead of simply guess?</div>",timer:true}
]},
{date:"MON • NOV 30",topic:"Project Research: Alarm Systems",slides:[
{type:"Bell Ringer",title:"How does an alarm system know something happened?",html:"<p>In your notebook, name <b>three parts</b> you think a real alarm system needs.</p><p>Then predict: What part of our circuit could act as the <b>trigger</b>?</p>",timer:true},
{type:"Objective",title:"Phase 0 • Research Mission",html:"<div class='note-card'><b>I can</b> research how simple alarm circuits use inputs, control components, and outputs, then explain how those ideas could apply to our Stink Alarm project.</div>"},
{type:"Vocabulary",title:"Research Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Trigger</b><br>The event or input that starts the alarm response.</div><div class='note-card vocab'><b>Output</b><br>The response produced by a system, such as a light or buzzer.</div><div class='note-card vocab'><b>555 Timer</b><br>An integrated circuit that can create delays or repeating pulses.</div><div class='note-card vocab'><b>Fail-Safe</b><br>A design feature that helps a system behave safely when something goes wrong.</div></div>"},
{type:"Notes",title:"What your team is researching",html:"<div class='note-grid'><div class='note-card'><b>1 • Alarm systems</b><br>How do alarms use triggers, indicators, and sound?</div><div class='note-card'><b>2 • Circuit control</b><br>How can a switch, button, resistor, or timer change circuit behavior?</div><div class='note-card'><b>3 • Defusal logic</b><br>How could one connection safely interrupt an alarm path?</div><div class='note-card'><b>4 • 555 timer</b><br>What does it do, and how could it create a delay or pulse?</div></div><div class='copy-block'><span class='copy-label'>GROUP PAPER • PART A</span><ul><li>Write one paragraph explaining how a basic alarm system works.</li><li>Define trigger, input, output, resistor, switch, buzzer, and 555 timer in your own words.</li><li>List at least three design ideas your group may use.</li><li>Record the sources you used.</li></ul></div>"},
{type:"Activity",title:"Team Research Sprint",html:"<div class='note-card activity'><p><b>Teams of 3–4:</b> Divide the research jobs. Every person must contribute written information to the group paper.</p><p><b>Research roles:</b> Alarm Researcher • Circuit Researcher • Timer Researcher • Recorder/Source Checker.</p><p>Your group must be able to explain the information instead of copying a website.</p></div>",timer:true},
{type:"Exit Ticket",title:"Research Checkpoint",html:"<div class='note-card exit'><p>On the group paper, answer:</p><p><b>Which researched feature is most useful for your Stink Alarm, and why?</b></p><p>Circle the feature your team wants to explore tomorrow.</p></div>",timer:true}
]},
{date:"TUE • DEC 1",topic:"Project Blueprint: Design the System",slides:[
{type:"Bell Ringer",title:"A good circuit starts on paper",html:"<p>Why is it smarter to draw and label a circuit <b>before</b> touching the breadboard?</p><p>Name one wiring mistake a diagram could help prevent.</p>",timer:true},
{type:"Objective",title:"Phase 0 • Engineering Mission",html:"<div class='note-card'><b>I can</b> create a labeled system blueprint showing the power source, trigger, outputs, alarm path, defuse path, and decoy connections before my team builds.</div>"},
{type:"Vocabulary",title:"Blueprint Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Schematic</b><br>A diagram showing how electrical components connect.</div><div class='note-card vocab'><b>Branch</b><br>A separate path current can travel through.</div><div class='note-card vocab'><b>Defuse Path</b><br>The intended connection that safely interrupts the alarm.</div><div class='note-card vocab'><b>Decoy</b><br>A believable connection that is not the correct defuse choice.</div></div>"},
{type:"Notes",title:"Your blueprint must show ALL of this",html:"<div class='copy-block'><span class='copy-label'>GROUP PAPER • PART B</span><ul><li>Power source and positive/negative rails.</li><li>At least one LED indicator.</li><li>One buzzer/alarm output.</li><li>One switch or button input.</li><li>A labeled alarm path.</li><li>One correct defuse connection.</li><li>At least two decoy connections.</li><li>Where a 555 timer could be added for a delay or pulse.</li><li>Arrows showing the intended current path.</li></ul></div><div class='fun-tip'>The challenge should come from LOGIC — not a messy drawing or random wires.</div>"},
{type:"Activity",title:"Paper Circuit Engineering Lab",html:"<div class='note-card activity'><p>Use a full sheet of paper. Draw a large breadboard or circuit layout and label every important component.</p><p><b>Then color-code:</b> power path, alarm/output path, defuse path, and decoys.</p><p>Every team member must be able to point to a connection and explain what it does.</p></div>",timer:true},
{type:"Exit Ticket",title:"Blueprint Audit",html:"<div class='note-card exit'><p>Trade papers with another team for a 3-minute audit.</p><p>The reviewing team must identify: <b>input • output • alarm path • proposed defuse point • one possible problem</b>.</p><p>Revise your blueprint based on the feedback.</p></div>",timer:true}
]},
{date:"WED • DEC 2",topic:"Build Proposal & Team Approval",slides:[
{type:"Bell Ringer",title:"Would your design actually work?",html:"<p>Look at yesterday’s blueprint. Identify <b>one part you are confident about</b> and <b>one part that still needs testing</b>.</p>",timer:true},
{type:"Objective",title:"Phase 0 • Final Approval Mission",html:"<div class='note-card'><b>I can</b> defend my team’s circuit design, create a testing plan, assign build roles, and revise the design before physical construction begins.</div>"},
{type:"Vocabulary",title:"Engineering Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Prototype</b><br>A first working version used for testing and improvement.</div><div class='note-card vocab'><b>Test Plan</b><br>A planned sequence of checks used to verify a system.</div><div class='note-card vocab'><b>Constraint</b><br>A rule or limit the design must follow.</div><div class='note-card vocab'><b>Revision</b><br>A deliberate change made after testing or feedback.</div></div>"},
{type:"Notes",title:"Final group paper: Build Proposal",html:"<div class='copy-block'><span class='copy-label'>GROUP PAPER • PART C</span><ul><li><b>System Purpose:</b> What should your alarm do?</li><li><b>Trigger:</b> What starts or arms it?</li><li><b>Outputs:</b> What should the LED(s) and buzzer do?</li><li><b>Timer Plan:</b> Delay, flashing/pulsing, or no timer in Version 1?</li><li><b>Defuse Logic:</b> Which connection stops the alarm, and why?</li><li><b>Decoys:</b> Why will your two decoys look believable?</li><li><b>Testing:</b> List at least five checks in the order your team will perform them.</li><li><b>Safety/Rules:</b> Explain how your design follows project constraints.</li></ul></div>"},
{type:"Activity",title:"2-Minute Design Defense",html:"<div class='note-card activity'><p>Each team gives a <b>2-minute build proposal</b>.</p><p><b>Speaker 1:</b> Explain the system and trigger.<br><b>Speaker 2:</b> Trace the alarm path.<br><b>Speaker 3:</b> Explain the defuse path and decoys.<br><b>Speaker 4:</b> Explain the timer/test plan.</p><p>Teams with fewer than four members combine roles.</p></div>",timer:true},
{type:"Exit Ticket",title:"Teacher Approval Gate",html:"<div class='note-card exit'><p>Before building, your team must have:</p><p>☐ Completed research paper &nbsp; ☐ Final labeled blueprint &nbsp; ☐ Build roles &nbsp; ☐ 5-step test plan &nbsp; ☐ Teacher approval</p><p><b>Tomorrow:</b> Build Version 1. Test one section at a time.</p></div>",timer:true}
]}
,
{date:"THU • DEC 3",topic:"Build Version 1: Power, LED & Alarm Path",slides:[
{type:"Bell Ringer",title:"Build day starts with a plan",html:"<p>Take out your approved blueprint.</p><p>Before touching a component, write the <b>first three things</b> your team should test in order.</p>",timer:true},
{type:"Objective",title:"Phase 1 • Prototype Mission",html:"<div class='note-card'><b>I can</b> build and test my team’s first working alarm prototype one subsystem at a time instead of wiring the entire circuit at once.</div>"},
{type:"Vocabulary",title:"Build Vocabulary",html:"<div class='note-grid'><div class='note-card vocab'><b>Subsystem</b><br>One smaller section of a larger system that can be tested independently.</div><div class='note-card vocab'><b>Prototype</b><br>A first working version used for testing and revision.</div><div class='note-card vocab'><b>Continuity</b><br>An unbroken electrical path that current can travel through.</div><div class='note-card vocab'><b>Fault</b><br>A problem that prevents the circuit from behaving as intended.</div></div>"},
{type:"Notes",title:"Build in THIS order",html:"<div class='copy-block'><span class='copy-label'>VERSION 1 BUILD ORDER</span><ol><li><b>Power only:</b> Connect the breadboard power module and confirm + / − rails.</li><li><b>LED subsystem:</b> Add one LED with a resistor and make it light reliably.</li><li><b>Switch/input:</b> Add a button or switch and confirm it changes the LED state.</li><li><b>Buzzer subsystem:</b> Add the buzzer and test it separately before combining paths.</li><li><b>Alarm path:</b> Combine input + indicator + buzzer according to the blueprint.</li><li><b>Defuse path:</b> Add the intended connection that interrupts the alarm.</li><li><b>Decoys LAST:</b> Do not add decoy wires until the real circuit works.</li></ol></div><div class='fun-tip'>If Step 2 does not work, you do NOT move to Step 3.</div>"},
{type:"Activity",title:"Team Build Stations",html:"<div class='note-card activity'><p><b>Suggested roles:</b> Lead Builder • Diagram Checker • Component Manager • Test Recorder.</p><p>After each subsystem works, the Test Recorder marks it on the build sheet and writes what was tested.</p><p><b>Teacher checkpoint:</b> Call Ms. CJ after your LED + switch work and again after your buzzer path works.</p></div><div class='copy-block'><span class='copy-label'>TEST LOG</span><ul><li>Test 1 — Power rails: PASS / FIX</li><li>Test 2 — LED + resistor: PASS / FIX</li><li>Test 3 — Switch/input: PASS / FIX</li><li>Test 4 — Buzzer: PASS / FIX</li><li>Test 5 — Combined alarm path: PASS / FIX</li></ul></div>",timer:true},
{type:"Exit Ticket",title:"Prototype Checkpoint",html:"<div class='note-card exit'><p>Before cleanup, record:</p><p><b>1.</b> What subsystem worked today?<br><b>2.</b> What fault did your team encounter?<br><b>3.</b> What will you test first next class?</p><p>Take a photo or redraw any working connection before disassembling anything.</p></div>",timer:true}
]},
{date:"TUE • DEC 8",topic:"Meet the Hardware: Electronics Kit Orientation",slides:[
{type:"Bell Ringer",title:"What is actually in this box?",html:"<p>Look at the electronics kit without touching anything yet.</p><p>Write down <b>three components you recognize</b> and <b>three components you have never used before.</b></p>",timer:true},
{type:"Objective",title:"Today’s Mission",html:"<div class='note-card'><b>I can</b> identify the major components in our electronics kit, explain what each one does, and choose the correct parts for our first breadboard build.</div>"},
{type:"Notes",title:"Start Here • Power, Breadboard & Wires",html:"<div class='note-grid'><div class='note-card'><b>🔋 9V Battery</b><br>Provides electrical energy for the circuit.</div><div class='note-card'><b>🔌 Breadboard Power Supply Module</b><br>Connects power to the breadboard rails in a controlled way.</div><div class='note-card'><b>▦ Breadboard</b><br>A reusable board with hidden metal connections underneath. It lets us build without soldering.</div><div class='note-card'><b>〰 Breadboard Jumper Wires</b><br>Short solid wires that plug directly into breadboard holes to connect nodes.</div><div class='note-card'><b>🌈 Solderless Jumper Wires</b><br>Pre-cut, pre-bent wires for temporary breadboard connections. <b>Solderless</b> means no melting or permanent attachment is needed.</div><div class='note-card'><b>↔ Dupont Wires</b><br>Flexible jumper wires. Male ends plug into breadboards; female ends connect to exposed pins or headers.</div></div>"},
{type:"Notes",title:"Outputs, Controls & Protection",html:"<div class='note-grid'><div class='note-card'><b>💡 LED</b><br>A light output. It has polarity, so direction matters.</div><div class='note-card'><b>▰ Resistor</b><br>Limits current and protects components such as LEDs.</div><div class='note-card'><b>⏻ Push Button</b><br>An input/control that opens or closes part of the circuit.</div><div class='note-card'><b>🔊 Active Buzzer</b><br>Makes sound when powered correctly. This is our easiest alarm buzzer.</div><div class='note-card'><b>🎵 Passive Buzzer</b><br>Needs a changing signal or pulse to make sound; more advanced.</div><div class='note-card'><b>↦ Diode</b><br>Allows current mainly in one direction and can help protect a circuit.</div></div>"},
{type:"Notes",title:"Capacitors & Timing Parts",html:"<div class='note-grid'><div class='note-card'><b>🟠 Ceramic Capacitors</b><br>Small-value capacitors. No polarity, so either leg can face either direction.</div><div class='note-card'><b>⚫ 10 µF Electrolytic Capacitor</b><br>Stores charge and can help create timing behavior. Polarity matters.</div><div class='note-card'><b>⚫ 100 µF Electrolytic Capacitor</b><br>Stores more charge and can create a more noticeable delay with the 555 timer. Polarity matters.</div><div class='note-card'><b>555 NE555 Timer IC</b><br>An 8-pin timing chip used for delays or repeating pulses.</div><div class='note-card'><b>🎚 Potentiometer</b><br>An adjustable resistor that can fine-tune timing or signal behavior.</div></div><div class='fun-tip'>⚠️ Electrolytic capacitors have a + / − direction. Ceramic capacitors do not.</div>"},
{type:"Notes",title:"Advanced Parts • Know Them, Don’t Grab Them Yet",html:"<div class='note-grid'><div class='note-card'><b>☀ Photoresistor</b><br>Changes resistance with light.</div><div class='note-card'><b>🌡 Thermistor</b><br>Changes resistance with temperature.</div><div class='note-card'><b>PN2222 Transistor</b><br>An electronically controlled switch.</div><div class='note-card'><b>4N35 Optocoupler</b><br>Transfers a signal while electrically isolating two circuit sections.</div><div class='note-card'><b>74HC595 IC</b><br>A digital shift-register chip used to control multiple outputs.</div><div class='note-card'><b>RGB LED</b><br>One LED package with red, green, and blue channels.</div></div><div class='fun-tip'>🚦 These are extension parts. Your team earns access after the basic POWER → LED → SWITCH → BUZZER circuit works.</div>"},
{type:"Activity",title:"Hardware Sort & First Build",html:"<div class='note-card activity'><ol><li>Identify each part Ms. CJ places at your table.</li><li>Sort the parts into: <b>POWER, PATH, CONTROL, PROTECTION, OUTPUT, TIMING, ADVANCED.</b></li><li>Show Ms. CJ your sort before wiring anything.</li><li>Then build only: <b>power → resistor → LED → return path.</b></li><li>After the LED works, add the push button.</li></ol></div>",timer:true},
{type:"Exit Ticket",title:"Hardware Check",html:"<div class='note-card exit'><p>Name one component from each category:</p><p><b>Power • Path • Control • Protection • Output • Timing</b></p><p>Then explain what <b>solderless</b> means in a breadboard circuit.</p></div>",timer:true}
,
{date:"MON • DEC 14",topic:"Final Documentation: Make the Build Match the Plan",slides:[
{type:"Bell Ringer",title:"Could another engineer rebuild this?",html:"<p>Look at your team's original blueprint and your actual breadboard.</p><p>Write down <b>two things that changed</b> during building and testing.</p>",timer:true},
{type:"Objective",title:"Today's Mission",html:"<div class='note-card'><b>I can</b> document my final alarm system using accurate vocabulary, a labeled schematic/blueprint, component roles, and evidence from testing.</div>"},
{type:"Notes",title:"Your final documentation must match reality",html:"<div class='note-grid'><div class='note-card'><b>Project Purpose</b><br>What was your alarm designed to do?</div><div class='note-card'><b>Input / Control</b><br>What starts, stops, or changes the system?</div><div class='note-card'><b>Outputs</b><br>What produces light or sound?</div><div class='note-card'><b>Real Defuse Path</b><br>Which connection actually stops the alarm?</div><div class='note-card'><b>Decoys</b><br>Which wires look important but do not control the real alarm path?</div><div class='note-card'><b>Testing Evidence</b><br>What failed, what changed, and what worked after revision?</div></div>"},
{type:"Activity",title:"Final Blueprint + Build Documentation",html:"<div class='note-card activity'><ol><li>Update your blueprint so it matches the <b>actual breadboard</b>.</li><li>Label power source, +/− rails, LED, resistor, button/switch, buzzer, 555 timer if used, real defuse point, and decoys.</li><li>Create a component list.</li><li>Write at least two build changes and explain why they happened.</li><li>Have one random teammate trace the current path for Ms. CJ.</li></ol></div>",timer:true},
{type:"Exit Ticket",title:"Documentation Check",html:"<div class='note-card exit'>One change our team made from the original design was ___ because ___.</div>",timer:true}
]},
{date:"TUE • DEC 15",topic:"Technical Writing: Explain How It Works",slides:[
{type:"Bell Ringer",title:"Which explanation proves understanding?",html:"<p>A: “The buzzer turns on.”</p><p>B: “When the button closes the path, current reaches the buzzer and activates the alarm output.”</p><p>Which response is stronger? Why?</p>",timer:true},
{type:"Objective",title:"Today's Mission",html:"<div class='note-card'><b>I can</b> write a clear technical explanation of how my circuit works and explain how troubleshooting improved our design.</div>"},
{type:"Notes",title:"Technical writing answers WHAT + HOW + WHY",html:"<div class='copy-block'><span class='copy-label'>WRITE LIKE AN ENGINEER</span><ul><li><b>WHAT:</b> Name the component or event.</li><li><b>HOW:</b> Explain what happens electrically.</li><li><b>WHY:</b> Explain why that component or change matters.</li><li>Use cause/effect language: <b>When ___ happens, current ___, causing ___.</b></li></ul></div>"},
{type:"Activity",title:"Write Your Project Explanation",html:"<div class='note-card activity'><p>Teams draft writing for:</p><ol><li>Project goal</li><li>How the alarm works</li><li>Component jobs</li><li>555 timer/timing if used</li><li>Real defuse logic</li><li>How decoys create confusion safely</li><li>Biggest troubleshooting problem</li><li>Evidence used to fix it</li><li>Final revision</li><li>What the team learned</li></ol><p><b>Individual requirement:</b> Every student writes one paragraph explaining one subsystem or component.</p></div>",timer:true},
{type:"Exit Ticket",title:"Explain It Without Saying 'It Makes It Work'",html:"<div class='note-card exit'>Choose one component and explain exactly what it does in your circuit.</div>",timer:true}
]},
{date:"WED • DEC 16",topic:"Presentation Build & Rehearsal",slides:[
{type:"Bell Ringer",title:"What makes a presentation prove knowledge?",html:"<p>List two things a strong engineering presentation should show besides pictures.</p>",timer:true},
{type:"Objective",title:"Today's Mission",html:"<div class='note-card'><b>I can</b> create and rehearse a presentation that uses visuals, technical vocabulary, and evidence to explain my team's engineering process.</div>"},
{type:"Notes",title:"Required Presentation Sections",html:"<div class='note-grid'><div class='note-card'>1 • Project / Team</div><div class='note-card'>2 • Goal</div><div class='note-card'>3 • Final Blueprint / Schematic</div><div class='note-card'>4 • Components & Jobs</div><div class='note-card'>5 • How the Alarm Works</div><div class='note-card'>6 • 555 Timer / Timing if Used</div><div class='note-card'>7 • Real Defuse Path</div><div class='note-card'>8 • Decoys</div><div class='note-card'>9 • Troubleshooting Evidence</div><div class='note-card'>10 • Changes from Original Plan</div><div class='note-card'>11 • Final Learning</div></div>"},
{type:"Activity",title:"Build, Divide Roles, Rehearse",html:"<div class='note-card activity'><ol><li>Finish slides/poster.</li><li>Assign technical speaking roles.</li><li>Every student must explain something substantial.</li><li>Rehearse once without stopping.</li><li>Partner team asks one technical question.</li><li>Revise confusing sections before class ends.</li></ol><p><b>Rule:</b> Slides support the speaker. Do not read paragraphs from the screen.</p></div>",timer:true},
{type:"Exit Ticket",title:"Speaking Responsibility",html:"<div class='note-card exit'>My section is ___. The most important thing my audience must understand is ___.</div>",timer:true}
]},
{date:"THU • DEC 17",topic:"Engineering Presentations & Circuit Defense",slides:[
{type:"Bell Ringer",title:"Presentation Ready?",html:"<p>Check: schematic, final circuit, speaking roles, troubleshooting evidence, defuse explanation, and decoys.</p>",timer:true},
{type:"Objective",title:"Today's Mission",html:"<div class='note-card'><b>I can</b> present and defend how my circuit works using technical vocabulary, diagrams, and testing evidence.</div>"},
{type:"Notes",title:"Be Ready for Individual Defense Questions",html:"<div class='note-grid'><div class='note-card'><b>Trace the current path.</b></div><div class='note-card'><b>Why is the resistor there?</b></div><div class='note-card'><b>Which connection actually stops the alarm?</b></div><div class='note-card'><b>What happens if this component is removed?</b></div><div class='note-card'><b>How does the 555 affect the output?</b></div><div class='note-card'><b>Which wires are decoys and why are they safe?</b></div></div>"},
{type:"Activity",title:"Presentation Day • Round 1",html:"<div class='note-card activity'><p>Present your final circuit, schematic, component functions, defuse logic, decoys, troubleshooting process, and revisions.</p><p><b>Audience:</b> Record one technical idea learned from each presenting team.</p><p><b>Important:</b> Ms. CJ may ask any team member a circuit-defense question.</p></div>"},
{type:"Exit Ticket",title:"Audience Learning",html:"<div class='note-card exit'>One technical idea I learned from another team was ___.</div>",timer:true}
]},
{date:"FRI • DEC 18",topic:"Final Presentations, Reflection & Project Closeout",slides:[
{type:"Bell Ringer",title:"Original Plan vs. Final Build",html:"<p>Compare your first blueprint to your finished circuit.</p><p>What is the biggest difference?</p>",timer:true},
{type:"Objective",title:"Today's Mission",html:"<div class='note-card'><b>I can</b> reflect on how research, planning, building, testing, troubleshooting, revision, and communication shaped my final solution.</div>"},
{type:"Activity",title:"Presentation Day • Round 2",html:"<div class='note-card activity'><p>Remaining teams present and complete individual circuit-defense questions.</p><p>Completed teams begin the individual reflection.</p></div>"},
{type:"Notes",title:"Final Engineering Reflection",html:"<div class='note-card'><ol><li>What was your original idea?</li><li>What changed?</li><li>What failed?</li><li>How did your team troubleshoot it?</li><li>What evidence helped you fix it?</li><li>Which component do you understand best now?</li><li>What would you redesign next time?</li><li>What did <b>you personally</b> contribute?</li></ol></div>"},
{type:"Notes",title:"The Engineering Process You Actually Used",html:"<div class='circuit-example'><div class='flow-node'>RESEARCH</div><div class='flow-arrow'>→</div><div class='flow-node'>PLAN</div><div class='flow-arrow'>→</div><div class='flow-node'>BUILD</div><div class='flow-arrow'>→</div><div class='flow-node'>TEST</div><div class='flow-arrow'>→</div><div class='flow-node'>TROUBLESHOOT</div><div class='flow-arrow'>→</div><div class='flow-node'>REVISE</div><div class='flow-arrow'>→</div><div class='flow-node'>COMMUNICATE</div></div>"},
{type:"Exit Ticket",title:"Project Closeout",html:"<div class='note-card exit'>Before this unit I thought ___. Now I understand ___.</div>",timer:true}
]}]}

];



const omvDays = [
  {
    title:"MONDAY • DECEMBER 14",
    standards:["8.1.8.CS.2 — Design a system that combines hardware and software components.","8.1.8.CS.3 — Justify design decisions and system trade-offs.","8.2.8.ED.3 — Develop and communicate a solution using models, testing, and revision."],
    objective:"I can document my final alarm system using accurate vocabulary, a labeled schematic/blueprint, component roles, and evidence from testing.",
    mission:"Update the final blueprint so it matches the actual breadboard. Label the real current path, defuse connection, decoys, components, and build changes.",
    eq:"How can documentation help another engineer understand and reproduce a circuit?",
    verify:"Your blueprint matches the physical build, your component list is complete, and a random team member can trace the current path."
  },
  {
    title:"TUESDAY • DECEMBER 15",
    standards:["8.1.8.CS.3 — Justify design decisions and explain system trade-offs.","8.2.8.ED.3 — Communicate design solutions using evidence.","8.2.8.ED.4 — Analyze malfunction, testing, and revision."],
    objective:"I can write a clear technical explanation of how my circuit works and how troubleshooting improved our design.",
    mission:"Write the project explanation using WHAT + HOW + WHY. Every student completes one individual technical paragraph.",
    eq:"How does technical writing prove that we understand how a system works?",
    verify:"Your writing accurately uses circuit vocabulary, explains cause/effect, and describes at least one evidence-based revision."
  },
  {
    title:"WEDNESDAY • DECEMBER 16",
    standards:["8.1.8.CS.3 — Communicate and justify system design.","8.2.8.ED.3 — Communicate a final solution using models and evidence."],
    objective:"I can create and rehearse a presentation that uses visuals, technical vocabulary, and evidence to explain my team's engineering process.",
    mission:"Finish presentation sections, divide technical speaking roles, rehearse, receive peer questions, and revise confusing explanations.",
    eq:"What makes an engineering presentation demonstrate knowledge instead of simply showing a finished product?",
    verify:"Every student has a technical speaking role and can answer at least one unannounced question about the circuit."
  },
  {
    title:"THURSDAY • DECEMBER 17",
    standards:["8.1.8.CS.3 — Communicate and justify system design.","8.2.8.ED.3 — Present and evaluate an engineered solution.","8.2.8.ED.4 — Explain testing, failure, and revision."],
    objective:"I can present and defend how my circuit works using technical vocabulary, diagrams, and testing evidence.",
    mission:"Present the final system and defend the current path, component choices, defuse logic, decoys, troubleshooting, and revisions.",
    eq:"How can engineers use evidence to defend the decisions they made during design and testing?",
    verify:"The team presents clearly and each member can answer an individual circuit-defense question."
  },
  {
    title:"FRIDAY • DECEMBER 18",
    standards:["8.1.8.CS.3 — Communicate and justify design decisions.","8.2.8.ED.3 — Evaluate and communicate a solution.","8.2.8.ED.4 — Use evidence to describe revision and improvement."],
    objective:"I can reflect on how research, planning, building, testing, troubleshooting, revision, and communication shaped my final solution.",
    mission:"Complete remaining presentations, individual defense questions, and the final engineering reflection.",
    eq:"How does reflection help engineers improve future designs?",
    verify:"Your final submission includes the circuit, blueprint/schematic, technical writing, presentation evidence, and individual reflection."
  }
]

function renderOMV(index=0){
  const d=omvDays[index] || omvDays[0];
  const title=$("#omvDayTitle"), obj=$("#omvObjective"), mission=$("#omvMission"), eq=$("#omvEQ"), verify=$("#omvVerify"), standards=$("#omvStandards");
  if(title) title.textContent=d.title;
  if(obj) obj.textContent=d.objective;
  if(mission) mission.textContent=d.mission;
  if(eq) eq.textContent=d.eq;
  if(verify) verify.textContent=d.verify;
  if(standards) standards.innerHTML="<ul>"+d.standards.map(x=>"<li>"+x+"</li>").join("")+"</ul>";
  $$(".omv-day").forEach((b,i)=>b.classList.toggle("active",i===index));
}

let projectDefault=60;
let projectRemaining=60;
let projectInterval=null;
let projectArmed=false;

function renderProjectTimer(){
  const d=$("#projectTimerDisplay");
  if(d) d.textContent=fmt(projectRemaining);
}
function stopProjectTimer(){
  if(projectInterval) clearInterval(projectInterval);
  projectInterval=null;
}
function resetProjectTimer(){
  stopProjectTimer();
  projectArmed=false;
  projectRemaining=projectDefault;
  renderProjectTimer();
  const status=$("#systemStatus"), dot=$("#statusDot");
  if(status) status.textContent="SYSTEM SAFE";
  if(dot) dot.style.background="var(--green)";
}
function armProjectTimer(){
  stopProjectTimer();
  projectArmed=true;
  const status=$("#systemStatus"), dot=$("#statusDot");
  if(status) status.textContent="ALARM ARMED";
  if(dot) dot.style.background="var(--red)";
  uiSound("alarm");
  const startedAt=performance.now();
  const starting=projectRemaining;
  projectInterval=setInterval(()=>{
    const elapsed=(performance.now()-startedAt)/1000;
    projectRemaining=Math.max(0,starting-elapsed);
    renderProjectTimer();
    if(projectRemaining<=0){
      stopProjectTimer();
      projectArmed=false;
      document.body.classList.add("mega-shake");
      const flash=$("#flashLayer");
      if(flash){ flash.className="flash"; setTimeout(()=>flash.className="",1000); }
      uiSound("alarm");
      if(status) status.textContent="SYSTEM DETONATED";
      setTimeout(()=>document.body.classList.remove("mega-shake"),1500);
    }
  },100);
}
function projectWrongWire(){
  projectRemaining=Math.max(0,projectRemaining-5);
  renderProjectTimer();
  uiSound("wrong");
  document.body.classList.add("shake");
  setTimeout(()=>document.body.classList.remove("shake"),650);
  if(projectRemaining<=0 && projectArmed){ stopProjectTimer(); projectArmed=false; }
}
function projectDefused(){
  stopProjectTimer();
  projectArmed=false;
  uiSound("success");
  const flash=$("#flashLayer");
  if(flash){ flash.className="green"; setTimeout(()=>flash.className="",1000); }
  const status=$("#systemStatus"), dot=$("#statusDot");
  if(status) status.textContent="SYSTEM DEFUSED";
  if(dot) dot.style.background="var(--green)";
}
function manualDetonate(){
  stopProjectTimer();
  projectRemaining=0;
  renderProjectTimer();
  uiSound("alarm");
  document.body.classList.add("mega-shake");
  const flash=$("#flashLayer");
  if(flash){ flash.className="flash"; setTimeout(()=>flash.className="",1000); }
  setTimeout(()=>document.body.classList.remove("mega-shake"),1500);
}

function playFinalAudio(which){
  if(!soundsEnabled){
    soundsEnabled=true;
    const toggle=$("#soundToggle");
    if(toggle){
      toggle.setAttribute("aria-pressed","true");
      toggle.textContent="🔊 SOUNDS ON";
    }
  }
  ensureAudio();
  const factory=$("#factoryAudio"), strapped=$("#garyAudio");
  [factory,strapped].forEach(a=>{ if(a){ a.pause(); a.currentTime=0; } });
  const target=which==="factory" ? factory : strapped;
  if(!target) return;
  try{
    target.muted=false;
    target.volume=1;
    target.currentTime=0;
    const promise=target.play();
    if(promise) promise.catch(err=>console.warn("Final project audio blocked:",err));
  }catch(e){
    console.warn("Final project audio error:",e);
  }
}
function stopFinalAudio(){
  [$("#factoryAudio"),$("#garyAudio")].forEach(a=>{ if(a){ a.pause(); a.currentTime=0; } });
}

function ensureAudio(){
  if(!soundsEnabled) return;
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === "suspended") audioCtx.resume();
  }catch(e){}
}
function tone(freq=440,dur=.1,type="square",vol=.08,delay=0){
  if(!soundsEnabled) return;
  try{
    ensureAudio();
    if(!audioCtx) return;
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type;
    o.frequency.value=freq;
    g.gain.value=vol;
    o.connect(g);
    g.connect(audioCtx.destination);
    const t=audioCtx.currentTime+delay;
    g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.start(t);
    o.stop(t+dur);
  }catch(e){}
}

function alarmBurst(level="nav"){
  if(!soundsEnabled) return;
  if(level==="nav"){
    // Short security-alarm pulse: repeated harsh beeps, not melodic.
    [0,.11,.22,.33].forEach((d,i)=>{
      tone(i%2===0 ? 980 : 760,.085,"square",.12,d);
    });
  }else if(level==="warning"){
    [0,.10,.20,.30,.40].forEach((d,i)=>{
      tone(i%2===0 ? 1120 : 820,.09,"square",.13,d);
    });
  }else if(level==="fault"){
    [0,.13,.26].forEach((d)=>{
      tone(170,.12,"sawtooth",.14,d);
    });
  }else if(level==="success"){
    [0,.12].forEach((d,i)=>{
      tone(i===0 ? 720 : 920,.10,"square",.10,d);
    });
  }else if(level==="siren"){
    const seq=[680,1040,680,1040,680,1040,680,1040];
    seq.forEach((f,i)=>tone(f,.15,"square",.14,i*.12));
  }
}

function uiSound(kind){
  if(kind==="next" || kind==="click") alarmBurst("nav");
  else if(kind==="zap" || kind==="warning") alarmBurst("warning");
  else if(kind==="wrong") alarmBurst("fault");
  else if(kind==="success") alarmBurst("success");
  else if(kind==="alarm") alarmBurst("siren");
  else alarmBurst("nav");
}

function show(id){
  $$(".screen").forEach(el => el.classList.remove("active"));
  const target=$(id);
  if(target) target.classList.add("active");
}

function buildDayMenu(){
  const grid=$("#dayGrid");
  if(!grid) return;
  grid.innerHTML="";
  lessons.forEach((day,i)=>{
    const btn=document.createElement("button");
    btn.className="day-card";
    btn.innerHTML="<span class='date'>"+day.date+"</span><strong>"+day.topic+"</strong><small>Bell Ringer • Notes • Vocab • Activity • Exit Ticket</small>";
    btn.addEventListener("click",()=>openLesson(i));
    grid.appendChild(btn);
  });
}

function updateCircuitProgress(){
  const nodes=$$("#circuitProgress .node");
  const traces=$$("#circuitProgress .trace");
  nodes.forEach((n,i)=>{
    n.classList.toggle("complete", i < currentSlide);
    n.classList.toggle("active", i === currentSlide);
  });
  traces.forEach((t,i)=>{
    t.classList.toggle("complete", i < currentSlide);
    t.classList.toggle("active", i === currentSlide || i === currentSlide-1);
  });
}

function sparkBurst(count=6){
  const stage=$("#slideStage");
  if(!stage) return;
  for(let i=0;i<count;i++){
    const s=document.createElement("span");
    s.className="spark";
    s.textContent=Math.random()>.5 ? "✦" : "⚡";
    s.style.left=(20+Math.random()*60)+"%";
    s.style.top=(20+Math.random()*55)+"%";
    s.style.setProperty("--dx",(Math.random()*160-80)+"px");
    s.style.setProperty("--dy",(Math.random()*100-50)+"px");
    stage.appendChild(s);
    setTimeout(()=>s.remove(),800);
  }
}

function pulseCircuit(){
  const stage=$("#slideStage");
  if(!stage) return;
  uiSound("warning");
  stage.classList.remove("pulse-circuit");
  void stage.offsetWidth;
  stage.classList.add("pulse-circuit");
  sparkBurst(8);
  setTimeout(()=>stage.classList.remove("pulse-circuit"),900);
}

function openLesson(index){
  stopLessonTimer();
  currentLesson=index;
  currentSlide=0;
  show("#lessonDeck");
  renderSlide();
  setTimeout(pulseCircuit,150);
}

function renderSlide(){
  const day=lessons[currentLesson];
  const slide=day && day.slides ? day.slides[currentSlide] : null;
  if(!day || !slide) return;

  const set=(id,value)=>{ const el=$(id); if(el) el.textContent=value; };
  set("#deckDate",day.date);
  set("#deckTopic",day.topic);
  set("#slideCount",(currentSlide+1)+" / "+day.slides.length);
  set("#slideBadge",slide.type.toUpperCase());
  set("#slideTitle",slide.title);
  set("#slideSticker",stickerByType[slide.type] || "⚡");
  set("#stageCallout",stageByType[slide.type] || "SYSTEM ONLINE");

  const body=$("#slideBody");
  if(body) body.innerHTML=enrichContent(day,slide);

  const stage=$("#slideStage");
  if(stage){
    const liveClass = slide.type==="Activity" ? " activity-live" : slide.type==="Notes" ? " notes-live" : slide.type==="Exit Ticket" ? " exit-live" : "";
    stage.className="slide-stage "+(themeByType[slide.type] || "")+liveClass;
  }
  const timerArea=$("#slideTimerArea");
  if(timerArea) timerArea.classList.toggle("hidden",!slide.timer);

  updateCircuitProgress();
  if(slide.timer) resetLessonTimer();
}

function fmt(v){
  const sec=Math.max(0,Math.ceil(v));
  return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");
}
function audioLen(){
  const g=$("#garyAudio");
  return g && Number.isFinite(g.duration) && g.duration>0 ? g.duration : GARY_FALLBACK;
}
function stopLessonTimer(){
  if(lessonInterval) clearInterval(lessonInterval);
  lessonInterval=null;
}
function resetLessonTimer(){
  stopLessonTimer();
  lessonRemaining=lessonDefault;
  garyPlayed=false;
  const g=$("#garyAudio");
  if(g){ try{ g.pause(); g.currentTime=0; }catch(e){} }
  const d=$("#lessonTimerDisplay");
  if(d) d.textContent=fmt(lessonRemaining);
}
function startLessonTimer(){
  stopLessonTimer();
  const g=$("#garyAudio");
  const startedAt=performance.now();
  const starting=lessonRemaining;
  garyPlayed=false;
  pulseCircuit();
  lessonInterval=setInterval(()=>{
    const elapsed=(performance.now()-startedAt)/1000;
    lessonRemaining=Math.max(0,starting-elapsed);
    const d=$("#lessonTimerDisplay");
    if(d) d.textContent=fmt(lessonRemaining);
    if(!garyPlayed && lessonRemaining<=audioLen() && lessonRemaining>0 && g){
      garyPlayed=true;
      try{ g.currentTime=0; g.play().catch(()=>{}); }catch(e){}
    }
    if(lessonRemaining<=0){
      stopLessonTimer();
      if(d) d.textContent="00:00";
      document.body.classList.add("mega-shake");
      const flash=$("#flashLayer");
      if(flash){ flash.className="flash"; setTimeout(()=>flash.className="",1000); }
      setTimeout(()=>document.body.classList.remove("mega-shake"),1500);
    }
  },100);
}



function enterPresentationMode(){
  document.body.classList.add("app-presentation");
  const g=$("#globalFullscreenBtn");
  const l=$("#fullscreenBtn");
  if(g) g.textContent="✕ EXIT PRESENTATION";
  if(l) l.textContent="✕ EXIT FULL SCREEN";
  if(document.documentElement.requestFullscreen){
    document.documentElement.requestFullscreen().catch(()=>{});
  }
}
function exitPresentationMode(){
  document.body.classList.remove("app-presentation");
  const g=$("#globalFullscreenBtn");
  const l=$("#fullscreenBtn");
  if(g) g.textContent="⛶ PRESENTATION";
  if(l) l.textContent="⛶ FULL SCREEN";
  if(document.fullscreenElement && document.exitFullscreen){
    document.exitFullscreen().catch(()=>{});
  }
}
function togglePresentationMode(){
  if(document.body.classList.contains("app-presentation")) exitPresentationMode();
  else enterPresentationMode();
}

function init(){
  const g=$("#garyAudio"), f=$("#factoryAudio");
  if(g) g.volume=1;
  if(f) f.volume=1;
  buildDayMenu();
  renderOMV(0);

  $$(".omv-day").forEach((btn,i)=>btn.addEventListener("click",()=>renderOMV(i)));

  const revealCountdown=$("#revealCountdownBtn");
  if(revealCountdown) revealCountdown.addEventListener("click",()=>{
    const console=$("#projectConsole");
    const unlocked=console && console.classList.contains("countdown-unlocked");
    if(console){
      console.classList.toggle("countdown-unlocked",!unlocked);
      console.classList.toggle("countdown-locked",unlocked);
    }
    revealCountdown.classList.toggle("unlocked",!unlocked);
    revealCountdown.textContent=!unlocked ? "🔓 HIDE PROJECT COUNTDOWN" : "🔒 REVEAL PROJECT COUNTDOWN";
    if(!unlocked) renderProjectTimer();
  });

  $$("[data-project-time]").forEach(btn=>btn.addEventListener("click",()=>{
    projectDefault=Number(btn.dataset.projectTime)||60;
    projectRemaining=projectDefault;
    renderProjectTimer();
  }));
  $("#projectArm")?.addEventListener("click",armProjectTimer);
  $("#projectWrong")?.addEventListener("click",projectWrongWire);
  $("#projectDefuse")?.addEventListener("click",projectDefused);
  $("#projectReset")?.addEventListener("click",resetProjectTimer);
  $("#manualDetonate")?.addEventListener("click",manualDetonate);
  $("#playFactory")?.addEventListener("click",()=>{
    const f=$("#factoryAudio");
    if(f && soundsEnabled){
      try{
        ensureAudio();
        f.pause();
        f.currentTime=0;
        f.volume=1;
        f.play().catch(err=>console.warn("Factory audio blocked:",err));
      }catch(e){ console.warn("Factory audio error:",e); }
    }
  });

  $("#finalBombFactory")?.addEventListener("click",()=>{
    ensureAudio();
    playFinalAudio("factory");
  });
  $("#finalBombStrapped")?.addEventListener("click",()=>{
    ensureAudio();
    playFinalAudio("strapped");
  });
  $("#finalStopAudio")?.addEventListener("click",stopFinalAudio);

  const openLessons=$("#openLessons");
  if(openLessons) openLessons.addEventListener("click",()=>{ uiSound("warning"); show("#lessonMenu"); });

  const openProject=$("#openProject");
  if(openProject) openProject.addEventListener("click",()=>{
    show("#projectScreen");
    renderOMV(0);
    $$(".project-pane").forEach(p=>p.classList.toggle("active",p.id==="projectDaily"));
    $$(".project-view-btn").forEach(b=>b.classList.toggle("active",b.dataset.projectView==="projectDaily"));
  });

  function showProjectPane(id){
    $$(".project-pane").forEach(p=>p.classList.toggle("active",p.id===id));
    $$(".project-view-btn").forEach(b=>b.classList.toggle("active",b.dataset.projectView===id));
    window.scrollTo({top:0,behavior:"smooth"});
  }

  $$(".project-view-btn").forEach(btn=>btn.addEventListener("click",()=>{
    showProjectPane(btn.dataset.projectView);
  }));

  $$(".materials-step-btn").forEach(btn=>btn.addEventListener("click",()=>{
    const id=btn.dataset.materialView;
    $$(".materials-subpane").forEach(p=>p.classList.toggle("active",p.id===id));
    $$(".materials-step-btn").forEach(b=>b.classList.toggle("active",b===btn));
  }));

  $$(".back-home").forEach(btn=>btn.addEventListener("click",()=>show("#homeScreen")));

  const back=$("#backToDays");
  if(back) back.addEventListener("click",()=>{ stopLessonTimer(); show("#lessonMenu"); });

  const next=$("#nextSlide");
  if(next) next.addEventListener("click",()=>{
    const max=lessons[currentLesson].slides.length-1;
    if(currentSlide<max){
      currentSlide++;
      uiSound("next");
      renderSlide();
      setTimeout(pulseCircuit,100);
    }
  });

  const prev=$("#prevSlide");
  if(prev) prev.addEventListener("click",()=>{
    if(currentSlide>0){
      currentSlide--;
      renderSlide();
    }
  });

  const pulse=$("#circuitPulseBtn");
  if(pulse) pulse.addEventListener("click",pulseCircuit);

  const fs=$("#fullscreenBtn");
  if(fs) fs.addEventListener("click",togglePresentationMode);

  const globalFs=$("#globalFullscreenBtn");
  if(globalFs) globalFs.addEventListener("click",togglePresentationMode);

  const presentationExit=$("#presentationExitBtn");
  if(presentationExit) presentationExit.addEventListener("click",exitPresentationMode);

  document.addEventListener("fullscreenchange",()=>{
    if(!document.fullscreenElement && document.body.classList.contains("app-presentation")){
      document.body.classList.remove("app-presentation");
      const g=$("#globalFullscreenBtn");
      const l=$("#fullscreenBtn");
      if(g) g.textContent="⛶ PRESENTATION";
      if(l) l.textContent="⛶ FULL SCREEN";
    }
  });

  $$("[data-time]").forEach(btn=>btn.addEventListener("click",()=>{
    lessonDefault=Number(btn.dataset.time)||180;
    resetLessonTimer();
  }));

  const start=$("#lessonTimerStart");
  if(start) start.addEventListener("click",startLessonTimer);
  const reset=$("#lessonTimerReset");
  if(reset) reset.addEventListener("click",resetLessonTimer);

  const sound=$("#soundToggle");
  if(sound) sound.addEventListener("click",()=>{
    soundsEnabled=!soundsEnabled;
    sound.textContent=soundsEnabled ? "🔊 SOUNDS ON" : "🔇 SOUNDS OFF";
  });

  resetLessonTimer();
  document.addEventListener("keydown",(e)=>{
    if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)) return;

    const project=$("#projectScreen");
    if(project && project.classList.contains("active")){
      const k=e.key.toLowerCase();
      if(k==="a"){ armProjectTimer(); return; }
      if(k==="w"){ projectWrongWire(); return; }
      if(k==="d"){ projectDefused(); return; }
      if(k==="r"){ resetProjectTimer(); return; }
      if(k==="2"){ $("#playFactory")?.click(); return; }
    }

    const deck=$("#lessonDeck");
    if(!deck || !deck.classList.contains("active")) return;

    if(e.key==="ArrowRight" || e.key==="ArrowDown"){
      e.preventDefault();
      $("#nextSlide")?.click();
    }else if(e.key==="ArrowLeft" || e.key==="ArrowUp"){
      e.preventDefault();
      $("#prevSlide")?.click();
    }
  });

}

let ambientTimer=null;
function startAmbientCircuit(){
  clearInterval(ambientTimer);
  ambientTimer=setInterval(()=>{
    const deck=$("#lessonDeck");
    if(!deck || !deck.classList.contains("active")) return;
    const stage=$("#slideStage");
    if(!stage) return;
    stage.classList.add("pulse-circuit");
    if(Math.random()>.55) sparkBurst(3);
    setTimeout(()=>stage.classList.remove("pulse-circuit"),650);
  },7000);
}
document.addEventListener("DOMContentLoaded",()=>{init();startAmbientCircuit();});


/* ---- V39 LIVE PRESENTATION SCORE MODE ---- */
const liveTeams = {
  jordan:{name:"Jordan Group",members:"Jordan • Kaelani • Misael • Elicer",prior:77},
  jace:{name:"Jace Group",members:"Kaiden • Jace • Emiliano",prior:80},
  lindsay:{name:"Lindsay Group",members:"Lindsay • Krysthal • Arilynn • Hayley",prior:77},
  felix:{name:"Felix Group",members:"Felix • Adrien • Jhamal",prior:73},
  sumiyah:{name:"Sumiyah Group",members:"Sumiyah • Mahki • Kahri",prior:72},
  aneal:{name:"Aneal Group",members:"DeLisa • Aneal • Chaz",prior:58}
};
const liveScoreState={team:null,scores:{goal:0,components:0,logic:0,revision:0,team:0}};
const liveOrder=["jordan","jace","lindsay","felix","sumiyah","aneal"];

function updateLiveScore(){
  const p=Object.values(liveScoreState.scores).reduce((a,b)=>a+b,0);
  const big=document.querySelector("#presentationScoreBig");
  const final=document.querySelector("#liveFinalTotal");
  if(big) big.textContent=p+" /15";
  if(final){
    final.textContent=liveScoreState.team ? (liveTeams[liveScoreState.team].prior+p)+" /100" : "— /100";
  }
}
function clearRubricVisuals(){
  document.querySelectorAll(".score-buttons button").forEach(b=>b.classList.remove("selected-score"));
}
function resetLiveScores(){
  Object.keys(liveScoreState.scores).forEach(k=>liveScoreState.scores[k]=0);
  clearRubricVisuals(); updateLiveScore();
  const c=document.querySelector("#scoreCelebration"); if(c) c.textContent="";
}
function selectLiveTeam(key){
  const team=liveTeams[key]; if(!team) return;
  liveScoreState.team=key; resetLiveScores();
  document.querySelectorAll(".group-pick").forEach(b=>b.classList.toggle("active",b.dataset.team===key));
  const n=document.querySelector("#featuredTeamName"),m=document.querySelector("#featuredTeamMembers"),p=document.querySelector("#priorScore");
  if(n)n.textContent=team.name;
  if(m)m.textContent=team.members;
  if(p)p.textContent=team.prior+" /85";
  const card=document.querySelector("#featuredTeamCard");
  if(card){ card.classList.remove("spotlight-pop"); void card.offsetWidth; card.classList.add("spotlight-pop"); }
  playFinalAudio("strapped");
}
document.addEventListener("click",e=>{
  const gp=e.target.closest(".group-pick");
  if(gp){ selectLiveTeam(gp.dataset.team); return; }
  const sb=e.target.closest(".score-buttons button");
  if(sb){
    const wrap=sb.closest(".score-buttons"), cat=wrap?.dataset.cat;
    if(!cat) return;
    liveScoreState.scores[cat]=Number(sb.dataset.score||0);
    wrap.querySelectorAll("button").forEach(b=>b.classList.toggle("selected-score",b===sb));
    updateLiveScore();
  }
});
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelector("#clearLiveScore")?.addEventListener("click",resetLiveScores);
  document.querySelector("#celebrateScore")?.addEventListener("click",()=>{
    if(!liveScoreState.team) return;
    const p=Object.values(liveScoreState.scores).reduce((a,b)=>a+b,0);
    const total=liveTeams[liveScoreState.team].prior+p;
    const c=document.querySelector("#scoreCelebration");
    if(c){
      c.textContent="⭐ "+liveTeams[liveScoreState.team].name+" LOCKED IN: "+p+"/15 PRESENTATION • "+total+"/100 FINAL";
      c.classList.remove("celebrate-pop"); void c.offsetWidth; c.classList.add("celebrate-pop");
    }
    playFinalAudio("factory");
  });
  document.querySelector("#nextTeamBtn")?.addEventListener("click",()=>{
    const i=liveScoreState.team ? liveOrder.indexOf(liveScoreState.team) : -1;
    selectLiveTeam(liveOrder[(i+1)%liveOrder.length]);
  });
});
