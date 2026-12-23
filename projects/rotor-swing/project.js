window.PROJECT={
 "title": "Rotor swing during a fault",
 "summary": "A fault stops a generator from sending power, so its rotor speeds up. This page shows how far the rotor angle moves before the breaker clears the fault.",
 "why": "If the rotor angle moves too far, the generator loses step with the grid and must be disconnected. This is why protection engineers count breaker time in cycles.",
 "inputs": [
  {
   "key": "H",
   "label": "Inertia constant H",
   "unit": "s",
   "min": 2,
   "max": 9,
   "step": 0.1,
   "value": 4.2
  },
  {
   "key": "Pm",
   "label": "Mechanical power",
   "unit": "pu",
   "min": 0.3,
   "max": 1.1,
   "step": 0.01,
   "value": 0.85
  },
  {
   "key": "cyc",
   "label": "Fault duration",
   "unit": "cycles",
   "min": 1,
   "max": 15,
   "step": 1,
   "value": 6
  },
  {
   "key": "f",
   "label": "System frequency",
   "unit": "Hz",
   "min": 50,
   "max": 60,
   "step": 10,
   "value": 60
  }
 ],
 "outputs": [
  {
   "key": "tc",
   "label": "Fault duration in seconds",
   "unit": "s",
   "digits": 3
  },
  {
   "key": "acc",
   "label": "Rotor acceleration",
   "unit": "rad/s²",
   "digits": 2
  },
  {
   "key": "dd",
   "label": "Increase in rotor angle",
   "unit": "degrees",
   "digits": 2
  }
 ],
 "theory": [
  {
   "text": "A generator rotor is a heavy spinning mass. In steady operation, the turbine power going in equals the electrical power going out.",
   "tex": "\\frac{2H}{\\omega_s}\\frac{d^2\\delta}{dt^2}=P_m-P_e"
  },
  {
   "text": "With a three-phase fault at the terminals, the electrical power falls to zero. All the turbine power then accelerates the rotor.",
   "tex": "\\frac{d^2\\delta}{dt^2}=\\frac{\\pi f}{H}P_m"
  }
 ],
 "steps": [
  {
   "title": "Change cycles to seconds",
   "tex": "t_c=\\frac{\\text{cycles}}{f}",
   "key": "tc"
  },
  {
   "title": "Find the acceleration",
   "tex": "\\alpha=\\frac{\\pi f}{H}P_m",
   "key": "acc"
  },
  {
   "title": "Find the angle increase",
   "tex": "\\Delta\\delta=\\frac{1}{2}\\alpha t_c^2\\times\\frac{180}{\\pi}",
   "key": "dd"
  }
 ],
 "plot": {
  "x": "cyc",
  "y": "dd"
 },
 "takeaways": [
  "The angle grows with the square of the fault time, so clearing twice as fast gives one quarter of the movement.",
  "A larger inertia constant gives a slower swing."
 ],
 "limits": "The model assumes zero electrical power during the fault, constant turbine power and no damping. It finds the angle at clearing, not whether the machine is stable afterwards."
};
window.PROJECT.compute=function(v){
const tc=v.cyc/v.f;
const acc=Math.PI*v.f*v.Pm/v.H;
const dd=0.5*acc*tc*tc*180/Math.PI;
return {tc,acc,dd};
};
window.PROJECT.scene=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,wave,fmt}=g;
const T=4, p=(t%T)/T, start=0.25, end=0.6;
const fault=p>start&&p<end;
const k=p<start?0:p<end?(p-start)/(end-start):1;
const move=o.dd*k*k;
const cx=210, cy=215, R=125;
circle(cx,cy,R+22,C.dim);
circle(cx,cy,R,C.b,'#13202c');
const base=-Math.PI/2, a=base+Math.min(move,170)*Math.PI/180;
ctx.setLineDash([6,6]);line(cx,cy,cx+R*Math.cos(base),cy+R*Math.sin(base),C.dim,2);ctx.setLineDash([]);
arrow(cx,cy,cx+R*Math.cos(a),cy+R*Math.sin(a),C.a,5);
text('Rotor angle, compared with the grid',cx,390,C.dim,16,'center');
box(430,110,150,70,C.d);text('Turbine in',505,140,C.ink,17,'center');text(fmt(v.Pm,2)+' pu',505,165,C.d,18,'center');
box(430,240,150,70,fault?C.c:C.b);text('Electrical out',505,270,C.ink,17,'center');text((fault?'0.00':fmt(v.Pm,2))+' pu',505,295,fault?C.c:C.b,18,'center');
text(p<start?'Normal: power in = power out':fault?'FAULT: the rotor speeds up':'Fault cleared by the breaker',640,130,fault?C.c:C.d,20);
text('Angle increase',640,205,C.dim,17);
text(fmt(move,1)+' degrees',640,245,C.a,34);
text('Slow motion. The real fault lasts '+fmt(o.tc,3)+' s',640,300,C.dim,16);
};
