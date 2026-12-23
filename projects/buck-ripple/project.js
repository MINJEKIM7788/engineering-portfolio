window.PROJECT={
 "title": "Buck converter: ripple in the inductor current",
 "summary": "A buck converter lowers a DC voltage by switching it on and off very quickly. This page shows how the inductor smooths the current, and how much ripple is left.",
 "hero": {
  "title": "The converter board",
  "text": "Two transistors on the heat sink switch the input voltage, and the copper-wound ring is the inductor. The lamp in front of each transistor lights while that transistor is on, slowed down so the eye can follow it."
 },
 "drawing": {
  "title": "The circuit in both switch states",
  "text": "On the left, S1 is closed: current follows the orange path and the inductor voltage makes it rise. On the right, S2 is closed: current follows the blue path, the inductor voltage reverses and the current falls."
 },
 "motion": {
  "title": "Current rising and falling",
  "text": "The inductor current climbs while S1 is on and falls while S1 is off. The height from valley to peak is the ripple, and the average is the load current."
 },
 "graph": {
  "title": "Where the ripple is largest",
  "text": "With a fixed input voltage, the ripple is largest at a duty cycle of 50%. It gets smaller towards both ends of the curve."
 },
 "inputs": [
  {
   "key": "Vin",
   "label": "Input voltage",
   "unit": "V",
   "min": 12,
   "max": 60,
   "step": 1,
   "value": 36
  },
  {
   "key": "D",
   "label": "Duty cycle",
   "unit": "%",
   "min": 10,
   "max": 90,
   "step": 1,
   "value": 35
  },
  {
   "key": "L",
   "label": "Inductance",
   "unit": "µH",
   "min": 5,
   "max": 100,
   "step": 1,
   "value": 15
  },
  {
   "key": "fs",
   "label": "Switching frequency",
   "unit": "kHz",
   "min": 100,
   "max": 1000,
   "step": 10,
   "value": 300
  },
  {
   "key": "Io",
   "label": "Load current",
   "unit": "A",
   "min": 1,
   "max": 20,
   "step": 0.5,
   "value": 8
  }
 ],
 "outputs": [
  {
   "key": "Vout",
   "label": "Output voltage",
   "unit": "V",
   "digits": 1
  },
  {
   "key": "dI",
   "label": "Ripple current, peak to peak",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "Ipk",
   "label": "Peak inductor current",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "Imin",
   "label": "Valley inductor current",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "r",
   "label": "Ripple compared with load current",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "The switches, inductor and capacitors are ideal, and the converter is in steady state. The output voltage is treated as constant during one period. The duty cycle is entered in percent and used as a fraction in the formulas. The lower switch is a transistor, so the inductor current may go below zero at light load.",
 "steps": [
  {
   "title": "Output voltage",
   "text": "The output is the average of the switched input voltage.",
   "tex": "V_{out}=D\\,V_{in}",
   "key": "Vout"
  },
  {
   "title": "Ripple current",
   "text": "The current falls during the off time, at a rate set by the output voltage and the inductance.",
   "tex": "\\Delta I_L=\\frac{V_{out}(1-D)}{L\\,f_s}",
   "key": "dI"
  },
  {
   "title": "Peak current",
   "text": "Half of the ripple sits above the load current. The inductor must carry this peak without saturating.",
   "tex": "I_{peak}=I_{out}+\\frac{\\Delta I_L}{2}",
   "key": "Ipk"
  },
  {
   "title": "Valley current",
   "text": "The other half sits below the load current.",
   "tex": "I_{valley}=I_{out}-\\frac{\\Delta I_L}{2}",
   "key": "Imin"
  },
  {
   "title": "Ripple ratio",
   "text": "This compares the ripple with the load current. Many designs aim for about 20 to 40%.",
   "tex": "r=\\frac{\\Delta I_L}{I_{out}}\\times 100",
   "key": "r"
  }
 ],
 "plot": {
  "x": "D",
  "y": "dI"
 },
 "limits": "Voltage drops in the switches and the winding are left out, as are dead time and switching losses. A real inductor also loses inductance as its current rises, so the real ripple can be larger. A negative valley means current flows backwards for part of each period.",
 "cases": [
  {
   "name": "Small inductor",
   "set": {
    "L": 5
   },
   "text": "A small part saves space but lets the current swing."
  },
  {
   "name": "Fast switching",
   "set": {
    "fs": 1000
   },
   "text": "Less time in each cycle means less swing."
  },
  {
   "name": "Light load",
   "set": {
    "Io": 1
   },
   "text": "The ripple stays the same, but the load current is small."
  }
 ],
 "verdict": [
  {
   "when": [
    "Imin",
    "<",
    0
   ],
   "text": "The current goes below zero in every cycle, which wastes energy.",
   "tone": "bad"
  },
  {
   "when": [
    "r",
    ">",
    40
   ],
   "text": "Ripple is above the usual 20% to 40% range. Use a larger inductor or a higher frequency.",
   "tone": "bad"
  },
  {
   "when": [
    "r",
    "<",
    20
   ],
   "text": "Ripple is below the usual 20% to 40% range. A smaller inductor would also work.",
   "tone": "ok"
  },
  {
   "text": "Ripple is in the usual 20% to 40% range.",
   "tone": "ok"
  }
 ],
 "real": [
  "Texas Instruments suggests starting with a ripple of 20% to 40% of the output current.",
  "A higher frequency allows a smaller inductor, but every switching action loses a little energy."
 ],
 "mistakes": [
  "Choosing the inductor for the average current. It must carry the peak without saturating."
 ],
 "sources": [
  [
   "Texas Instruments, SLVA477",
   "https://www.ti.com/lit/pdf/SLVA477",
   "power stage design of a buck converter"
  ],
  [
   "Analog Devices",
   "https://www.analog.com/en/resources/technical-articles/selecting-the-right-inductor-current-ripple.html",
   "choosing the ripple"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const D=v.D/100;
const Vout=D*v.Vin;
const dI=Vout*(1-D)/(v.L*1e-6*v.fs*1e3);
const Ipk=v.Io+dI/2;
const Imin=v.Io-dI/2;
const r=dI/v.Io*100;
return {Vout,dI,Ipk,Imin,r};
};

window.PROJECT.model=function(k,v,o){
k.view(0.12,0.85,1.2);
k.box(7,0.12,3.3,'green',0,-0.06,0.05);
for(const x of [-3.25,3.25]) for(const z of [-1.35,1.5]){
  k.cyl(0.12,0.4,'brass',x,-0.32,z,'y');
  k.cyl(0.13,0.07,'steel',x,0.035,z,'y');
}
// copper areas: input, switch node, output
k.box(1.6,0.02,0.5,'copper',-2.2,0.01,-0.45);
k.box(0.5,0.02,0.9,'copper',-2.75,0.01,-0.1);
k.box(2.2,0.02,0.75,'copper',-0.15,0.01,-0.5);
k.box(0.5,0.02,1.6,'copper',0.7,0.01,0.45);
k.box(1.45,0.02,0.4,'copper',2.15,0.01,1.15);
k.box(0.45,0.02,1,'copper',2.56,0.01,0.65);
// terminal blocks and cables
const term=(x,z,m)=>{
  const s=x<0?-1:1;
  k.box(0.5,0.46,0.6,'blue',x,0.23,z);
  k.cyl(0.14,0.05,'steel',x,0.47,z,'y');
  k.box(0.22,0.02,0.04,'darkSteel',x,0.5,z);
  k.tube([[x+s*0.2,0.2,z],[x+s*0.5,0.2,z],[x+s*0.75,0.12,z+0.05],[x+s*1,0.02,z+0.1]],0.085,m);
};
term(-3.1,0.3,'red'); term(-3.1,0.95,'black');
term(3.1,0.45,'black'); term(3.1,1.05,'red');
// electrolytic capacitors
const cap=(x,z,r,h)=>{
  k.cyl(r*1.04,0.08,'black',x,0.06,z,'y');
  k.cyl(r,h,'black',x,0.08+h/2,z,'y');
  k.cyl(r*0.9,0.03,'steel',x,0.09+h,z,'y');
  k.box(r*0.5,h*0.86,0.03,'grey',x,0.08+h/2,z+r);
};
cap(-2.3,-0.4,0.3,0.6); cap(-2.3,0.3,0.3,0.6);
cap(2.56,0.3,0.25,0.5); cap(2.56,0.9,0.25,0.5);
// heat sink with fins
const hx=-0.475;
k.box(1.8,1.55,0.12,'darkSteel',hx,0.85,-1);
for(let i=0;i<10;i++) k.box(0.06,1.55,0.5,'darkSteel',hx-0.85+i*0.189,0.85,-1.3);
// two power transistors with insulating pads, each with its own lamp in front
const x1=-0.95, x2=0, lx=-0.08;
for(const x of [x1,x2]){
  k.box(0.5,0.86,0.02,'white',x,1.1,-0.93);
  k.box(0.42,0.8,0.05,'steel',x,1.11,-0.895);
  k.box(0.42,0.45,0.17,'black',x,0.9,-0.8);
  k.cyl(0.08,0.06,'steel',x,1.36,-0.85,'z');
  for(const s of [-0.13,0,0.13]) k.cyl(0.025,0.68,'steel',x+s,0.34,-0.8,'y');
  k.sphere(0.03,'white',x,1.05,-0.71);
  k.box(0.2,0.06,0.2,'white',x+lx,0.04,-0.46);
  k.sphere(0.09,'grey',x+lx,0.12,-0.46);
}
const lampH=k.sphere(0.115,'glow:#ff8a1f',x1+lx,0.13,-0.46);
const lampL=k.sphere(0.115,'glow:#3aa0ff',x2+lx,0.13,-0.46);
// toroidal inductor, lying flat on the board
const cx=1.3, cy=0.38, cz=0.2, R=0.7;
k.cyl(0.5,0.08,'black',cx,0.05,cz,'y');
const tor=k.group(cx,cy,cz);
tor.rotation.x=-Math.PI/2;
k.ring(R,0.2,'yellow',0,0,0,'z',tor);
const n=26;
for(let i=0;i<n;i++){
  const g=k.group(0,0,0,tor);
  g.rotation.z=(-65+310*i/(n-1))*Math.PI/180;
  k.ring(0.255,0.035,'copper',R,0,0,'y',g);
}
for(const s of [-1,1]) k.tube([[cx+s*0.4,cy,cz+0.87],[cx+s*0.42,0.2,cz+0.93],[cx+s*0.42,0.02,cz+0.95]],0.035,'copper');
// controller chip and small parts
k.box(0.75,0.14,0.5,'black',-0.7,0.11,0.95);
k.cyl(0.035,0.01,'white',-0.98,0.185,1.1,'y');
for(let i=0;i<7;i++) for(const s of [-1,1]) k.box(0.05,0.04,0.16,'steel',-1+i*0.1,0.04,0.95+s*0.31);
for(let i=0;i<6;i++){
  const x=0.2+i*0.34;
  k.box(0.2,0.09,0.12,i%2?'black':'orange',x,0.05,1.45);
  for(const s of [-1,1]) k.box(0.05,0.1,0.13,'steel',x+s*0.1,0.05,1.45);
}
for(let i=0;i<4;i++){
  const x=-2.5+i*0.32;
  k.box(0.12,0.09,0.2,'orange',x,0.05,0.95);
  for(const s of [-1,1]) k.box(0.13,0.1,0.05,'steel',x,0.05,0.95+s*0.1);
}
// current path from switch node through the winding to the output
const pts=[[x1,0.07,-0.25],[0.7,0.07,-0.22],[0.7,0.07,1],[cx-0.42,0.07,cz+1],[cx-0.4,0.42,cz+0.96]];
for(let i=0;i<=20;i++){
  const a=(-115-310*i/20)*Math.PI/180;
  pts.push([cx+R*Math.cos(a),cy+0.34,cz-R*Math.sin(a)]);
}
pts.push([cx+0.4,0.42,cz+0.96],[cx+0.42,0.07,cz+1],[2.2,0.07,1.25],[2.85,0.07,1.25]);
const len=[0];
for(let i=1;i<pts.length;i++) len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
const total=len[len.length-1];
const dots=k.dots(30,0.04,'glow:#ffd23a');
k.label('Input capacitors',-2.3,0.7,-0.4);
const labH=k.label('High-side switch S1',x1,1.05,-0.7);
const labL=k.label('Low-side switch S2',x2,1.05,-0.7);
k.label('Output capacitors',2.56,0.6,0.3);
const ind=k.label('Inductor',cx+0.55,0.66,cz-0.45);
return (t,v,o)=>{
  const on=(t*0.4)%1<v.D/100;
  lampH.visible=on; lampL.visible=!on;
  labH.write('High-side switch S1: '+(on?'on':'off'));
  labL.write('Low-side switch S2: '+(on?'off':'on'));
  const sp=0.05+0.006*v.Io;
  dots.forEach((d,i)=>{
    const s=((t*sp+i/dots.length)%1)*total;
    let j=1;
    for(let q=1;q<len.length-1;q++) if(len[q]<s) j=q+1;
    const f=(s-len[j-1])/Math.max(1e-6,len[j]-len[j-1]), a=pts[j-1], b=pts[j];
    d.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);
  });
  ind.write('Inductor, ripple '+fmt(o.dI,2)+' A');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const yT=130, yB=310, w=4;
// one full circuit per switch state, side by side
const panel=(ox,on)=>{
  const col=on?C.a:C.b;
  const c1=on?col:C.ink, w1=on?w:2;
  const c2=on?C.ink:col, w2=on?2:w;
  const xs=ox+22, xn=ox+112, xc=ox+222, xl=ox+268;
  // capacitor branch
  line(xc,yT,xc,203,C.ink,2);
  line(xc-17,203,xc+17,203,C.ink,3);
  line(xc-17,215,xc+17,215,C.ink,3);
  line(xc,215,xc,yB,C.ink,2);
  // source and S1 branch
  line(xs,205,xs,yT,c1,w1);
  line(xs,yT,ox+48,yT,c1,w1);
  line(ox+96,yT,xn,yT,c1,w1);
  line(xn,yB,xs,yB,c1,w1);
  line(xs,yB,xs,245,c1,w1);
  if(on) line(ox+52,yT,ox+92,yT,c1,w1); else line(ox+90,yT-2,ox+60,yT-25,C.ink,2.5);
  // S2 branch
  line(xn,yT,xn,192,c2,w2);
  line(xn,248,xn,yB,c2,w2);
  if(on) line(xn,244,xn-25,206,C.ink,2.5); else line(xn,244,xn,196,c2,w2);
  // inductor and load, always in the current path
  line(xn,yT,ox+132,yT,col,w);
  ctx.save();
  ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(ox+132,yT);
  for(let i=0;i<4;i++) ctx.arc(ox+141+i*18,yT,9,Math.PI,2*Math.PI);
  ctx.stroke(); ctx.restore();
  line(ox+204,yT,xl,yT,col,w);
  line(xl,yT,xl,190,col,w);
  line(xl,250,xl,yB,col,w);
  line(xl,yB,xn,yB,col,w);
  // current direction
  if(on) arrow(xs,196,xs,156,col,w); else arrow(xn,300,xn,264,col,w);
  arrow(ox+190,yB,ox+150,yB,col,w);
  // symbols
  circle(ox+50,yT,4,C.ink,C.paper);
  circle(ox+94,yT,4,C.ink,C.paper);
  circle(xn,194,4,C.ink,C.paper);
  circle(xn,246,4,C.ink,C.paper);
  circle(xs,225,20,C.ink,C.paper);
  line(xs-6,217,xs+6,217,C.ink,2); line(xs,211,xs,223,C.ink,2);
  line(xs-6,235,xs+6,235,C.ink,2);
  box(xl-11,190,22,60,C.ink,C.paper,0);
  circle(xn,yT,4,C.ink,C.ink); circle(xn,yB,4,C.ink,C.ink);
  circle(xc,yT,4,C.ink,C.ink); circle(xc,yB,4,C.ink,C.ink);
  line(xn,yB,xn,326,C.ink,2);
  line(xn-14,326,xn+14,326,C.ink,2); line(xn-9,332,xn+9,332,C.ink,2); line(xn-4,338,xn+4,338,C.ink,2);
  // labels
  text(on?'S1 closed':'S1 open',ox+62,yT-44,on?col:C.dim,17,'center');
  text(on?'S2 open':'S2 closed',ox+126,250,on?C.dim:col,17);
  text(on?'+  '+fmt(v.Vin-o.Vout,1)+' V  −':'−  '+fmt(o.Vout,1)+' V  +',ox+168,yT-22,col,17,'center');
};
panel(20,true);
panel(338,false);
line(320,60,320,345,C.grid,2);
text('Input '+fmt(v.Vin,0)+' V,  load '+fmt(o.Vout,1)+' V,  L = '+fmt(v.L,0)+' µH',320,386,C.ink,18,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const x0=60, cyc=3, cw=180, D=v.D/100;
const s=(t*0.4)%cyc, ph=s%1, on=ph<D;
const lo=Math.min(0,o.Imin), hi=o.Ipk, span=Math.max(0.001,hi-lo);
const Y=i=>335-150*(i-lo)/span, X=n=>x0+n*cw;
const cur=p=>p<D?o.Imin+o.dI*p/D:o.Ipk-o.dI*(p-D)/(1-D);
text('Peak '+fmt(o.Ipk,2)+' A,  valley '+fmt(o.Imin,2)+' A,  ripple '+fmt(o.dI,2)+' A',320,44,C.ink,19,'center');
// switch strip
text('Switch S1',x0,84,C.dim,17);
text(on?'On: current rises':'Off: current falls',X(cyc),84,on?C.a:C.b,18,'right');
box(x0,96,cw*cyc,26,'none',C.grid,3);
for(let n=0;n<cyc;n++) box(X(n),96,cw*D,26,'none',C.a,3);
// current graph
text('Inductor current',x0,160,C.dim,17);
line(x0,180,x0,340,C.ink,1.5);
line(x0,Y(0),X(cyc),Y(0),C.ink,1.5);
text('0 A',52,Y(0)+6,C.ink,16,'right');
ctx.save(); ctx.setLineDash([7,6]); ctx.strokeStyle=C.d; ctx.lineWidth=2;
ctx.beginPath(); ctx.moveTo(x0,Y(v.Io)); ctx.lineTo(X(cyc),Y(v.Io)); ctx.stroke(); ctx.restore();
for(let n=0;n<cyc;n++){
  line(X(n),Y(o.Imin),X(n+D),Y(o.Ipk),C.grid,3);
  line(X(n+D),Y(o.Ipk),X(n+1),Y(o.Imin),C.grid,3);
  if(s>n){const e=Math.min(s,n+D); line(X(n),Y(o.Imin),X(e),Y(cur(e-n)),C.a,4);}
  if(s>n+D){const e=Math.min(s,n+1), i=e>=n+1?o.Imin:cur(e-n); line(X(n+D),Y(o.Ipk),X(e),Y(i),C.b,4);}
}
// moving marker
line(X(s),92,X(s),126,C.ink,2);
line(X(s),180,X(s),340,C.dim,1);
circle(X(s),Y(cur(ph)),7,C.ink,on?C.a:C.b);
text('Dashed: load current '+fmt(v.Io,1)+' A',x0,384,C.d,17);
text('One period: '+fmt(1000/v.fs,2)+' µs',X(cyc),384,C.ink,17,'right');
};
