window.PROJECT={
 "title": "500 kV corridor: how much more power can it carry?",
 "summary": "A long power line can fail long before its wires get hot, because the voltage collapses. Our three-person team studied this in PSS/E. This page solves the same network again, live, and checks one more line outage.",
 "none": "no solution",
 "hero": {
  "title": "Five stations and a city",
  "text": "Power flows from two power plants in the north to the city on the right. A red line is out of service. The moving dots get closer together as more power flows."
 },
 "drawing": {
  "title": "The voltage cliff",
  "text": "Blue is the city voltage with every line working. Orange is the voltage after one line is lost. Each curve stops where the network has no solution, and that point is called the nose."
 },
 "motion": {
  "title": "What each station feels when a line trips",
  "text": "The dots move between the voltage before and after the outage. The green band is the normal range, 490 to 550 kV."
 },
 "graph": {
  "title": "More power, lower voltage",
  "text": "The city voltage after the outage falls slowly at first. Then it falls quickly, just before the end."
 },
 "inputs": [
  {
   "key": "extra",
   "label": "Extra power to the city",
   "unit": "MW",
   "min": 0,
   "max": 1200,
   "step": 10,
   "value": 50
  },
  {
   "key": "sup",
   "label": "Voltage support in the city",
   "unit": "Mvar",
   "min": 100,
   "max": 500,
   "step": 10,
   "value": 220
  },
  {
   "key": "comp",
   "label": "Series capacitors, share of line reactance",
   "unit": "%",
   "min": 0,
   "max": 50,
   "step": 5,
   "value": 0
  },
  {
   "key": "ckt",
   "label": "Lines in the middle section",
   "unit": "",
   "min": 2,
   "max": 3,
   "step": 1,
   "value": 2,
   "names": [
    "2 lines",
    "3 lines"
   ]
  },
  {
   "key": "out",
   "label": "Which line is lost?",
   "unit": "",
   "min": 0,
   "max": 2,
   "step": 1,
   "value": 2,
   "names": [
    "None",
    "One middle line",
    "One city line"
   ]
  }
 ],
 "outputs": [
  {
   "key": "Va",
   "label": "City voltage, all lines working",
   "unit": "kV",
   "digits": 1
  },
  {
   "key": "Vb",
   "label": "City voltage after the outage",
   "unit": "kV",
   "digits": 1
  },
  {
   "key": "drop",
   "label": "Largest voltage drop at any station",
   "unit": "%",
   "digits": 2
  },
  {
   "key": "nose",
   "label": "Extra power at collapse",
   "unit": "MW",
   "digits": 0
  },
  {
   "key": "safe",
   "label": "Safe extra power for this outage",
   "unit": "MW",
   "digits": 0
  },
  {
   "key": "worst",
   "label": "Safe extra power for the worse outage",
   "unit": "MW",
   "digits": 0
  }
 ],
 "assumptions": "The start point is 1,510 MW into the city, or 1,530 MW with three middle lines, as in our project. The extra power comes half from each northern plant. The voltage support grows in step with the power.",
 "steps": [
  {
   "title": "Power balance at every station",
   "text": "The power going in must equal the power going out. The page solves this for all five stations with the Newton-Raphson method.",
   "tex": "P_i=\\sum_k V_iV_k\\,(G_{ik}\\cos\\theta_{ik}+B_{ik}\\sin\\theta_{ik})",
   "key": "Va"
  },
  {
   "title": "Lose one line and solve again",
   "text": "With one line gone, the others carry more current and use up more voltage.",
   "tex": "\\Delta V=\\frac{V_{before}-V_{after}}{V_{before}}\\times 100",
   "key": "drop"
  },
  {
   "title": "Find the nose",
   "text": "Raise the power in small steps until no solution exists.",
   "tex": "P_{city}=P_{start}+P_{extra}",
   "key": "nose"
  },
  {
   "title": "Use the strictest of three rules",
   "text": "Stay between 490 and 550 kV with all lines working. Lose no more than 5% of the voltage in an outage. Stay below 90% of the power at the nose.",
   "tex": "P_{safe}=\\min(P_{range},\\,P_{5\\%},\\,P_{90\\%})",
   "key": "safe"
  }
 ],
 "plot": {
  "x": "extra",
  "y": "Vb"
 },
 "limits": "This is a simplified five-station model, not the real grid. It leaves out other lines, tap changers and heat limits. Losing a line north of the middle section would cut off a power plant, because there is only one line there. That case is not included.",
 "cases": [
  {
   "name": "Today, city line lost",
   "set": {
    "extra": 50
   },
   "text": "This is the network with no upgrade."
  },
  {
   "name": "Today, middle line lost",
   "set": {
    "extra": 0,
    "out": 1
   },
   "text": "One middle line cannot carry the power alone, even with no extra power."
  },
  {
   "name": "Series capacitors",
   "set": {
    "extra": 400,
    "sup": 440,
    "comp": 50,
    "out": 1
   },
   "text": "Capacitors cancel half of the reactance of the middle lines."
  },
  {
   "name": "A third line",
   "set": {
    "extra": 350,
    "sup": 160,
    "ckt": 3,
    "out": 1
   },
   "text": "A new line shares the load when another one is lost."
  },
  {
   "name": "Capacitors, less support",
   "set": {
    "extra": 50,
    "sup": 220,
    "comp": 50,
    "out": 1
   },
   "text": "The same capacitors, but with half of the voltage support in the city."
  },
  {
   "name": "Third line, same support",
   "set": {
    "extra": 400,
    "sup": 220,
    "ckt": 3,
    "out": 1
   },
   "text": "The third line with exactly the same support. Now it is the better choice."
  }
 ],
 "verdict": [
  {
   "when": [
    "safe",
    "<=",
    0
   ],
   "text": "There is no safe extra power with these settings.",
   "tone": "bad"
  },
  {
   "when": [
    "extra",
    ">",
    "safe"
   ],
   "text": "Too much power. At least one of the three rules is broken.",
   "tone": "bad"
  },
  {
   "text": "All three rules are met for this outage.",
   "tone": "ok"
  }
 ],
 "real": [
  "Grid operators keep enough spare room to lose any one line without a blackout. This is called the N-1 rule.",
  "Series capacitors are used on long lines because they are often quicker to build than a new line."
 ],
 "mistakes": [
  "Checking only one outage. The weakest line decides the limit.",
  "Comparing two upgrades with different voltage support. Part of the gain then comes from the support."
 ],
 "sources": [
  [
   "IESO, Ontario Resource and Transmission Assessment Criteria",
   "https://www.ieso.ca/-/media/Files/IESO/Document-Library/Market-Rules-and-Manuals-Library/market-manuals/connecting/IMO-REQ-0041-TransmissionAssessmentCriteria.pdf",
   "voltage limits and the margin before collapse in Ontario"
  ],
  [
   "NERC, reliability standards",
   "https://www.nerc.com/pa/Stand/Pages/ReliabilityStandards.aspx",
   "rules for planning a grid that can lose one part"
  ]
 ]
};
const fmt=(x,d)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'no solution';

