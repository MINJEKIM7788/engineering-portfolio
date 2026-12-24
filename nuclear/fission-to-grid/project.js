window.PROJECT={
 "title": "Nuclear power unit: from fission to the grid",
 "summary": "Splitting uranium makes heat, heat makes steam, and steam turns a generator. This page shows how much uranium fuel is used, how much power reaches the grid and how much heat goes to the lake.",
 "hero": {
  "title": "The power unit",
  "text": "Hot heavy water (red) heats the steam generator and returns to the reactor (blue). Steam (orange) drives the turbine and generator, and the transformer in front sends the power out. The condenser under the turbine turns the used steam into water, which flows back (green)."
 },
 "drawing": {
  "title": "Three separate water loops",
  "text": "Heavy water (red when hot, blue when cooler) stays in the reactor loop. It boils ordinary water into steam (orange), which returns from the condenser as water (green). Lake water (light blue) only takes heat away through tube walls."
 },
 "motion": {
  "title": "Where the heat goes",
  "text": "The width of each band shows its power. About one third of the heat becomes electricity, and the plant uses a small part of that itself. The rest leaves as warm water."
 },
 "graph": {
  "title": "Better efficiency, less warm water",
  "text": "The line falls as efficiency rises. Each extra percentage point moves one percent of the reactor heat from the lake to the generator."
 },
 "inputs": [
  {
   "key": "Q",
   "label": "Reactor heat",
   "unit": "MW",
   "min": 500,
   "max": 3000,
   "step": 1,
   "value": 2776
  },
  {
   "key": "eta",
   "label": "Gross efficiency",
   "unit": "%",
   "min": 28,
   "max": 37,
   "step": 0.1,
   "value": 33.6
  },
  {
   "key": "Ps",
   "label": "Power used by the plant",
   "unit": "MW",
   "min": 20,
   "max": 90,
   "step": 1,
   "value": 56
  },
  {
   "key": "B",
   "label": "Fuel burnup",
   "unit": "MWd/kg",
   "min": 7,
   "max": 8.5,
   "step": 0.1,
   "value": 7.8
  }
 ],
 "outputs": [
  {
   "key": "Pg",
   "label": "Gross electric power",
   "unit": "MW",
   "digits": 0
  },
  {
   "key": "Pn",
   "label": "Net power to the grid",
   "unit": "MW",
   "digits": 0
  },
  {
   "key": "F",
   "label": "Fissions per second",
   "unit": "× 10¹⁸ /s",
   "digits": 1
  },
  {
   "key": "U",
   "label": "Uranium fuel used per day",
   "unit": "kg/day",
   "digits": 0
  },
  {
   "key": "Qc",
   "label": "Heat to the lake",
   "unit": "MW",
   "digits": 0
  }
 ],
 "assumptions": "One fission gives about 200 MeV of useful heat, or 3.2e-11 J, so 1 watt needs about 3.1e10 fissions each second. The starting values follow public data for one large CANDU unit in Ontario: 2776 MW of heat, about 934 MW gross and about 878 MW net, or about 31.6 percent net. This reactor type uses natural uranium, heavy water and steam generators. Its average fuel burnup is about 7.2 to 8.3 MW-days of heat per kg of uranium. The unit runs at steady power for the whole day. Heat to the lake is reactor heat minus gross electric power.",
 "steps": [
  {
   "title": "Fissions per second",
   "text": "Divide the heat made each second by the heat from one fission. The result is in units of 10 to the power 18.",
   "tex": "F=\\frac{Q\\times 10^{6}}{3.2\\times 10^{-11}}\\times 10^{-18}",
   "key": "F"
  },
  {
   "title": "Fuel used per day",
   "text": "Burnup is the heat taken from each kilogram of uranium. Q in MW is also the heat in MW-days made in one day.",
   "tex": "U=\\frac{Q}{B}",
   "key": "U"
  },
  {
   "title": "Gross electric power",
   "text": "The generator output is the reactor heat multiplied by the gross efficiency.",
   "tex": "P_g=Q\\,\\frac{\\eta}{100}",
   "key": "Pg"
  },
  {
   "title": "Heat to the lake",
   "text": "Heat that does not become electricity leaves through the condenser.",
   "tex": "Q_c=Q-P_g",
   "key": "Qc"
  },
  {
   "title": "Net power to the grid",
   "text": "Pumps and other equipment in the plant use some of the power first.",
   "tex": "P_n=P_g-P_s",
   "key": "Pn"
  }
 ],
 "plot": {
  "x": "eta",
  "y": "Qc"
 },
 "cases": [
  {
   "name": "Large unit, full heat",
   "set": {
    "Q": 2776,
    "eta": 33.6,
    "Ps": 56,
    "B": 7.8
   },
   "text": "Most of the electricity reaches the grid, but about two thirds of the heat goes to the lake."
  },
  {
   "name": "Low reactor heat",
   "set": {
    "Q": 1000,
    "eta": 33.6,
    "Ps": 56,
    "B": 7.8
   },
   "text": "Fissions, fuel use and gross power all fall together, but the plant still needs its own 56 MW."
  },
  {
   "name": "Low efficiency",
   "set": {
    "Q": 2776,
    "eta": 28,
    "Ps": 56,
    "B": 7.8
   },
   "text": "The same fuel gives less electricity and more warm water."
  }
 ],
 "verdict": [
  {
   "when": [
    "Pn",
    "<",
    300
   ],
   "text": "Net power is low, so the power used by the plant itself matters more.",
   "tone": "bad"
  },
  {
   "when": [
    "eta",
    "<",
    31
   ],
   "text": "Less than 31 percent of the heat becomes electricity, so more heat goes to the lake.",
   "tone": "bad"
  },
  {
   "text": "About one third of the heat becomes electricity, which is normal for a water-cooled reactor.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Mixing up heat and electric power. A reactor with 2776 MW of heat does not send 2776 MW to the grid.",
  "Using electric power with the burnup. Burnup here counts heat, so the reactor heat must be used.",
  "Thinking that all the fuel used in a day has split. Only a small part of each kilogram splits before the fuel is taken out."
 ],
 "limits": "All heat that does not become electricity is counted as heat to the lake. Small losses to the air, generator losses and heat added by pumps are not shown separately. Real efficiency also changes with reactor power and lake temperature, but here it is set by hand."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const E=3.2e-11;
const F=v.Q*1e6/E/1e18;
const U=v.Q/v.B;
const Pg=v.Q*v.eta/100;
const Pn=Pg-v.Ps;
const Qc=v.Q-Pg;
return {Pg,Pn,F,U,Qc};
};

window.PROJECT.model=function(k,v,o){
k.view(0.2,0.4,1);
const smooth=(p,r)=>{
  const out=[p[0]];
  for(let i=1;i<p.length-1;i++){
    const a=p[i-1],b=p[i],c=p[i+1];
    const la=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]), lc=Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]);
    const fa=Math.min(r,la*0.45)/la, fc=Math.min(r,lc*0.45)/lc;
    for(let j=0;j<=4;j++){
      const u=j/4;
      out.push([0,1,2].map(n=>{const A=b[n]+(a[n]-b[n])*fa, D=b[n]+(c[n]-b[n])*fc; return (1-u)*(1-u)*A+2*u*(1-u)*b[n]+u*u*D;}));
    }
  }
  out.push(p[p.length-1]);
  return out;
};
const along=(p)=>{
  const L=[0];
  for(let i=1;i<p.length;i++) L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));
  return s=>{
    const d=s*L[L.length-1]; let i=p.length-1;
    for(let j=1;j<p.length-1;j++){ if(L[j]>=d){ i=j; break; } }
    const f=(d-L[i-1])/Math.max(1e-6,L[i]-L[i-1]);
    return [0,1,2].map(n=>p[i-1][n]+(p[i][n]-p[i-1][n])*f);
  };
};
const flange=(r,x,y,z,axis)=>k.cyl(r,0.07,'darkSteel',x,y,z,axis);
k.box(7.7,0.2,3.5,'grey',0,-1.9,0.6);

