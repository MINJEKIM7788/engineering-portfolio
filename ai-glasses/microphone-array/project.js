window.PROJECT={
 "title": "Microphone array: how glasses hear one voice in a noisy room",
 "summary": "Several small microphones on a glasses frame hear the same sound at slightly different times. This page shows how adding their signals keeps a voice from the front and weakens noise from the side.",
 "hero": {
  "title": "The glasses",
  "text": "The gold rings on the front bar are the microphones, wired to a small processor in the open side arm. Blue waves come from the front and orange waves come from the side. The distance between the waves is not to scale."
 },
 "drawing": {
  "title": "Why the side sound arrives late",
  "text": "The blue line is one wavefront of the noise. It has reached microphone 1, but it must still travel the red distance to microphone 2."
 },
 "motion": {
  "title": "Adding the signals",
  "text": "The voice reaches all microphones together, so its curves lie on top of each other and the average stays full. The noise curves are shifted, so they partly cancel. The movement is slowed down."
 },
 "graph": {
  "title": "Level for every direction",
  "text": "Sound from straight ahead stays at 0 dB. The curve shows how much is left when the noise comes from another angle. At higher frequencies it can have deep dips and can also rise again."
 },
 "inputs": [
  {
   "key": "N",
   "label": "Number of microphones",
   "unit": "",
   "min": 2,
   "max": 6,
   "step": 1,
   "value": 4
  },
  {
   "key": "d",
   "label": "Microphone spacing",
   "unit": "cm",
   "min": 1,
   "max": 6,
   "step": 0.1,
   "value": 3.5
  },
  {
   "key": "f",
   "label": "Sound frequency",
   "unit": "Hz",
   "min": 300,
   "max": 6000,
   "step": 50,
   "value": 2000
  },
  {
   "key": "a",
   "label": "Angle of the noise from the front",
   "unit": "°",
   "min": 0,
   "max": 90,
   "step": 1,
   "value": 60
  }
 ],
 "outputs": [
  {
   "key": "ph",
   "label": "Phase step between neighbours",
   "unit": "°",
   "digits": 0
  },
  {
   "key": "L",
   "label": "Level of the side noise",
   "unit": "dB",
   "digits": 1
  },
  {
   "key": "cut",
   "label": "Side noise is weaker by",
   "unit": "%",
   "digits": 0
  },
  {
   "key": "G",
   "label": "Gain against random noise",
   "unit": "dB",
   "digits": 1
  },
  {
   "key": "fmax",
   "label": "Highest clean frequency (half-wavelength limit)",
   "unit": "Hz",
   "digits": 0
  }
 ],
 "assumptions": "The speed of sound c is 343 m/s. The microphones stand in a straight line with equal spacing, and their signals are added with equal weight (delay-and-sum). The level is relative to a sound from the front, where it is 1 (0 dB), and -60 dB is the lowest value shown. The percentage compares sound pressure, not power. Random noise is taken as different in every microphone, so it falls by 10 log10(N) dB. The highest clean frequency uses the half-wavelength limit: for every direction the pattern is clean only when the spacing is below half a wavelength, so up to fmax = c/(2d), with d in metres. The factor 2 is always included.",
 "steps": [
  {
   "title": "Phase step",
   "text": "This is how far the wave shifts from one microphone to the next. Put the spacing in metres. The formula gives radians, and the result is shown in degrees.",
   "tex": "p=\\frac{2\\pi f d\\sin a}{c}",
   "key": "ph"
  },
  {
   "title": "Side noise level",
   "text": "Add the N shifted waves and compare the result with a sound from the front.",
   "tex": "L=20\\log_{10}\\left|\\frac{\\sin(Np/2)}{N\\sin(p/2)}\\right|",
   "key": "L"
  },
  {
   "title": "Noise removed",
   "text": "Turn the decibels back into a share of the sound pressure.",
   "tex": "r=100\\left(1-10^{L/20}\\right)",
   "key": "cut"
  },
  {
   "title": "Random noise gain",
   "text": "Noise that is different in every microphone partly averages out.",
   "tex": "G=10\\log_{10}N",
   "key": "G"
  },
  {
   "title": "Highest clean frequency",
   "text": "At this frequency the spacing d, in metres, is exactly half a wavelength. Above it, the pattern is no longer clean for every direction.",
   "tex": "f_{max}=\\frac{c}{2d}",
   "key": "fmax"
  }
 ],
 "plot": {
  "x": "a",
  "y": "L"
 },
 "cases": [
  {
   "name": "Noise nearly cancelled",
   "set": {
    "N": 4,
    "d": 3.5,
    "f": 2850,
    "a": 60
   },
   "text": "The four shifted waves cancel almost completely."
  },
  {
   "name": "Low hum",
   "set": {
    "N": 4,
    "d": 3.5,
    "f": 300,
    "a": 60
   },
   "text": "The wave is so long that all microphones hear nearly the same thing, so little is removed."
  },
  {
   "name": "Spacing too wide",
   "set": {
    "N": 4,
    "d": 6,
    "f": 6000,
    "a": 72
   },
   "text": "The wave shifts by almost one full turn per microphone, so the side noise adds up like the voice."
  }
 ],
 "verdict": [
  {
   "when": [
    "cut",
    "<",
    30
   ],
   "text": "Most of this noise still gets through.",
   "tone": "bad"
  },
  {
   "when": [
    "cut",
    "<",
    60
   ],
   "text": "The noise is weaker, but a large part of it is still there.",
   "tone": "bad"
  },
  {
   "text": "The noise falls to less than half of its original sound pressure.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Putting the spacing into the formula in centimetres. It must be in metres.",
  "Measuring the angle from the row of microphones. Here 0 degrees is straight ahead.",
  "Using a full wavelength for the highest clean frequency. The limit here is half a wavelength, so the formula has a 2 below the line."
 ],
 "limits": "The calculation uses one tone from a distant source. Echoes, the shadow of the head and differences between microphones are left out. Some settings give a row longer than a real frame, and the 3D model then squeezes the spacing to fit."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const c=343, N=Math.round(v.N), d=v.d/100;
const p=2*Math.PI*v.f*d*Math.sin(v.a*Math.PI/180)/c;
const den=N*Math.sin(p/2);
let level=Math.abs(den)<1e-9?1:Math.abs(Math.sin(N*p/2)/den);
level=Math.min(1,level);
let L=Math.max(-60,20*Math.log10(Math.max(level,1e-6)));
L=Math.round(L*100)/100+0;
const fmax=c/(2*d);
return {ph:p*180/Math.PI, L, cut:(1-level)*100, G:10*Math.log10(N), fmax};
};

window.PROJECT.model=function(k,v,o){
k.view(0.7,0.55,1);
const outline=(rx,ry)=>{
  const pts=[], n=48;
  for(let i=0;i<n;i++){
    const q=i*2*Math.PI/n, c=Math.cos(q), s=Math.sin(q);
    pts.push([rx*Math.sign(c)*Math.pow(Math.abs(c),0.65), ry*Math.sign(s)*Math.pow(Math.abs(s),0.65)]);
  }
  return pts;
};
const barY=0.86;
for(const s of [-1,1]){
  const rim=k.group(s*1.35,0,0);
  const pts=outline(1.15,0.82).map(q=>[q[0],q[1],0]);
  pts.push(pts[0]);
  k.tube(pts,0.1,'black',rim);
  k.plate(outline(1.1,0.77),0.05,'glass',0,0,0,rim);
  k.tube([[s*0.3,-0.05,-0.05],[s*0.24,-0.1,-0.25],[s*0.2,-0.22,-0.3]],0.02,'steel');
  const pad=k.sphere(0.13,'white',s*0.19,-0.26,-0.31); pad.scale.set(0.45,1.25,0.8);
  k.box(0.32,0.36,0.3,'black',s*2.6,0.8,-0.02);
  for(const y of [0.71,0.89]) k.cyl(0.035,0.03,'steel',s*2.65,y,0.14,'z');
  for(const y of [0.66,0.78,0.9]) k.cyl(0.06,0.1,y===0.78?'darkSteel':'steel',s*2.62,y,-0.22,'y');
  k.box(0.16,0.4,2.5,'black',s*2.68,0.78,-1.5);
  k.tube([[s*2.68,0.76,-2.7],[s*2.68,0.7,-3.2],[s*2.68,0.42,-3.8],[s*2.66,-0.1,-4.2],[s*2.62,-0.74,-4.42]],0.1,'black');
}
k.box(5,0.26,0.26,'black',0,barY,0);
k.tube([[-0.24,0.2,0],[-0.12,0.32,0.03],[0,0.36,0.04],[0.12,0.32,0.03],[0.24,0.2,0]],0.09,'black');
for(let i=0;i<3;i++){
  const z=-0.07+i*0.06;
  k.tube([[-2.3,1.005,z],[0,1.005,z],[2.3,1.005,z],[2.66,1.0,-0.16+i*0.04],[2.8,0.93-i*0.04,-0.45]],0.018,i===1?'gold':'copper');
}
k.box(0.03,0.32,1.35,'green',2.775,0.78,-1.05);
k.box(0.07,0.22,0.32,'darkSteel',2.815,0.78,-0.92);
for(let i=0;i<7;i++) for(const y of [0.655,0.905]) k.box(0.03,0.025,0.025,'gold',2.8,y,-0.79-i*0.045);
for(let i=0;i<4;i++) k.box(0.05,0.07,0.08,i%2?'white':'black',2.81,0.71+0.13*(i%2),-1.24-i*0.12);
k.cyl(0.13,0.75,'blue',2.82,0.78,-2.2,'z');
for(const z of [-1.81,-2.59]) k.cyl(0.11,0.04,'steel',2.82,0.78,z,'z');
k.tube([[2.82,0.78,-1.8],[2.86,0.82,-1.72],[2.8,0.8,-1.62]],0.018,'red');
k.box(6.4,0.1,5.4,'grey',0,-0.99,-1.9);
const mics=[], rings=[];
for(let i=0;i<6;i++){
  const m=k.group(0,barY,0.13);
  k.cyl(0.085,0.05,'steel',0,0,0.02,'z',m);
  rings.push(k.ring(0.09,0.02,'gold',0,0,0.045,'z',m));
  k.cyl(0.03,0.03,'black',0,0,0.045,'z',m);
  mics.push(m);
}
const len=1.8, nWave=4;
const makeWaves=(mat)=>{
  const outer=k.group(0,barY,0), inner=k.group(0,0,0.4,outer), bars=[];
  k.cyl(0.018,len,mat,0,0,len/2,'z',inner);
  for(let i=0;i<nWave;i++){
    const b=k.group(0,0,len*(i+0.5)/nWave,inner), pts=[];
    for(let j=-6;j<=6;j++){const q=j/6; pts.push([q*0.85,0,0.14*q*q]);}
    k.tube(pts,0.032,mat,b);
    bars.push(b);
  }
  return {outer,inner,bars};
};
const voice=makeWaves('glow:#3b8cff'), noise=makeWaves('glow:#ff8a2a');
const place=(vv)=>{
  const n=Math.round(vv.N), step=Math.min(vv.d/2.8,4.6/(n-1));
  mics.forEach((m,i)=>{m.visible=i<n; m.position.x=i<n?(i-(n-1)/2)*step:0;});
  const ang=vv.a*Math.PI/180;
  noise.outer.rotation.y=-ang;
  noise.inner.position.z=0.4+2.6*Math.sin(ang);
};
place(v);
const micLabel=k.label('Microphones',0,0,0.06,undefined,mics[0]);
k.label('Voice from the front',0,0,1.2,'#2f6fd0',voice.inner);
const noiseLabel=k.label('Noise',0,0,1.2,'#c8641a',noise.inner);
k.label('Sound processor',2.85,0.78,-0.92);
k.label('Battery',2.94,0.78,-2.2);
return (t,v,o)=>{
  place(v);
  for(const w of [voice,noise]) w.bars.forEach((b,i)=>{b.position.z=len*(1-((t*0.4+i/nWave)%1));});
  rings.forEach(r=>{const s=1+0.12*Math.sin(t*0.4*nWave*2*Math.PI); r.scale.set(s,s,1);});
  micLabel.write(Math.round(v.N)+' microphones');
  noiseLabel.write('Noise from '+fmt(v.a,0)+'°');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const ang=v.a*Math.PI/180, sn=Math.sin(ang), cs=Math.cos(ang);
const ax=190, bx=410, my=300, D=bx-ax, ray=130;
text('Two neighbouring microphones, seen from above',30,42,C.ink,19);
metal(130,308,340,18,false,6);
ctx.save(); ctx.setLineDash([7,6]); line(bx,my,bx,108,C.dim,1.5); ctx.restore();
text('Front',bx,96,C.dim,16,'center');
const fx=bx-D*sn*sn, fy=my-D*sn*cs;
const wl=D*cs+60;
line(ax,my,ax+wl*cs,my-wl*sn,C.b,3);
arrow(ax-ray*sn,my-ray*cs,ax-14*sn,my-14*cs,C.a,3);
arrow(fx-ray*sn,fy-ray*cs,fx,fy,C.a,3);
if(sn>0.01) line(fx,fy,bx,my,C.c,5);
if(sn>0.2&&cs>0.2){
  const q=11;
  path([[fx+q*sn,fy+q*cs],[fx+q*sn-q*cs,fy+q*cs+q*sn],[fx-q*cs,fy+q*sn]],C.dim,1.5);
}
ctx.beginPath(); ctx.arc(bx,my,60,-Math.PI/2-ang,-Math.PI/2); ctx.strokeStyle=C.a; ctx.lineWidth=2; ctx.stroke();
for(const x of [ax,bx]){circle(x,my,12,C.ink,C.steel); circle(x,my,4,C.ink,C.ink);}
text('Mic 1',ax,350,C.ink,16,'center');
text('Mic 2',bx,350,C.ink,16,'center');
dim(ax,380,bx,380,'d = '+fmt(v.d,1)+' cm');
text('Noise angle '+fmt(v.a,0)+'°',462,150,C.a,16);
text('Extra path '+fmt(v.d*sn,1)+' cm',462,180,C.c,16);
text('Phase step '+fmt(o.ph,0)+'°',462,210,C.ink,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const n=Math.round(v.N), p=o.ph*Math.PI/180;
const cols=[C.b,C.a,C.d,C.c,C.copper,C.dim];
const wd=270, amp=38, y1=130, y2=290, left=Math.max(0,Math.min(100,100-o.cut));
const curve=(x0,y0,fn,col,w)=>{
  const pts=[];
  for(let i=0;i<=90;i++){const s=i/90; pts.push([x0+wd*s,y0-amp*fn(2*Math.PI*2*s-t*3)]);}
  path(pts,col,w);
};
const panels=[[30,0,C.b,100],[340,p,C.a,left]];
for(const [x0,step,col,share] of panels){
  box(x0,y1-46,wd,92,C.grid,'none',4);
  box(x0,y2-46,wd,92,C.grid,'none',4);
  line(x0,y1,x0+wd,y1,C.grid,1.5);
  line(x0,y2,x0+wd,y2,C.grid,1.5);
  for(let i=0;i<n;i++) curve(x0,y1,q=>Math.sin(q+i*step),cols[i],2.5);
  curve(x0,y2,q=>{let s=0; for(let i=0;i<n;i++) s+=Math.sin(q+i*step); return s/n;},col,4.5);
  box(x0,380,wd,14,'none','#e3e5e8',4);
  if(share>0.5) box(x0,380,wd*share/100,14,'none',col,4);
}
text('Voice from the front',30,42,C.b,19);
text('Noise from '+fmt(v.a,0)+'°',340,42,C.a,19);
text('Signal in each microphone',30,72,C.dim,16);
text('Average of all microphones',30,230,C.dim,16);
text('Level 100 %',30,366,C.b,17);
text('Level '+fmt(left,0)+' %',340,366,C.a,17);
};