// ---- power flow: Newton-Raphson on five stations, per unit on 100 MVA and 500 kV ----
const BASE=[[0,1,.00172,.0208,1.9668],[1,2,.00228,.02761,2.61835]],MID=[2,3,.0036,.0373,3.44],CITY=[3,4,.00093,.00912,.85443];
const SAVED=new Map();
function grid(v,out){const L=[...BASE],x=MID[3]*(1-v.comp/100);for(let i=0;i<v.ckt-(out===1?1:0);i++)L.push([2,3,MID[2],x,MID[4]]);for(let i=0;i<2-(out===2?1:0);i++)L.push(CITY);
 const G=[],B=[];for(let i=0;i<5;i++){G.push([0,0,0,0,0]);B.push([0,0,0,0,0])}
 L.forEach(([a,b,r,q,c])=>{const d=r*r+q*q,g=r/d,s=-q/d;G[a][a]+=g;G[b][b]+=g;B[a][a]+=s+c/2;B[b][b]+=s+c/2;G[a][b]-=g;G[b][a]-=g;B[a][b]-=s;B[b][a]-=s});return {G,B}}
// Station 0 balances the system. Stations 0 and 2 hold their voltage. Unknowns: angles 1 to 4 and voltages 1, 3 and 4.
const PQ=[1,3,4];
function newton({G,B},P,Q,start){const V=start?[...start.V]:[1.02,1,1,1,1],T=start?[...start.T]:[0,0,0,0,0];
 for(let n=0;n<25;n++){const p=[0,0,0,0,0],q=[0,0,0,0,0];
  for(let i=0;i<5;i++)for(let k=0;k<5;k++){const d=T[i]-T[k],c=Math.cos(d),s=Math.sin(d);p[i]+=V[i]*V[k]*(G[i][k]*c+B[i][k]*s);q[i]+=V[i]*V[k]*(G[i][k]*s-B[i][k]*c)}
  const A=[];let big=0;
  for(let i=1;i<5;i++)big=Math.max(big,Math.abs(P[i]-p[i]),i===2?0:Math.abs(Q[i]-q[i]));
  if(big<1e-8)return {V,T};
  for(let r=0;r<7;r++){const i=r<4?r+1:PQ[r-4],row=[];
   for(let c=0;c<7;c++){const k=c<4?c+1:PQ[c-4],d=T[i]-T[k],C=Math.cos(d),S=Math.sin(d);
    if(r<4&&c<4)row.push(i===k?-q[i]-B[i][i]*V[i]**2:V[i]*V[k]*(G[i][k]*S-B[i][k]*C));
    else if(r<4)row.push(i===k?p[i]/V[i]+G[i][i]*V[i]:V[i]*(G[i][k]*C+B[i][k]*S));
    else if(c<4)row.push(i===k?p[i]-G[i][i]*V[i]**2:-V[i]*V[k]*(G[i][k]*C+B[i][k]*S));
    else row.push(i===k?q[i]/V[i]-B[i][i]*V[i]:V[i]*(G[i][k]*S-B[i][k]*C))}
   row.push(r<4?P[i]-p[i]:Q[i]-q[i]);A.push(row)}
  for(let i=0;i<7;i++){let m=i;for(let r=i+1;r<7;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];if(Math.abs(A[i][i])<1e-12)return null;
   for(let r=i+1;r<7;r++){const f=A[r][i]/A[i][i];if(f)for(let c=i;c<8;c++)A[r][c]-=f*A[i][c]}}
  const x=[];for(let i=6;i>=0;i--){let s=A[i][7];for(let c=i+1;c<7;c++)s-=A[i][c]*x[c];x[i]=s/A[i][i]}
  for(let i=0;i<4;i++)T[i+1]+=x[i];PQ.forEach((i,j)=>V[i]+=x[4+j]);
  if(V.some(a=>!(a>.3&&a<2)))return null}
 return null}
