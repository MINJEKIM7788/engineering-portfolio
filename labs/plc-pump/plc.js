// A tiny PLC: it reads inputs, runs the rungs from top to bottom, then sets the outputs. This repeats every 20 ms.
// no = contact that conducts when its bit is on. nc = contact that conducts when its bit is off.
const no=b=>({b,want:true}),nc=b=>({b,want:false});
export const LABEL={START:'Start button',STOP_OK:'Stop circuit',ESTOP_OK:'E-stop circuit',OL:'Overload',HIGH:'High float',LOW:'Low float',READY:'System on',FILL:'Fill needed',VALVE:'Valve',T1:'Timer 2 s',PUMP:'Pump',ALARM:'Alarm lamp'};
export const RUNGS=[
 {out:'READY',note:'Start latches the system on. Any stop breaks the latch.',any:[no('START'),no('READY')],all:[no('STOP_OK'),no('ESTOP_OK'),nc('OL')]},
 {out:'FILL',note:'The low float asks for water, and it stays on until the high float.',any:[no('LOW'),no('FILL')],all:[no('READY'),nc('HIGH')]},
 {out:'VALVE',note:'The valve opens first.',any:[no('FILL')],all:[]},
 {out:'T1',timer:2,note:'The timer waits 2 seconds.',any:[no('VALVE')],all:[]},
 {out:'PUMP',note:'Then the pump starts against an open valve.',any:[no('T1')],all:[no('FILL')]},
 {out:'ALARM',note:'A tripped overload lights the lamp until it is reset.',any:[no('OL')],all:[]}];
export function machine(){return {bits:{START:false,STOP_OK:true,ESTOP_OK:true,OL:false,HIGH:false,LOW:false,READY:false,FILL:false,VALVE:false,T1:false,PUMP:false,ALARM:false},timer:0,level:30,drain:4,jam:false,wire:false,estop:false,stop:false,start:false,heat:0,scans:0}}
export const passes=(m,c)=>m.bits[c.b]===c.want;
export function scan(m,dt=.02){const b=m.bits;
  // read inputs. Stop and E-stop are wired so that a healthy circuit gives 1. A cut wire gives 0, which means stop.
  b.START=m.start;b.STOP_OK=!m.stop&&!m.wire;b.ESTOP_OK=!m.estop;b.LOW=m.level<25;b.HIGH=m.level>=85;if(m.heat>=1)b.OL=true;
  for(const r of RUNGS){const on=r.any.some(c=>passes(m,c))&&r.all.every(c=>passes(m,c));if(r.timer){m.timer=on?Math.min(r.timer,m.timer+dt):0;b[r.out]=m.timer>=r.timer-1e-9}else b[r.out]=on}
  // the real world: water level, and the motor overload that heats up when the pump is jammed
  const flow=b.PUMP&&b.VALVE&&!m.jam?12:0;m.level=Math.max(0,Math.min(100,m.level+(flow-m.drain)*dt));m.heat=Math.max(0,m.heat+(b.PUMP&&m.jam?dt/3:-dt/6));m.scans++;return m}
const run=(m,s)=>{for(let i=0;i<s*50;i++)scan(m);return m},press=m=>{m.start=true;run(m,.1);m.start=false;return m},low=()=>{const m=machine();m.level=20;m.drain=0;return m};
export const TESTS=[
 ['Pump stays off until Start is pressed',()=>!run(low(),5).bits.PUMP],
 ['The system stays on after Start is released',()=>run(press(low()),1).bits.READY],
 ['Valve opens first, and the pump waits 2 seconds',()=>{const m=press(low());run(m,1.5);const a=m.bits.VALVE&&!m.bits.PUMP;run(m,.7);return a&&m.bits.PUMP}],
 ['The high float stops the pump',()=>{const m=run(press(low()),9);return !run(m,0).bits.PUMP&&m.level>=85&&m.level<86}],
 ['After an E-stop is released, nothing restarts by itself',()=>{const m=run(press(low()),3);m.estop=true;run(m,.1);const a=!m.bits.PUMP;m.estop=false;run(m,5);return a&&!m.bits.PUMP&&!m.bits.READY}],
 ['A cut wire on the Stop button stops the pump',()=>{const m=run(press(low()),3);const a=m.bits.PUMP;m.wire=true;run(m,.1);return a&&!m.bits.PUMP}],
 ['A jammed pump trips the overload and lights the alarm',()=>{const m=run(press(low()),2.5);m.jam=true;run(m,3.5);return !m.bits.PUMP&&m.bits.ALARM}]];
