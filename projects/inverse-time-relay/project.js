window.PROJECT={
 "title": "Overcurrent relay: more current, faster trip",
 "summary": "An overcurrent relay watches the current in a power line and opens a breaker when the current is too high. This page shows how fault current, current transformer, pickup and time dial set the time before it trips.",
 "hero": {
  "title": "The machine",
  "text": "The bus bar on the left carries the line current through the current transformer, which makes a small copy of it. That copy feeds a coil on a steel core. The disc edge sits in the gap of this core, and the disc turns until two contacts touch. The front cover of the relay is left off so the parts are visible."
 },
 "drawing": {
  "title": "How it is connected",
  "text": "The ring is the current transformer and the circle marked 51 is the relay. When the relay has timed out, it sends a trip signal along the dashed line to breaker 52."
 },
 "motion": {
  "title": "The disc closes the contact",
  "text": "The dashed outline is where the arm starts. It turns with the disc until it meets the fixed contact. A higher time dial gives a wider gap, and a higher current turns the disc faster. Long times are played faster than real time, and very short ones slower."
 },
 "graph": {
  "title": "The inverse-time curve",
  "text": "The curve is steep at low fault current, so a small change in current changes the time a lot. At high current it flattens towards a shortest time set by the time dial."
 },
 "inputs": [
  {
   "key": "If",
   "label": "Fault current in the line",
   "unit": "A",
   "min": 1500,
   "max": 6000,
   "step": 50,
   "value": 3200
  },
  {
   "key": "CT",
   "label": "CT primary rating",
   "unit": "A",
   "min": 400,
   "max": 800,
   "step": 100,
   "value": 600
  },
  {
   "key": "Is",
   "label": "Pickup current at the relay",
   "unit": "A",
   "min": 4,
   "max": 6,
   "step": 0.5,
   "value": 5
  },
  {
   "key": "k",
   "label": "Time dial",
   "unit": "",
   "min": 0.5,
   "max": 5,
   "step": 0.1,
   "value": 1.5
  }
 ],
 "outputs": [
  {
   "key": "CTR",
   "label": "CT ratio",
   "unit": "",
   "digits": 0
  },
  {
   "key": "Ir",
   "label": "Current in the relay",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "M",
   "label": "Multiple of pickup",
   "unit": "",
   "digits": 2
  },
  {
   "key": "top",
   "label": "Operating time",
   "unit": "s",
   "digits": 2
  }
 ],
 "assumptions": "The relay follows the IEEE very inverse curve, with α = 2, β = 19.61 s and L = 0.491 s. The CT secondary is rated 5 A and the CT is ideal. The fault current stays constant until the relay trips.",
 "steps": [
  {
   "title": "CT ratio",
   "text": "The ratio tells how much smaller the relay current is than the line current.",
   "tex": "CTR=\\frac{I_{CT}}{5}",
   "key": "CTR"
  },
  {
   "title": "Relay current",
   "text": "Divide the fault current by the CT ratio.",
   "tex": "I_r=\\frac{I_f}{CTR}",
   "key": "Ir"
  },
  {
   "title": "Multiple of pickup",
   "text": "Compare the relay current with the current at which the relay starts to act.",
   "tex": "M=\\frac{I_r}{I_s}",
   "key": "M"
  },
  {
   "title": "Operating time",
   "text": "The curve gives a time for this multiple, and the time dial scales it.",
   "tex": "t=k\\left[\\frac{\\beta}{M^{\\alpha}-1}+L\\right]",
   "key": "top"
  }
 ],
 "plot": {
  "x": "If",
  "y": "top"
 },
 "cases": [
  {
   "name": "Large fault",
   "set": {
    "If": 6000,
    "CT": 600,
    "Is": 5,
    "k": 1.5
   },
   "text": "The current is 10 times pickup, so the relay trips in about 1 second."
  },
  {
   "name": "Small fault",
   "set": {
    "If": 1500,
    "CT": 600,
    "Is": 5,
    "k": 1.5
   },
   "text": "The current is only 2.5 times pickup, so the relay takes more than 6 seconds."
  },
  {
   "name": "Higher time dial",
   "set": {
    "If": 3200,
    "CT": 600,
    "Is": 5,
    "k": 4
   },
   "text": "The current is 5.3 times pickup, but the longer disc path gives a trip time of almost 5 seconds."
  }
 ],
 "verdict": [
  {
   "when": [
    "M",
    "<",
    2
   ],
   "text": "The current is close to pickup, so the trip is slow and small errors change the time a lot.",
   "tone": "bad"
  },
  {
   "when": [
    "top",
    ">",
    3
   ],
   "text": "The relay will trip, but the line carries fault current for a long time.",
   "tone": "bad"
  },
  {
   "text": "The current is well above pickup and the relay trips within 3 seconds.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Dividing the line current by the pickup without using the CT ratio first. Both currents must be on the secondary side.",
  "Leaving the constant L outside the bracket. The time dial multiplies L as well.",
  "Forgetting to subtract 1 from the current term. Without it, the formula wrongly gives a trip time at pickup."
 ],
 "limits": "CT saturation, disc overtravel and the breaker's own opening time are left out. The formula only works above pickup, because below pickup the relay does not trip. A real setting must also be coordinated with the other relays and fuses on the line."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const alpha=2, beta=19.61, L=0.491;
const CTR=v.CT/5;
const Ir=v.If/CTR;
const M=Ir/v.Is;
const top=v.k*(beta/(Math.pow(M,alpha)-1)+L);
return {CTR,Ir,M,top};
};

window.PROJECT.model=function(k,v,o){
k.view(0.42,0.36,1);
k.box(5.35,0.16,2.7,'wood',-0.28,-1.64,0);
const ct=k.group(-2,-0.55,0);
ct.rotation.y=-0.6;
k.pipe(0.7,0.42,0.5,'darkSteel',0,0,0,'z',ct);
for(let i=0;i<28;i++){
  const a=i*2*Math.PI/28, c=Math.cos(a), s=Math.sin(a);
  const pt=(r,z)=>[r*c,r*s,z];
  k.tube([pt(0.39,-0.28),pt(0.39,0.28),pt(0.73,0.28),pt(0.73,-0.28),pt(0.39,-0.28)],0.026,'copper',ct);
}
k.box(0.8,0.3,0.46,'grey',0,-0.86,0,ct);
k.box(0.34,0.15,2.3,'copper',0,0,0,ct);
for(const s of [-1,1]){
  k.cyl(0.11,0.935,'white',0,-0.54,s*0.95,'y',ct);
  for(let i=0;i<4;i++) k.cyl(0.19,0.07,'white',0,-0.88+i*0.2,s*0.95,'y',ct);
  k.box(0.42,0.04,0.34,'steel',0,0.09,s*0.95,ct);
  for(const d of [-0.09,0.09]) k.cyl(0.05,0.08,'darkSteel',0,0.14,s*0.95+d,'y',ct);
}
k.box(2.95,3,0.12,'black',0.78,0,-1.25);
k.box(3,0.1,2.3,'darkSteel',0.78,-1.51,-0.05);
for(const x of [-0.55,2.1]){
  for(const y of [-1.25,1.35]) k.cyl(0.06,0.08,'steel',x,y,-1.16,'z');
  k.cyl(0.07,0.08,'steel',x,-1.43,0.95,'y');
}
for(let i=0;i<8;i++){
  const z=-0.21+i*0.06;
  k.box(0.26,2.1,0.045,'steel',-0.6,-0.1,z);
  k.box(1,0.22,0.045,'steel',-0.23,0.85,z);
  k.box(1,0.22,0.045,'steel',-0.23,-1.05,z);
  k.box(0.3,0.88,0.045,'steel',0.12,0.3,z);
  k.box(0.3,0.58,0.045,'steel',0.12,-0.65,z);
}
k.box(0.8,0.34,0.5,'darkSteel',-0.23,-1.33,0);
k.coil(0.29,0.6,12,0.028,'copper',-0.6,0.4,0,'y');
const X=1.05, dy=-0.25, arm=0.67, ay=0.58, endA=-0.3;
const disc=k.group(X,dy,0);
k.cyl(1.1,0.06,'steel',0,0,0,'y',disc);
k.cyl(0.05,2.65,'darkSteel',0,0.225,0,'y',disc);
k.cyl(0.16,0.16,'brass',0,0.1,0,'y',disc);
for(let i=0;i<6;i++){const a=i*Math.PI/3+0.5; k.cyl(0.09,0.068,'black',0.45*Math.cos(a),0,0.45*Math.sin(a),'y',disc);}
k.box(0.16,0.066,0.06,'red',1,0,0,disc);
k.cyl(0.1,0.12,'brass',0,ay-dy,0,'y',disc);
k.box(arm,0.07,0.1,'brass',arm/2,ay-dy,0,disc);
k.sphere(0.085,'gold',arm,ay-dy,0,disc);
k.cyl(0.17,0.2,'brass',X,-1.36,0,'y');
k.box(0.24,0.1,1.3,'darkSteel',X,1.25,-0.55);
k.cyl(0.16,0.2,'brass',X,1.25,0,'y');
const brake=k.group(X,dy,0);
brake.rotation.y=0.7;
k.box(0.18,0.52,0.4,'red',1.27,0,0,brake);
for(const s of [-1,1]) k.box(0.42,0.17,0.4,'red',1.15,s*0.175,0,brake);
k.box(0.2,0.2,0.5,'darkSteel',2.04,dy,-1);
const sp=[];
for(let i=0;i<=90;i++){const a=7.5*Math.PI*i/90, r=0.07+0.29*i/90; sp.push([X+r*Math.cos(a),0.79,r*Math.sin(a)]);}
sp.push([X,0.79,-0.7]);
sp.push([X,0.79,-1.17]);
k.tube(sp,0.014,'copper');
k.cyl(0.06,0.1,'brass',X,0.79,-1.15,'z');
const dial=k.group(X,1.02,0);
k.cyl(0.42,0.08,'white',0,0,0,'y',dial);
for(let i=0;i<11;i++){const g=k.group(0,0,0,dial); g.rotation.y=i*0.44; k.box(0.12,0.02,0.025,'black',0.33,0.045,0,g);}
const fa=0.56, fx=X+arm*Math.cos(fa), fz=arm*Math.sin(fa);
k.sphere(0.085,'gold',fx,ay,fz);
k.tube([[fx,ay,fz],[1.8,ay,0.42],[1.95,ay,0.36],[1.95,ay,0],[1.95,ay,-0.6],[1.95,ay,-1.1]],0.04,'brass');
k.box(0.3,0.3,0.16,'white',1.95,ay,-1.12);
for(const s of [-1,1]) k.cyl(0.035,0.04,'steel',1.95+s*0.09,ay+0.09,-1.03,'z');
k.box(0.9,0.26,0.12,'white',0.15,1.2,-1.14);
for(let i=0;i<6;i++) k.cyl(0.045,0.06,'brass',-0.2+i*0.14,1.2,-1.06,'z');
k.cyl(0.16,0.12,'darkSteel',1.75,1.15,-1.14,'z');
k.sphere(0.11,'grey',1.75,1.15,-1.07);
const lamp=k.sphere(0.13,'glow:#ff3b30',1.75,1.15,-1.05);
k.box(0.5,0.24,0.34,'black',-1.05,-1.44,0.95);
for(const x of [-1.17,-0.93]) k.cyl(0.06,0.08,'brass',x,-1.29,0.95,'y');
const bez=(a,b,c,d)=>{const q=[];for(let i=0;i<=20;i++){const s=i/20,u=1-s;q.push([0,1,2].map(j=>u*u*u*a[j]+3*u*u*s*b[j]+3*u*s*s*c[j]+s*s*s*d[j]));}return q;};
const wires=[
 bez([-1.575,-0.81,0.64],[-1.3,-0.7,0.95],[-1.17,-0.8,1.05],[-1.17,-1.26,0.95]),
 bez([-1.17,-1.26,0.95],[-1.2,-0.3,1],[-0.95,0.42,0.7],[-0.65,0.48,0.3]),
 bez([-1.72,-1.09,0.54],[-1.4,-1,1],[-0.95,-0.75,1.1],[-0.93,-1.26,0.95]),
 bez([-0.93,-1.26,0.95],[-0.85,-0.5,1],[-0.75,0.1,0.7],[-0.6,0.14,0.3])
];
wires.forEach((w,i)=>k.tube(w,0.032,i<2?'red':'blue'));
const dots=k.dots(24,0.05,'glow:#ffb020');
k.label('Current transformer',-2.41,0.11,0.07);
k.label('Current coil',-0.82,0.64,0.2);
k.label('Induction disc',1.8,-0.23,0.78);
k.label('Brake magnet',2.16,-0.2,-0.65);
const res=k.label('',1.8,0.62,0.42);
return (t,v,o)=>{
  const dur=Math.max(0.7,Math.min(6,o.top)), c=t%(dur+1.6), p=Math.min(1,c/dur), done=c>=dur;
  const travel=v.k/5*4.4;
  disc.rotation.y=endA+travel*(1-p);
  dial.rotation.y=travel;
  lamp.visible=done;
  dots.forEach((d,i)=>{
    const w=wires[i%4], n=Math.floor(i/4);
    const s=Math.max(0,Math.min(0.999,(n+0.5)/6+0.07*Math.sin(t*6)))*20;
    const j=Math.floor(s), f=s-j, a=w[j], b=w[j+1];
    d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);
    d.visible=!done;
  });
  res.write('Contacts close: '+fmt(o.top,2)+' s');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const y=130;
line(60,75,60,185,C.ink,7);
line(60,y,540,y,C.ink,3);
box(170,y-20,40,40,C.ink,C.paper,2);
arrow(228,y,302,y,C.c,4);
circle(340,y,17,C.ink,'none');
line(340,y+17,340,256,C.b,2.5);
circle(340,290,34,C.ink,C.paper);
ctx.save();
ctx.setLineDash([8,6]);
line(306,290,190,290,C.a,2.5);
line(190,290,190,172,C.a,2.5);
ctx.restore();
arrow(190,174,190,152,C.a,2.5);
path([[540,y],[528,166],[550,162],[540,204]],C.c,3.5);
line(522,206,558,206,C.ink,2.5);
line(529,213,551,213,C.ink,2.5);
line(535,220,545,220,C.ink,2.5);
text('Breaker 52',190,92,C.ink,18,'center');
text('CT '+fmt(v.CT,0)+':5',340,92,C.ink,18,'center');
text('Fault '+fmt(v.If,0)+' A',540,92,C.c,18,'center');
text('Relay sees '+fmt(o.Ir,1)+' A',356,208,C.b,17);
text('51',340,297,C.ink,22,'center');
text('Trip in '+fmt(o.top,2)+' s',174,236,C.a,18,'right');
text('Pickup '+fmt(v.Is,1)+' A, time dial '+fmt(v.k,1),340,354,C.ink,17,'center');
text('Current is '+fmt(o.M,2)+' times pickup',340,384,C.b,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=190, cy=215, R=120, Rd=136;
const dur=Math.max(0.7,Math.min(6,o.top)), c=t%(dur+1.6), p=Math.min(1,c/dur), done=c>=dur;
const travel=v.k/5*4.4, end=-Math.PI/2, start=end-travel, ang=end-travel*(1-p);
const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
circle(cx,cy,R,C.ink,C.steel);
for(let i=0;i<3;i++){const h=pt(66,ang+Math.PI/3+i*2*Math.PI/3); circle(h[0],h[1],13,C.ink,C.paper);}
ctx.save();
ctx.translate(cx,cy); ctx.rotate(start);
ctx.setLineDash([6,4]); ctx.lineWidth=2; ctx.strokeStyle=C.ink;
ctx.strokeRect(15,-5,86,10);
ctx.beginPath(); ctx.arc(108,0,7,0,2*Math.PI); ctx.stroke();
ctx.restore();
ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,Rd,start,end); ctx.lineWidth=2; ctx.strokeStyle=C.a; ctx.stroke(); ctx.restore();
for(const e of [[start,-1],[end,1]]){
  const a=e[0], q=a-e[1]*0.08, n=pt(Rd,a), b1=pt(Rd-5,q), b2=pt(Rd+5,q), x1=pt(124,a), x2=pt(146,a);
  path([n,b1,b2,n],C.a,1,C.a);
  line(x1[0],x1[1],x2[0],x2[1],C.a,1.5);
}
const lead=pt(Rd,end-0.2);
line(130,62,lead[0],lead[1],C.a,1.5);
text('Start gap set',22,48,C.a,17);
text('by time dial',22,69,C.a,17);
hatch(174,32,56,16);
line(174,48,230,48,C.ink,2.5);
box(196,48,11,70,C.ink,C.copper,0);
text('Fixed contact',240,47,C.ink,17);
const tip=pt(108,ang);
line(cx,cy,tip[0],tip[1],C.ink,8);
circle(tip[0],tip[1],7,C.ink,C.copper);
circle(cx,cy,15,C.ink,C.paper);
circle(cx,cy,4,C.ink,C.ink);
if(done) circle(196,107,14+3*Math.sin(t*12),C.c,'none');
text('Current: '+fmt(o.M,1)+' times pickup',370,105,C.b,18);
box(370,119,230,18,'none','#e3e5e8',4);
box(370,119,230*Math.max(0.02,Math.min(1,o.M/20)),18,'none',C.b,4);
text('Contact travel',370,185,C.a,18);
box(370,199,230,18,'none','#e3e5e8',4);
if(p>0.02) box(370,199,230*p,18,'none',C.a,4);
text('Time '+fmt(o.top*p,2)+' s of '+fmt(o.top,2)+' s',370,265,C.ink,18);
text(done?'Contacts closed: trip':'Disc is turning',370,305,done?C.c:C.dim,18);
};