function network(v,out){const Y=grid(v,out),P0=v.ckt===3?15.3:15.1;
 const at=(mw,s)=>{const d=mw/100;return newton(Y,[0,0,6+d/2,0,-(P0+d)],[0,0,0,0,v.sup/100*(1+d/P0)],s)};
 // walk up in power and halve the step when no solution is found: the last point is the nose
 const pts=[];let x=0,h=50,s=null;
 while(h>.05&&x<=2500){const r=at(x,s);if(!r||(s&&s.V[4]-r.V[4]>.12)){if(!s)break;x-=h;h/=2;x+=h;continue}s=r;pts.push({x,V:r.V,T:r.T});x+=h}
 const nose=pts.length?pts[pts.length-1].x:NaN;
 const solve=mw=>{if(!pts.length||mw>nose)return null;let b=pts[0];for(const p of pts){if(p.x<=mw)b=p;else break}return b.x===mw?b:at(mw,b)};
 return {pts,nose,solve,P0}}
function study(v){const key=[v.sup,v.comp,v.ckt].join();if(SAVED.has(key))return SAVED.get(key);
 const N=[0,1,2].map(o=>network(v,o)),start=N[0].P0*100;
 const first=(top,bad)=>{let a=0,b=top;if(!(top>0)||bad(0))return 0;let x=0;while(x<top&&!bad(Math.min(top,x+40)))x+=40;if(x>=top)return top;a=x;b=Math.min(top,x+40);for(let i=0;i<14;i++){const m=(a+b)/2;bad(m)?b=m:a=m}return a};
 const range=first(N[0].nose,x=>{const r=N[0].solve(x);return !r||r.V.some(q=>q<.98||q>1.1)});
 const limit=o=>{const M=N[o];if(!M.pts.length)return 0;const ninety=Math.max(0,.9*(start+M.nose)-start);if(!o)return Math.min(range,ninety);
  const five=first(M.nose,x=>{const a=N[0].solve(x),b=M.solve(x);return !a||!b||a.V.some((q,i)=>(q-b.V[i])/q>.05)});return Math.min(range,ninety,five)};
 const S={N,lim:[0,1,2].map(limit)};if(SAVED.size>400)SAVED.clear();SAVED.set(key,S);return S}

