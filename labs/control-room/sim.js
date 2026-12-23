// A small power system for one day. No drawing here, so the same code can be tested without a screen.
// One game day takes 120 seconds. The frequency physics runs in real seconds.
export const DAY=120,F0=60,S=1000,H=4;              // rating in MW, stored spinning energy in seconds
// Shape of a real day: Ontario hourly demand on 24 June 2025, the peak day of that year, in MW (IESO).
export const REAL=[19422,18428,17810,17391,17411,18229,20295,21588,22672,23424,23703,23974,24548,24269,24280,24648,24261,24482,24862,24206,23955,22009,20778,19554];
export const LIMIT={hydro:[0,250,30],gas:[0,450,12],battery:[-120,120,200]};   // lowest, highest, fastest change per second
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export function demandAt(h){const x=Math.max(0,Math.min(23.999,h-.5)),i=Math.floor(x),a=REAL[i],b=REAL[Math.min(23,i+1)];return (a+(b-a)*(x-i))*900/Math.max(...REAL)}
export function solarAt(h){const sun=h>5.7&&h<21?Math.sin(Math.PI*(h-5.7)/15.3)**1.3:0,cloud=1-.65*smooth(9.6,9.9,h)*(1-smooth(10.8,11.2,h))-.55*smooth(15.6,15.9,h)*(1-smooth(16.4,16.8,h));return 130*sun*cloud}
export const TRIP=13;                                // hour when a 120 MW unit stops
export function start(){const need=demandAt(0);return {t:0,h:0,f:F0,set:{hydro:120,gas:need-350-120,battery:0},out:{hydro:120,gas:need-350-120,battery:0},charge:150,gov:0,shed:0,calmFor:0,wait:0,int:0,good:0,unserved:0,low:F0,high:F0,over:null,hist:[]}}

// The automatic controller: it looks only at the frequency, like the real one does.
export function autopilot(s,dt){const e=F0-s.f;s.int=Math.max(-900,Math.min(900,s.int+e*dt*170));
  const L=LIMIT,want=demandAt(0)-350+s.int;                       // the slow part: what gas and hydro must make together
  s.set.gas=Math.max(L.gas[0],Math.min(L.gas[1],want*.62));s.set.hydro=Math.max(L.hydro[0],Math.min(L.hydro[1],want-s.out.gas));
  s.set.battery=Math.max(L.battery[0],Math.min(L.battery[1],e*420+(s.charge-150)*.1))}

export function step(s,dt){if(s.over)return s;s.t+=dt;s.h=s.t/DAY*24;
  for(const k in LIMIT){const [lo,hi,ramp]=LIMIT[k],go=Math.max(lo,Math.min(hi,s.set[k]))-s.out[k];s.out[k]+=Math.max(-ramp*dt,Math.min(ramp*dt,go))}
  if((s.charge<=0&&s.out.battery>0)||(s.charge>=300&&s.out.battery<0))s.out.battery=0;   // empty or full
  s.charge=Math.max(0,Math.min(300,s.charge-s.out.battery*dt*24/DAY));
  const df=F0-s.f;s.gov+=(Math.max(-90,Math.min(90,df*260))-s.gov)*dt/.4;        // governors help by themselves, up to 90 MW
  s.nuclear=s.h>=TRIP?230:350;s.solar=solarAt(s.h);s.want=demandAt(s.h);
  s.served=s.want*(1-.1*s.shed);s.load=s.served*(1+.015*(s.f-F0));               // motors slow down a little when frequency falls
  s.made=s.nuclear+s.solar+s.out.hydro+s.out.gas+s.out.battery+s.gov;
  s.f+=F0/(2*H)*(s.made-s.load)/S*dt;                                             // the swing equation
  s.low=Math.min(s.low,s.f);s.high=Math.max(s.high,s.f);if(Math.abs(s.f-F0)<=.1)s.good+=dt;s.unserved+=(s.want-s.served)*dt*24/DAY;
  s.wait-=dt;if(s.f<59.3&&s.wait<=0&&s.shed<5){s.shed++;s.wait=.8}                // switch off one district to save the rest
  s.calmFor=Math.abs(s.f-F0)<.12?s.calmFor+dt:0;if(s.shed&&s.calmFor>3){s.shed--;s.calmFor=0}
  if(s.f<57.5||s.f>62.5)s.over='blackout';else if(s.t>=DAY)s.over='done';return s}
export function score(s){return Math.max(0,Math.round(100*s.good/DAY-s.unserved/25))}
