window.PROJECT={
 "title": "Industrial control panel: layout and cabinet heat",
 "summary": "A control panel holds the power supply, controller, I/O modules and terminals on metal rails. This page checks two things: whether the I/O parts fit on their rail, and how warm the closed cabinet gets.",
 "hero": {
  "title": "The panel",
  "text": "The top rail holds the breakers, three contactors and the 24 V supply. The middle rail holds the controller and I/O modules, and the bottom rail holds one group of terminals for each module. Orange dots show signals moving along the blue wires from the terminals to the modules, and they are out of sight inside the wire duct. The doors are left off so the rails can be seen. The cabinet in this model stays at 0.6 m wide and 0.8 m high, but the number of modules and terminal groups follows the input."
 },
 "drawing": {
  "title": "Panel layout",
  "text": "This front view is drawn to scale from the chosen cabinet size. Slotted wire ducts run around the three rails. Each I/O module has its own group of terminals on the bottom rail, with an end plate and a gap between groups."
 },
 "motion": {
  "title": "How heat leaves the cabinet",
  "text": "This side view shows air warming at the devices, rising, and cooling as it sinks along the door. The heat then passes through the steel into the room. The dashed line marks the 55 °C limit used here for the devices."
 },
 "graph": {
  "title": "A taller cabinet runs cooler",
  "text": "The horizontal axis is the cabinet height in metres, and the vertical axis is the air temperature inside. A taller cabinet has more steel surface to give off heat, so the air is cooler. The curve flattens because each extra bit of height helps a little less."
 },
 "inputs": [
  {
   "key": "M",
   "label": "I/O modules",
   "unit": "pcs",
   "min": 2,
   "max": 12,
   "step": 1,
   "value": 8
  },
  {
   "key": "I",
   "label": "Load on the 24 V supply",
   "unit": "A",
   "min": 2,
   "max": 20,
   "step": 0.5,
   "value": 11
  },
  {
   "key": "W",
   "label": "Cabinet width",
   "unit": "m",
   "min": 0.5,
   "max": 1,
   "step": 0.05,
   "value": 0.6
  },
  {
   "key": "H",
   "label": "Cabinet height",
   "unit": "m",
   "min": 0.6,
   "max": 1.2,
   "step": 0.05,
   "value": 0.8
  },
  {
   "key": "Ta",
   "label": "Room temperature",
   "unit": "°C",
   "min": 15,
   "max": 45,
   "step": 1,
   "value": 28
  }
 ],
 "outputs": [
  {
   "key": "U",
   "label": "I/O rail used",
   "unit": "%",
   "digits": 0
  },
  {
   "key": "Q",
   "label": "Heat made inside",
   "unit": "W",
   "digits": 1
  },
  {
   "key": "A",
   "label": "Effective cooling area",
   "unit": "m²",
   "digits": 2
  },
  {
   "key": "dT",
   "label": "Temperature rise",
   "unit": "K",
   "digits": 1
  },
  {
   "key": "Ti",
   "label": "Air temperature inside",
   "unit": "°C",
   "digits": 1
  }
 ],
 "assumptions": "The cabinet is sealed, made of painted steel, mounted on a wall and 0.25 m deep. Its heat transfer coefficient is 5.5 W/m²K. The 24 V supply is 90 % efficient. Each 8-point I/O module gives off 3 W, the controller 10 W, and the breakers and contactors 15 W together. The controller is 100 mm wide and each module is 25 mm wide. Ducts and gaps take 100 mm of the cabinet width. The device limit is taken as 55 °C.",
 "steps": [
  {
   "title": "Rail used",
   "text": "Add the widths of the controller and modules in millimetres, then compare them with the free rail length.",
   "tex": "U=\\frac{100+25M}{1000W-100}\\times 100",
   "key": "U"
  },
  {
   "title": "Heat inside",
   "text": "Add the heat from the modules, the controller, the switching parts and the losses in the 24 V supply.",
   "tex": "Q=3M+10+15+24I\\left(\\frac{1}{0.9}-1\\right)",
   "key": "Q"
  },
  {
   "title": "Cooling area",
   "text": "The back is against a wall, so the formula gives less weight to the faces that cool poorly. D is the cabinet depth.",
   "tex": "A=1.4W(H+D)+1.8HD",
   "key": "A"
  },
  {
   "title": "Temperature rise",
   "text": "The air warms until the walls lose as much heat as the devices make.",
   "tex": "\\Delta T=\\frac{Q}{kA}",
   "key": "dT"
  },
  {
   "title": "Inside temperature",
   "text": "Add the rise to the room temperature.",
   "tex": "T_i=T_a+\\Delta T",
   "key": "Ti"
  }
 ],
 "plot": {
  "x": "H",
  "y": "Ti"
 },
 "limits": "The result is one average air temperature, so the top of a real cabinet will be warmer and spots near hot devices warmer still. Sunlight, fans and nearby cabinets are left out. Real heat values should come from the device data sheets.",
 "cases": [
  {
   "name": "Hot room, full load",
   "set": {
    "Ta": 45,
    "I": 20,
    "M": 12
   },
   "text": "Everything runs hard on a hot day."
  },
  {
   "name": "Small cabinet, 12 modules",
   "set": {
    "W": 0.5,
    "M": 12
   },
   "text": "The rail is completely full."
  },
  {
   "name": "Room to grow",
   "set": {
    "W": 1,
    "H": 1.2
   },
   "text": "More steel surface and a longer rail."
  }
 ],
 "verdict": [
  {
   "when": [
    "Ti",
    ">",
    55
   ],
   "text": "Above 55 °C. The panel needs a bigger cabinet, a fan or a cooler.",
   "tone": "bad"
  },
  {
   "when": [
    "U",
    ">",
    85
   ],
   "text": "It works, but there is almost no space on the rail for later changes.",
   "tone": "bad"
  },
  {
   "text": "Everything fits, and the air stays below 55 °C.",
   "tone": "ok"
  }
 ],
 "real": [
  "A cabinet maker gives the same basic formula and the value 5.5 W/m²K for sheet steel.",
  "Heat rises, so parts at the top run warmer than the average shown here. Put the hottest parts high and leave space around them."
 ],
 "mistakes": [
  "Counting all six sides as cooling surface. The side against the wall gives off little heat.",
  "Filling the rail completely. Leave spare space for new modules."
 ],
 "sources": [
  [
   "Rittal, climate control basics",
   "https://www.rittal.de/downloads/eBook/TSH/EN/climate_control/pubData/SEO/Page_6.html",
   "heat through a steel cabinet"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible';

window.PROJECT.compute=function(v){
const D=0.25, kc=5.5, eff=0.9;
const U=(100+25*v.M)/(1000*v.W-100)*100;
const Q=3*v.M+10+15+24*v.I*(1/eff-1);
const A=1.4*v.W*(v.H+D)+1.8*v.H*D;
const dT=Q/(kc*A);
const Ti=v.Ta+dT;
return {U,Q,A,dT,Ti};
};

window.PROJECT.model=function(k,v,o){
k.view(0.22,0.2,1);
// scale: 6 units = 1 m, so the body is 3.6 x 4.8 x 1.5 (0.60 x 0.80 x 0.25 m)
k.box(3.6,4.8,0.06,'grey',0,0,-0.57);
for(const s of [-1,1]){
  k.box(0.06,4.8,1.5,'grey',s*1.77,0,0.15);
  k.box(3.6,0.06,1.5,'grey',0,s*2.37,0.15);
  k.box(0.12,4.8,0.04,'grey',s*1.74,0,0.88);
  k.box(3.6,0.08,0.04,'grey',0,s*2.36,0.88);
  // hinge pins, doors left off
  for(const q of [-1,1]) k.cyl(0.045,0.3,'darkSteel',s*1.81,q*1.7,0.88,'y');
}
k.box(3.44,4.6,0.05,'white',0,0,-0.49);
for(const x of [-1.63,1.63]) for(const y of [-2.24,2.24]) k.cyl(0.035,0.05,'steel',x,y,-0.44,'z');
// wire ducts
for(const y of [2.16,0.72,-0.72,-2.16]){
  k.box(3.06,0.22,0.3,'grey',0,y,-0.31);
  k.box(3.06,0.24,0.03,'grey',0,y,-0.15);
  for(let i=0;i<19;i++) k.box(0.045,0.232,0.18,'darkSteel',-1.44+i*0.16,y,-0.32);
}
for(const x of [-1.63,1.63]){
  k.box(0.18,4.36,0.3,'grey',x,0,-0.31);
  k.box(0.2,4.36,0.03,'grey',x,0,-0.15);
}
// DIN rails
for(const y of [1.44,0,-1.44]){
  k.box(3.0,0.17,0.03,'steel',0,y,-0.45);
  for(const s of [-1,1]) k.box(3.0,0.04,0.03,'steel',0,y+s*0.095,-0.4);
  for(const x of [-1.47,1.47]) k.cyl(0.03,0.03,'darkSteel',x,y,-0.42,'z');
}
// top rail: breakers, three contactors, supply
for(let i=0;i<6;i++){
  const x=-1.416+i*0.108;
  k.box(0.1,0.51,0.36,'white',x,1.44,-0.2);
  k.box(0.1,0.24,0.1,'white',x,1.44,0.02);
  k.box(0.05,0.1,0.1,i===0?'red':'black',x,1.47,0.09);
  for(const s of [-1,1]) k.cyl(0.024,0.02,'steel',x,1.44+s*0.19,-0.015,'z');
  k.tube([[x,1.68,-0.1],[x,1.86,-0.07],[x,2.08,-0.2]],0.016,i%2?'black':'blue');
}
for(let i=0;i<3;i++){
  const x=-0.573+i*0.282;
  k.box(0.255,0.51,0.36,'darkSteel',x,1.44,-0.2);
  k.box(0.22,0.25,0.16,'black',x,1.44,0.04);
  k.box(0.09,0.09,0.03,'grey',x,1.44,0.13);
  for(let j=0;j<3;j++){
    const q=x-0.08+j*0.08;
    for(const s of [-1,1]) k.cyl(0.025,0.03,'brass',q,1.44+s*0.19,-0.01,'z');
    k.tube([[q,1.2,-0.08],[q,1.0,-0.07],[q,0.82,-0.2]],0.016,'black');
  }
}
const sx=0.42;
k.box(0.36,0.72,0.5,'steel',sx,1.44,-0.15);
for(const s of [-1,1]){
  k.box(0.32,0.13,0.04,'black',sx,1.44+s*0.27,0.11);
  for(let i=0;i<4;i++) k.cyl(0.025,0.03,'brass',sx-0.12+i*0.08,1.44+s*0.27,0.13,'z');
}
for(let i=0;i<4;i++) k.box(0.22,0.016,0.02,'darkSteel',sx-0.028,1.32+i*0.05,0.105);
k.sphere(0.022,'glow:#3ddc6b',sx+0.122,1.54,0.11);
for(const s of [-1,1]) k.tube([[sx+s*0.08,1.1,0.05],[sx+s*0.08,0.98,0.03],[sx+s*0.08,0.82,-0.18]],0.018,s<0?'red':'blue');
// signal wire curves as [y,z] points: the tubes and the moving dots share them
const bez=(c,q)=>[0,1].map(a=>(1-q)*(1-q)*c[0][a]+2*q*(1-q)*c[1][a]+q*q*c[2][a]);
const wire=(c,x,r,m,p)=>{
  const pts=[];
  for(let i=0;i<=10;i++){const b=bez(c,i/10); pts.push([x,b[0],b[1]]);}
  k.tube(pts,r,m,p);
};
const upC=[[-1.32,-0.09],[-1.05,0.04],[-0.80,-0.26]];
const downC=[[-1.56,-0.09],[-1.83,0.04],[-2.08,-0.26]];
const modC=[[-0.24,0.07],[-0.5,0.06],[-0.64,-0.3]];
// middle rail: controller and I/O modules
k.box(0.58,0.6,0.48,'darkSteel',-1.2,0,-0.18);
k.box(0.36,0.16,0.02,'glow:#7fc4e8',-1.2,0.16,0.07);
for(let i=0;i<2;i++) k.box(0.14,0.11,0.03,'black',-1.24+i*0.2,-0.18,0.07);
k.sphere(0.02,'glow:#3ddc6b',-1.0,0.0,0.07);
const mods=[], leds=[], mx=i=>-0.825+i*0.15;
for(let i=0;i<12;i++){
  const g=k.group(mx(i),0,0); mods.push(g);
  k.box(0.14,0.6,0.44,'grey',0,0,-0.2,g);
  k.box(0.14,0.05,0.02,i<6?'blue':'orange',0,0.265,0.03,g);
  k.box(0.1,0.28,0.06,'black',0,-0.13,0.04,g);
  for(let j=0;j<4;j++){
    const l=k.box(0.028,0.028,0.02,'glow:#3ddc6b',j%2?0.03:-0.03,0.17-Math.floor(j/2)*0.06,0.03,g);
    leds.push({l,i,j});
    k.cyl(0.014,0.02,'steel',0,-0.03-j*0.065,0.075,'z',g);
  }
  wire(modC,-0.03,0.015,'blue',g);
  wire(modC,0.03,0.015,'red',g);
}
// bottom rail: one terminal group per module, each with an end plate and a gap
const P0=0.36, cell=0.0576, sets=[];
const pitchOf=n=>Math.min(P0,3.0/n);
for(let i=0;i<12;i++){
  const g=k.group(-1.5+i*P0,0,0); sets.push(g);
  for(let j=0;j<4;j++){
    const x=(j+0.5)*cell;
    k.box(0.053,0.36,0.3,j===3?'blue':'grey',x,-1.44,-0.25,g);
    k.box(0.036,0.07,0.02,'white',x,-1.44,-0.095,g);
    for(const s of [-1,1]) k.cyl(0.019,0.02,'steel',x,-1.44+s*0.12,-0.095,'z',g);
  }
  k.box(0.0288,0.456,0.36,'black',4*cell+0.0144,-1.44,-0.22,g);
  wire(upC,0.5*cell,0.015,'blue',g);
  wire(upC,2.5*cell,0.015,'red',g);
  for(const j of [0,2]) wire(downC,(j+0.5)*cell,0.015,'black',g);
}
// cable glands: field cables turn straight back to the wall
for(let i=0;i<8;i++){
  const x=-1.3+i*0.33;
  k.cyl(0.09,0.05,'black',x,-2.425,-0.05,'y');
  k.cyl(0.065,0.04,'darkSteel',x,-2.46,-0.05,'y');
  k.tube([[x,-2.41,-0.05],[x,-2.46,-0.12],[x,-2.47,-0.35],[x,-2.47,-0.6]],0.036,i%2?'grey':'black');
}
const dots=k.dots(12,0.028,'orange');
// labels sit on the parts, each reached from the nearest side over empty panel
const count=q=>Math.max(1,Math.min(12,Math.round(q.M)));
k.label('24 V power supply',0.57,1.34,0.1);
k.label('Controller',-1.43,-0.1,0.065);
const lg=k.group(mx(count(v)-1),0,0);
// end clamp: seated on the rail, tight against the last module
k.box(0.05,0.32,0.28,'darkSteel',0.097,0,-0.27,lg);
k.cyl(0.017,0.02,'steel',0.097,0,-0.125,'z',lg);
k.label('I/O modules',0.055,0.215,0.025,undefined,lg);
const tg=k.group(-1.5+(count(v)-1)*pitchOf(count(v)),0,0);
k.label('Terminals',0.13,-1.44,-0.08,undefined,tg);
const temp=k.label('',-1.36,0.46,-0.46);
return (t,v,o)=>{
  const n=count(v), gp=pitchOf(n), sc=gp/P0;
  lg.position.x=mx(n-1);
  tg.position.x=-1.5+(n-1)*gp;
  mods.forEach((g,i)=>{g.visible=i<n;});
  sets.forEach((g,i)=>{g.visible=i<n; g.position.x=-1.5+i*gp; g.scale.x=sc;});
  leds.forEach(e=>{e.l.visible=Math.sin(t*(1.1+0.23*((e.i*5+e.j*3)%7))+e.i*1.7+e.j*2.3)>-0.3;});
  // each dot rides on the blue wire of its own group, and is hidden inside the duct
  dots.forEach((d,i)=>{
    const s=(t*0.28+i*0.137)%1;
    const first=s<0.45, last=s>0.58;
    d.visible=i<n&&(first||last);
    if(first){
      const b=bez(upC,s/0.45*0.92);
      d.position.set(-1.5+i*gp+0.5*cell*sc,b[0],b[1]);
    } else {
      const b=bez(modC,0.9*(1-Math.max(0,s-0.58)/0.42));
      d.position.set(mx(i)-0.03,b[0],b[1]);
    }
  });
  temp.write('Inside air '+fmt(o.Ti,1)+' °C');
};
};

window.PROJECT.draw=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
const w=v.W*1000, h=v.H*1000;
const s=Math.min(285/h,260/w);
const cw=w*s, ch=h*s, x0=285-cw/2, y0=198-ch/2;
const X=a=>x0+a*s, Y=b=>y0+b*s;
const part=(x,yc,pw,ph,fill)=>box(X(x),Y(yc)-ph*s/2,pw*s,ph*s,C.ink,fill,0);
text('Front view, doors removed',285,32,C.ink,18,'center');
box(x0,y0,cw,ch,C.ink,'#ffffff',2);
// ducts
for(const x of [5,w-45]) box(X(x),Y(10),40*s,(h-20)*s,C.dim,'#e4e6e8',0);
for(const f of [0.05,0.35,0.65,0.95]){
  const yc=f*h;
  box(X(45),Y(yc-20),(w-90)*s,40*s,C.dim,'#e4e6e8',0);
  for(let x=60;x<w-50;x+=25) line(X(x),Y(yc-20),X(x),Y(yc+20),'#b9bec3',1);
}
// rails
const r1=0.2*h, r2=0.5*h, r3=0.8*h;
for(const r of [r1,r2,r3]) box(X(50),Y(r-17),(w-100)*s,35*s,C.dim,'#cfd4d8',0);
// top rail: six breakers, three contactors, supply
for(let i=0;i<6;i++){ part(55+i*18,r1,18,85,'#ffffff'); part(60+i*18,r1,8,20,C.ink); }
for(let i=0;i<3;i++){
  const kx=183+i*47;
  part(kx,r1,43,90,'#ffffff');
  part(kx+7,r1,29,36,'#aeb7bf');
  for(let j=0;j<3;j++) for(const q of [-1,1]) circle(X(kx+9.5+j*12),Y(r1+q*32),Math.max(0.9,3.6*s),'none',C.ink);
}
part(340,r1,60,120,'#dfe5ea');
// I/O rail
part(50,r2,100,100,'#c9d8ea');
part(68,r2-18,64,30,'#ffffff');
const n=Math.round(v.M);
for(let i=0;i<n;i++){
  part(150+i*25,r2,25,100,'#dcebdc');
  part(156+i*25,r2+18,13,46,'#ffffff');
}
// terminals: one separate group per module, each closed by an end plate
const pitch=Math.min(60,(w-100)/n), gw=pitch*0.64;
const cells=gw*s>=12?4:2;
for(let i=0;i<n;i++){
  const gx=50+i*pitch;
  part(gx,r3,gw,60,'#f3dfc4');
  for(let j=1;j<cells;j++) line(X(gx+gw*j/cells),Y(r3-30),X(gx+gw*j/cells),Y(r3+30),C.ink,0.8);
  box(X(gx+gw),Y(r3-38),pitch*0.08*s,76*s,C.ink,C.ink,0);
}
// labels with leaders
const lx=452, re=x0+cw;
for(const r of [r1,r2,r3]) line(re+3,Y(r),lx-8,Y(r),C.dim,1.3);
text('Breakers, contactors',lx,Y(r1)+5,C.ink,16);
text('and 24 V supply',lx,Y(r1)+25,C.ink,16);
text('Controller and I/O',lx,Y(r2)+5,C.b,16);
text('Rail '+fmt(o.U,0)+' % used',lx,Y(r2)+26,o.U>90?C.c:C.b,16);
text('Terminals',lx,Y(r3)+5,C.ink,16);
// dimensions with extension lines from the cabinet corners
const dx=x0-34, dy=y0+ch+32, yb=y0+ch;
line(x0-4,y0,dx-6,y0,C.dim,1);
line(x0-4,yb,dx-6,yb,C.dim,1);
line(x0,yb+4,x0,dy+6,C.dim,1);
line(re,yb+4,re,dy+6,C.dim,1);
line(dx,y0+2,dx,yb-2,C.ink,1.2);
path([[dx,y0],[dx-3.5,y0+11],[dx+3.5,y0+11],[dx,y0]],C.ink,1,C.ink);
path([[dx,yb],[dx-3.5,yb-11],[dx+3.5,yb-11],[dx,yb]],C.ink,1,C.ink);
line(x0+2,dy,re-2,dy,C.ink,1.2);
path([[x0,dy],[x0+11,dy-3.5],[x0+11,dy+3.5],[x0,dy]],C.ink,1,C.ink);
path([[re,dy],[re-11,dy-3.5],[re-11,dy+3.5],[re,dy]],C.ink,1,C.ink);
ctx.save(); ctx.translate(dx-9,y0+ch/2); ctx.rotate(-Math.PI/2);
text(fmt(h,0)+' mm',0,0,C.ink,16,'center');
ctx.restore();
text(fmt(w,0)+' mm',x0+cw/2,dy-7,C.ink,16,'center');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,path,metal,hatch,dim,wave,fmt}=g;
// side view of a wall mounted cabinet
hatch(62,70,26,300);
line(88,70,88,370,C.ink,2);
const hot=Math.max(0,Math.min(1,o.dT/25));
box(90,90,220,260,C.ink,'rgba(230,110,50,'+(0.06+0.22*hot).toFixed(3)+')',3);
box(94,94,212,252,C.dim,'none',2);
metal(112,112,7,216,true,0);
for(const y of [150,220,290]){
  metal(119,y-9,7,18,true,0);
  box(126,y-24,56,48,C.ink,'#dfe5ea',3);
  box(172,y-14,5,5,'none',C.d,0);
  box(172,y-3,5,5,'none',C.d,0);
}
// circulating air
const xl=206, xr=284, yt=114, yb=326, ww=xr-xl, hh=yb-yt, per=2*(ww+hh);
const sp=30+o.Q*0.6;
for(let i=0;i<22;i++){
  let q=(t*sp+i*per/22)%per, x, y, col;
  if(q<hh){ x=xl; y=yb-q; col=q>hh*0.4?C.c:C.a; }
  else if(q<hh+ww){ x=xl+(q-hh); y=yt; col=C.c; }
  else if(q<2*hh+ww){ const e=q-hh-ww; x=xr; y=yt+e; col=e<hh*0.45?C.a:C.b; }
  else { x=xr-(q-2*hh-ww); y=yb; col=C.b; }
  circle(x,y,4,'none',col);
}
arrow(228,250,228,190,C.c,2.5);
arrow(262,190,262,250,C.b,2.5);
// heat leaving through door and top
const out=(x,y,dx,dy,ph)=>{
  for(let j=0;j<3;j++){
    const q=(t*0.55+ph+j/3)%1;
    ctx.save(); ctx.globalAlpha=1-q;
    circle(x+dx*q,y+dy*q,3+1.5*hot,'none',C.c);
    ctx.restore();
  }
};
[130,185,240,295].forEach((y,i)=>out(317,y,50,0,i*0.21));
[140,200,260].forEach((x,i)=>out(x,83,0,-24,i*0.27));
text('Devices make '+fmt(o.Q,0)+' W of heat',200,36,C.ink,18,'center');
// temperature bars, 0 to 80 °C
const base=330, full=225, yy=T=>base-full*Math.max(0,Math.min(80,T))/80;
const bar=(x,T,col,name,digits)=>{
  box(x,base-full,36,full,'none','#e3e5e7',4);
  box(x,yy(T),36,base-yy(T),'none',col,4);
  text(name,x+18,base+28,C.ink,17,'center');
  text(fmt(T,digits)+' °C',x+18,base-full-14,col,18,'center');
};
bar(415,v.Ta,C.b,'Room',0);
bar(500,o.Ti,o.Ti>55?C.c:C.a,'Inside',1);
const yl=yy(55);
ctx.save(); ctx.setLineDash([6,4]); line(492,yl,546,yl,C.ink,2); ctx.restore();
text('Limit',554,yl-5,C.ink,16);
text('55 °C',554,yl+16,C.ink,16);
};
