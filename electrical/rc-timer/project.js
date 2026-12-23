window.PROJECT={
 "title": "RC circuit: charging a capacitor to set a delay",
 "summary": "A resistor slows down the charging of a capacitor. This page shows how the resistor, the capacitor and a threshold voltage together set a time delay.",
 "hero": {
  "title": "The circuit on a breadboard",
  "text": "The switch connects the resistor to the supply, and the capacitor voltage starts to rise. A comparator chip turns on the LED when that voltage passes the threshold. The switch then moves back and the capacitor empties through the same resistor. Time is scaled so that every setting is easy to watch."
 },
 "drawing": {
  "title": "The charging circuit",
  "text": "With the switch closed, current flows from the supply through R into C. The arrow on the right shows the capacitor voltage, vC. The current shown is the value at the first moment, when the capacitor is empty."
 },
 "motion": {
  "title": "Waiting for the threshold",
  "text": "The voltage climbs fast at first and then more and more slowly. The delay ends where the curve crosses the dashed threshold line. The time axis always shows five time constants."
 },
 "graph": {
  "title": "A higher threshold takes longer",
  "text": "The curve gets steeper toward the right. Near the supply voltage, a small change in the threshold adds a lot of delay."
 },
 "inputs": [
  {
   "key": "R",
   "label": "Resistance",
   "unit": "kΩ",
   "min": 10,
   "max": 100,
   "step": 1,
   "value": 22
  },
  {
   "key": "C",
   "label": "Capacitance",
   "unit": "µF",
   "min": 10,
   "max": 470,
   "step": 10,
   "value": 100
  },
  {
   "key": "Vs",
   "label": "Supply voltage",
   "unit": "V",
   "min": 3,
   "max": 12,
   "step": 0.5,
   "value": 9
  },
  {
   "key": "p",
   "label": "Threshold, share of supply",
   "unit": "%",
   "min": 10,
   "max": 95,
   "step": 1,
   "value": 70
  }
 ],
 "outputs": [
  {
   "key": "tau",
   "label": "Time constant",
   "unit": "s",
   "digits": 2
  },
  {
   "key": "I0",
   "label": "Current at the start",
   "unit": "µA",
   "digits": 0
  },
  {
   "key": "Vth",
   "label": "Threshold voltage",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "td",
   "label": "Delay to the threshold",
   "unit": "s",
   "digits": 2
  }
 ],
 "assumptions": "The capacitor starts empty, at 0 V. The supply voltage is constant, and the supply and the switch have no resistance. The capacitor does not leak, and the comparator input draws no current.",
 "steps": [
  {
   "title": "Time constant",
   "text": "Resistance times capacitance gives a time. After one time constant the capacitor is at about 63% of the supply voltage.",
   "tex": "\\tau=RC",
   "key": "tau"
  },
  {
   "title": "Current at the start",
   "text": "The empty capacitor has no voltage, so the full supply voltage is across the resistor.",
   "tex": "I_0=\\frac{V_s}{R}",
   "key": "I0"
  },
  {
   "title": "Threshold voltage",
   "text": "The threshold is set as a share p of the supply voltage.",
   "tex": "V_{th}=\\frac{p}{100}V_s",
   "key": "Vth"
  },
  {
   "title": "Delay",
   "text": "Set the charging curve equal to the threshold and solve for time.",
   "tex": "V_{th}=V_s\\left(1-e^{-t_d/\\tau}\\right)\\;\\Rightarrow\\; t_d=-\\tau\\ln\\left(1-\\frac{V_{th}}{V_s}\\right)",
   "key": "td"
  }
 ],
 "plot": {
  "x": "p",
  "y": "td"
 },
 "cases": [
  {
   "name": "Half the supply",
   "set": {
    "p": 50
   },
   "text": "The delay is about 0.69 time constants."
  },
  {
   "name": "Larger capacitor",
   "set": {
    "C": 470
   },
   "text": "The capacitor needs more charge, so the delay grows in the same ratio as C."
  },
  {
   "name": "Threshold near supply",
   "set": {
    "p": 95
   },
   "text": "The delay is about three time constants, because charging is slow near the end."
  }
 ],
 "verdict": [
  {
   "when": [
    "p",
    ">",
    85
   ],
   "text": "The threshold is on the flat part of the curve, so a small voltage error changes the delay a lot.",
   "tone": "bad"
  },
  {
   "when": [
    "p",
    ">",
    63
   ],
   "text": "The delay is longer than one time constant.",
   "tone": "ok"
  },
  {
   "text": "The delay is shorter than one time constant.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Mixing up units. Kilohms times microfarads gives milliseconds, not seconds.",
  "Thinking the capacitor is full after one time constant. It is only at about 63% of the supply voltage.",
  "Treating the voltage rise as a straight line. The current falls as the capacitor fills, so the rise slows down."
 ],
 "limits": "Real electrolytic capacitors often differ from their marked value by up to 20%, and they leak a little current. Both change the real delay, most of all with a large resistor and a high threshold."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const tau=(v.R*1e3)*(v.C*1e-6);
const I0=v.Vs/(v.R*1e3)*1e6;
const Vth=v.Vs*v.p/100;
const td=-tau*Math.log(1-v.p/100);
return {tau,I0,Vth,td};
};

window.PROJECT.model=function(k,v,o){
k.view(0.4,0.65,1);
const X=i=>-1.4+0.22*i;
k.box(8,0.14,3.6,'wood',-0.25,-0.32,0);
k.box(5,0.4,2.7,'white',0.9,0,0);
k.box(5,0.012,0.12,'grey',0.9,0.2,0);
for(let i=0;i<22;i++) for(let j=0;j<5;j++) for(const s of [-1,1]) k.box(0.065,0.014,0.065,'darkSteel',X(i),0.2,s*(0.18+0.17*j));
for(let i=0;i<11;i++) for(const z of [-1.19,-1.05,1.05,1.19]) k.box(0.065,0.014,0.065,'darkSteel',X(i*2),0.2,z);
for(const s of [-1,1]){k.box(4.7,0.012,0.022,'red',0.9,0.2,s*1.28); k.box(4.7,0.012,0.022,'blue',0.9,0.2,s*0.965);}
// bench supply
k.box(1.7,1.5,1.5,'grey',-3,0.62,-0.2);
k.box(1.56,1.36,0.05,'black',-3,0.62,0.56);
k.box(1.15,0.42,0.03,'darkSteel',-3,1,0.59);
k.box(1.02,0.3,0.03,'glow:#1f7a55',-3,1,0.605);
for(const x of [-3.35,-2.65]){k.cyl(0.13,0.14,'grey',x,0.55,0.65,'z'); k.box(0.02,0.1,0.02,'white',x,0.6,0.725);}
for(const [x,m] of [[-3.25,'black'],[-2.75,'red']]){k.cyl(0.1,0.06,'steel',x,0.2,0.61,'z'); k.cyl(0.075,0.16,m,x,0.2,0.7,'z');}
for(let i=0;i<7;i++) k.box(0.9,0.012,0.05,'black',-3,1.373,-0.7+i*0.15);
for(const x of [-3.65,-2.35]) for(const z of [-0.8,0.4]) k.cyl(0.08,0.1,'rubber',x,-0.19,z,'y');
// supply leads
k.tube([[-2.75,0.2,0.78],[-2.5,0.12,1.02],[-1.8,0.35,1],[-1.3,0.42,0.9],[-1.18,0.18,0.86]],0.035,'red');
k.tube([[-2.75,0.2,0.78],[-2.3,0.1,0.8],[-1.9,0.25,0.2],[-1.8,0.45,-0.7],[-1.4,0.18,-1.19]],0.035,'red');
k.tube([[-3.25,0.2,0.78],[-3,-0.05,1.15],[-2.2,0.1,1.3],[-1.6,0.4,1.15],[-1.4,0.18,1.05]],0.035,'black');
// changeover slide switch
k.box(1.1,0.24,0.26,'steel',-0.74,0.38,0.45);
k.box(0.6,0.02,0.12,'black',-0.74,0.505,0.45);
for(const x of [-1.18,-0.74,-0.3]) k.box(0.05,0.12,0.03,'steel',x,0.24,0.45);
const slider=k.box(0.2,0.16,0.1,'red',-0.88,0.57,0.45);
k.tube([[-0.3,0.18,0.69],[-0.3,0.24,0.76],[-0.3,0.24,0.98],[-0.3,0.18,1.05]],0.028,'black');
// timing resistor
const rx=-0.08, ry=0.5, rz=0.86;
k.cyl(0.022,1.32,'steel',rx,ry,rz,'x');
for(const x of [-0.74,0.58]) k.cyl(0.022,0.32,'steel',x,0.34,rz,'y');
k.cyl(0.11,0.6,'wood',rx,ry,rz,'x');
for(const s of [-1,1]) k.cyl(0.135,0.14,'wood',rx+s*0.26,ry,rz,'x');
const cols=['black','glow:#6b3a1e','red','orange','yellow','green','blue','glow:#7a3fa0','grey','white'];
const bands=[-0.15,-0.05,0.05].map(dx=>cols.map(m=>k.cyl(0.114,0.05,m,rx+dx,ry,rz,'x')));
k.cyl(0.139,0.05,'gold',rx+0.25,ry,rz,'x');
// electrolytic capacitor
const cap=k.group(0.91,0.24,0.35);
k.cyl(0.38,1.2,'blue',0,0.62,0,'y',cap);
k.cyl(0.33,0.02,'steel',0,1.225,0,'y',cap);
k.box(0.44,0.01,0.025,'darkSteel',0,1.238,0,cap);
k.box(0.025,0.01,0.44,'darkSteel',0,1.238,0,cap);
k.ring(0.355,0.025,'blue',0,1.22,0,'y',cap);
k.cyl(0.35,0.04,'rubber',0,0.01,0,'y',cap);
const stripe=k.group(0,0,0,cap); stripe.rotation.y=-0.45;
k.box(0.03,1.14,0.2,'white',0.37,0.62,0,stripe);
for(let i=0;i<4;i++) k.box(0.012,0.035,0.1,'black',0.388,0.23+i*0.26,0,stripe);
for(const x of [0.58,1.24]) k.tube([[x,0.17,0.35],[x,0.22,0.35],[x<0.9?0.72:1.1,0.27,0.35]],0.022,'steel');
k.tube([[1.24,0.18,0.86],[1.24,0.3,0.9],[1.24,0.3,1.01],[1.24,0.18,1.05]],0.028,'black');
// threshold trimmer
k.box(0.5,0.38,0.34,'blue',-0.08,0.42,-0.5);
k.cyl(0.11,0.04,'brass',-0.08,0.62,-0.5,'y');
k.box(0.16,0.012,0.025,'black',-0.08,0.643,-0.5);
for(const x of [-0.3,-0.08,0.14]) k.box(0.03,0.1,0.03,'steel',x,0.22,-0.52);
k.tube([[-0.3,0.18,-0.86],[-0.3,0.32,-0.95],[-0.3,0.32,-1.1],[-0.3,0.18,-1.19]],0.028,'red');
k.tube([[0.14,0.18,-0.86],[0.14,0.3,-0.9],[0.14,0.3,-1.01],[0.14,0.18,-1.05]],0.028,'black');
// comparator chip
k.box(0.9,0.2,0.32,'black',2.23,0.38,0);
k.cyl(0.035,0.01,'grey',1.87,0.483,0.08,'y');
for(let i=0;i<4;i++) for(const s of [-1,1]) k.box(0.05,0.2,0.03,'steel',1.9+0.22*i,0.29,s*0.18);
k.tube([[0.58,0.18,0.69],[0.68,0.3,0.78],[1.05,0.36,0.8],[1.7,0.4,0.66],[2.06,0.36,0.44],[2.12,0.18,0.35]],0.028,'yellow');
k.tube([[-0.08,0.18,-0.86],[0.2,0.5,-0.92],[1.5,0.55,-0.8],[2.25,0.68,-0.3],[2.34,0.6,0.25],[2.34,0.18,0.52]],0.028,'green');
k.tube([[1.9,0.18,-0.52],[1.9,0.36,-0.65],[1.9,0.36,-1.05],[1.9,0.18,-1.19]],0.028,'red');
k.tube([[2.56,0.18,0.69],[2.56,0.25,0.76],[2.56,0.25,0.99],[2.56,0.18,1.05]],0.028,'black');
k.tube([[1.9,0.18,0.69],[2,0.42,0.76],[2.6,0.44,0.86],[2.78,0.18,0.86]],0.028,'orange');
k.tube([[3.22,0.18,1.05],[3.22,0.42,0.8],[3.22,0.42,-0.8],[3.22,0.18,-1.05]],0.028,'black');
// LED and its series resistor
for(const x of [2.8,2.98]) k.cyl(0.02,0.24,'steel',x,0.3,0.52,'y');
k.cyl(0.17,0.05,'red',2.89,0.44,0.52,'y');
const off=[k.cyl(0.14,0.2,'red',2.89,0.56,0.52,'y'),k.sphere(0.14,'red',2.89,0.66,0.52)];
const on=[k.cyl(0.143,0.2,'glow:#ff4a30',2.89,0.56,0.52,'y'),k.sphere(0.143,'glow:#ff4a30',2.89,0.66,0.52)];
k.cyl(0.018,1.37,'steel',3,0.44,-0.505,'z');
for(const z of [0.18,-1.19]) k.cyl(0.018,0.26,'steel',3,0.31,z,'y');
k.cyl(0.075,0.42,'wood',3,0.44,-0.5,'z');
for(const [z,m] of [[-0.62,'gold'],[-0.5,'red'],[-0.42,'black'],[-0.34,'green']]) k.cyl(0.078,0.035,m,3,0.44,z,'z');
// moving charge on the resistor leads
const dots=k.dots(16,0.042,'glow:#ffc83a');
const pts=[[-0.74,0.2],[-0.74,ry],[0.58,ry],[0.58,0.2]], seg=[0.3,1.32,0.3], total=1.92;
const at=s=>{let d=s*total; for(let i=0;i<3;i++){if(d<=seg[i]||i===2){const f=Math.min(1,d/seg[i]); return [pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f];} d-=seg[i];}};
const supplyL=k.label('',-3,1.2,0.6);
k.label('Switch',-0.74,0.6,0.45);
const resL=k.label('',rx,ry+0.08,rz+0.08);
const capL=k.label('',0.95,1.45,0.4);
const ledL=k.label('',2.89,0.72,0.55);
return (t,v,o)=>{
  const c=t%10, charging=c<5, x=(charging?c:c-5)*0.8, full=1-Math.exp(-4);
  const f=charging?1-Math.exp(-x):full*Math.exp(-x);
  slider.position.x=charging?-0.88:-0.6;
  dots.forEach((d,i)=>{const s=(i/dots.length+f*1.6)%1, q=at(s); d.position.set(q[0],q[1],rz);});
  const lit=f*100>=v.p;
  on.forEach(m=>{m.visible=lit;}); off.forEach(m=>{m.visible=!lit;});
  const r=Math.round(v.R), code=r>=100?[1,0,4]:[Math.floor(r/10),r%10,3];
  bands.forEach((b,i)=>b.forEach((m,n)=>{m.visible=n===code[i];}));
  const s=0.8+0.2*Math.cbrt(v.C/470); cap.scale.set(s,s,s);
  supplyL.write('DC supply '+fmt(v.Vs,1)+' V');
  resL.write('Resistor '+fmt(v.R,0)+' kΩ');
  capL.write('Capacitor '+fmt(f*v.Vs,1)+' V');
  ledL.write('LED on above '+fmt(o.Vth,1)+' V');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const L=110, R=470, T=130, B=340, ym=235;
text('RC charging circuit, switch closed',40,46,C.ink,20);
// wires
path([[L,ym-28],[L,T],[160,T]],C.ink,2.5);
line(220,T,280,T,C.ink,2.5);
line(380,T,535,T,C.ink,2.5);
line(R,T,R,ym-10,C.ink,2.5);
line(R,ym+10,R,B,C.ink,2.5);
path([[L,ym+28],[L,B],[535,B]],C.ink,2.5);
// supply
circle(L,ym,28,C.ink,'none');
line(L-7,ym-12,L+7,ym-12,C.c,2.5); line(L,ym-19,L,ym-5,C.c,2.5);
line(L-7,ym+13,L+7,ym+13,C.b,2.5);
text('Vs = '+fmt(v.Vs,1)+' V',152,ym+6,C.ink,18);
// closed switch
line(160,T,220,T,C.ink,4);
circle(160,T,5,C.ink,C.paper); circle(220,T,5,C.ink,C.paper);
text('Switch',190,T-28,C.dim,18,'center');
// resistor
const z=[[280,T]];
for(let i=0;i<6;i++) z.push([280+100*(i+0.5)/6,T+(i%2?13:-13)]);
z.push([380,T]);
path(z,C.a,3);
text('R = '+fmt(v.R,0)+' kΩ',330,T-28,C.a,18,'center');
arrow(288,T+32,372,T+32,C.c,3);
text('I0 = '+fmt(o.I0,0)+' µA',330,T+62,C.c,18,'center');
// capacitor
line(R-30,ym-10,R+30,ym-10,C.b,5);
line(R-30,ym+10,R+30,ym+10,C.b,5);
text('C = '+fmt(v.C,0)+' µF',R-44,ym+6,C.b,18,'right');
// output terminals and capacitor voltage
circle(R,T,4,C.ink,C.ink); circle(R,B,4,C.ink,C.ink);
circle(540,T,5,C.ink,C.paper); circle(540,B,5,C.ink,C.paper);
arrow(540,B-16,540,T+16,C.d,2.5);
text('vC',556,ym+6,C.d,20);
// ground
line(R,B,R,B+18,C.ink,2.5);
line(R-18,B+18,R+18,B+18,C.ink,2.5); line(R-11,B+25,R+11,B+25,C.ink,2.5); line(R-4,B+32,R+4,B+32,C.ink,2.5);
text('τ = R × C = '+fmt(o.tau,2)+' s',250,B+44,C.ink,19,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=150, x1=510, y0=330, y1=100;
const X=n=>x0+(x1-x0)*n/5, Y=f=>y0-(y0-y1)*f;
const n=Math.min(5,(t%7)*5/5.6), f=1-Math.exp(-n);
const th=v.p/100, nd=-Math.log(1-th), hit=n>=nd;
// grid, one step is one time constant
for(let i=1;i<=5;i++) line(X(i),y1,X(i),y0,C.grid,1.5);
line(x0,y1,x1,y1,C.dim,1.5);
line(x0,y0,x1,y0,C.ink,2.5); line(x0,y0,x0,y1,C.ink,2.5);
// full curve in light colour, charged part on top
const all=[], done=[];
for(let i=0;i<=100;i++){const q=i/20; all.push([X(q),Y(1-Math.exp(-q))]);}
for(let i=0;i<=80;i++){const q=n*i/80; done.push([X(q),Y(1-Math.exp(-q))]);}
path(all,C.grid,3);
path(done,C.b,4.5);
// capacitor voltage as a level
box(560,y1,36,y0-y1,'none','#e6e8eb',4);
box(560,Y(f),36,Math.max(1,y0-Y(f)),'none',C.b,3);
box(560,y1,36,y0-y1,C.ink,'none',4);
// threshold line across both
ctx.save(); ctx.setLineDash([8,6]); line(x0,Y(th),604,Y(th),C.a,2.5); ctx.restore();
// delay
if(hit) line(X(nd),Y(th),X(nd),y0+18,C.d,2);
line(x0,y0+18,X(Math.min(n,nd)),y0+18,C.d,7);
circle(X(nd),Y(th),6,C.a,hit?C.a:C.paper);
circle(X(n),Y(f),8,C.ink,C.b);
text(hit?'Threshold reached: the output switches on':'Waiting: vC is below the threshold',320,46,hit?C.d:C.ink,20,'center');
text('Supply '+fmt(v.Vs,1)+' V',x0+4,y1-12,C.dim,17);
text('vC = '+fmt(f*v.Vs,1)+' V',616,y1-12,C.b,17,'right');
text('Vth = '+fmt(o.Vth,1)+' V',x0-10,Y(th)+6,C.a,17,'right');
text('Delay = '+fmt(o.td,2)+' s',x0,390,C.d,18);
text('Grid step τ = '+fmt(o.tau,2)+' s',616,390,C.dim,17,'right');
};
