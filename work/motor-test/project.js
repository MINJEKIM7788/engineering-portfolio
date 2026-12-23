window.PROJECT={
 "title": "Motor load test: star and delta",
 "summary": "I loaded a small three-phase motor step by step in both connections and wrote down speed, voltage and current. The sliders move through those real readings.",
 "none": "not tested",
 "hero": {
  "title": "The test bench",
  "text": "The motor on the left turns a brake on the right. The brake sets the load torque. The motor is cut open to show the copper coils and the rotor."
 },
 "drawing": {
  "title": "Star or delta",
  "text": "The same three coils join at one middle point (star) or end to end in a loop (delta). In star each coil gets 58% of the line voltage, so the motor takes less current and makes less torque."
 },
 "motion": {
  "title": "Why the rotor falls behind",
  "text": "The magnetic field turns at 1,800 rpm. The rotor must turn a little slower, or no current would flow in it. That difference is the slip, and it grows with the load. The motion is slowed down."
 },
 "graph": {
  "title": "Current against load",
  "text": "The line joins my readings. In star the line stops at 0.9 Nm, because that is the last load I tested."
 },
 "inputs": [
  {
   "key": "con",
   "label": "Connection",
   "unit": "",
   "min": 0,
   "max": 1,
   "step": 1,
   "value": 1,
   "names": [
    "Star",
    "Delta"
   ]
  },
  {
   "key": "T",
   "label": "Load torque",
   "unit": "Nm",
   "min": 0,
   "max": 2.5,
   "step": 0.05,
   "value": 1
  }
 ],
 "outputs": [
  {
   "key": "n",
   "label": "Speed",
   "unit": "rpm",
   "digits": 0
  },
  {
   "key": "slip",
   "label": "Slip",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "I",
   "label": "Current",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "P",
   "label": "Shaft power",
   "unit": "W",
   "digits": 0
  },
  {
   "key": "left",
   "label": "Torque left before the last test point",
   "unit": "Nm",
   "digits": 2
  }
 ],
 "assumptions": "Speed and current come from my handwritten readings. Between two readings the page draws a straight line. The magnetic field turns at 1,800 rpm, which is the speed of a four-pole motor at 60 Hz.",
 "steps": [
  {
   "title": "Speed",
   "text": "Read the two nearest test points and go straight between them.",
   "tex": "n=n_1+(n_2-n_1)\\frac{T-T_1}{T_2-T_1}",
   "key": "n"
  },
  {
   "title": "Slip",
   "text": "Compare the rotor speed with the field speed.",
   "tex": "s=\\frac{1800-n}{1800}\\times 100",
   "key": "slip"
  },
  {
   "title": "Shaft power",
   "text": "Torque times the turning speed in radians per second.",
   "tex": "P=T\\cdot\\frac{2\\pi n}{60}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "T",
  "y": "I"
 },
 "limits": "These are single readings, not averages. The first star speed was corrected by hand on the sheet and is read as 1,763 rpm.",
 "cases": [
  {
   "name": "Star, last load",
   "set": {
    "con": 0,
    "T": 0.9
   },
   "text": "Star at 0.9 Nm."
  },
  {
   "name": "Delta, same load",
   "set": {
    "con": 1,
    "T": 0.9
   },
   "text": "Delta at the same 0.9 Nm."
  },
  {
   "name": "Delta, last load",
   "set": {
    "con": 1,
    "T": 2.5
   },
   "text": "The heaviest load I tested."
  }
 ],
 "verdict": [
  {
   "when": [
    "left",
    "<",
    0
   ],
   "text": "I did not test star at this load. In star the motor makes only about a third of the torque.",
   "tone": "bad"
  },
  {
   "when": [
    "slip",
    ">",
    10
   ],
   "text": "The motor is working hard: speed drops and current climbs quickly.",
   "tone": "bad"
  },
  {
   "text": "The motor carries this load easily.",
   "tone": "ok"
  }
 ],
 "real": [
  "Large motors often start in star and then switch to delta. Starting current and torque are both about one third in star.",
  "This only works when the machine starts with a light load."
 ],
 "mistakes": [
  "Expecting 58% of the torque in star. Torque follows the square of the voltage, so it is about one third.",
  "Thinking a motor at 1,800 rpm field speed turns at 1,800 rpm."
 ],
 "sources": [
  [
   "IIT Guwahati, star-delta starting",
   "https://iitg.ac.in/cseweb/vlab/virtual-electrical-machine/Star%20Delta%20Starting(theory).html",
   "the one third rule for current and torque"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not tested';

window.PROJECT.compute=function(v){
const S={T:[0,.1,.3,.5,.7,.9],n:[1763,1748,1713,1669,1609,1504],I:[.26,.30,.39,.51,.67,.90]},D={T:[0,.5,1,1.5,2,2.5],n:[1793,1764,1734,1700,1652,1584],I:[.72,.82,1.03,1.28,1.66,2.16]};
const q=v.con?D:S,last=q.T[5];
const at=a=>{if(v.T>last+1e-9)return NaN;let i=0;while(i<4&&v.T>q.T[i+1])i++;return a[i]+(a[i+1]-a[i])*(v.T-q.T[i])/(q.T[i+1]-q.T[i])};
const n=at(q.n);
return {n,slip:(1800-n)/18,I:at(q.I),P:v.T*2*Math.PI*n/60,left:last-v.T};
};

window.PROJECT.model=function(k,v,o){
k.view(-.45,.42,1);
k.box(7.4,.22,2.5,'darkSteel',0,-.11,0);for(const x of [-3.45,3.45])for(const z of [-1.05,1.05])k.cyl(.09,.1,'steel',x,.05,z,'y');
const mx=-1.75,y=1.15;
// stator: a ring cut open towards the viewer
const st=[];for(let i=0;i<=44;i++){const a=1.7+i/44*(2*Math.PI-1.5);st.push([Math.sin(a)*.95,Math.cos(a)*.95])}for(let i=44;i>=0;i--){const a=1.7+i/44*(2*Math.PI-1.5);st.push([Math.sin(a)*.68,Math.cos(a)*.68])}
const core=k.group(mx,y,0);core.rotation.y=-Math.PI/2;core.rotation.order='YXZ';k.plate(st,1.7,'steel',0,0,0,core);
const sh=st.slice(0,45).map((p,i)=>{const r=1.06;const a=1.7+i/44*(2*Math.PI-1.5);return [Math.sin(a)*r,Math.cos(a)*r]}).concat(st.slice(0,45).reverse().map(p=>[p[0]*1.005,p[1]*1.005]));
k.plate(sh,2.3,'blue',0,0,0,core);
for(let i=1;i<17;i++){const a=1.7+i/17*(2*Math.PI-1.5),g=k.group(0,0,0,core);g.rotation.z=-a;k.box(.035,.13,2.25,'blue',0,1.11,0,g)}
for(let i=0;i<14;i++){const a=1.83+i/13*(2*Math.PI-1.76),g=k.group(0,0,0,core);g.rotation.z=-a;const m=['red','orange','copper'][Math.floor(i/2)%3];k.box(.12,.12,2.0,m,0,.71,0,g);for(const z of [-1,1])k.sphere(.085,m,0,.72,z,g)}
const rot=k.group(mx,y,0);k.cyl(.6,1.65,'darkSteel',0,0,0,'x',rot);for(let i=0;i<18;i++){const a=i/18*2*Math.PI;k.cyl(.04,1.72,'brass',0,.585*Math.cos(a),.585*Math.sin(a),'x',rot)}for(const x of [-.86,.86])k.pipe(.61,.4,.08,'brass',x,0,0,'x',rot);
k.cyl(.13,3.0,'steel',.35,0,0,'x',rot);
k.pipe(1.05,.2,.1,'blue',mx-1.2,y,0,'x');k.box(1.9,.3,1.3,'blue',mx,.13,0);
k.box(.75,.42,.6,'grey',mx,y+1.25,-.15);k.box(.78,.05,.63,'darkSteel',mx,y+1.48,-.15);
const cp=k.group(.25,y,0);for(const x of [-.17,.17]){k.cyl(.33,.24,'steel',x,0,0,'x',cp);for(let i=0;i<6;i++){const a=i/6*2*Math.PI;k.cyl(.045,.27,'black',x,.23*Math.cos(a),.23*Math.sin(a),'x',cp)}}k.cyl(.3,.09,'orange',0,0,0,'x',cp);k.box(.5,.05,.08,'yellow',0,.34,0,cp);
k.box(2.1,1.75,1.7,'black',1.95,1.02,0);for(let i=0;i<7;i++)k.box(2.0,.03,.03,'grey',1.95,.4+i*.12,.86);
k.cyl(.17,.9,'steel',.85,y,0,'x');k.pipe(.36,.18,.14,'steel',.86,y,0,'x');
k.box(1.0,.42,.03,'white',1.95,1.5,.86);k.box(.86,.3,.02,'glow:#7fe0b0',1.95,1.5,.88);for(const x of [1.3,2.6])k.cyl(.07,.06,'red',x,1.5,.87,'z');
['red','orange','copper'].forEach((m,i)=>k.tube([[mx-.2+i*.2,y+1.25,-.45],[mx-.2+i*.2,2.0,-1.1],[.3+i*.15,1.6,-1.15],[1.6+i*.15,1.9,-.85]],.04,m));
k.label('Copper coils',mx-.55,y+.66,.35);k.label('Rotor',mx+.3,y+.1,.6);k.label('Connection box',mx,y+1.35,.15);k.label('Coupling',.25,y+.2,.3);
const lt=k.label('Brake',2.3,1.5,.88);
return (t,v,o)=>{const a=-t*2.4*(Number.isFinite(o.n)?o.n/1800:0);rot.rotation.x=a;cp.rotation.x=a;lt.write('Brake '+fmt(v.T,2)+' Nm')};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=250,cy=205,col=[C.c,C.a,C.b],I=Number.isFinite(o.I)?o.I:0;
const P=[-90,150,30].map(a=>[cx+150*Math.cos(a*Math.PI/180),cy+20+150*Math.sin(a*Math.PI/180)]);
const coil=(a,b,c)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],p=[a];for(let i=0;i<=60;i++){const s=L*.2+L*.6*i/60,h=11*Math.sin(i/60*Math.PI*10);p.push([a[0]+u[0]*s+n[0]*h,a[1]+u[1]*s+n[1]*h])}p.push(b);path(p,c,4);
 for(let i=0;i<3;i++){const s=((t*.12*(1+I)+i/3)%1);circle(a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,5,'#fff',c)}};
if(v.con){coil(P[0],P[2],col[0]);coil(P[2],P[1],col[1]);coil(P[1],P[0],col[2])}else{const m=[cx,cy+20];P.forEach((p,i)=>coil(p,m,col[i]));circle(m[0],m[1],7,C.ink,C.ink)}
P.forEach((p,i)=>{circle(p[0],p[1],9,C.ink,C.paper);text(['L1','L2','L3'][i],p[0]+(i==1?-18:18),p[1]+(i?28:4),C.ink,18,i==1?'right':'left')});
text(v.con?'Delta':'Star',40,50,C.ink,26);
text(v.con?'Each coil gets':'Each coil gets',455,120,C.dim,17);text(v.con?'100% of line voltage':'58% of line voltage',455,146,C.ink,17);
text('Current',455,210,C.dim,17);text(fmt(o.I,2)+(Number.isFinite(o.I)?' A':''),455,238,C.c,24);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const s=Number.isFinite(o.slip)?o.slip/100:1,cx=190,cy=205,a=t*1.5,b=a*(1-s);
circle(cx,cy,140,C.ink,C.steel);circle(cx,cy,108,C.ink,C.paper);circle(cx,cy,92,C.ink,'#e4e8eb');
for(let i=0;i<12;i++){const q=i*Math.PI/6;circle(cx+124*Math.cos(q),cy+124*Math.sin(q),9,C.ink,[C.c,C.a,C.b][i%3])}
for(let i=0;i<14;i++){const q=b+i*2*Math.PI/14;circle(cx+80*Math.cos(q),cy+80*Math.sin(q),6,C.ink,C.copper)}
arrow(cx,cy,cx+104*Math.cos(a),cy+104*Math.sin(a),C.b,6);arrow(cx,cy,cx+72*Math.cos(b),cy+72*Math.sin(b),C.a,6);circle(cx,cy,9,C.ink,C.ink);
text('Magnetic field',385,95,C.b,18);text('1,800 rpm',385,121,C.ink,20);text('Rotor',385,185,C.a,18);text(fmt(o.n,0)+(Number.isFinite(o.n)?' rpm':''),385,211,C.ink,20);text('Slip',385,275,C.dim,18);
box(385,290,210,18,'none',C.grid,4);if(Number.isFinite(o.slip))box(385,290,Math.max(3,210*Math.min(1,o.slip/20)),18,'none',C.c,4);text(fmt(o.slip,1)+(Number.isFinite(o.slip)?' %':''),385,334,C.ink,20);
};