// Reactor vessel with fuel channels
const rx=-2.4, ry=-0.45, sp=0.21, lim=0.86;
k.cyl(1,1.4,'steel',rx,ry,0,'z');
for(const z of [-0.7,0.7]){
  k.pipe(1.06,0.94,0.1,'darkSteel',rx,ry,z,'z');
  k.cyl(0.95,0.05,'darkSteel',rx,ry,z*1.01,'z');
}
for(let i=0;i<20;i++){const a=i*Math.PI/10; k.cyl(0.024,0.05,'steel',rx+Math.cos(a),ry+Math.sin(a),0.765,'z');}
for(let i=-4;i<=4;i++) for(let j=-4;j<=4;j++){
  if(Math.hypot(i,j)*sp>lim) continue;
  k.cyl(0.052,1.8,'steel',rx+i*sp,ry+j*sp,0,'z');
  k.cyl(0.064,0.06,'brass',rx+i*sp,ry+j*sp,0.92,'z');
}
for(const z of [-0.4,0.4]) k.box(1.4,0.5,0.28,'concrete',rx,-1.55,z);

// Headers: hot outlet (red), cold inlet (blue), rear header (steel)
k.cyl(0.1,1.5,'red',rx,0.75,0.95,'x');
k.cyl(0.1,1.5,'blue',rx,1.05,0.95,'x');
k.cyl(0.1,1.5,'steel',rx,0.75,-0.95,'x');
for(const x of [rx-0.77,rx+0.77]){
  flange(0.15,x,0.75,0.95,'x'); flange(0.15,x,1.05,0.95,'x'); flange(0.13,x,0.75,-0.95,'x');
}
for(let i=-3;i<=3;i++){
  const top=Math.floor(Math.sqrt(lim*lim-(i*sp)*(i*sp))/sp);
  const x=rx+i*sp, y=ry+top*sp;
  if(i%2===0) k.tube(smooth([[x,y,0.9],[x,y,1.07],[x,0.58,1.07],[x,0.72,0.97]],0.08),0.028,'red');
  else k.tube(smooth([[x,y,0.9],[x,y,1.13],[x,0.88,1.13],[x,1.03,0.98]],0.08),0.028,'blue');
  k.tube(smooth([[x,y,-0.88],[x,y,-1.05],[x,0.58,-1.05],[x,0.72,-0.97]],0.08),0.025,'steel');
}

