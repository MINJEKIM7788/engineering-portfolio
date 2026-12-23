window.PROJECT={
 "title": "Three-phase transformer: what happens when loads are not equal",
 "summary": "Three phases should share the work. I tested one transformer in seven ways and measured every phase, with a lab partner. Here you can see how the busy phase ends up with the lowest voltage.",
 "hero": {
  "title": "One transformer, three lamps",
  "text": "Each phase has its own pair of coils and feeds its own lamp. A brighter lamp and bigger moving dots mean more current. The lamps stand for the loads in my test."
 },
 "drawing": {
  "title": "How far is each voltage from the average?",
  "text": "The dashed line is the average of the three voltages. The largest gap from that line, divided by the average, is the voltage unbalance."
 },
 "motion": {
  "title": "Three currents over time",
  "text": "Each wave is as tall as the current I measured. The waves are drawn one third of a turn apart, which is the ideal case. The motion is slowed down."
 },
 "graph": {
  "title": "One phase moves away from the others",
  "text": "The unbalance is lowest when phase A sits between the other two voltages. It grows as phase A moves away on either side."
 },
 "inputs": [
  {
   "key": "Va",
   "label": "Phase A voltage",
   "unit": "V",
   "min": 200,
   "max": 245,
   "step": 0.1,
   "value": 216.1
  },
  {
   "key": "Vb",
   "label": "Phase B voltage",
   "unit": "V",
   "min": 200,
   "max": 245,
   "step": 0.1,
   "value": 214.6
  },
  {
   "key": "Vc",
   "label": "Phase C voltage",
   "unit": "V",
   "min": 200,
   "max": 245,
   "step": 0.1,
   "value": 211
  },
  {
   "key": "Ia",
   "label": "Phase A current",
   "unit": "mA",
   "min": 50,
   "max": 240,
   "step": 0.1,
   "value": 226.5
  },
  {
   "key": "Ib",
   "label": "Phase B current",
   "unit": "mA",
   "min": 50,
   "max": 240,
   "step": 0.1,
   "value": 223.1
  },
  {
   "key": "Ic",
   "label": "Phase C current",
   "unit": "mA",
   "min": 50,
   "max": 240,
   "step": 0.1,
   "value": 231.6
  }
 ],
 "outputs": [
  {
   "key": "Vm",
   "label": "Average voltage",
   "unit": "V",
   "digits": 1
  },
  {
   "key": "Vu",
   "label": "Voltage unbalance",
   "unit": "%",
   "digits": 2
  },
  {
   "key": "Im",
   "label": "Average current",
   "unit": "mA",
   "digits": 1
  },
  {
   "key": "Iu",
   "label": "Current unbalance",
   "unit": "%",
   "digits": 1
  },
  {
   "key": "heat",
   "label": "Extra heating in a motor",
   "unit": "%",
   "digits": 1
  }
 ],
 "assumptions": "The currents were measured on the input side and the voltages on the output side. All values are meter readings at 60 Hz.",
 "steps": [
  {
   "title": "Average voltage",
   "text": "Add the three voltages and divide by three.",
   "tex": "V_{avg}=\\frac{V_A+V_B+V_C}{3}",
   "key": "Vm"
  },
  {
   "title": "Voltage unbalance",
   "text": "Take the largest gap from the average, and divide it by the average.",
   "tex": "U_V=\\frac{\\max|V-V_{avg}|}{V_{avg}}\\times 100",
   "key": "Vu"
  },
  {
   "title": "Average current",
   "text": "Do the same with the three currents.",
   "tex": "I_{avg}=\\frac{I_A+I_B+I_C}{3}",
   "key": "Im"
  },
  {
   "title": "Current unbalance",
   "text": "The same rule shows how unevenly the phases share the work.",
   "tex": "U_I=\\frac{\\max|I-I_{avg}|}{I_{avg}}\\times 100",
   "key": "Iu"
  },
  {
   "title": "Extra motor heating",
   "text": "A common rule for a three-phase motor on this supply: its temperature rise grows by about twice the unbalance squared.",
   "tex": "\\Delta T_{\\%}\\approx 2\\,U_V^2",
   "key": "heat"
  }
 ],
 "plot": {
  "x": "Va",
  "y": "Vu"
 },
 "limits": "No motor was connected in my test, so the heating number is only an example. The motor rule is written for voltages between two lines, and I measured one voltage per phase. Phase angles were not recorded. The names of the tests follow my lab sheet.",
 "cases": [
  {
   "name": "Star, equal",
   "set": {
    "Va": 216.1,
    "Vb": 214.6,
    "Vc": 211,
    "Ia": 226.5,
    "Ib": 223.1,
    "Ic": 231.6
   },
   "text": "All three voltages stay close together."
  },
  {
   "name": "Star, unequal",
   "set": {
    "Va": 219.3,
    "Vb": 216.7,
    "Vc": 230.3,
    "Ia": 191.7,
    "Ib": 201.5,
    "Ic": 95.8
   },
   "text": "Phase C carries half the current, so its voltage stays higher."
  },
  {
   "name": "Star, one phase",
   "set": {
    "Va": 220.2,
    "Vb": 235.5,
    "Vc": 234.9,
    "Ia": 157.8,
    "Ib": 89.5,
    "Ic": 70.2
   },
   "text": "Phase A does most of the work, so it has the lowest voltage."
  },
  {
   "name": "One phase + neutral",
   "set": {
    "Va": 218.1,
    "Vb": 235.9,
    "Vc": 236.5,
    "Ia": 165,
    "Ib": 76,
    "Ic": 65
   },
   "text": "The other two currents fall a little, but the voltages do not move closer."
  },
  {
   "name": "Delta, equal",
   "set": {
    "Va": 215.5,
    "Vb": 214.7,
    "Vc": 210.9,
    "Ia": 230,
    "Ib": 232,
    "Ic": 229
   },
   "text": "The three currents are almost the same."
  },
  {
   "name": "Delta, unequal 1",
   "set": {
    "Va": 220.5,
    "Vb": 214.4,
    "Vc": 231.7,
    "Ia": 131,
    "Ib": 215,
    "Ic": 140
   },
   "text": "Phase B carries the most current and has the lowest voltage."
  },
  {
   "name": "Delta, unequal 2",
   "set": {
    "Va": 221.2,
    "Vb": 221.4,
    "Vc": 221.5,
    "Ia": 130,
    "Ib": 141,
    "Ic": 121
   },
   "text": "The three voltages match almost exactly."
  }
 ],
 "verdict": [
  {
   "when": [
    "Vu",
    ">",
    5
   ],
   "text": "Above 5%. Motors should not run on a supply like this.",
   "tone": "bad"
  },
  {
   "when": [
    "Vu",
    ">",
    1
   ],
   "text": "Above 1%. A motor on this supply would need to run below full power.",
   "tone": "bad"
  },
  {
   "text": "Below 1%. This is a well-balanced supply.",
   "tone": "ok"
  }
 ],
 "real": [
  "Electricians spread single-phase loads over all three phases, so no phase does most of the work.",
  "A small voltage unbalance can cause a current unbalance 6 to 10 times larger in a motor."
 ],
 "mistakes": [
  "Looking only at the average. Three uneven voltages can have a perfect average.",
  "Comparing the highest voltage with the lowest. The rule uses the largest gap from the average."
 ],
 "sources": [
  [
   "U.S. Department of Energy, voltage unbalance",
   "https://www.osti.gov/biblio/1056722",
   "the heating rule and the effect on motor current"
  ],
  [
   "ABB, three-phase voltage imbalance",
   "https://library.e.abb.com/public/772bbffb5d6f41ffb88fc5d9da927dfd/LVD-EOTKN113U-EN_Three_Phase_Voltage_Imbalance_A.pdf",
   "how unbalance is calculated and why it matters"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not tested';

window.PROJECT.compute=function(v){
const V=[v.Va,v.Vb,v.Vc],I=[v.Ia,v.Ib,v.Ic],m=a=>(a[0]+a[1]+a[2])/3,u=a=>100*Math.max(...a.map(x=>Math.abs(x-m(a))))/m(a);
return {Vm:m(V),Vu:u(V),Im:m(I),Iu:u(I),heat:2*u(V)**2};
};

window.PROJECT.model=function(k,v,o){
k.view(.25,.42,1);
k.box(7.4,.2,4.4,'black',0,.1,.55);for(const x of [-3.4,3.4])for(const z of [-1.35,2.45])k.cyl(.1,.08,'steel',x,.24,z,'y');
const X=[-2.1,0,2.1],y0=.3,z0=-.55;
for(let i=0;i<9;i++){const z=z0-.4+i*.1,m=i%2?'steel':'darkSteel';k.box(5,.5,.09,m,0,y0+.25,z);k.box(5,.5,.09,m,0,y0+2.75,z);for(const x of X)k.box(.6,2,.09,m,x*.98,y0+1.5,z)}
for(const y of [y0+.25,y0+2.75])for(const s of [-1,1])k.box(5.2,.2,.1,'grey',0,y,z0+s*.5);
X.forEach((x,p)=>{x*=.98;k.pipe(.56,.5,1.85,'white',x,y0+1.5,z0,'y');k.coil(.6,1.7,15,.05,'copper',x,y0+1.5,z0,'y');k.pipe(.76,.72,1.8,'glass',x,y0+1.5,z0,'y');k.coil(.82,1.7,22,.032,'orange',x,y0+1.5,z0,'y');for(const y of [y0+.54,y0+2.46])k.cyl(.92,.06,'black',x,y,z0,'y')});
const wire=['red','black','blue'],P=[],lamp=[],dots=[],lab=[];
X.forEach((x,p)=>{x*=.98;const a=[[x+.5,y0+2.3,z0+.68],[x+.55,y0+2,z0+1.15],[x+.5,.62,z0+1.6],[x,.42,1.45]];k.tube(a,.045,wire[p]);P.push(a);
 k.cyl(.3,.16,'black',x,.28,1.75,'y');k.cyl(.17,.24,'brass',x,.47,1.75,'y');k.sphere(.36,'glass',x,.92,1.75);lamp.push(k.sphere(.2,'glow:#ffb52e',x,.92,1.75));k.tube([[x-.1,.6,1.75],[x-.08,.85,1.75],[x+.08,.85,1.75],[x+.1,.6,1.75]],.018,'steel');
 dots.push(k.dots(6,.085,'glow:#ff9a2e'));lab.push(k.label('Phase '+'ABC'[p],x,.95,2.05))});
k.tube([[-2.06,.3,2.05],[-2.06,.27,2.35],[0,.27,2.38],[2.06,.27,2.35],[2.06,.3,2.05]],.04,'grey');k.tube([[0,.3,2.05],[0,.27,2.38]],.04,'grey');
k.label('Steel core with three legs',-1.1,y0+2.8,z0+.5);k.label('Input and output coils',2.75,y0+1.7,z0+.3);
const at=(a,s)=>{const L=[];let T=0;for(let i=1;i<a.length;i++){const d=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1],a[i][2]-a[i-1][2]);L.push(d);T+=d}s*=T;for(let i=0;i<L.length;i++){if(s<=L[i]||i===L.length-1){const q=Math.min(1,s/L[i]);return a[i].map((e,j)=>e+(a[i+1][j]-e)*q)}s-=L[i]}};
return (t,v)=>{[v.Ia,v.Ib,v.Ic].forEach((I,p)=>{const w=t*2-p*2*Math.PI/3,r=I/230;lamp[p].scale.setScalar((.35+1.15*r)*(.92+.08*Math.cos(2*w)));lab[p].write('Phase '+'ABC'[p]+': '+fmt(I,0)+' mA');
 dots[p].forEach((d,i)=>{const s=((i+.5)/6+.07*Math.sin(w)+1)%1;d.position.set(...at(P[p],s));d.scale.setScalar(.35+1.1*r)})})};
};

window.PROJECT.draw=function(g){
const {ctx,v,o,C,line,text,circle,fmt}=g;
const V=[v.Va,v.Vb,v.Vc],Y=q=>340-(q-198)/50*270,col=[C.c,C.ink,C.b],big=V.map((q,i)=>[Math.abs(q-o.Vm),i]).sort((a,b)=>b[0]-a[0])[0][1];
for(let q=200;q<=245;q+=10){line(80,Y(q),620,Y(q),C.grid,1.5);text(q+' V',68,Y(q)+6,C.dim,16,'right')}
const a=Y(o.Vm);ctx.setLineDash([9,7]);line(80,a,620,a,C.ink,2.5);ctx.setLineDash([]);
V.forEach((q,i)=>{const x=170+i*180,y=Y(q);line(x,a,x,y,i===big?C.a:C.dim,i===big?8:4);circle(x,y,13,col[i],col[i]);text('Phase '+'ABC'[i],x,374,C.ink,18,'center');text(fmt(q,1)+' V',x,q<o.Vm?y+34:y-22,C.ink,18,'center');
 if(i===big)text('Largest gap '+fmt(Math.abs(q-o.Vm),1)+' V',x,398,C.a,17,'center')});
text('Average '+fmt(o.Vm,1)+' V',80,34,C.ink,18);text('Unbalance '+fmt(o.Vu,2)+' %',620,34,C.a,19,'right');
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,C,line,text,path,circle,fmt}=g;
const I=[v.Ia,v.Ib,v.Ic],col=[C.c,C.ink,C.b],m=205;line(70,m,520,m,C.dim,2);
I.forEach((q,p)=>{const A=q/240*140,f=x=>m-A*Math.sin(x/450*4*Math.PI+t*1.6-p*2*Math.PI/3),s=[];for(let x=0;x<=450;x+=3)s.push([70+x,f(x)]);path(s,col[p],4);circle(520,f(450),8,col[p],col[p])});
I.forEach((q,p)=>{const y=100+p*90;line(548,y,574,y,col[p],5);text('Phase '+'ABC'[p],548,y+26,C.ink,17);text(fmt(q,0)+' mA',548,y+48,C.ink,17)});
text('Current',70,40,C.ink,18);text('Unbalance '+fmt(o.Iu,1)+' %',320,392,C.a,19,'center');
};
