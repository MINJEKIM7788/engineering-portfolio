// The rules of the field helper. No drawing here, so every rule can be tested alone.
// Job: make Pump 2 safe to work on. The motor has a hidden second supply: a 120 V heater from another panel.
export const ACTIONS=['read2','read3','stop','start','open','close','lock','unlock','openHeat','closeHeat','lockHeat','unlockHeat','outlet','test'];
export const STEPS=['find','stop','open','lock','try','prove','openHeat','lockHeat','test','again','safe'];

// First five values: the real world. The others: what the glasses have seen.
export const start=()=>({run:true,main:true,lock:false,heat:true,lockHeat:false, found:false,tried:false,proved:false,second:false,zero:false,again:false});
// Voltage in the motor box. A stopped motor shows 0 V from the main supply even when the main switch is still on.
export const volts=s=>s.run?600:s.heat?120:0;
export const step=s=>!s.found?'find':s.run?'stop':s.main?'open':!s.lock?'lock':!s.tried?'try':!s.proved?'prove':s.second&&s.heat?'openHeat':s.second&&!s.lockHeat?'lockHeat':!s.zero?'test':!s.again?'again':'safe';

// One action gives a new state and a message. kind: ok, stop (a warning) or note.
export function act(old,a){const s={...old},say=(kind,text)=>({s,kind,text}),undo=()=>{s.zero=s.again=false};
 switch(a){
 case'read3':return say('stop','This is Pump 3. You need Pump 2.');
 case'read2':s.found=true;return say('ok','Pump 2. This is the right one.');
 case'stop':s.run=false;return say('ok','The pump has stopped.');
 case'start':
  if(s.main){s.run=true;undo();s.tried=false;return say('stop','The pump runs. The power is still on.')}
  if(s.lock){s.tried=true;return say('ok','It does not start. Good.')}
  return say('note','It does not start, but there is no lock yet.');
 case'open':
  if(!s.main)return say('note','The main switch is already off.');
  {const under=s.run;s.main=s.run=false;undo();return under?say('note','The main switch is off. Next time, stop the pump first.'):say('ok','The main switch is off.')}
 case'close':
  if(s.main)return say('note','The main switch is already on.');
  if(s.lock)return say('ok','The lock holds. The switch cannot move.');
  s.main=true;s.tried=false;undo();return say('stop','The main switch is on again.');
 case'lock':
  if(s.main)return say('stop','Turn the switch off first. A lock on a switch that is on does not protect you.');
  s.lock=true;return say('ok','Your lock and tag are on.');
 case'unlock':
  if(!s.lock)return say('note','There is no lock here.');
  s.lock=s.tried=false;undo();return say('stop','You removed your lock. Somebody can switch it on.');
 case'openHeat':
  if(!s.heat)return say('note','Breaker 14 is already off.');
  s.heat=false;s.second=true;undo();return say('ok','Breaker 14 is off. The heater has no power.');
 case'closeHeat':
  if(s.heat)return say('note','Breaker 14 is already on.');
  if(s.lockHeat)return say('ok','The lock holds. The breaker cannot move.');
  s.heat=true;undo();return say('stop','Breaker 14 is on again.');
 case'lockHeat':
  if(s.heat)return say('stop','Turn breaker 14 off first.');
  s.lockHeat=true;return say('ok','Breaker 14 is locked.');
 case'unlockHeat':
  if(!s.lockHeat)return say('note','There is no lock here.');
  s.lockHeat=false;undo();return say('stop','You removed the lock from breaker 14.');
 case'outlet':
  if(s.zero){s.again=true;return say('ok','120 V. The meter still works, so the zero was real.')}
  s.proved=true;return say('ok','120 V. The meter works.');
 case'test':{const v=volts(s);undo();
  if(v===600)return say('stop','600 V! Do not touch.');
  if(v===120){s.second=true;return say('stop','120 V! Another supply feeds this box: the heater, from panel LP-1, breaker 14.')}
  if(!s.found)return say('stop','0 V, but I have not checked the name of this pump.');
  if(s.main)return say('stop','0 V, but this is not safe. The main switch is still on.');
  if(!s.lock||!s.lockHeat)return say('stop','0 V, but a lock is missing.');
  if(!s.tried)return say('stop','0 V, but nobody has tried to start the pump.');
  if(!s.proved)return say('stop','0 V, but does your meter work? Check it first.');
  s.zero=true;return say('ok','0 V on all wires.')}}
 throw Error('unknown action '+a)}

// Try every possible order of actions. Returns the number of states and any broken rule.
export function explore(){const key=s=>Object.values(s).map(Number).join(''),seen=new Map([[key(start()),start()]]),todo=[start()],bad=[];let moves=0;
 while(todo.length){const s=todo.pop();if(step(s)==='safe'&&!(!s.run&&!s.main&&s.lock&&!s.heat&&s.lockHeat&&volts(s)===0))bad.push(key(s));
  let q=s,n=0;while(step(q)!=='safe'&&n<25){q=act(q,DO[step(q)]).s;n++}if(step(q)!=='safe')bad.push('stuck '+key(s));
  for(const a of ACTIONS){const t=act(s,a).s;moves++;if(!seen.has(key(t))){seen.set(key(t),t);todo.push(t)}}}
 return {states:seen.size,moves,bad}}
// The action that belongs to each step.
export const DO={find:'read2',stop:'stop',open:'open',lock:'lock',try:'start',prove:'outlet',openHeat:'openHeat',lockHeat:'lockHeat',test:'test',again:'outlet'};