window.PROJECT.compute=function(v){const S=study(v),a=S.N[0].solve(v.extra),b=S.N[v.out].solve(v.extra);
 return {Va:a?a.V[4]*500:NaN,Vb:b?b.V[4]*500:NaN,drop:a&&b?Math.max(...a.V.map((q,i)=>(q-b.V[i])/q*100)):NaN,nose:S.N[v.out].pts.length?S.N[v.out].nose:0,safe:S.lim[v.out],worst:Math.min(S.lim[1],S.lim[2])};
};

window.PROJECT.model=function(k,v,o){
k.view(.1,.62,1);
k.box(11.2,.25,5.4,'green',.1,-.13,-.1);
const X=[-4.6,-2.7,-.7,1.7,3.6];
const tower=(x,z)=>{const h=1.9,b=.2;for(const a of [-1,1])for(const c of [-1,1])k.tube([[x+a*b,0,z+c*b],[x+a*.05,h,z+c*.05]],.022,'steel');for(const y of [.5,1,1.45]){const q=b-(b-.05)*y/h;k.tube([[x-q,y,z+q],[x+q,y,z+q]],.015,'steel');k.tube([[x-q,y,z-q],[x+q,y,z-q]],.015,'steel')}k.box(.05,.05,.7,'steel',x,1.75,z);for(const s of [-.3,.3])k.cyl(.03,.2,'white',x,1.63,z+s,'y')};
const wire=(a,b,z,m,n)=>{const g=k.group(0,0,0),t=[];for(let i=0;i<=n;i++)t.push(a+(b-a)*i/n);
 for(const s of [-.3,.3])for(let i=0;i<n;i++){const p=[];for(let j=0;j<=6;j++){const q=j/6;p.push([t[i]+(t[i+1]-t[i])*q,1.53-.5*q*(1-q),z+s])}k.tube(p,.028,m,g)}return g};
const flowY=(a,b,x,n)=>{const q=((x-a)/(b-a)*n)%1;return 1.53-.5*q*(1-q)};
// station yards
X.forEach((x,i)=>{k.box(1,.08,3.3,'concrete',x,.04,0);for(const z of [-1.5,1.5])k.box(.09,1.6,.09,'steel',x,.85,z);k.box(.12,.1,3.2,'steel',x,1.6,0);
 if(i!==4){k.box(.5,.5,.6,'grey',x,.33,.75);for(const s of [-.15,.15])k.cyl(.05,.3,'white',x+s,.73,.75,'y')}});
// two power plants
for(const [x,n] of [[X[0]-.1,3],[X[2],2]]){k.box(1.1,.75,.9,'blue',x,.42,-2.1);for(let i=0;i<n;i++)k.cyl(.12,.12,'white',x-.3+i*.3,.86,-2.1,'y')}
// the city
const lights=[];[[4.5,-1.8,1.6],[5.05,-1,2.5],[4.55,-.1,2.1],[5.1,.8,1.6],[4.55,1.5,1.2]].forEach(([x,z,h])=>{k.box(.42,h,.5,'panel',x,h/2,z);for(let y=.25;y<h-.1;y+=.28)lights.push(k.box(.03,.12,.34,'glow:#ffd257',x-.225,y,z),k.box(.28,.12,.03,'glow:#ffd257',x,y,z+.265))});
const Z2=[-.75,.75],Z3=[-1.1,0,1.1];
[[0,1],[1,2]].forEach(([a,b])=>{for(const f of [1/3,2/3])tower(X[a]+(X[b]-X[a])*f,0)});
const seg=[];const add=(a,b,z,kind,n)=>{const w=kind==='city'?2:3;seg.push({a:X[a],b:X[b],z,kind,n,w,live:wire(X[a],X[b],z,'copper',w),dead:wire(X[a],X[b],z,'glow:#d92b20',w),dots:k.dots(8,.085,'glow:#ffb52e')})};
add(0,1,0,'north',0);add(1,2,0,'north',0);Z3.forEach((z,i)=>{add(2,3,z,'mid',i);for(const f of [1/3,2/3])tower(X[2]+(X[3]-X[2])*f,z)});Z2.forEach((z,i)=>{add(3,4,z,'city',i);tower((X[3]+X[4])/2,z)});
const caps=Z3.map(z=>{const g=k.group(0,0,0);k.box(.5,.06,.4,'steel',1.2,1.25,z,g);for(const s of [-.15,0,.15])k.box(.1,.3,.3,'yellow',1.2+s,1.43,z,g);for(const s of [-.2,.2])k.cyl(.03,1.2,'white',1.2+s,.62,z,'y',g);return g});
const lab=X.map((x,i)=>k.label('Station '+(i+1),x,1.65,i===4?-1.2:0));
k.label('Power plant',X[0]-.1,.9,-2.1);k.label('City',5.05,2.5,-1);
return (t,v,o)=>{const S=study(v),r=S.N[v.out].solve(v.extra),V=r?r.V:null,P=(S.N[0].P0*100+v.extra);
 lab.forEach((l,i)=>l.write('Station '+(i+1)+(V?': '+fmt(V[i]*500,0)+' kV':': no solution')));
 caps.forEach((g,i)=>g.visible=v.comp>0&&(v.ckt===3||i!==1));
 const midLive=v.ckt-(v.out===1?1:0),cityLive=2-(v.out===2?1:0);
 seg.forEach(s=>{const there=s.kind!=='mid'||v.ckt===3||s.n!==1,lost=(s.kind==='mid'&&v.out===1&&s.n===2)||(s.kind==='city'&&v.out===2&&s.n===1);
  s.live.visible=there&&!lost;s.dead.visible=there&&lost;const mw=s.kind==='north'?P*.6:P/(s.kind==='mid'?midLive:cityLive),n=Math.max(2,Math.min(8,Math.round(mw/280)));
  s.dots.forEach((d,i)=>{d.visible=!!V&&there&&!lost&&i<n;const q=((i/n+t*.13)%1),x=s.a+(s.b-s.a)*q;d.position.set(x,flowY(s.a,s.b,x,s.w)+.02,s.z+.3)})});
 const b=V?Math.max(.25,Math.min(1,(V[4]-.75)/.28)):0;lights.forEach((l,i)=>{l.visible=V?(i*7%10)/10<b:false})};
};

