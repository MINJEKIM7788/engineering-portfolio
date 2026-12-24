window.PROJECT={
 "title": "Xenon after a reactor shutdown: why a restart may have to wait",
 "summary": "After a shutdown, a gas called xenon-135 builds up in the fuel and absorbs the neutrons a reactor needs. This page shows how high the xenon climbs and when a restart is possible.",
 "hero": {
  "title": "The reactor core",
  "text": "This is a simplified pressure tube reactor with part of the vessel cut away. The purple dots stand for xenon, which really sits inside the fuel. The adjuster rods absorb neutrons, so pulling them out gives extra reactivity for a restart."
 },
 "drawing": {
  "title": "Rods against xenon",
  "text": "The rods are drawn as far out as the extra xenon requires. If the extra xenon bar is taller than the reserve bar, even fully withdrawn rods are not enough."
 },
 "motion": {
  "title": "Sixty hours after shutdown",
  "text": "Iodine drains into xenon, and xenon drains away by its own decay. At first more flows in than out, so the xenon level rises past the restart limit. The iodine tank is twice as wide, so equal areas mean equal amounts."
 },
 "graph": {
  "title": "Up first, then down",
  "text": "The curve starts at the xenon level of the running reactor. It climbs while iodine is plentiful and falls once decay removes xenon faster than iodine makes it."
 },
 "inputs": [
  {
   "key": "p",
   "label": "Power before shutdown",
   "unit": "%",
   "min": 20,
   "max": 100,
   "step": 5,
   "value": 85
  },
  {
   "key": "h",
   "label": "Time since shutdown",
   "unit": "h",
   "min": 0,
   "max": 60,
   "step": 0.5,
   "value": 16
  },
  {
   "key": "R",
   "label": "Restart reserve",
   "unit": "mk",
   "min": 5,
   "max": 30,
   "step": 1,
   "value": 12
  }
 ],
 "outputs": [
  {
   "key": "X",
   "label": "Xenon load now",
   "unit": "mk",
   "digits": 1
  },
  {
   "key": "extra",
   "label": "Extra xenon above the start level",
   "unit": "mk",
   "digits": 1
  },
  {
   "key": "tp",
   "label": "Time of the peak",
   "unit": "h",
   "digits": 1
  },
  {
   "key": "Xpk",
   "label": "Highest xenon load",
   "unit": "mk",
   "digits": 1
  },
  {
   "key": "margin",
   "label": "Restart margin",
   "unit": "mk",
   "digits": 1
  }
 ],
 "assumptions": "One mk is one thousandth of reactivity. The half-life is 6.585 hours for iodine-135 and 9.169 hours for xenon-135, and each decay constant is ln(2) divided by the half-life. The burn rate at full power is 14 times the xenon decay constant, and it scales with power. The xenon scale is 30 mk, and the iodine share is 0.955. In the formulas, p is the power as a fraction, so 100 percent is 1. The reactor ran long enough at steady power for iodine and xenon to settle, and the shutdown is instant. The reserve is the extra reactivity that the adjuster rods can add.",
 "steps": [
  {
   "title": "Xenon now",
   "text": "Find the burn rate b, then the xenon and iodine at shutdown. The last line adds the xenon left from the start and the xenon made from iodine.",
   "tex": "\\begin{gathered} b=14\\,\\lambda_X\\,p \\\\ X_0=\\frac{30\\,b}{b+\\lambda_X},\\quad I_0=\\frac{0.955\\cdot 30\\,b}{\\lambda_I} \\\\ X(t)=X_0e^{-\\lambda_X t}+\\frac{I_0\\lambda_I}{\\lambda_X-\\lambda_I}\\left(e^{-\\lambda_I t}-e^{-\\lambda_X t}\\right) \\end{gathered}",
   "key": "X"
  },
  {
   "title": "Extra xenon",
   "text": "The running reactor already balanced its start level. Only the xenon above that level is new.",
   "tex": "\\Delta X=X(t)-X_0",
   "key": "extra"
  },
  {
   "title": "Time of the peak",
   "text": "At the peak, xenon is made as fast as it decays, so the slope of the curve is zero.",
   "tex": "t_p=\\frac{1}{\\lambda_X-\\lambda_I}\\ln\\left[\\frac{\\lambda_X}{\\lambda_I}\\left(1-\\frac{X_0(\\lambda_X-\\lambda_I)}{I_0\\lambda_I}\\right)\\right]",
   "key": "tp"
  },
  {
   "title": "Highest xenon load",
   "text": "Put the peak time into the xenon formula.",
   "tex": "X_{max}=X(t_p)",
   "key": "Xpk"
  },
  {
   "title": "Restart margin",
   "text": "Subtract the extra xenon from the reserve R. A positive result means a restart is possible.",
   "tex": "M=R-\\Delta X",
   "key": "margin"
  }
 ],
 "plot": {
  "x": "h",
  "y": "X"
 },
 "cases": [
  {
   "name": "Quick restart",
   "set": {
    "p": 100,
    "h": 0.5,
    "R": 18
   },
   "text": "Little extra xenon has formed yet, so the reserve still covers it."
  },
  {
   "name": "Near the peak",
   "set": {
    "p": 100,
    "h": 10,
    "R": 18
   },
   "text": "The extra xenon is about six times the reserve, so the reactor must wait."
  },
  {
   "name": "Low power before",
   "set": {
    "p": 20,
    "h": 8,
    "R": 18
   },
   "text": "Less iodine was stored, so even the peak stays within the reserve."
  }
 ],
 "verdict": [
  {
   "when": [
    "margin",
    "<=",
    0
   ],
   "text": "The reserve cannot overcome the extra xenon, so the reactor has to wait.",
   "tone": "bad"
  },
  {
   "when": [
    "extra",
    "<=",
    0
   ],
   "text": "Xenon is no higher than before the shutdown, so it does not block a restart.",
   "tone": "ok"
  },
  {
   "text": "The reserve covers the extra xenon, so a restart is possible at this moment.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Thinking that xenon starts to fall as soon as the reactor stops. Stored iodine keeps making it for hours.",
  "Comparing the reserve with the whole xenon load. Only the extra xenon above the start level counts.",
  "Using the half-life as the decay constant. The decay constant is ln(2) divided by the half-life."
 ],
 "limits": "The core is treated as one average point, so differences between regions are left out. The model covers only the time with the reactor shut down, not the burning of xenon after a restart. Other reactivity changes, such as temperature, are not included."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const lamI=Math.log(2)/6.585, lamX=Math.log(2)/9.169;
const p=v.p/100;
const b=14*lamX*p;
const X0=30*b/(b+lamX);
const I0=0.955*30*b/lamI;
const d=lamX-lamI;
const f=(t)=>X0*Math.exp(-lamX*t)+I0*lamI/d*(Math.exp(-lamI*t)-Math.exp(-lamX*t));
const X=f(v.h);
const extra=X-X0;
const tp=Math.max(0,Math.log((lamX/lamI)*(1-X0*d/(I0*lamI)))/d);
const Xpk=f(tp);
const margin=v.R-extra;
return {X,extra,tp,Xpk,margin};
};

window.PROJECT.model=function(k,v,o){
k.view(0.6,0.36,1);
const pitch=0.27;
// vessel shell with the upper front cut away
const sh=k.group(0,0,0); sh.rotation.y=Math.PI/2;
const pts=[], a0=-145*Math.PI/180, a1=100*Math.PI/180, ns=44;
for(let i=0;i<=ns;i++){const a=a0+(a1-a0)*i/ns; pts.push([1.25*Math.cos(a),1.25*Math.sin(a)]);}
for(let i=ns;i>=0;i--){const a=a0+(a1-a0)*i/ns; pts.push([1.18*Math.cos(a),1.18*Math.sin(a)]);}
k.plate(pts,2.8,'steel',0,0,0,sh);
// end shields with bolts, on concrete saddles
for(const s of [-1,1]){
  k.cyl(1.4,0.3,'grey',s*1.55,0,0,'x');
  for(let i=0;i<20;i++){const a=i*Math.PI/10; k.cyl(0.04,0.08,'black',s*1.73,1.28*Math.sin(a),1.28*Math.cos(a),'x');}
  k.box(0.4,0.6,1.8,'concrete',s*1.55,-1.4,0);
}
// fuel channels, end fittings and feeders
const front=[];
for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){
  if(i*i+j*j>13) continue;
  const y=i*pitch, z=j*pitch;
  k.cyl(0.07,2.8,'steel',0,y,z,'x');
  if(j>=1||i>=2) front.push([y,z]);
  for(const s of [-1,1]){
    k.cyl(0.085,0.28,'darkSteel',s*1.84,y,z,'x');
    if(i===3||i===1||i===-1){
      const xo=2.05+(3-i)*0.05;
      k.tube([[s*1.93,y,z],[s*xo,y,z],[s*xo,1.25,z],[s*2.36,1.56,z]],0.028,'steel');
    }
  }
}
// headers and their frames
for(const s of [-1,1]){
  k.cyl(0.17,2.5,'darkSteel',s*2.4,1.62,0,'z');
  for(const z of [-1.25,1.25]) k.cyl(0.22,0.08,'steel',s*2.4,1.62,z,'z');
  for(const z of [-1.08,1.08]) k.box(0.13,3.2,0.13,'blue',s*2.4,-0.12,z);
}
// deck, posts, guide tubes, drives and adjuster rods
k.box(3.4,0.12,0.95,'darkSteel',0,2.16,0);
for(const x of [-1.55,1.55]) for(const z of [-0.35,0.35]) k.box(0.1,0.82,0.1,'blue',x,1.7,z);
const rods=[];
for(const x of [-1.05,-0.35,0.35,1.05]) for(const z of [-0.135,0.135]){
  k.pipe(0.075,0.06,0.86,'glass',x,1.67,z,'y');
  k.cyl(0.095,0.05,'steel',x,1.27,z,'y');
  k.cyl(0.1,0.28,'grey',x,2.36,z,'y');
  k.cyl(0.07,0.07,'black',x,2.53,z,'y');
  const rod=k.cyl(0.04,1.2,'copper',x,0,z,'y');
  const cable=k.cyl(0.012,1,'darkSteel',x,1.35,z,'y');
  rods.push([rod,cable]);
}
k.box(6.2,0.2,2.8,'concrete',0,-1.8,0);
// xenon markers on the visible channels
const nd=130, xe=k.dots(nd,0.034,'glow:#a45cff');
const place=[];
for(let i=0;i<nd;i++){
  const c=front[(i*7)%front.length];
  const x=-1.3+2.6*((i*0.618034)%1);
  place.push([x,c[0]+0.05,c[1]+0.065]);
}
k.label('Fuel channels',-0.9,0.27,0.88);
k.label('Calandria vessel',0.5,-0.96,0.8);
k.label('Adjuster rods',-1.05,1.7,0.2);
k.label('Feeder pipes',2.17,1.0,0.54);
const xl=k.label('',0.7,0.3,0.88);
return (t,v,o)=>{
  const need=Math.max(0,Math.min(1,o.extra/v.R));
  const lift=1.45*need*(0.5-0.5*Math.cos(t*0.7));
  rods.forEach(r=>{
    r[0].position.y=lift;
    const len=Math.max(0.03,2.1-(0.6+lift));
    r[1].scale.set(1,len,1); r[1].position.y=2.1-len/2;
  });
  const n=Math.round(nd*Math.max(0,Math.min(1,o.X/137)));
  xe.forEach((d,i)=>{
    const c=place[i]; d.visible=i<n;
    d.position.set(c[0]+0.02*Math.sin(t*1.5+i),c[1]+0.008*Math.sin(t*2+i*3),c[2]);
  });
  xl.write('Xenon now '+fmt(o.X,0)+' mk');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
text('Side view, cut open',30,38,C.ink,20);
// vessel
box(82,175,256,180,'none','#dcebf4');
hatch(82,165,256,10); hatch(82,355,256,10);
line(82,165,338,165,C.ink,1.5); line(82,175,338,175,C.ink,1.5);
line(82,355,338,355,C.ink,1.5); line(82,365,338,365,C.ink,1.5);
for(let i=0;i<5;i++) metal(40,189+i*35,340,12,false,3);
metal(60,160,22,210,true,2); metal(338,160,22,210,true,2);
// adjuster rods, drawn out as far as the extra xenon needs
const need=Math.max(0,Math.min(1,o.extra/v.R));
const top=210-155*need;
for(const x of [120,180,240,300]){
  line(x,52,x,top,C.dim,2);
  box(x-6,top,12,110,C.ink,C.copper,2);
}
line(309,112,332,112,C.dim,1.5);
text('Adjuster rods',337,117,C.ink,16);
line(48,343,48,378,C.dim,1.5);
text('Fuel channels',40,397,C.ink,16);
// reactivity bars on one scale
const base=330, H0=230, sc=H0/110;
const hx=Math.max(0,Math.min(H0,o.extra*sc)), hr=Math.max(0,Math.min(H0,v.R*sc));
box(463,base-H0,44,H0,'none','#e4e6e8',3);
box(558,base-H0,44,H0,'none','#e4e6e8',3);
if(hx>0.5) box(463,base-hx,44,hx,'none',C.c,3);
box(558,base-hr,44,hr,'none',C.d,3);
line(452,base,613,base,C.ink,2);
text(fmt(o.extra,1)+' mk',485,88,C.c,17,'center');
text(fmt(v.R,0)+' mk',580,88,C.d,17,'center');
text('Extra xenon',485,353,C.ink,16,'center');
text('Reserve',580,353,C.ink,16,'center');
const ok=o.margin>0;
text((ok?'Spare ':'Short by ')+fmt(Math.abs(o.margin),1)+' mk',532,393,ok?C.d:C.c,19,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const lamI=Math.log(2)/6.585, lamX=Math.log(2)/9.169, d=lamX-lamI;
const b=14*lamX*v.p/100, X0=30*b/(b+lamX), I0=0.955*30*b/lamI;
const T=Math.min(60,(t*4)%64);
const I=I0*Math.exp(-lamI*T);
const X=X0*Math.exp(-lamX*T)+I0*lamI/d*(Math.exp(-lamI*T)-Math.exp(-lamX*T));
const purple='#8a5cc7';
text(fmt(T,0)+' h after shutdown',320,42,C.ink,20,'center');
// iodine tank: 200 wide, 0.36 px per mk
const hi=Math.min(108,I*0.36);
box(40,185-hi,200,hi,'none',C.a);
path([[40,75],[40,185],[240,185],[240,75]],C.ink,3);
text('Iodine-135: '+fmt(I,0)+' mk',140,209,C.ink,17,'center');
// xenon tank: 100 wide, 0.72 px per mk
const hx=Math.min(116,X*0.72), ys=335-hx;
// stream from iodine to xenon
const wi=Math.max(1.5,lamI*I*0.33);
path([[241,178],[410,178],[410,ys]],C.a,wi);
const L1=169, L2=Math.max(1,ys-178), L=L1+L2;
for(let i=0;i<8;i++){
  const s=((t*70+i*L/8)%L);
  const x=s<L1?241+s:410, y=s<L1?178:178+s-L1;
  circle(x,y,Math.min(2.5,wi*0.4),'none','#ffffff');
}
box(360,ys,100,hx,'none',purple);
path([[360,215],[360,335],[460,335],[460,215]],C.ink,3);
text('Xenon-135: '+fmt(X,0)+' mk',410,361,C.ink,17,'center');
// xenon decay stream, same width scale
const wx=Math.max(1.5,lamX*X*0.33);
path([[461,328],[540,328],[540,385]],purple,wx);
for(let i=0;i<5;i++){
  const s=((t*45+i*27)%136);
  const x=s<79?461+s:540, y=s<79?328:328+s-79;
  circle(x,y,2.5,'none',purple);
}
text('Decay',553,366,purple,16);
// closed burning outlet
line(461,245,482,245,C.dim,2); line(506,245,522,245,C.dim,2);
path([[482,236],[482,254],[506,236],[506,254],[482,236]],C.ink,2);
text('Burning: off',528,250,C.dim,16);
// start level and restart limit
const y0=335-X0*0.72, yl=335-(X0+v.R)*0.72;
line(350,y0,470,y0,C.b,2);
text('Start level',344,y0+5,C.b,16,'right');
line(350,yl,470,yl,C.c,2);
text('Restart limit',477,yl+2,C.c,16);
const can=X<X0+v.R;
text(can?'Restart possible':'Restart blocked',40,275,can?C.d:C.c,20);
// time bar, 0 to 60 hours
box(40,384,400,8,'none','#e4e6e8',4);
box(40,384,Math.max(4,400*T/60),8,'none',C.b,4);
};
