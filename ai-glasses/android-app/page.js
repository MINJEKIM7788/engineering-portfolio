// The page for the Android app: real pictures of the app over a 3D room.
import {$,report,testing} from '../../assets/lab.js';
import {slider} from '../../assets/sim.js';
// name of the picture, picture of the room, button, sentence under the lens, text for screen readers
const MOMENTS=[
 ['1-find',1,'Find the pump','Step 1. The glasses ask for the name on the door.','Card: Find Pump 2. Which name is on the door?'],
 ['2-wrong-pump',1,'Wrong door','The worker looks at Pump 3. The glasses say stop.','Card: Stop. This is Pump 3. You need Pump 2.'],
 ['3-test',2,'Test for voltage','Step 9. The main switch is off and locked. Now the meter must prove it.','Card: Test for voltage. What does the meter show in the motor box?'],
 ['4-second-supply',4,'A surprise','The meter shows 120 V. A small heater in the motor has its own supply.','Card: Stop. 120 V! Another supply feeds this box: the heater, from panel LP-1, breaker 14.'],
 ['5-safe',2,'Safe','Both supplies are off and locked, and the meter was checked twice.','Card: Safe to work. All supplies are off and locked.'],
];
const buttons=MOMENTS.map((m,i)=>{const b=document.createElement('button');b.textContent=m[2];b.onclick=()=>show(i);$('moments').append(b);return b});
function show(i){const [name,room,,text,alt]=MOMENTS[i];
 $('see').src='pictures/glasses-'+name+'.png';$('see').alt=alt;$('room').src='pictures/room-'+room+'.jpg';$('say').textContent=text;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
$('draw').onchange=()=>$('lens').classList.toggle('draw',$('draw').checked);
// The room gets brighter, but the light of the display stays the same. So the card fades.
const words=x=>x<.4?'Dark room: the card is very clear.':x<.85?'Normal room: easy to read.':x<1.5?'Near a window: the card starts to fade.':'Bright daylight: hard to read. The voice still works.';
slider($('light'),'Brightness',.2,2.4,.05,.6,x=>Math.round(x/.6*100)+'%',x=>{$('room').style.filter='brightness('+x+')';$('lightsay').textContent=words(x)});
show(0);$('room').style.filter='brightness(.6)';$('lightsay').textContent=words(.6);
if(testing)(async()=>{
 const files=MOMENTS.flatMap(m=>['pictures/glasses-'+m[0]+'.png','pictures/room-'+m[1]+'.jpg']).concat('pictures/phone.png');
 const ok=await Promise.all(files.map(f=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.width>500);i.onerror=()=>r(false);i.src=f})));
 buttons[3].click();const text=$('say').textContent.includes('120 V');buttons[0].click();
 document.body.dataset.test=ok.every(Boolean)&&text?'PASS':'FAIL pictures '+ok.join()})();
