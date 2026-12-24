// One generator and a strong grid, in per unit of the generator's own rating. No drawing here, so it can be tested alone.
// d: angle of the generator ahead of the grid (radians). f: its frequency (Hz). v: its voltage.
export const F0=60,H=3.5,D=22,DROOP=.05,BREAKER=.08,XT=.20+.10+.05;   // stored energy (s), damping, governor droop, breaker time (s), reactance: generator + transformer + grid
export const LIMIT={angle:10,slip:.067,low:0,high:.05};                // closing limits: degrees, hertz, voltage above the grid
const TAU=2*Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const wrap=a=>{a=(a+Math.PI)%TAU;return (a<0?a+TAU:a)-Math.PI};
export const deg=a=>a*180/Math.PI;
export const start=o=>Object.assign({t:0,closed:false,wait:0,f:59.6,fset:59.6,v:.94,vset:.94,d:2.4,pm:0,p:0,q:0,i:0,hit:null,since:0,hist:[],slips:0},o);
export const current=(v,d)=>Math.hypot(v*Math.cos(d)-1,v*Math.sin(d))/XT;      // the voltage left over, divided by the reactance
export const inside=s=>{const a=Math.abs(deg(wrap(s.d))),n=Math.abs(s.f-F0),u=s.v-1;return {angle:a<=LIMIT.angle,slip:n<=LIMIT.slip,volt:u>=LIMIT.low-1e-4&&u<=LIMIT.high+1e-4}};
const push=(s,d,f)=>F0/(2*H)*(s.pm-s.v*Math.sin(d)/XT-D*(f-F0)/F0);            // the swing equation

export function step(s,dt){
  s.t+=dt;s.v+=(s.vset-s.v)*Math.min(1,dt/.6);
  if(!s.closed){                                                                // alone: the speed follows the governor
    s.f+=(s.fset-s.f)*Math.min(1,dt/1.2);s.d=wrap(s.d+TAU*(s.f-F0)*dt);
    if(s.wait>0&&(s.wait-=dt)<=0)close(s);
    return s}
  s.pm+=(clamp((s.fset-s.f)/(DROOP*F0),0,1)-s.pm)*Math.min(1,dt/.7);            // connected: the speed setting now sets the power
  const f=s.f+push(s,s.d,s.f)*dt/2,d=s.d+TAU*(s.f-F0)*dt/2;                     // half step, then the full step
  s.f+=push(s,d,f)*dt;s.d+=TAU*(f-F0)*dt;
  if(Math.abs(s.d)>Math.PI){s.d=wrap(s.d);s.slips++}
  out(s);s.since+=dt;s.hit.power=Math.max(s.hit.power,Math.abs(s.p));s.hit.current=Math.max(s.hit.current,s.i);
  if(s.since<5&&(!s.hist.length||s.since-s.hist[s.hist.length-1][0]>=.0149))s.hist.push([s.since,deg(s.d),s.i,s.p]);
  return s}
function out(s){s.p=s.v*Math.sin(s.d)/XT;s.q=(s.v*Math.cos(s.d)-1)/XT;s.i=current(s.v,s.d)}
export function close(s){const ok=inside(s);s.closed=true;s.wait=0;s.since=0;s.slips=0;out(s);
  s.hit={angle:deg(s.d),slip:s.f-F0,dv:s.v-1,ok:ok.angle&&ok.slip&&ok.volt,first:s.i,current:s.i,power:Math.abs(s.p)};s.hist=[[0,deg(s.d),s.i,s.p]]}
export function open(s){s.closed=false;s.wait=0;s.d=wrap(s.d);s.p=s.q=s.i=0;s.pm=0;s.fset=s.f=clamp(s.f,59.9,60.1)}

// The automatic synchronizer: a little fast, a little high, and it presses early because the breaker needs time.
export function auto(s){if(s.closed||s.wait>0)return false;s.fset=60.045;s.vset=1.015;const slip=s.f-F0,ahead=s.d+TAU*slip*BREAKER;
  if(slip>.02&&slip<LIMIT.slip&&s.v>1.004&&s.v<1.05&&ahead>-.03&&ahead<.03){s.wait=BREAKER;return true}return false}