// Steam generator with visible U tubes
const sx=-0.6;
k.cyl(0.38,1.15,'glass',sx,-0.35,0,'y');
k.cone(0.38,0.52,0.3,'steel',sx,0.37,0,'y');
k.cyl(0.52,0.7,'steel',sx,0.85,0,'y');
k.sphere(0.52,'steel',sx,1.2,0).scale.set(1,0.55,1);
k.cyl(0.46,0.08,'darkSteel',sx,-0.92,0,'y');
k.cyl(0.42,0.55,'steel',sx,-1.2,0,'y');
k.cyl(0.46,0.07,'darkSteel',sx,-1.49,0,'y');
k.pipe(0.42,0.34,0.32,'concrete',sx,-1.65,0,'y');
for(const y of [0.22,0.52,1.2]) k.ring(y===0.22?0.39:0.525,0.028,'darkSteel',sx,y,0,'y');
for(const r of [0.08,0.16,0.24]) for(const z of [-0.12,0,0.12])
  k.tube([[sx-r,-0.9,z],[sx-r,-0.5,z],[sx-r,-0.12,z],[sx-r*0.7,-0.12+r*0.7,z],[sx,-0.12+r,z],[sx+r*0.7,-0.12+r*0.7,z],[sx+r,-0.12,z],[sx+r,-0.5,z],[sx+r,-0.9,z]],0.024,'copper');

// Heavy water loop: hot leg down to the steam generator, cold leg through the pump
const hot=smooth([[-1.62,0.75,0.95],[-1.22,0.75,0.95],[-1.22,-1.36,0.95],[-0.42,-1.36,0.95],[-0.42,-1.36,0.34]],0.16);
k.tube(hot,0.08,'red');
flange(0.14,-0.42,-1.36,0.43,'z');
k.tube(smooth([[-0.74,-1.02,0.34],[-0.74,-1.02,0.95],[-0.98,-1.02,0.95]],0.1),0.08,'blue');
flange(0.14,-0.74,-1.02,0.44,'z');
k.sphere(0.2,'darkSteel',-0.98,-1.02,0.95);
k.cyl(0.13,0.3,'steel',-0.98,-1.02,1.24,'z');
k.cyl(0.15,0.04,'darkSteel',-0.98,-1.02,1.4,'z');
const cold=smooth([[-0.98,-0.86,0.95],[-0.98,1.05,0.95],[-1.62,1.05,0.95]],0.16);
k.tube(cold,0.08,'blue');
flange(0.14,-0.98,-0.8,0.95,'y');

