// A teaching reactor: neutrons (six delayed groups), fuel temperature, xenon and decay heat. No drawing here, so it can be tested alone.
// Power is a fraction of full power. Reactivity is in mk (one thousandth). Time is in seconds.
export const BETA=[.215,1.424,1.274,2.568,.748,.273],LAM=[.0124,.0305,.111,.301,1.14,3.01];   // delayed neutrons of uranium-235: share in mk, decay per second
export const B=BETA.reduce((a,b)=>a+b),LIFE=.0009;                                             // all shares together (6.5 mk), prompt neutron lifetime (s)
export const LAMI=Math.LN2/(6.585*3600),LAMX=Math.LN2/(9.169*3600);                             // iodine-135 and xenon-135 decay per second
export const XMAX=30,BURN=14*LAMX;                                                              // mk of xenon at endless power, burn rate at full power
export const TEMP=-3,TAUF=8;                                                                    // mk lost from zero to full power as the fuel heats up, seconds to heat
export const TRIP=-60,RESERVE=15,FULL=2776;                                                     // shutdown rods (mk), adjuster reserve (mk), heat at full power (MW)
// Decay heat as eight groups, fitted to 0.066 (t^-0.2 - (t+T)^-0.2) after a year at full power: share of full power, time constant in seconds.
export const HEAT=[[.0156,2],[.01726,14],[.01147,110],[.00823,900],[.00443,7500],[.00422,6e4],[.00135,5.5e5],[.00245,6e6]];
export const HSUM=HEAT.reduce((a,h)=>a+h[0],0);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// Start as if the reactor ran at power p for a long time.
export function start(p=1){const x=XMAX*BURN*p/(BURN*p+LAMX),i=.955*XMAX*BURN*p/LAMI;
  return {t:0,n:p,c:BETA.map((b,k)=>b/LAM[k]*p),fuel:p,xe:x,io:i,heat:HEAT.map(h=>h[0]*p),rods:-TEMP*p,ref:x,tripped:false,want:p,why:'',rho:0,rate:0,power:p,peak:x}}

// Balance: rods + fuel temperature + xenon compared with the xenon at the start.
export const balance=s=>s.rods+TEMP*s.fuel-(s.xe-s.ref)+(s.tripped?TRIP:0);
export const thermal=s=>s.n*(1-HSUM)+s.heat.reduce((a,b)=>a+b,0);

// One step. For mk below beta the prompt neutrons follow the delayed ones at once, so long steps stay stable.
export function step(s,dt){const rho=Math.min(balance(s),B-.4),k=dt;s.rho=rho;
  s.n=Math.max(1e-9,s.c.reduce((a,c,j)=>a+LAM[j]*c,0)/(B-rho));
  for(let j=0;j<6;j++){const l=LAM[j],eq=BETA[j]*s.n/l;s.c[j]=eq+(s.c[j]-eq)*Math.exp(-l*k)}      // each group moves toward its balance value
  s.n=Math.max(1e-9,s.c.reduce((a,c,j)=>a+LAM[j]*c,0)/(B-rho));
  s.fuel+=(thermal(s)-s.fuel)*(1-Math.exp(-k/TAUF));
  poison(s,k);s.heat=s.heat.map((h,j)=>{const e=HEAT[j][0]*s.n;return e+(h-e)*Math.exp(-k/HEAT[j][1])});
  s.t+=dt;s.power=thermal(s);s.peak=Math.max(s.peak,s.xe);
  s.rate=s.c.reduce((a,c,j)=>a+(BETA[j]*s.n-LAM[j]*c)*LAM[j],0)/(B-rho)/Math.max(s.n,1e-9);       // relative change per second
  if(!s.tripped){if(s.n>1.1)trip(s,'The power went above 110%.');else if(s.rate>.1&&s.n>.02)trip(s,'The power rose faster than 10% per second.')}
  return s}
// Xenon and iodine over a step with constant power: the exact solution, so hours can pass in one step.
export function poison(s,dt){const b=LAMX+BURN*s.n,iq=.955*XMAX*BURN*s.n/LAMI,xq=(LAMI*iq+.045*XMAX*BURN*s.n)/b,ei=Math.exp(-LAMI*dt),ex=Math.exp(-b*dt),d=s.io-iq;
  const m=Math.abs(b-LAMI)<1e-12?dt*ei:(ei-ex)/(b-LAMI);s.xe=xq+(s.xe-xq)*ex+LAMI*d*m;s.io=iq+d*ei}
export function trip(s,why){s.tripped=true;s.why=why||'You pressed the button.';s.want=0;s.tripAt=s.t}

// Fast forward for hours after a shutdown, when almost no fission is left.
export function wait(s,dt){let left=dt;while(left>1e-9){const d=Math.min(60,left);if(s.tripped){s.n=Math.max(1e-9,s.n*Math.exp(-d/80));s.c=s.c.map((c,j)=>c*Math.exp(-LAM[j]*d));s.fuel+=(thermal(s)-s.fuel)*(1-Math.exp(-d/TAUF));poison(s,d);s.heat=s.heat.map((h,j)=>h*Math.exp(-d/HEAT[j][1]));s.t+=d;s.power=thermal(s);s.rho=balance(s);s.peak=Math.max(s.peak,s.xe)}else for(let q=0;q<d;q+=.25){regulate(s,.25);step(s,.25)}left-=d}return s}

// The automatic regulator moves the rods so that the power follows the wish. It can use only a limited reserve against xenon.
export function regulate(s,dt){if(s.tripped)return;const e=clamp(Math.log(Math.max(.001,s.want)/s.n),-1.2,1.2),aim=clamp(e*1.1,-3,.75);     // wanted reactivity, mk
  const go=clamp(aim-balance(s),-.25*dt*4,.25*dt*4);s.rods=clamp(s.rods+go,-60,-TEMP+RESERVE)}
export const reserve=s=>RESERVE-(s.xe-s.ref);                                                    // below zero the reactor cannot start
export function restart(s){if(!s.tripped||reserve(s)<=0)return false;s.tripped=false;s.why='';s.rods=clamp(s.xe-s.ref-TEMP*s.fuel,-60,-TEMP+RESERVE);const n=.01;s.n=n;s.c=BETA.map((b,k)=>b/LAM[k]*n);s.want=.01;return true}
// Hours from now until the reserve is enough again (0 if it is enough now).
export function hoursToStart(s){const q={n:0,xe:s.xe,io:s.io};let h=0;while(q.xe-s.ref>RESERVE&&h<90){poison(q,360);h+=.1}return h}