window.PROJECT.draw=function(g){
const {ctx,v,o,C,line,text,path,circle,fmt}=g,S=study(v),A=S.N[0],B=S.N[v.out],top=Math.max(600,Math.min(2500,Math.ceil(A.nose/300)*300));
const X=x=>80+530*x/top,Y=q=>340-(q-.75)/.4*290;
ctx.fillStyle='#e3f1e4';ctx.fillRect(80,Y(1.1),530,Y(.98)-Y(1.1));text('Normal range, 490 to 550 kV',602,Y(1.1)+18,C.d,15,'right');
for(const q of [.8,.9,1,1.1]){line(80,Y(q),610,Y(q),C.grid,1.5);text(fmt(q*500,0)+' kV',72,Y(q)+5,C.dim,15,'right')}
line(80,340,610,340);line(80,50,80,340);for(let x=0;x<=top;x+=top/3)text(fmt(x,0),X(x),362,C.dim,15,'center');text('Extra power to the city (MW)',345,398,C.ink,17,'center');
const cur=(M,col)=>{const p=M.pts.filter(q=>q.V[4]>=.75&&q.x<=top).map(q=>[X(q.x),Y(q.V[4])]);if(p.length>1){path(p,col,5);circle(...p[p.length-1],7,col,'#fff')}return p};
const a=cur(A,C.b),b=v.out?cur(B,C.a):[];
if(a.length)text('Nose, all lines',a[a.length-1][0]-14,a[a.length-1][1]+8,C.b,16,'right');
if(v.out&&b.length)text('Nose, one line lost',b[b.length-1][0]-14,b[b.length-1][1]+8,C.a,16,'right');
if(v.out&&!b.length)text('One line lost: no solution at all',345,Y(.8),C.c,20,'center');
if(o.safe>0){ctx.setLineDash([8,6]);line(X(o.safe),50,X(o.safe),340,C.d,2.5);ctx.setLineDash([]);text('Safe: '+fmt(o.safe,0)+' MW',X(o.safe)+8,Y(.86),C.d,17)}
if(v.extra<=top){line(X(v.extra),340,X(v.extra),324,C.ink,4);const q=B.solve(v.extra);if(q)circle(X(v.extra),Y(q.V[4]),8,C.ink,C.ink)}
text('City voltage',80,34,C.ink,18);
};