// Main steam pipe
const steam=smooth([[sx,1.42,0],[sx,1.95,0],[1.5,1.95,0],[1.5,0.34,0]],0.25);
k.tube(steam,0.11,'orange');
flange(0.18,sx,1.52,0,'y');
flange(0.18,1.5,0.5,0,'y');
k.sphere(0.17,'darkSteel',0.4,1.95,0);
for(const x of [0.22,0.58]) flange(0.16,x,1.95,0,'x');
k.cyl(0.03,0.3,'steel',0.4,2.15,0,'y');
k.ring(0.13,0.02,'red',0.4,2.29,0,'y');

// Turbine
const rotor=k.group(0,0,0);
k.cyl(0.07,2.75,'steel',1.575,0,0,'x',rotor);
for(let i=0;i<7;i++){
  const x=1.5+i*0.185, tip=0.36+i*0.05, hub=0.2+i*0.012, h=tip-hub;
  k.cyl(hub,0.1,'darkSteel',x,0,0,'x',rotor);
  for(let j=0;j<16;j++){
    const b=k.group(x,0,0,rotor); b.rotation.x=j*Math.PI/8+i*0.13;
    const m=k.box(0.08,h,0.03,'steel',0,hub+h/2,0,b); m.rotation.y=0.5;
  }
}
k.cone(0.4,0.78,1.35,'glass',2.075,0,0,'x');
for(const x of [1.75,2.1,2.45]){const r=0.4+0.2815*(x-1.4); k.pipe(r+0.025,r-0.01,0.04,'darkSteel',x,0,0,'x');}
k.pipe(0.46,0.1,0.07,'darkSteel',1.37,0,0,'x');
k.pipe(0.83,0.1,0.07,'darkSteel',2.78,0,0,'x');
for(let i=0;i<14;i++){const a=i*Math.PI/7; k.cyl(0.026,0.05,'steel',2.83,0.75*Math.cos(a),0.75*Math.sin(a),'x');}
k.cyl(0.2,0.16,'steel',2.88,0,0,'x');
k.box(1.2,0.4,1,'steel',2.08,-0.62,0);
k.box(0.12,1.6,0.4,'concrete',1.22,-1,0);
k.box(0.12,0.34,0.34,'darkSteel',1.22,-0.04,0);

// Condenser
k.box(1.2,0.72,1.08,'glass',2.08,-1.2,0);
for(let i=0;i<4;i++) for(let j=0;j<7;j++) k.cyl(0.03,1.24,'copper',2.08,-1.43+i*0.15,-0.42+j*0.14,'x');
for(const x of [1.41,2.75]) k.box(0.15,0.76,1.14,'darkSteel',x,-1.2,0);
for(const y of [-1.56,-0.84]) for(const z of [-0.54,0.54]) k.box(1.2,0.05,0.05,'darkSteel',2.08,y,z);
for(const x of [1.6,2.55]) for(const z of [-0.4,0.4]) k.box(0.14,0.22,0.14,'darkSteel',x,-1.69,z);

// Lake water in (lower) and out (upper)
const inP=[[3.55,-1.4,-0.2],[2.8,-1.4,-0.2]], outP=[[2.8,-0.98,-0.2],[3.55,-0.98,-0.2]];
k.tube(inP,0.1,'water'); k.tube(outP,0.1,'water');
for(const y of [-1.4,-0.98]) for(const x of [2.87,3.53]) flange(0.16,x,y,-0.2,'x');

// Return water to the steam generator
k.tube(smooth([[1.62,-1.4,0.5],[1.62,-1.4,0.8],[1.2,-1.4,0.8]],0.12),0.065,'green');
flange(0.12,1.62,-1.4,0.58,'z');
k.cyl(0.15,0.28,'darkSteel',1.2,-1.4,0.8,'z');
k.box(0.24,0.25,0.24,'concrete',1.2,-1.68,0.8);
const feed=smooth([[1.2,-1.3,0.8],[1.2,-0.7,0.8],[0.05,-0.7,0.8],[0.05,0.75,0.8],[0.05,0.75,0.15],[-0.14,0.75,0.15]],0.14);
k.tube(feed,0.065,'green');
flange(0.12,1.2,-1.2,0.8,'y');
flange(0.12,-0.07,0.75,0.15,'x');

