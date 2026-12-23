window.PROJECT={
 "title": "Ground rod: resistance to earth and voltage rise",
 "summary": "A metal rod in the soil gives fault current a path into the earth. This page shows how the soil and the rod size set the resistance, and how far the rod voltage rises during a fault.",
 "hero": {
  "title": "The installation",
  "text": "The front of the soil is cut away, so the copper rod is visible from the clamp down to its pointed tip. A green conductor joins the transformer tank to the clamp, and the orange dots show fault current leaving the whole buried length. The rod and clamp are drawn thicker than real, and the rod length is not to scale."
 },
 "drawing": {
  "title": "Section through the rod",
  "text": "Only the length L inside the soil counts in the formula. The arrows show current leaving along the whole buried length."
 },
 "motion": {
  "title": "Current spreading in the soil",
  "text": "When the fault starts, current leaves the rod along its whole length and at the tip, and the rod voltage rises. The dots slow down as they move out, because the same current spreads over more soil. The rod is not drawn to scale."
 },
 "graph": {
  "title": "Longer rods help, but less each time",
  "text": "The curve falls quickly for short rods and then flattens. Each extra metre lowers the resistance by less than the metre before it."
 },
 "inputs": [
  {
   "key": "rho",
   "label": "Soil resistivity",
   "unit": "Ω·m",
   "min": 10,
   "max": 500,
   "step": 5,
   "value": 120
  },
  {
   "key": "L",
   "label": "Rod length in the soil",
   "unit": "m",
   "min": 1,
   "max": 6,
   "step": 0.1,
   "value": 3
  },
  {
   "key": "d",
   "label": "Rod diameter",
   "unit": "mm",
   "min": 10,
   "max": 25,
   "step": 1,
   "value": 16
  },
  {
   "key": "I",
   "label": "Fault current into the rod",
   "unit": "A",
   "min": 1,
   "max": 50,
   "step": 1,
   "value": 15
  }
 ],
 "outputs": [
  {
   "key": "K",
   "label": "Rod shape factor",
   "unit": "",
   "digits": 2
  },
  {
   "key": "R",
   "label": "Resistance to earth",
   "unit": "Ω",
   "digits": 1
  },
  {
   "key": "V",
   "label": "Voltage rise of the rod",
   "unit": "V",
   "digits": 0
  },
  {
   "key": "P",
   "label": "Heating power in the soil",
   "unit": "kW",
   "digits": 2
  }
 ],
 "assumptions": "One driven rod stands in uniform soil. The resistance is R = rho/(2 pi L) x (ln(8L/d) - 1), with L the length in the soil and d the rod diameter, both in metres. The diameter is entered in millimetres and divided by 1000. The voltage rise is the fault current into the rod times R. Current and voltage are RMS values, and the earth path is treated as a pure resistance. The levels of 100 V and 1000 V in the result message only choose the wording and are not code limits.",
 "steps": [
  {
   "title": "Shape factor",
   "text": "The length and diameter are compared inside a logarithm, so thickness has a small effect.",
   "tex": "K=\\ln\\left(\\frac{8L}{d}\\right)-1",
   "key": "K"
  },
  {
   "title": "Resistance to earth",
   "text": "Soil resistivity and rod length have the strongest effect.",
   "tex": "R=\\frac{\\rho}{2\\pi L}K",
   "key": "R"
  },
  {
   "title": "Voltage rise",
   "text": "The fault current through this resistance lifts the rod above distant earth.",
   "tex": "V=I R",
   "key": "V"
  },
  {
   "title": "Heating power",
   "text": "The current heats the soil, mostly close to the rod. Dividing by 1000 gives kilowatts.",
   "tex": "P=\\frac{V I}{1000}",
   "key": "P"
  }
 ],
 "plot": {
  "x": "L",
  "y": "R"
 },
 "cases": [
  {
   "name": "Low resistivity soil",
   "set": {
    "rho": 15,
    "L": 3,
    "d": 16,
    "I": 15
   },
   "text": "The soil conducts well, so the voltage rise is only about 75 V."
  },
  {
   "name": "High resistivity soil",
   "set": {
    "rho": 500,
    "L": 3,
    "d": 16,
    "I": 15
   },
   "text": "The same rod and current now give a rise of about 2500 V."
  },
  {
   "name": "Longer rod",
   "set": {
    "rho": 120,
    "L": 6,
    "d": 16,
    "I": 15
   },
   "text": "A 6 m rod has about 45% less resistance than a 3 m rod in the same soil."
  }
 ],
 "verdict": [
  {
   "when": [
    "V",
    ">",
    1000
   ],
   "text": "The rod rises more than 1000 V above distant earth, so the soil around it can carry dangerous voltage differences.",
   "tone": "bad"
  },
  {
   "when": [
    "V",
    ">",
    100
   ],
   "text": "The rod rises more than 100 V above distant earth, and a longer rod would lower this.",
   "tone": "bad"
  },
  {
   "text": "The rise is 100 V or less, but this number alone does not prove that the installation is safe.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Putting the diameter into the formula in millimetres and the length in metres. Both must be in metres.",
  "Using the rod radius in place of the diameter in this form of the formula.",
  "Expecting a rod twice as thick to have half the resistance. The diameter is inside a logarithm, so the change is small."
 ],
 "limits": "Real soil has layers, and its resistivity changes with moisture and temperature. The fault current is an input here, but in a real circuit the source voltage and the total loop resistance limit it. Soil drying, nearby rods and touch or step voltages are not calculated."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const d=v.d/1000;
const K=Math.log(8*v.L/d)-1;
const R=v.rho/(2*Math.PI*v.L)*K;
const V=v.I*R;
const P=V*v.I/1000;
return {K,R,V,P};
};

window.PROJECT.model=function(k,v,o){
k.view(0.28,0.4,1);
const rx=0.9, floor=-0.75, B=3.7, zr=0.14, cut=-0.95;
// uncut soil on the left, one full-depth block that stands forward of the cut
k.box(2.55,B,2.8,'wood',-2.225,-B/2,-0.8);
// soil behind the cut face: right block, block under the pit, block left of the pit, block behind the pit
k.box(1.8,B,2.2,'wood',2.6,-B/2,-1.1);
k.box(2.65,B+floor,2.2,'wood',0.375,(floor-B)/2,-1.1);
k.box(1.05,-floor,2.2,'wood',-0.425,floor/2,-1.1);
k.box(1.6,-floor,1.2,'wood',rx,floor/2,-1.6);
// thin facing over the cut face, with the pit notch, so no joints show
k.plate([[-2.225,-B/2],[2.225,-B/2],[2.225,B/2],[0.425,B/2],[0.425,B/2+floor],[-1.175,B/2+floor],[-1.175,B/2],[-2.225,B/2]],0.03,'wood',1.275,-B/2,0.015);
// grass: one sheet that follows the block outline and the pit opening
const grass=k.plate([[-3.5,-1.4],[cut,-1.4],[cut,-0.85],[0.1,-0.85],[0.1,0.2],[1.7,0.2],[1.7,-0.85],[3.5,-0.85],[3.5,1.4],[-3.5,1.4]],0.05,'green',0,0.025,-0.8);
grass.rotation.x=-Math.PI/2;
// soil hatch on the cut face
for(let j=0;j<7;j++) for(let i=0;i<7;i++){
  const x=-0.7+i*0.7+(j%2)*0.35, y=-0.4-j*0.5;
  if(x>3.3||Math.abs(x-rx)<0.26) continue;
  if(y>-1&&x<1.92) continue;
  for(let n=-1;n<=1;n++){
    const h=k.box(0.2,0.014,0.04,'darkSteel',x-0.05*n,y+0.05*n,0.055);
    h.rotation.z=Math.PI/4;
  }
}
// inspection pit: two side walls, back wall and gravel floor, open at the cut
for(const s of [-1,1]) k.box(0.1,0.83,1.05,'concrete',rx+s*0.75,-0.335,-0.475);
k.box(1.4,0.83,0.1,'concrete',rx,-0.335,-0.95);
for(let i=0;i<36;i++) k.sphere(0.075,i%3?'grey':'concrete',rx-0.6+(i%9)*0.15,-0.73,-0.1-0.2*Math.floor(i/9));
// pit cover lying on the grass beside the opening
k.box(1.6,0.14,1,'darkSteel',2.62,0.13,-0.55);
k.box(1.48,0.03,0.88,'steel',2.62,0.21,-0.55);
for(const s of [-1,1]){
  const x=2.62+s*0.5;
  k.tube([[x-0.13,0.21,-0.55],[x-0.11,0.32,-0.55],[x+0.11,0.32,-0.55],[x+0.13,0.21,-0.55]],0.025,'black');
}
// transformer with bare bushings
const tx=-2.2;
k.box(1.8,0.14,1.2,'concrete',tx,0.11,-0.75);
for(const s of [-1,1]) k.box(0.12,0.1,0.85,'darkSteel',tx+s*0.5,0.23,-0.75);
k.box(1.4,0.65,0.7,'grey',tx,0.6,-0.8);
k.box(1.5,0.06,0.8,'darkSteel',tx,0.955,-0.8);
for(let i=0;i<9;i++){
  k.box(0.04,0.5,0.2,'grey',tx-0.52+i*0.13,0.6,-0.36);
  k.cyl(0.022,0.05,'steel',tx-0.64+i*0.16,1.0,-0.46,'y');
}
for(let i=0;i<3;i++){
  const x=tx-0.45+i*0.45;
  k.cyl(0.05,0.32,'white',x,1.14,-0.8,'y');
  for(let j=0;j<3;j++) k.cyl(0.105-j*0.012,0.035,'white',x,1.06+j*0.08,-0.8,'y');
  k.cyl(0.028,0.12,'copper',x,1.34,-0.8,'y');
  k.cyl(0.05,0.035,'steel',x,1.32,-0.8,'y');
}
k.box(0.02,0.18,0.22,'yellow',tx+0.71,0.72,-0.85);
// earth terminal and conductor: into the uncut soil, out at the cut, into the clamp terminal
k.box(0.05,0.14,0.18,'copper',tx+0.725,0.42,-0.6);
k.cyl(0.04,0.08,'steel',tx+0.77,0.42,-0.6,'x');
k.tube([[-1.42,0.42,-0.6],[-1.22,0.38,-0.45],[-1.13,0.2,-0.15],[-1.1,0,0.05],[-1.05,-0.25,0.13],[-0.88,-0.35,zr],[-0.4,-0.35,zr],[0.1,-0.35,zr],[0.45,-0.35,zr]],0.055,'green');
// clamp terminal and clamp body around the rod
k.cyl(0.085,0.18,'copper',rx-0.58,-0.35,zr,'x');
k.box(0.36,0.22,0.16,'brass',rx-0.33,-0.35,zr);
for(const x of [rx-0.43,rx-0.29]) k.cyl(0.05,0.07,'steel',x,-0.35,zr+0.11,'z');
k.pipe(0.19,0.092,0.26,'brass',rx,-0.35,zr,'y');
k.cyl(0.045,0.18,'steel',rx+0.26,-0.35,zr,'x');
k.cyl(0.08,0.06,'darkSteel',rx+0.37,-0.35,zr,'x');
// rod: passes through the clamp and stands clear of the cut face down to its tip
const tipH=0.18;
const rod=k.cyl(1,1,'copper',rx,-1.3,zr,'y');
const tip=k.cone(0.05,1,tipH,'copper',rx,-2.3,zr,'y');
// current: 5 evenly spaced start depths on each side of the rod, plus the tip
const per=14, paths=[[0,1]];
for(const s of [-1,1]) for(let j=0;j<5;j++) paths.push([s,0.1+0.2*j]);
const spread=k.dots(paths.length*per,0.042,'glow:#ff5210');
const feed=k.dots(5,0.04,'glow:#ff5210');
// a dot on each part where its leader line ends
const mark=(s,x,y,z)=>{k.sphere(0.045,'black',x,y,z); return k.label(s,x,y,z);};
mark('Transformer',-2.72,0.65,-0.25);
mark('Earthing conductor',-0.55,-0.35,zr+0.055);
mark('Clamp',rx+0.1,-0.29,zr+0.16);
const rl=mark('Ground rod',rx,-1.3,zr+0.08);
mark('Pit cover',3.2,0.14,-0.04);
const update=(t,v,o)=>{
  const len=0.7+0.3*v.L, r=0.06+0.03*v.d/25;
  const top=-0.05, end=floor-len, body=top-end-tipH;
  rod.scale.set(r,body,r); rod.position.y=top-body/2;
  tip.scale.set(r,1,r); tip.position.y=end+tipH/2;
  spread.forEach((p,i)=>{
    const a=paths[Math.floor(i/per)], c=a[1], sn=Math.sqrt(Math.max(0,1-c*c));
    const R=2.4*((t*0.1+(i%per)/per)%1);
    const x=rx+a[0]*(r+0.03+R*sn), y=floor-Math.sqrt(len*len+R*R)*c;
    p.position.set(x,y,zr);
    p.visible=x>cut+0.08&&x<3.4&&y>-B+0.08;
  });
  feed.forEach((p,i)=>{const s=(t*0.35+i/feed.length)%1; p.position.set(-0.85+1.05*s,-0.35,zr+0.06);});
  rl.write('Ground rod, '+fmt(o.R,1)+' Ω');
};
update(0,v,o);
return update;
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const gy=100, rx=250, w=v.d*0.7, len=v.L/6*230, tip=gy+len;
box(20,gy,600,265,'none','#efe6d6',0);
hatch(20,gy,rx-w/2-20,10);
hatch(rx+w/2,gy,620-rx-w/2,10);
line(20,gy,620,gy,C.ink,2.5);
// conductor
line(50,83,rx,83,C.d,5);
// rod with pointed end
path([[rx-w/2,66],[rx+w/2,66],[rx+w/2,tip-12],[rx,tip],[rx-w/2,tip-12],[rx-w/2,66]],C.ink,1.5,C.copper);
metal(rx-w/2-7,76,w+14,14,true,2);
// diameter
line(rx-w/2,46,rx-w/2,63,C.dim,1);
line(rx+w/2,46,rx+w/2,63,C.dim,1);
arrow(rx-w/2-34,53,rx-w/2,53,C.dim,1.5);
arrow(rx+w/2+34,53,rx+w/2,53,C.dim,1.5);
text('d = '+fmt(v.d,0)+' mm',rx+w/2+44,59,C.ink,18);
// length
line(144,tip,rx-4,tip,C.dim,1);
dim(150,gy,150,tip,'');
text('L = '+fmt(v.L,1)+' m',138,Math.max(133,gy+len/2+6),C.ink,18,'right');
// current leaving the rod
const fr=len<90?[0.55]:[0.25,0.5,0.75];
for(const f of fr){
  const y=gy+len*f;
  arrow(rx+w/2+5,y,rx+w/2+55,y,C.a,2.5);
  arrow(rx-w/2-5,y,rx-w/2-55,y,C.a,2.5);
}
text('To equipment',50,70,C.d,16);
text('Soil: ρ = '+fmt(v.rho,0)+' Ω·m',350,160,C.ink,18);
text('R = '+fmt(o.R,1)+' Ω to earth',350,195,C.a,20);
text('Section through soil and rod',320,395,C.dim,17,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const gy=90, rx=320, hw=8, len=70+18*v.L, cyc=t%6, on=cyc>1.2, tau=Math.max(0,cyc-1.2);
const ease=on?Math.min(1,tau/0.5):0;
box(20,gy,600,215,'none','#efe6d6',0);
// flow lines start at equal steps along the rod, at right angles to it, plus one at the tip
const pt=(R,c,s)=>[rx+s*(hw+R*Math.sqrt(Math.max(0,1-c*c))),gy+Math.sqrt(len*len+R*R)*c];
const inside=p=>p[1]<=299&&Math.abs(p[0]-rx)<=294;
const lines=[[0,1]];
for(const s of [-1,1]) for(let j=0;j<5;j++) lines.push([s,0.1+0.2*j]);
lines.forEach((a,n)=>{
  const pts=[];
  for(let R=0;R<=330;R+=4){const p=pt(R,a[1],a[0]); if(!inside(p)) break; pts.push(p);}
  if(pts.length>1) path(pts,'#cbbb9c',1.5);
  if(on) for(let i=0;i<8;i++){
    const q=(tau*0.22+i/8+a[1]*0.4)%1, p=pt(330*Math.sqrt(q),a[1],a[0]);
    if(inside(p)) circle(p[0],p[1],4,'none',C.a);
  }
});
line(20,gy,620,gy,C.ink,2.5);
line(40,72,rx,72,C.d,5);
if(on) for(let i=0;i<7;i++) circle(40+((tau*0.35+i/7)%1)*(rx-60),72,4,'none',C.a);
path([[rx-hw,58],[rx+hw,58],[rx+hw,gy+len-12],[rx,gy+len],[rx-hw,gy+len-12],[rx-hw,58]],C.ink,1.5,C.copper);
metal(rx-15,65,30,14,true,2);
text(on?'Fault: '+fmt(v.I,0)+' A flows into the soil':'No fault: no current in the soil',320,40,on?C.c:C.dim,20,'center');
// rod voltage on a scale that fits the result
const full=Math.pow(10,Math.max(1,Math.ceil(Math.log10(Math.max(1,o.V)))));
text('Rod voltage',30,348,C.ink,17);
box(150,332,350,20,'none','#dddddd',4);
const bw=350*Math.min(1,o.V/full)*ease;
if(bw>0.5) box(150,332,bw,20,'none',C.c,Math.min(4,bw/2));
text(fmt(o.V*ease,o.V<100?1:0)+' V',512,348,C.c,17);
text('0',150,376,C.dim,16);
text(full+' V',500,376,C.dim,16,'right');
};
