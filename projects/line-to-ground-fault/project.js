window.PROJECT={
 "title": "Single line-to-ground fault current",
 "summary": "One phase of a power line touches ground. This page finds the current that flows into the fault and compares it with a three-phase fault at the same bus.",
 "why": "Breakers and protection relays must be set for the fault currents they will see. Near a solidly grounded transformer, a one-phase fault can draw more current than a three-phase fault.",
 "inputs": [
  {
   "key": "X1",
   "label": "Positive-sequence reactance X1",
   "unit": "pu",
   "min": 0.05,
   "max": 0.4,
   "step": 0.01,
   "value": 0.18
  },
  {
   "key": "X2",
   "label": "Negative-sequence reactance X2",
   "unit": "pu",
   "min": 0.05,
   "max": 0.4,
   "step": 0.01,
   "value": 0.17
  },
  {
   "key": "X0",
   "label": "Zero-sequence reactance X0",
   "unit": "pu",
   "min": 0.02,
   "max": 0.8,
   "step": 0.01,
   "value": 0.09
  },
  {
   "key": "Xf",
   "label": "Fault reactance Xf",
   "unit": "pu",
   "min": 0,
   "max": 0.2,
   "step": 0.01,
   "value": 0.02
  },
  {
   "key": "Vb",
   "label": "Base voltage, line to line",
   "unit": "kV",
   "min": 13.8,
   "max": 500,
   "step": 0.1,
   "value": 120
  }
 ],
 "outputs": [
  {
   "key": "Xs",
   "label": "Total series reactance",
   "unit": "pu",
   "digits": 3
  },
  {
   "key": "I1",
   "label": "Each sequence current",
   "unit": "pu",
   "digits": 3
  },
  {
   "key": "Ifp",
   "label": "Line-to-ground fault current",
   "unit": "pu",
   "digits": 3
  },
  {
   "key": "Ib",
   "label": "Base current",
   "unit": "A",
   "digits": 1
  },
  {
   "key": "If",
   "label": "Line-to-ground fault current",
   "unit": "kA",
   "digits": 3
  },
  {
   "key": "I3",
   "label": "Three-phase fault current",
   "unit": "pu",
   "digits": 3
  }
 ],
 "theory": [
  {
   "text": "A fault on one phase makes the three-phase system unbalanced. Symmetrical components split it into three balanced networks: positive, negative and zero sequence. Each has its own reactance, seen from the faulted bus.",
   "tex": "I_a=I_{a0}+I_{a1}+I_{a2}"
  },
  {
   "text": "For phase a touching ground, the other two phases carry no fault current. This makes the three sequence currents equal, so the three networks connect in series. The fault reactance appears three times.",
   "tex": "I_{a0}=I_{a1}=I_{a2}=\\frac{V_{pre}}{j(X_1+X_2+X_0+3X_f)}"
  },
  {
   "text": "The voltage before the fault is fixed at 1.0 pu. The power base is fixed at 100 MVA, three-phase. All reactances are on this base. The results give current magnitudes.",
   "tex": "I_{base}=\\frac{S_{base}}{\\sqrt{3}\\,V_{base}}"
  },
  {
   "text": "A three-phase fault is balanced, so it uses only the positive-sequence network. Here it is taken as a solid fault, with no fault reactance.",
   "tex": "I_{3\\phi}=\\frac{V_{pre}}{X_1}"
  }
 ],
 "steps": [
  {
   "title": "Add the series reactances",
   "tex": "X_s=X_1+X_2+X_0+3X_f",
   "key": "Xs"
  },
  {
   "title": "Find the sequence current",
   "tex": "I_{a1}=\\frac{1.0}{X_s}",
   "key": "I1"
  },
  {
   "title": "Add the three sequence currents",
   "tex": "I_f=3I_{a1}",
   "key": "Ifp"
  },
  {
   "title": "Find the base current in amperes",
   "tex": "I_{base}=\\frac{100\\times 10^6}{\\sqrt{3}\\,V_{base}\\times 10^3}",
   "key": "Ib"
  },
  {
   "title": "Convert the fault current to kiloamperes",
   "tex": "I_{f,kA}=\\frac{I_f\\,I_{base}}{1000}",
   "key": "If"
  },
  {
   "title": "Compare with a three-phase fault",
   "tex": "I_{3\\phi}=\\frac{1.0}{X_1}",
   "key": "I3"
  }
 ],
 "plot": {
  "x": "X0",
  "y": "Ifp"
 },
 "takeaways": [
  "A larger zero-sequence reactance gives a smaller line-to-ground fault current.",
  "The line-to-ground current is the larger of the two when X2 + X0 + 3Xf is less than 2X1.",
  "The base voltage changes the current in kA, but not the current in pu."
 ],
 "limits": "The model uses reactances only and ignores resistance, load current and line charging. It assumes 1.0 pu voltage before the fault and a 100 MVA base. It gives the steady AC value in RMS, without the DC offset or the change in machine reactance over time. Any neutral grounding reactance must already be included in X0, as three times its value. Voltages on the healthy phases are not calculated."
};
window.PROJECT.compute=function(v){
const Xs=v.X1+v.X2+v.X0+3*v.Xf;
const I1=1/Xs;
const Ifp=3*I1;
const Ib=100*1000/(Math.sqrt(3)*v.Vb);
const If=Ifp*Ib/1000;
const I3=1/v.X1;
return {Xs,I1,Ifp,Ib,If,I3};
};
window.PROJECT.scene=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,wave,fmt}=g;
const w=t*3, s=Math.sin(w);
const level=Math.min(o.Ifp/25,1);
box(30,45,80,270,C.dim);
text('Source',70,185,C.ink,17,'center');
line(110,70,520,70,C.dim,3);
line(110,115,520,115,C.dim,3);
line(110,175,520,175,C.a,4);
line(110,300,520,300,C.d,3);
text('phase b',525,75,C.dim,15);
text('phase c',525,120,C.dim,15);
text('phase a',525,180,C.a,15);
text('ground',525,305,C.d,15);
text('Phases b and c: no fault current',250,98,C.dim,15,'center');
line(400,175,400,200,C.c,4);
const j=6*Math.sin(t*23);
line(400,200,390+j,215,C.c,3);
line(390+j,215,410-j,230,C.c,3);
line(410-j,230,400,245,C.c,3);
box(388,245,24,35,C.c);
line(400,280,400,300,C.c,4);
circle(400,175,5+7*Math.abs(s),C.c,C.c);
text('Fault',420,215,C.c,17);
text('Xf = '+fmt(v.Xf,2)+' pu',420,265,C.ink,15);
const top=290, down=125, total=top+down+top;
const shift=(8+40*level)*s;
for(let i=0;i<20;i++){
const d=((i*total/20+shift)%total+total)%total;
let x, y;
if(d<top){x=110+d;y=175;}else if(d<top+down){x=400;y=175+d-top;}else{x=400-(d-top-down);y=300;}
circle(x,y,4,C.ink,C.ink);
}
text('Fault current',245,230,C.dim,16,'center');
text(fmt(o.If,2)+' kA',245,265,C.a,28,'center');
const bigger=o.Ifp>o.I3+0.001, same=Math.abs(o.Ifp-o.I3)<=0.001;
text(same?'Same as a three-phase fault':bigger?'Larger than a three-phase fault':'Smaller than a three-phase fault',270,355,bigger?C.c:C.b,19,'center');
text('Shown in slow motion',270,395,C.dim,15,'center');
text('Phase a current',755,30,C.ink,16,'center');
wave(590,90,330,8+34*level,w,3,C.a);
const m=Math.max(o.Ifp,o.I3);
text('Line to ground: '+fmt(o.Ifp,2)+' pu',590,165,C.ink,16);
box(590,177,330*o.Ifp/m,20,C.a,C.a);
text('Three-phase: '+fmt(o.I3,2)+' pu',590,230,C.ink,16);
box(590,242,330*o.I3/m,20,C.b,C.b);
text('Three equal sequence currents add',755,305,C.ink,16,'center');
const L=52*s;
line(755,325,755,360,C.dim,1);
if(Math.abs(L)>3){
arrow(755,342,755+L,342,C.a,5);
arrow(755+L,342,755+2*L,342,C.b,5);
arrow(755+2*L,342,755+3*L,342,C.d,5);
}
text('Ia0 + Ia1 + Ia2 = Ia',755,390,C.dim,16,'center');
};