// Generator
k.cyl(0.5,0.84,'blue',0.68,0,0,'x');
for(let i=0;i<6;i++) k.pipe(0.54,0.48,0.04,'blue',0.38+i*0.12,0,0,'x');
for(const x of [0.26,1.1]) k.cyl(0.56,0.08,'darkSteel',x,0,0,'x');
k.box(0.84,1.34,0.8,'concrete',0.68,-1.13,0);

// Transformer in front of the generator
k.box(0.86,0.1,0.8,'darkSteel',0.7,-1.75,1.6);
k.box(0.8,0.8,0.7,'steel',0.7,-1.3,1.6);
k.box(0.86,0.06,0.76,'darkSteel',0.7,-0.87,1.6);
for(let i=0;i<7;i++) for(const z of [1.18,2.02]) k.box(0.04,0.62,0.14,'darkSteel',0.4+i*0.1,-1.28,z);
for(const x of [0.45,0.68,0.91]){
  k.cyl(0.07,0.1,'white',x,-0.1,0.55,'z');
  k.cyl(0.05,0.22,'white',x,-0.74,1.38,'y');
  k.tube(smooth([[x,-0.1,0.46],[x,-0.1,1.38],[x,-0.64,1.38]],0.12),0.032,'copper');
  const hx=x+0.11;
  k.cyl(0.04,0.44,'white',hx,-0.63,1.78,'y');
  for(let i=0;i<5;i++) k.cyl(0.07,0.03,'white',hx,-0.78+i*0.08,1.78,'y');
  k.cyl(0.03,0.1,'brass',hx,-0.37,1.78,'y');
}

// Moving marks on the pipes
const hotDots=k.dots(16,0.04,'white'), hotAt=along(hot);
const coldDots=k.dots(11,0.04,'white'), coldAt=along(cold);
const steamDots=k.dots(18,0.05,'white'), steamAt=along(steam);
const feedDots=k.dots(16,0.035,'white'), feedAt=along(feed);
const inDots=k.dots(4,0.045,'white'), inAt=along(inP);
const outDots=k.dots(4,0.045,'white'), outAt=along(outP);
const run=(dots,at,s,r)=>dots.forEach((d,i)=>{const p=at((s+i/dots.length)%1); d.position.set(p[0]+0.18*r,p[1]+0.36*r,p[2]+0.91*r);});

