window.PROJECT={
 "title": "Two lamps in parallel behind one resistor",
 "summary": "A battery feeds two lamps side by side through one series resistor. This page finds the total resistance, the current in each lamp and the voltage the lamps get.",
 "hero": {
  "title": "The circuit on a board",
  "text": "Current leaves the battery, passes the wire-wound resistor and reaches the rear copper bar. There it splits between the two lamps, then joins again in the front bar. A lamp that takes more power has a larger glow with longer rays."
 },
 "drawing": {
  "title": "Circuit diagram",
  "text": "Both lamps connect to the same two points, so they get the same voltage. The series resistor carries the full current and takes the rest of the battery voltage."
 },
 "motion": {
  "title": "How the current splits",
  "text": "The dots show current leaving the top of the battery and dividing at the first lamp. The branch with less resistance has faster dots. The two lamp bars add up to the total bar."
 },
 "graph": {
  "title": "What the series resistor does",
  "text": "The curve starts at 0 Ω, where the lamps get the full battery voltage. The lamp voltage falls quickly at first, then more slowly as the series resistor grows."
 },
 "inputs": [
  {
   "key": "V",
   "label": "Battery voltage",
   "unit": "V",
   "min": 3,
   "max": 12,
   "step": 0.5,
   "value": 9
  },
  {
   "key": "Rs",
   "label": "Series resistor",
   "unit": "Ω",
   "min": 0,
   "max": 20,
   "step": 0.5,
   "value": 3
  },
  {
   "key": "R1",
   "label": "Lamp 1 resistance",
   "unit": "Ω",
   "min": 4,
   "max": 60,
   "step": 1,
   "value": 12
  },
  {
   "key": "R2",
   "label": "Lamp 2 resistance",
   "unit": "Ω",
   "min": 4,
   "max": 60,
   "step": 1,
   "value": 18
  }
 ],
 "outputs": [
  {
   "key": "Rt",
   "label": "Total resistance",
   "unit": "Ω",
   "digits": 2
  },
  {
   "key": "I",
   "label": "Battery current",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "VL",
   "label": "Lamp voltage",
   "unit": "V",
   "digits": 2
  },
  {
   "key": "I1",
   "label": "Lamp 1 current",
   "unit": "A",
   "digits": 2
  },
  {
   "key": "I2",
   "label": "Lamp 2 current",
   "unit": "A",
   "digits": 2
  }
 ],
 "assumptions": "Each lamp is treated as a fixed resistance. The battery voltage stays constant, and the battery and wires have no resistance of their own. The result note assumes 6 V lamps and accepts 4.5 V to 7.5 V.",
 "steps": [
  {
   "title": "Total resistance",
   "text": "Combine the two parallel lamps into one value, then add the series resistor.",
   "tex": "R_t=R_s+\\frac{R_1R_2}{R_1+R_2}",
   "key": "Rt"
  },
  {
   "title": "Battery current",
   "text": "Ohm's law for the whole circuit gives the current from the battery.",
   "tex": "I=\\frac{V}{R_t}",
   "key": "I"
  },
  {
   "title": "Lamp voltage",
   "text": "Subtract the voltage used by the series resistor.",
   "tex": "V_L=V-I R_s",
   "key": "VL"
  },
  {
   "title": "Lamp 1 current",
   "text": "Use the lamp voltage, not the battery voltage.",
   "tex": "I_1=\\frac{V_L}{R_1}",
   "key": "I1"
  },
  {
   "title": "Lamp 2 current",
   "text": "The second lamp has the same voltage. The two lamp currents add up to the battery current.",
   "tex": "I_2=\\frac{V_L}{R_2}",
   "key": "I2"
  }
 ],
 "plot": {
  "x": "Rs",
  "y": "VL"
 },
 "cases": [
  {
   "name": "Small series resistor",
   "set": {
    "V": 9,
    "Rs": 0.5,
    "R1": 12,
    "R2": 18
   },
   "text": "The lamps get almost the full battery voltage."
  },
  {
   "name": "Large series resistor",
   "set": {
    "V": 9,
    "Rs": 15,
    "R1": 12,
    "R2": 18
   },
   "text": "The resistor takes most of the voltage, so the lamps are dim."
  },
  {
   "name": "Uneven lamps",
   "set": {
    "V": 9,
    "Rs": 3,
    "R1": 6,
    "R2": 30
   },
   "text": "Lamp 1 carries five times the current of lamp 2 at the same voltage."
  }
 ],
 "verdict": [
  {
   "when": [
    "VL",
    ">",
    7.5
   ],
   "text": "This is too much voltage for 6 V lamps, and they may burn out early.",
   "tone": "bad"
  },
  {
   "when": [
    "VL",
    "<",
    4.5
   ],
   "text": "This is low for 6 V lamps, so they will look dim.",
   "tone": "bad"
  },
  {
   "text": "The voltage is in the accepted range for 6 V lamps.",
   "tone": "ok"
  }
 ],
 "mistakes": [
  "Adding the two lamp resistances as if they were in series. The parallel value is always smaller than the smaller lamp resistance.",
  "Using the battery voltage to find the lamp currents. The series resistor takes its share first.",
  "Forgetting to turn the result over after adding 1/R1 and 1/R2."
 ],
 "limits": "A real lamp filament has a much lower resistance when cold, so the current is higher for a moment at switch-on. A real battery also loses some voltage inside itself when current flows."
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const Rp=v.R1*v.R2/(v.R1+v.R2);
const Rt=v.Rs+Rp;
const I=v.V/Rt;
const VL=v.V-I*v.Rs;
const I1=VL/v.R1;
const I2=VL/v.R2;
return {Rt,I,VL,I1,I2};
};

