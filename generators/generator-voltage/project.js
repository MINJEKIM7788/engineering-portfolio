window.PROJECT={
 "title": "Synchronous generator: turning magnet to three-phase voltage",
 "summary": "A magnet turns inside a ring of coils and makes a voltage in each one. This page shows how speed and poles set the frequency, and how turns, flux and winding factor help set the voltage.",
 "hero": {
  "title": "The machine",
  "text": "One quarter of the stator is cut away to show the rotor inside. Copper field coils turn the rotor poles into magnets, and the red, green and blue coils in the slots belong to the three phases. The shaft runs in two bearings and also carries the cooling fans and the exciter, which supplies the field current."
 },
 "drawing": {
  "title": "Cut across the shaft",
  "text": "Dark poles are north (N) and light poles are south (S), and they alternate around the rotor. The colour pattern of the stator coils repeats once for every pair of poles."
 },
 "motion": {
  "title": "One magnet, three waves",
  "text": "Each wave reaches its peak when the north pole passes the coil side with the same letter. The coils sit a third of a cycle apart, so the waves do too. The movement is slowed down so it can be seen."
 },
 "graph": {
  "title": "Voltage follows speed",
  "text": "With the same flux, the line voltage rises in a straight line with speed. Twice the speed gives twice the voltage, but it also gives twice the frequency."
 },
 "inputs": [
  {
   "key": "poles",
   "label": "Number of poles",
   "unit": "",
   "min": 2,
   "max": 8,
   "step": 2,
   "value": 4
  },
  {
   "key": "n",
   "label": "Rotor speed",
   "unit": "rpm",
   "min": 600,
   "max": 3600,
   "step": 50,
   "value": 1800
  },
  {
   "key": "N",
   "label": "Turns in series per phase",
   "unit": "turns",
   "min": 6,
   "max": 24,
   "step": 1,
   "value": 14
  },
  {
   "key": "phi",
   "label": "Flux per pole",
   "unit": "Wb",
   "min": 1,
   "max": 6,
   "step": 0.1,
   "value": 4
  },
  {
   "key": "kw",
   "label": "Winding factor",
   "unit": "",
   "min": 0.85,
   "max": 0.97,
   "step": 0.01,
   "value": 0.93
  }
 ],
 "outputs": [
  {
   "key": "f",
   "label": "Frequency",
   "unit": "Hz",
   "digits": 1
  },
  {
   "key": "T",
   "label": "Time of one cycle",
   "unit": "ms",
   "digits": 1
  },
  {
   "key": "E",
   "label": "Phase voltage, RMS",
   "unit": "kV",
   "digits": 2
  },
  {
   "key": "VL",
   "label": "Line voltage, RMS",
   "unit": "kV",
   "digits": 2
  }
 ],
 "assumptions": "Frequency is poles times speed in rpm divided by 120. The RMS phase voltage uses the constant 4.44, which holds for a sine wave. The winding is star connected, so the line voltage is the square root of 3 times the phase voltage. One second is 1000 ms and one kilovolt is 1000 V. The reference frequency is 60 Hz, where a 2-pole machine turns at 3600 rpm and a 4-pole machine at 1800 rpm. Steam and nuclear units use 2 or 4 poles, while water turbines use many poles and turn slowly.",
 "steps": [
  {
   "title": "Frequency",
   "text": "Every pair of poles that passes a coil makes one full cycle.",
   "tex": "f=\\frac{p\\,n}{120}",
   "key": "f"
  },
  {
   "title": "Time of one cycle",
   "text": "A higher frequency means a shorter cycle.",
   "tex": "T=\\frac{1000}{f}",
   "key": "T"
  },
  {
   "title": "Phase voltage",
   "text": "More turns, more flux or a higher frequency gives more voltage. The winding factor is the part of the ideal voltage that the spread-out coils keep.",
   "tex": "E=\\frac{4.44\\,f\\,N\\,\\Phi\\,k_w}{1000}",
   "key": "E"
  },
  {
   "title": "Line voltage",
   "text": "In a star connection, the voltage between two lines is larger than the voltage of one phase.",
   "tex": "V_L=\\sqrt{3}\\,E",
   "key": "VL"
  }
 ],
 "plot": {
  "x": "n",
  "y": "VL"
 },
 "cases": [
  {
   "name": "Two poles, fast",
   "set": {
    "poles": 2,
    "n": 3600,
    "N": 14,
    "phi": 5,
    "kw": 0.93
   },
   "text": "Two poles need 3600 rpm for 60 Hz, and the extra flux lifts the line voltage to about 30 kV."
  },
  {
   "name": "Eight poles, slow",
   "set": {
    "poles": 8,
    "n": 900,
    "N": 8,
    "phi": 4,
    "kw": 0.93
   },
   "text": "Eight poles reach 60 Hz at only 900 rpm, and fewer turns give a lower voltage."
  },
  {
   "name": "Half speed",
   "set": {
    "poles": 4,
    "n": 900,
    "N": 14,
    "phi": 4,
    "kw": 0.93
   },
   "text": "Four poles at half speed give 30 Hz and half the starting voltage."
  }
 ],
 "verdict": [
  {
   "when": [
    "f",
    "<",
    59.5
   ],
   "text": "The frequency is too low for a 60 Hz grid, so the rotor needs more speed or more poles.",
   "tone": "bad"
  },
  {
   "when": [
    "f",
    ">",
    60.5
   ],
   "text": "The frequency is too high for a 60 Hz grid, so the rotor needs less speed or fewer poles.",
   "tone": "bad"
  },
  {
   "text": "The frequency matches a 60 Hz grid, so the voltage can now be set with turns, flux and winding factor.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Using pole pairs with the number 120. That formula needs the total number of poles.",
  "Mixing up phase and line voltage. In a star connection the line voltage is about 1.73 times larger.",
  "Counting the turns of all three phases. N is only the turns in series in one phase."
 ],
 "limits": "This is the voltage with no load connected. Voltage drop under load and magnetic saturation are left out. Some input combinations give voltages and frequencies far above those of normal power generators. The model shows separate pole pieces for every pole count, but fast steam units normally use a smooth round rotor."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const f=v.poles*v.n/120;
const T=1000/f;
const E=4.44*f*v.N*v.phi*v.kw/1000;
const VL=Math.sqrt(3)*E;
return {f,T,E,VL};
};

window.PROJECT.model=function(k,v,o){
k.view(0.5,0.38,1);
const S=k.group(0,0,0);
const G=k.group(0,0,0,S); G.rotation.y=Math.PI/2;
const D=Math.PI/180;
const pol=(r,a)=>[r*Math.cos(a*D),r*Math.sin(a*D)];
const flat=(pts,th,m,z,p)=>{
  const xs=pts.map(q=>q[0]), ys=pts.map(q=>q[1]);
  const cx=(Math.min(...xs)+Math.max(...xs))/2, cy=(Math.min(...ys)+Math.max(...ys))/2;
  return k.plate(pts.map(q=>[q[0]-cx,q[1]-cy]),th,m,cx,cy,z,p);
};
const phaseAt=(c,p)=>{const i=(Math.round((c-5)/10)+36)%36; return [0,2,1][Math.floor(((i*5*p)%360)/60)%3];};
// stator: one solid 270 degree section, cut at 90 and 180 degrees
const A0=180, A1=450;
const cring=(ro,ri)=>{const a=[]; for(let d=A0;d<=A1;d+=5) a.push(pol(ro,d)); for(let d=A1;d>=A0;d-=5) a.push(pol(ri,d)); return a;};
const lam=[];
for(let d=A0;d<=A1;d+=5) lam.push(pol(1.6,d));
lam.push(pol(1.1,A1));
for(let c=445;c>=185;c-=10) lam.push(pol(1.1,c+2.6),pol(1.34,c+2.1),pol(1.34,c-2.1),pol(1.1,c-2.6));
lam.push(pol(1.1,A0));
for(let i=0;i<6;i++) flat(lam,0.36,'steel',-1.05+i*0.42,G);
for(let i=0;i<5;i++) flat(lam,0.06,'darkSteel',-0.84+i*0.42,G);
flat(cring(1.74,1.6),2.46,'darkSteel',0,G);
for(const z of [-1.28,1.28]){
  flat(cring(1.86,1.6),0.1,'darkSteel',z,G);
  for(let d=195;d<=435;d+=20){const q=pol(1.8,d); k.cyl(0.04,0.2,'black',q[0],q[1],z,'z',G);}
}
// three-phase coils in the slots
const cols=['red','green','blue'];
const slots=[];
const pt=(r,a,z)=>{const q=pol(r,a); return [q[0],q[1],z];};
for(let c=185;c<=445;c+=10){
  const set=[], b=c===445?0.2:1;
  for(let m=0;m<3;m++){
    const g=k.group(0,0,0,G); g.rotation.z=c*D;
    k.box(0.2,0.075,2.76,cols[m],1.22,0,0,g);
    for(const s of [-1,1]) k.tube([pt(1.22,0,s*1.34),pt(1.24,3*b,s*1.5),pt(1.3,9*b,s*1.66),pt(1.38,14*b,s*1.6)],0.055,cols[m],g);
    set.push(g);
  }
  slots.push({c,set});
}
// rotor
const rot=k.group(0,0,0,G);
k.cyl(0.2,6,'steel',0,0,0.4,'z',rot);
k.cyl(0.52,2.5,'darkSteel',0,0,0,'z',rot);
const shoe=[];
for(let d=-17;d<=17;d+=2) shoe.push(pol(1.04,d));
shoe.push([0.9,0.28],[0.9,-0.28]);
const poles=[];
for(let i=0;i<8;i++){
  const g=k.group(0,0,0,rot);
  k.box(0.46,0.26,2.3,'darkSteel',0.69,0,0,g);
  flat(shoe,2.4,'steel',0,g);
  for(let j=0;j<3;j++){
    const x=0.65+j*0.09;
    for(const s of [-1,1]){
      k.box(0.07,0.07,2.42,'copper',x,s*0.17,0,g);
      k.box(0.07,0.41,0.07,'copper',x,0,s*1.2,g);
    }
  }
  poles.push(g);
}
// fans: hub on the shaft, backing ring, blades fixed to both
for(const z of [-1.74,1.74]){
  k.cyl(0.36,0.32,'darkSteel',0,0,z,'z',rot);
  k.pipe(0.94,0.3,0.05,'darkSteel',0,0,z-0.12,'z',rot);
  for(let i=0;i<12;i++){
    const b=k.group(0,0,0,rot); b.rotation.z=i*Math.PI/6;
    const w=k.box(0.6,0.05,0.24,'brass',0.615,0,z+0.02,b); w.rotation.z=0.3;
  }
}
// shaft coupling
k.cyl(0.42,0.12,'darkSteel',0,0,-2.52,'z',rot);
for(let i=0;i<6;i++) k.cyl(0.04,0.18,'brass',0.32*Math.cos(i*Math.PI/3),0.32*Math.sin(i*Math.PI/3),-2.53,'z',rot);
// bearings
for(const z of [-2.2,2.2]){
  k.pipe(0.4,0.21,0.36,'blue',0,0,z,'z',G);
  k.pipe(0.27,0.2,0.42,'brass',0,0,z,'z',G);
  k.box(0.7,1.42,0.32,'blue',0,-1.06,z,G);
  k.box(1.1,0.12,0.42,'blue',0,-1.69,z,G);
  for(const x of [-0.45,0.45]) k.cyl(0.05,0.1,'black',x,-1.6,z,'y',G);
}
// exciter on its own pedestal
k.cyl(0.55,0.72,'orange',0,0,2.85,'z',G);
for(const z of [2.47,3.23]) k.cyl(0.6,0.08,'darkSteel',0,0,z,'z',G);
for(let i=0;i<4;i++) k.ring(0.56,0.02,'darkSteel',0,0,2.64+i*0.14,'z',G);
k.box(0.8,1.27,0.5,'grey',0,-1.135,2.85,G);
// stator feet, sunk into the frame
for(const s of [-1,1]){
  k.box(0.5,0.82,2.4,'darkSteel',s*1.25,-1.355,0,G);
  k.box(0.8,0.1,2.4,'darkSteel',s*1.4,-1.7,0,G);
  for(const z of [-0.95,-0.32,0.32,0.95]) k.cyl(0.05,0.1,'black',s*1.65,-1.61,z,'y',G);
}
// upright terminal box sunk into the frame, with a lid and three flanged bushings
k.box(0.68,0.5,2.2,'grey',0.42,1.75,0,G);
k.box(0.76,0.06,2.28,'darkSteel',0.42,2.03,0,G);
for(let m=0;m<3;m++){
  const z=(m-1)*0.7;
  k.cyl(0.24,0.08,cols[m],0.42,2.1,z,'y',G);
  k.cyl(0.12,0.38,'white',0.42,2.32,z,'y',G);
  for(let j=0;j<3;j++) k.cyl(0.19,0.05,'white',0.42,2.21+j*0.11,z,'y',G);
  k.cyl(0.06,0.16,'copper',0.42,2.55,z,'y',G);
}
// leads from the terminal box to a coil of the same phase
const TA=77, leads=[];
for(const p of [2,4,6,8]){
  const g=k.group(0,0,0,G);
  for(let m=0;m<3;m++){
    let c=75;
    for(let q=75;q>=-35;q-=10){ if(phaseAt(q,p)===m){c=q; break;} }
    const a0=TA+(m-1)*6, a1=c+14, z=1.46+m*0.11;
    const pts=[pt(1.92,a0,1.05),pt(1.93,a0,1.36),pt(1.78,a0,z),pt(1.57,a0,z)];
    const n=Math.max(1,Math.ceil(Math.abs(a1-a0)/12));
    for(let j=1;j<=n;j++) pts.push(pt(1.56,a0+(a1-a0)*j/n,z));
    pts.push(pt(1.38,a1,1.6));
    k.tube(pts,0.035,cols[m],g);
  }
  leads.push({p,g});
}
k.box(3.7,0.2,6,'concrete',0,-1.85,0.35,G);
// labels: each leader ends on a white dot with a black rim
const mark=(name,x,y,z)=>{
  k.sphere(0.085,'black',x,y,z,S);
  const a=x+0.021, b=y+0.016, c=z+0.042;
  k.sphere(0.062,'glow:#ffffff',a,b,c,S);
  k.label(name,a,b,c,undefined,S);
};
mark('Stator core',-1.05,1.45,0.02);
mark('Rotor with field coils',-0.85,0.75,0.75);
mark('Three-phase coils',1.7,1.168,-0.57);
mark('Cooling fan',1.87,0.8,0.2);
mark('Exciter',2.92,0.3,0.47);
return (t,v,o)=>{
  S.scale.set(1.17,1.17,1.17); S.position.set(-0.03,0.5,0);
  rot.rotation.z=t*(0.2+1.4*v.n/3600);
  poles.forEach((g,i)=>{g.visible=i<v.poles; g.rotation.z=i*2*Math.PI/v.poles; g.scale.set(1,v.poles<=4?1.3:1,1);});
  slots.forEach(s=>{
    const ph=phaseAt(s.c,v.poles);
    s.set.forEach((g,m)=>{g.visible=m===ph;});
  });
  leads.forEach(l=>{l.g.visible=l.p===Number(v.poles);});
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=200, cy=210, p=v.poles, D=Math.PI/180;
const cols=[C.c,C.d,C.b];
const pt=(r,s,a)=>[cx+r*Math.cos(a)-s*Math.sin(a),cy+r*Math.sin(a)+s*Math.cos(a)];
const quad=(r1,r2,s1,s2,a,col,w,fill)=>path([pt(r1,s1,a),pt(r2,s1,a),pt(r2,s2,a),pt(r1,s2,a),pt(r1,s1,a)],col,w,fill);
circle(cx,cy,170,C.ink,C.steel);
circle(cx,cy,116,C.ink,C.paper);
for(let i=0;i<36;i++){
  const belt=Math.floor(((i*5*p)%360)/60), ph=[0,2,1][belt%3];
  quad(117,143,-6,6,(i*10+5-90)*D,C.ink,1,cols[ph]);
}
const hw=Math.min(26,100/p), ha=Math.min(0.6,Math.PI/p*0.65);
for(let i=0;i<p;i++){
  const a=-Math.PI/2+i*2*Math.PI/p, north=i%2===0, fill=north?'#59636e':'#e6eaee';
  quad(44,95,-hw,hw,a,C.ink,1.5,fill);
  for(const s of [-1,1]) quad(60,88,s*(hw+1),s*(hw+9),a,C.ink,1,C.copper);
  const sh=[];
  for(let j=0;j<=12;j++){const b=a-ha+2*ha*j/12; sh.push([cx+109*Math.cos(b),cy+109*Math.sin(b)]);}
  for(let j=12;j>=0;j--){const b=a-ha+2*ha*j/12; sh.push([cx+94*Math.cos(b),cy+94*Math.sin(b)]);}
  sh.push(sh[0]);
  path(sh,C.ink,1.5,fill);
}
circle(cx,cy,48,C.ink,'#aab3bc');
circle(cx,cy,22,C.ink,C.steel);
const ls=p<=4?20:16;
for(let i=0;i<p;i++){
  const q=pt(73,0,-Math.PI/2+i*2*Math.PI/p), north=i%2===0;
  text(north?'N':'S',q[0],q[1]+ls*0.36,north?'#ffffff':C.ink,ls,'center');
}
text(p+' poles at '+fmt(v.n,0)+' rpm',400,80,C.ink,20);
text('give '+fmt(o.f,1)+' Hz',400,110,C.b,20);
['A','B','C'].forEach((q,i)=>{
  box(400,164+i*36,20,20,C.ink,cols[i],3);
  text('Phase '+q+' coils',432,180+i*36,C.ink,17);
});
circle(329,300,3,C.ink,C.ink);
line(329,300,424,316,C.dim,1.5);
text('Stator core',432,322,C.dim,17);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const cx=148, cy=200, cols=[C.c,C.d,C.b], names=['A','B','C'];
const w=2*Math.sqrt(o.f/60), th=t*w, TP=2*Math.PI;
circle(cx,cy,108,C.ink,C.steel);
circle(cx,cy,68,C.ink,C.paper);
for(let i=0;i<3;i++){
  const a=-Math.PI/2+i*TP/3, e=Math.cos(th-i*TP/3);
  const ux=Math.cos(a), uy=Math.sin(a);
  for(const s of [1,-1]){
    circle(cx+s*88*ux,cy+s*88*uy,15+3*Math.abs(e),cols[i],'none');
    circle(cx+s*88*ux,cy+s*88*uy,14,C.ink,cols[i]);
  }
  text(names[i],cx+126*ux,cy+126*uy+8,cols[i],24,'center');
}
const a=-Math.PI/2+th;
const pt=(r,s)=>[cx+r*Math.cos(a)-s*Math.sin(a),cy+r*Math.sin(a)+s*Math.cos(a)];
path([pt(0,-25),pt(51,-25),pt(61,-11),pt(61,11),pt(51,25),pt(0,25),pt(0,-25)],C.ink,1.5,'#59636e');
path([pt(0,-25),pt(-51,-25),pt(-61,-11),pt(-61,11),pt(-51,25),pt(0,25),pt(0,-25)],C.ink,1.5,'#e6eaee');
circle(cx,cy,9,C.ink,C.steel);
const nn=pt(35,0), ss=pt(-35,0);
text('N',nn[0],nn[1]+8,'#ffffff',22,'center');
text('S',ss[0],ss[1]+8,C.ink,22,'center');
text('One pole pair shown',cx,350,C.dim,17,'center');
const x0=296, x1=600, amp=105, win=1/30;
line(x0,cy-118,x0,cy+118,C.dim,1.5);
line(x0,cy,x1,cy,C.dim,1.5);
for(let i=0;i<3;i++){
  const pts=[];
  for(let x=x0;x<=x1;x+=2){
    const ph=th-TP*o.f*win*(x1-x)/(x1-x0)-i*TP/3;
    pts.push([x,cy-amp*Math.cos(ph)]);
  }
  path(pts,cols[i],3,'none');
  circle(x1,cy-amp*Math.cos(th-i*TP/3),6,C.ink,cols[i]);
}
text('E = '+fmt(o.E,1)+' kV RMS at '+fmt(o.f,1)+' Hz',448,52,C.ink,20,'center');
dim(x0,355,x1,355,'33.3 ms');
};