k.label('Reactor',-3.44,-0.45,0.75);
k.label('Steam generator',-0.8,1.45,0.15);
k.label('Turbine',2.8,0.7,0.44);
k.label('Condenser',2.8,-1.45,0.57);
const grid=k.label('',1.1,-1.55,1.85);
return (t,v,o)=>{
  rotor.rotation.x=t*3;
  const f=0.1+0.25*v.Q/3000;
  run(hotDots,hotAt,t*f*0.7,0.07);
  run(coldDots,coldAt,t*f,0.07);
  run(steamDots,steamAt,t*f*1.2,0.095);
  run(feedDots,feedAt,t*f*0.6,0.055);
  run(inDots,inAt,t*f*2,0.085);
  run(outDots,outAt,t*f*2,0.085);
  grid.write('Transformer: '+fmt(o.Pn,0)+' MW');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
// Reactor vessel, side view
box(40,190,120,100,C.ink,'#ffffff',12);
for(let i=0;i<5;i++){line(48,206+i*17,152,206+i*17,C.steel,7); line(54,206+i*17,146,206+i*17,C.a,2.5);}
text('Reactor '+fmt(v.Q,0)+' MW',40,176,C.ink,16);

// Steam generator
box(215,120,70,180,C.ink,'#ffffff',22);
ctx.save(); ctx.globalAlpha=0.3; box(217,185,66,113,'none',C.water,18); ctx.restore();
text('Steam generator',205,140,C.ink,16,'right');

// Heavy water loop
const hot=[[160,215],[185,215],[185,325],[235,325],[235,215]], cold=[];
for(let i=0;i<=6;i++){const a=Math.PI-i*Math.PI/12; hot.push([250+15*Math.cos(a),215-15*Math.sin(a)]);}
for(let i=0;i<=6;i++){const a=Math.PI/2-i*Math.PI/12; cold.push([250+15*Math.cos(a),215-15*Math.sin(a)]);}
cold.push([265,350],[26,350],[26,240],[40,240]);
path(hot,C.c,4);
path(cold,C.b,4);
arrow(185,240,185,285,C.c,4);
arrow(215,350,165,350,C.b,4);
circle(110,350,14,C.ink,'#ffffff');
path([[118,340],[97,350],[118,360],[118,340]],C.ink,2);

// Steam to turbine
path([[250,120],[250,85],[370,85],[370,112]],C.a,4);
arrow(370,108,370,136,C.a,4);
path([[350,145],[430,110],[430,220],[350,185],[350,145]],C.ink,2.5,'#ffffff');
text('Turbine',385,98,C.ink,16);

// Generator and transformer symbols
line(430,165,480,165,C.ink,5);
circle(510,165,30,C.ink,'#ffffff');
text('G',510,172,C.ink,20,'center');
line(540,165,560,165,C.ink,2.5);
circle(572,165,12,C.ink,'none');
circle(587,165,12,C.ink,'none');
arrow(599,165,620,165,C.ink,2.5);
text('Gross '+fmt(o.Pg,0)+' MW',510,220,C.ink,16,'center');
text('Net '+fmt(o.Pn,0)+' MW',620,130,C.d,16,'right');

// Condenser
arrow(410,211,410,264,C.a,4);
box(355,265,110,60,C.ink,'#ffffff',6);
path([[618,310],[375,310],[375,283],[600,283]],C.water,4);
arrow(595,283,620,283,C.water,4);
arrow(560,310,520,310,C.water,4);
text('To lake '+fmt(o.Qc,0)+' MW',620,262,C.b,16,'right');
text('Condenser',425,350,C.ink,16);

// Return water
path([[410,325],[410,365],[310,365],[310,240],[298,240]],C.d,4);
arrow(304,240,285,240,C.d,4);
circle(360,365,13,C.ink,'#ffffff');
path([[367,356],[348,365],[367,374],[367,356]],C.ink,2);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const k1=0.06, x0=40, x1=600, y0=100;
const hn=Math.max(0,o.Pn)*k1, hg=o.Pg*k1, hq=v.Q*k1;
const ease=a=>{const c=Math.max(0,Math.min(1,a)); return c*c*(3-2*c);};
const lakeShift=x=>ease((x-230)/150)*(240-(y0+hg));
const ownShift=x=>ease((x-420)/60)*(195-(y0+hn));
const none=()=>0;
const band=(a,b,shift,from,col)=>{
  const p=[];
  for(let x=from;x<=x1;x+=10) p.push([x,y0+a+shift(x)]);
  const end=shift(x1), mid=y0+(a+b)/2+end;
  p.push([618,mid]);
  for(let x=x1;x>=from;x-=10) p.push([x,y0+b+shift(x)]);
  p.push(p[0]);
  ctx.save(); ctx.globalAlpha=0.4; path(p,'none',0,col); ctx.restore();
};
ctx.save(); ctx.globalAlpha=0.3; box(x0,y0,190,hq,'none',C.c,0); ctx.restore();
band(0,hn,none,230,C.d);
band(hn,hg,ownShift,230,C.a);
band(hg,hq,lakeShift,230,C.b);
box(28,y0-4,12,hq+8,C.ink,C.steel,3);

const n=130;
for(let i=0;i<n;i++){
  const f=(i*0.618034+0.31)%1, s=(t*0.14+i*0.7548777)%1;
  const x=x0+6+(x1-x0-6)*s, yy=f*hq;
  let shift=lakeShift, col=C.b;
  if(yy<hn){shift=none; col=C.d;}
  else if(yy<hg){shift=ownShift; col=C.a;}
  if(x<230) col=C.c;
  circle(x,y0+yy+shift(x),2.8,'none',col);
}
text('Reactor heat '+fmt(v.Q,0)+' MW',30,80,C.ink,18);
text('Grid '+fmt(o.Pn,0)+' MW',610,86,C.d,18,'right');
text('Plant use '+fmt(v.Ps,0)+' MW',610,188,C.ink,16,'right');
text('Lake '+fmt(o.Qc,0)+' MW',610,230,C.b,18,'right');
text(fmt(o.F,1)+' × 10¹⁸ fissions each second',30,398,C.ink,17);
};