window.PROJECT.model=function(k,v,o){
k.view(0.15,0.75,1);
k.box(5.8,0.24,3.2,'wood',0,-0.12,0);
for(const x of [-2.65,2.65]) for(const z of [-1.35,1.35]){
  k.cyl(0.16,0.14,'rubber',x,-0.31,z,'y');
  k.cyl(0.08,0.05,'steel',x,0.025,z,'y');
}
k.box(1.5,0.8,1.0,'black',-1.75,0.4,0.4);
k.box(1.52,0.3,1.02,'yellow',-1.75,0.42,0.4);
k.box(1.56,0.1,1.06,'darkSteel',-1.75,0.85,0.4);
for(const s of [[-2.15,'red'],[-1.35,'black']]){
  k.cyl(0.17,0.08,s[1],s[0],0.93,0.4,'y');
  k.cyl(0.07,0.2,'brass',s[0],1.02,0.4,'y');
  k.cyl(0.13,0.1,s[1],s[0],1.12,0.4,'y');
}
const rx=-1.45, ry=0.75, rz=-1.05;
k.cyl(0.25,1.5,'white',rx,ry,rz,'x');
k.coil(0.275,1.1,16,0.024,'copper',rx,ry,rz,'x');
for(const s of [-1,1]){
  const x=rx+s*0.68;
  k.pipe(0.3,0.24,0.12,'steel',x,ry,rz,'x');
  k.box(0.08,0.5,0.3,'darkSteel',x,0.25,rz);
  k.box(0.26,0.05,0.4,'darkSteel',x,0.025,rz);
  k.cyl(0.05,0.06,'steel',x+s*0.08,0.07,rz+0.12,'y');
  k.cyl(0.07,0.16,'brass',rx+s*0.82,ry,rz,'x');
}
for(const z of [-1.05,1.05]){
  k.box(2.6,0.07,0.2,'copper',1.2,0.155,z);
  for(const x of [0.2,1.3,2.35]) k.box(0.24,0.12,0.26,'black',x,0.06,z);
  for(const x of [0,0.45,2.15]) k.cyl(0.085,0.08,'brass',x,0.225,z,'y');
}
const lamps=[[0.45,-0.35],[2.15,0.35]];
const cores=[], rays=[];
const dn=Math.hypot(0.15,0.75,1);
for(const p of lamps){
  const x=p[0], z=p[1];
  k.cyl(0.52,0.16,'white',x,0.08,z,'y');
  k.cyl(0.32,0.26,'white',x,0.29,z,'y');
  k.cyl(0.23,0.34,'brass',x,0.55,z,'y');
  for(let i=0;i<4;i++) k.ring(0.235,0.022,'brass',x,0.46+i*0.075,z,'y');
  k.cone(0.22,0.26,0.2,'glass',x,0.82,z,'y');
  k.sphere(0.34,'glass',x,1.2,z);
  k.cyl(0.05,0.28,'white',x,0.84,z,'y');
  for(const s of [-1,1]){
    k.tube([[x+s*0.03,0.95,z],[x+s*0.09,1.06,z],[x+s*0.17,1.2,z]],0.012,'steel');
    k.cyl(0.08,0.1,'brass',x,0.21,z+s*0.43,'y');
    k.tube([[x,0.24,s*1.05],[x,0.24,z+s*0.43]],0.035,s<0?'red':'black');
  }
  k.coil(0.035,0.34,9,0.01,'gold',x,1.2,z,'x');
  cores.push(k.sphere(0.29,'glow:#ffc04d',x,1.2,z));
  const halo=k.group(x,1.2,z);
  halo.rotation.x=-Math.atan2(0.75,1);
  halo.rotation.y=Math.asin(0.15/dn);
  const set=[];
  for(let i=-6;i<=6;i++){
    const g=k.group(0,0,0,halo); g.rotation.z=i*Math.PI/9;
    set.push(k.cyl(0.03,0.4,'glow:#ff9d1e',0,0.62,0,'y',g));
  }
  rays.push(set);
}
k.tube([[-2.15,1.03,0.4],[-2.25,1.12,0.1],[-2.45,1.0,-0.45],[-2.47,0.82,-0.9],[-2.3,0.75,-1.05]],0.045,'red');
k.tube([[-0.6,0.75,-1.05],[-0.4,0.7,-1.05],[-0.2,0.38,-1.05],[0,0.24,-1.05]],0.045,'red');
const B=[[-1.35,1.03,0.4],[-0.7,1.35,0.6],[-0.6,0.3,1.05],[0,0.24,1.05]];
const lead=u=>{const q=1-u; return [0,1,2].map(i=>q*q*q*B[0][i]+3*q*q*u*B[1][i]+3*q*u*u*B[2][i]+u*u*u*B[3][i]);};
const pts=[]; for(let i=0;i<=16;i++) pts.push(lead(i/16));
k.tube(pts,0.045,'black');
const main=k.dots(7,0.07,'glow:#ffd34d');
const br=[k.dots(4,0.055,'glow:#ffd34d'),k.dots(4,0.055,'glow:#ffd34d')];
k.label('Series resistor',-1.6,1.04,-1.05);
k.label('Battery',-2.2,0.42,0.91);
const l1=k.label('Lamp 1',0.5,1.54,-0.35);
const l2=k.label('Lamp 2',2.45,1.25,0.45);
return (t,v,o)=>{
  const sp=0.25+0.3*o.I;
  main.forEach((d,i)=>{const s=(t*sp/1.8+i/main.length)%1, c=lead(1-s); d.position.set(c[0],c[1],c[2]);});
  [o.I1,o.I2].forEach((c,j)=>{
    const x=lamps[j][0], z=lamps[j][1];
    const rear=z-0.43+1.05, total=1.24;
    br[j].forEach((d,i)=>{
      const s=(t*sp*(c/o.I)+i*total/4)%total;
      d.position.set(x,0.24,s<rear?-1.05+s:z+0.43+(s-rear));
    });
    const q=Math.pow(o.VL*c,2.5), f=Math.max(0.02,q/(q+13));
    const g=(0.05+0.24*f)/0.29;
    cores[j].scale.set(g,g,g);
    rays[j].forEach(r=>{r.scale.set(1,f,1); r.position.set(0,0.42+0.2*f,0);});
  });
  l1.write('Lamp 1: '+fmt(o.I1,2)+' A');
  l2.write('Lamp 2: '+fmt(o.I2,2)+' A');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const top=130, bot=345, xb=90, x1=330, x2=480, ym=237, r=24;
line(xb,215,xb,top,C.ink,2.5); line(xb,top,170,top,C.ink,2.5);
line(250,top,x2,top,C.b,2.5);
for(const x of [x1,x2]){
  line(x,top,x,ym-r,C.b,2.5);
  line(x,ym+r,x,bot,C.ink,2.5);
  circle(x,ym,r,C.ink,'none');
  const q=r*0.707;
  line(x-q,ym-q,x+q,ym+q,C.ink,2); line(x-q,ym+q,x+q,ym-q,C.ink,2);
}
line(x2,bot,xb,bot,C.ink,2.5); line(xb,bot,xb,254,C.ink,2.5);
line(68,215,112,215,C.ink,2.5); line(79,228,101,228,C.ink,5);
line(xb,228,xb,241,C.ink,2);
line(68,241,112,241,C.ink,2.5); line(79,254,101,254,C.ink,5);
line(58,198,70,198,C.c,2); line(64,192,64,204,C.c,2);
box(170,top-12,80,24,C.ink,'none',0);
circle(x1,top,5,C.b,C.b); circle(x1,bot,5,C.ink,C.ink);
arrow(112,top,150,top,C.d,3);
text('V = '+fmt(v.V,1)+' V',124,241,C.ink,17);
text('Rs = '+fmt(v.Rs,1)+' Ω',210,top-26,C.ink,17,'center');
text('I = '+fmt(o.I,2)+' A',104,top+34,C.d,17);
text('VL = '+fmt(o.VL,2)+' V on both lamps',410,top-26,C.b,17,'center');
text('R1 = '+fmt(v.R1,0)+' Ω',360,ym-6,C.ink,16);
text('I1 = '+fmt(o.I1,2)+' A',360,ym+18,C.d,16);
text('R2 = '+fmt(v.R2,0)+' Ω',510,ym-6,C.ink,16);
text('I2 = '+fmt(o.I2,2)+' A',510,ym+18,C.d,16);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const top=70, bot=230, xb=60, x1=360, x2=520, ym=150, r=24;
path([[xb,ym-8],[xb,top],[x2,top],[x2,bot],[xb,bot],[xb,ym+8]],C.dim,2.5);
line(x1,top,x1,bot,C.dim,2.5);
const run=(pts,speed,col)=>{
  const seg=[]; let L=0;
  for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d;}
  const n=Math.max(1,Math.round(L/32));
  for(let j=0;j<n;j++){
    const s=(t*speed+j*L/n)%L;
    let start=0;
    for(let i=0;i<seg.length;i++){
      if(s>=start&&s<start+seg[i]){
        const f=(s-start)/seg[i], a=pts[i], b=pts[i+1];
        circle(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,5,'none',col);
      }
      start+=seg[i];
    }
  }
};
const sp=60+25*o.I;
run([[x1,bot],[xb,bot],[xb,top],[x1,top]],sp,C.d);
run([[x1,top],[x1,bot]],sp*o.I1/o.I,C.a);
run([[x1,top],[x2,top],[x2,bot],[x1,bot]],sp*o.I2/o.I,C.b);
box(xb-14,ym-7,28,14,'none',C.paper,0);
line(xb-22,ym-8,xb+22,ym-8,C.ink,2.5); line(xb-11,ym+8,xb+11,ym+8,C.ink,5);
box(170,top-12,80,24,C.ink,C.paper,0);
[[x1,o.I1],[x2,o.I2]].forEach(e=>{
  const x=e[0], q=r*0.707;
  circle(x,ym,r,'none',C.paper);
  ctx.save(); ctx.globalAlpha=Math.min(1,Math.sqrt(o.VL*e[1]/6)); circle(x,ym,r,'none','#ffc83d'); ctx.restore();
  circle(x,ym,r,C.ink,'none');
  line(x-q,ym-q,x+q,ym+q,C.ink,2); line(x-q,ym+q,x+q,ym-q,C.ink,2);
});
text('Battery',94,ym+6,C.ink,17);
text('Series resistor',210,top+38,C.ink,17,'center');
text('Lamp 1',392,ym+6,C.a,17);
text('Lamp 2',552,ym+6,C.b,17);
const bx=245, bw=355, w1=bw*o.I1/o.I, w2=bw*o.I2/o.I;
for(const y of [280,320,360]) box(bx,y,bw,20,'none','#e4e4e4',3);
box(bx,280,bw,20,'none',C.d,3);
box(bx,320,w1,20,'none',C.a,3);
box(bx+w1,360,w2,20,'none',C.b,3);
line(bx+w1,316,bx+w1,384,C.dim,1.5);
text('Total: '+fmt(o.I,2)+' A',40,296,C.d,17);
text('Lamp 1: '+fmt(o.I1,2)+' A',40,336,C.a,17);
text('Lamp 2: '+fmt(o.I2,2)+' A',40,376,C.b,17);
};
