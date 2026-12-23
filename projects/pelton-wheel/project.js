window.PROJECT={
 "title": "Pelton wheel: bucket speed, flow and power",
 "summary": "A Pelton wheel turns a fast water jet into shaft power. This page finds the flow and head needed for a chosen power, and the wheel speed that would get the most from that jet.",
 "why": "Pelton turbines suit hydropower sites with a large height drop and a modest flow. Matching wheel speed to jet speed helps avoid wasting the energy of the water.",
 "inputs": [
  {
   "key": "D",
   "label": "Wheel pitch diameter",
   "unit": "m",
   "min": 0.6,
   "max": 2,
   "step": 0.05,
   "value": 1.2
  },
  {
   "key": "N",
   "label": "Rotational speed",
   "unit": "rpm",
   "min": 200,
   "max": 750,
   "step": 10,
   "value": 500
  },
  {
   "key": "ratio",
   "label": "Jet speed ÷ bucket speed",
   "unit": "",
   "min": 1.5,
   "max": 2.6,
   "step": 0.05,
   "value": 1.8
  },
  {
   "key": "Pout",
   "label": "Shaft power",
   "unit": "kW",
   "min": 50,
   "max": 3000,
   "step": 10,
   "value": 600
  },
  {
   "key": "th",
   "label": "Jet deflection angle",
   "unit": "degrees",
   "min": 150,
   "max": 175,
   "step": 1,
   "value": 164
  },
  {
   "key": "Cv",
   "label": "Nozzle velocity coefficient",
   "unit": "",
   "min": 0.94,
   "max": 0.99,
   "step": 0.005,
   "value": 0.97
  }
 ],
 "outputs": [
  {
   "key": "u",
   "label": "Bucket speed",
   "unit": "m/s",
   "digits": 1
  },
  {
   "key": "v1",
   "label": "Jet speed",
   "unit": "m/s",
   "digits": 1
  },
  {
   "key": "Q",
   "label": "Water flow rate",
   "unit": "m³/s",
   "digits": 3
  },
  {
   "key": "H",
   "label": "Head at the nozzle",
   "unit": "m",
   "digits": 0
  },
  {
   "key": "Nopt",
   "label": "Best rotational speed for this jet",
   "unit": "rpm",
   "digits": 0
  },
  {
   "key": "Popt",
   "label": "Shaft power at best speed",
   "unit": "kW",
   "digits": 1
  }
 ],
 "theory": [
  {
   "text": "The pitch circle is where the centre of the jet meets the buckets. The bucket speed is the speed of a point on this circle.",
   "tex": "u=\\frac{\\pi D N}{60}"
  },
  {
   "text": "Each bucket turns the water back through the deflection angle. The change in the water's momentum pushes the bucket. The density of water is taken as 1000 kg/m³. The mechanical efficiency is fixed at 0.95.",
   "tex": "P=\\eta_m\\,\\rho Q\\,u\\,(v_1-u)(1-\\cos\\theta),\\quad \\eta_m=0.95"
  },
  {
   "text": "The jet gets its speed from the head of water at the nozzle. Gravity is taken as 9.81 m/s².",
   "tex": "v_1=C_v\\sqrt{2gH}"
  },
  {
   "text": "For a fixed jet speed and flow, the power is greatest when the bucket speed is half the jet speed.",
   "tex": "u_{opt}=\\frac{v_1}{2}"
  }
 ],
 "steps": [
  {
   "title": "Find the bucket speed",
   "tex": "u=\\frac{\\pi D N}{60}",
   "key": "u"
  },
  {
   "title": "Find the jet speed",
   "tex": "v_1=\\text{ratio}\\times u",
   "key": "v1"
  },
  {
   "title": "Find the flow for the chosen power",
   "tex": "Q=\\frac{P}{\\eta_m\\,\\rho\\,u\\,(v_1-u)(1-\\cos\\theta)}",
   "key": "Q"
  },
  {
   "title": "Find the head that makes this jet",
   "tex": "H=\\frac{(v_1/C_v)^2}{2g}",
   "key": "H"
  },
  {
   "title": "Find the best wheel speed",
   "tex": "N_{opt}=\\frac{60\\,(v_1/2)}{\\pi D}",
   "key": "Nopt"
  },
  {
   "title": "Find the power at that speed",
   "tex": "P_{opt}=\\eta_m\\,\\rho Q\\left(\\frac{v_1}{2}\\right)^2(1-\\cos\\theta)",
   "key": "Popt"
  }
 ],
 "plot": {
  "x": "ratio",
  "y": "Popt"
 },
 "takeaways": [
  "With the same jet and flow, the wheel gives the most power when the buckets move at half the jet speed.",
  "When the speed ratio is already 2, the power at best speed equals the chosen shaft power.",
  "The jet speed depends on the head, so a site's height drop largely sets the best wheel speed for a given diameter."
 ],
 "limits": "The model assumes no friction on the buckets, one fixed mechanical efficiency of 0.95 at every speed, and that all the water hits the buckets. It ignores windage changes and does not size the jet or buckets. It does not check that the head, diameter or speed is practical. Real wheels usually run with the bucket speed a little under half the jet speed."
};
window.PROJECT.compute=function(v){
const rho=1000, g=9.81, etam=0.95;
const u=Math.PI*v.D*v.N/60;
const v1=v.ratio*u;
const k=1-Math.cos(v.th*Math.PI/180);
const Q=v.Pout*1000/(etam*rho*u*(v1-u)*k);
const H=Math.pow(v1/v.Cv,2)/(2*g);
const uopt=v1/2;
const Popt=etam*rho*Q*uopt*(v1-uopt)*k/1000;
const Nopt=uopt*60/(Math.PI*v.D);
return {u,v1,Q,H,Nopt,Popt};
};
window.PROJECT.scene=function(g){
const {ctx,t,v,o,W,H,C,line,arrow,text,box,circle,wave,fmt}=g;
const cx=300, cy=190;
const R=Math.max(60,Math.min(120,60+(v.D-0.6)/1.4*60));
const w=2*Math.PI*0.03*v.N/60;
const uPx=R*w, jPx=uPx*v.ratio;
const yj=cy+R;
circle(cx,cy,R-10,C.dim,C.grid);
circle(cx,cy,10,C.ink,C.dim);
const n=14;
for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n-w*t;
  const bx=cx+R*Math.cos(a), by=cy+R*Math.sin(a);
  line(cx,cy,bx,by,C.dim,2);
  circle(bx,by,10,C.a,C.bg);
}
box(30,yj-13,55,26,C.ink,C.dim);
const thick=Math.max(3,Math.min(12,3+v.ratio*0+Math.sqrt(o.Q)*4));
line(85,yj,cx,yj,C.b,thick);
for(let i=0;i<6;i++){
  const x=85+((jPx*t+i*(cx-85)/6)%(cx-85));
  circle(x,yj,3,C.ink,C.ink);
}
const vx=uPx*(1+(v.ratio-1)*Math.cos(v.th*Math.PI/180));
for(let i=0;i<10;i++){
  const s=((t+i*0.08)%0.8);
  circle(cx+vx*s,yj+10+40*s+60*s*s,3,C.b,C.b);
}
text('Pelton wheel in slow motion',30,30,C.ink,20,'left');
text('Jet speed: '+fmt(o.v1,1)+' m/s',520,70,C.b,18,'left');
box(520,86,360,16,C.b,C.b);
text('Bucket speed: '+fmt(o.u,1)+' m/s',520,135,C.a,18,'left');
box(520,151,Math.max(10,360/v.ratio),16,C.a,C.a);
line(700,145,700,175,C.d,3);
text('Green mark: half the jet speed',520,200,C.d,16,'left');
text('Flow: '+fmt(o.Q,3)+' m³/s',520,245,C.ink,18,'left');
text('Head: '+fmt(o.H,0)+' m',520,278,C.ink,18,'left');
text('Shaft power now: '+fmt(v.Pout,0)+' kW',520,320,C.ink,18,'left');
text('At best speed: '+fmt(o.Popt,1)+' kW',520,353,C.d,18,'left');
};