window.PROJECT.move=function(g){
const {ctx,t,v,o,C,line,text,path,circle,fmt}=g,S=study(v),a=S.N[0].solve(v.extra),b=S.N[v.out].solve(v.extra),Y=q=>330-(q-.75)/.4*270,X=i=>95+i*112;
ctx.fillStyle='#e3f1e4';ctx.fillRect(60,Y(1.1),520,Y(.98)-Y(1.1));for(const q of [.8,.9,1,1.1]){line(60,Y(q),580,Y(q),C.grid,1.5);text(fmt(q*500,0),52,Y(q)+5,C.dim,15,'right')}
const c=(t%5)/5,w=v.out?Math.max(0,Math.min(1,(c-.35)*8))*(1-Math.max(0,Math.min(1,(c-.93)*15))):0;
for(let i=0;i<5;i++)text(i===4?'City':'Station '+(i+1),X(i),362,C.ink,16,'center');
if(!a){text('No solution, even with every line working',320,200,C.c,20,'center');return}
const P=a.V.map((q,i)=>{const z=b?b.V[i]:Math.max(.76,q-(i>2?.3:.02));return [X(i),Y(Math.max(.755,q+(z-q)*w))]});
path(a.V.map((q,i)=>[X(i),Y(q)]),C.b,2.5);path(P,w>.5?C.a:C.b,5);P.forEach((p,i)=>{const d=((t*1.4+i*.2)%1);circle(p[0],p[1],9+5*d,'none','rgba(23,105,170,'+(.25*(1-d))+')');circle(p[0],p[1],9,w>.5?C.a:C.b,'#fff')});
text(w>.5?(b?'One line lost':'One line lost: the voltage collapses'):'All lines working',70,34,w>.5?C.a:C.b,20);
text('City: '+(w>.5?(b?fmt(o.Vb,0)+' kV':'no solution'):fmt(o.Va,0)+' kV'),575,34,C.ink,18,'right');text('Voltage (kV)',60,400,C.dim,15);
};
