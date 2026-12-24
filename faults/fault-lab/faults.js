// Short circuits in a small three-phase network, solved with symmetrical components. No drawing here, so it can be tested alone.
// Complex numbers are pairs [real, imaginary]. All impedances are in per unit on 100 MVA.
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},abs=a=>Math.hypot(a[0],a[1]),ang=a=>Math.atan2(a[1],a[0])*180/Math.PI,pol=(m,d)=>[m*Math.cos(d*Math.PI/180),m*Math.sin(d*Math.PI/180)];
const ONE=[1,0],ZERO=[0,0],neg=a=>[-a[0],-a[1]];
export const BASE=100;
// The low-voltage buses lag the 115 kV buses by 30 degrees, because every transformer here is star-delta.
export const BUS=[{id:'G',name:'Generator',kv:13.8,shift:-30},{id:'A',name:'North station',kv:115,shift:0},{id:'B',name:'East station',kv:115,shift:0},{id:'C',name:'Grid station',kv:115,shift:0},{id:'D',name:'Factory',kv:13.8,shift:-30}];
export const zBase=b=>BUS[b].kv**2/BASE,iBase=b=>BASE/(Math.sqrt(3)*BUS[b].kv);        // ohms, kA
const Z115=115*115/BASE,line=(km)=>({z1:[.12*km/Z115,.47*km/Z115],z0:[.35*km/Z115,1.4*km/Z115]});
// Machines and the outside grid: bus, positive and zero sequence impedance. The negative sequence is taken equal to the positive.
// The generator neutral is grounded through a resistor that allows only about 10 A. The factory motors have no neutral.
export const SOURCES=[{bus:0,name:'Generator',z1:[.0034,.17],z0:[3*(13800/Math.sqrt(3)/10)/(13.8*13.8/BASE),.05]},{bus:3,name:'Grid',z1:[.0017,.025],z0:[.003,.03]},{bus:4,name:'Motors',z1:[.05,1],z0:null}];
// Branches. A star-delta transformer blocks the zero sequence from one side to the other; its grounded star side gets a path to ground.
export const BRANCH=[{id:'T1',from:0,to:1,z1:[.003,.08],star:1},{id:'AB',from:1,to:2,...line(40)},{id:'BC',from:2,to:3,...line(50)},{id:'CA',from:3,to:1,...line(60)},{id:'T2',from:2,to:4,z1:[.006,.15],star:4}];

function invert(m){const n=m.length,a=m.map((r,i)=>[...r.map(x=>[...x]),...r.map((_,j)=>i===j?ONE:ZERO)]);
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(abs(a[r][c])>abs(a[p][c]))p=r;[a[c],a[p]]=[a[p],a[c]];const d=a[c][c];a[c]=a[c].map(x=>div(x,d));for(let r=0;r<n;r++)if(r!==c){const f=a[r][c];if(f[0]||f[1])a[r]=a[r].map((x,k)=>sub(x,mul(f,a[c][k])))}}
 return a.map(r=>r.slice(n))}
function network(zero){const n=BUS.length,Y=BUS.map(()=>BUS.map(()=>ZERO)),shunt=(i,z)=>Y[i][i]=add(Y[i][i],div(ONE,z));
 for(const s of SOURCES){const z=zero?s.z0:s.z1;if(z)shunt(s.bus,z)}
 for(const b of BRANCH){if(zero&&b.star!==undefined){shunt(b.star,b.z1);continue}const y=div(ONE,zero?b.z0:b.z1);Y[b.from][b.from]=add(Y[b.from][b.from],y);Y[b.to][b.to]=add(Y[b.to][b.to],y);Y[b.from][b.to]=sub(Y[b.from][b.to],y);Y[b.to][b.from]=sub(Y[b.to][b.from],y)}
 return invert(Y)}
export const Z1=network(false),Z0=network(true);

const a1=pol(1,120),a2=pol(1,240);
export const phases=([p,n,z])=>[add(z,add(p,n)),add(z,add(mul(a2,p),mul(a1,n))),add(z,add(mul(a1,p),mul(a2,n)))];   // sequence values to phases A, B, C
export const TYPES={LLL:'Three-phase',LG:'One line to ground',LL:'Line to line',LLG:'Two lines to ground'};

// Everything about one fault: bus k, type, and fault resistance in ohms.
export function fault(k,type,ohm=0){const rf=[ohm/zBase(k),0],z1=Z1[k][k],z2=z1,z0=Z0[k][k],E=pol(1,BUS[k].shift),g=add(z0,[3*rf[0],0]);let I;
 if(type==='LLL')I=[div(E,add(z1,rf)),ZERO,ZERO];
 if(type==='LG'){const i=div(E,add(add(z1,z2),g));I=[i,i,i]}
 if(type==='LL'){const i=div(E,add(add(z1,z2),rf));I=[i,neg(i),ZERO]}
 if(type==='LLG'){const s=add(z2,g),i=div(E,add(z1,div(mul(z2,g),s)));I=[i,neg(mul(i,div(g,s))),neg(mul(i,div(z2,s)))]}
 // Turn the fault currents into the frame of the network, solve, and turn each bus back into its own frame.
 const th=BUS[k].shift,p=mul(I[0],pol(1,-th)),n=mul(I[1],pol(1,th)),z=I[2];
 const net=BUS.map((_,m)=>[sub(ONE,mul(Z1[m][k],p)),neg(mul(Z1[m][k],n)),neg(mul(Z0[m][k],z))]);
 const turn=(s,m)=>[mul(s[0],pol(1,BUS[m].shift)),mul(s[1],pol(1,-BUS[m].shift)),s[2]];
 const volts=BUS.map((_,m)=>phases(turn(net[m],m)));
 // Current in each branch, seen at both ends, in kA. Positive means from "from" to "to".
 const branch=BRANCH.map(b=>{const q=[0,1].map(i=>div(sub(net[b.from][i],net[b.to][i]),b.z1)),d=b.star===undefined?div(sub(net[b.from][2],net[b.to][2]),b.z0):null;
  const end=m=>{const zero=d||(b.star===m?(m===b.to?neg(div(net[m][2],b.z1)):div(net[m][2],b.z1)):ZERO);return phases(turn([q[0],q[1],zero],m)).map(x=>[x[0]*iBase(m),x[1]*iBase(m)])};return {id:b.id,from:end(b.from),to:end(b.to)}});
 const source=SOURCES.map(s=>{const v=net[s.bus],q=[div(sub(ONE,v[0]),s.z1),div(neg(v[1]),s.z1),s.z0?div(neg(v[2]),s.z0):ZERO];return {bus:s.bus,name:s.name,i:phases(turn(q,s.bus)).map(x=>[x[0]*iBase(s.bus),x[1]*iBase(s.bus)])}});
 const amps=phases(I).map(x=>[x[0]*iBase(k),x[1]*iBase(k)]),ground=3*abs(I[2])*iBase(k),loop=type==='LLL'?add(z1,rf):type==='LL'?add(add(z1,z2),rf):type==='LG'?add(add(z1,z2),g):add(z1,div(mul(z2,g),add(z2,g)));
 return {bus:k,type,ohm,seq:I,z:[z1,z2,z0],amps,top:Math.max(...amps.map(abs)),ground,volts,branch,source,xr:loop[1]/Math.max(loop[0],1e-4),mva:Math.sqrt(3)*BUS[k].kv*Math.max(...amps.map(abs))}}

// Which buses are off after the breakers around the faulted bus have opened.
export function dark(k){const live=new Set(),near={};BRANCH.forEach(b=>{if(b.from===k||b.to===k)return;(near[b.from]=near[b.from]||[]).push(b.to);(near[b.to]=near[b.to]||[]).push(b.from)});
 const go=[0,3].filter(b=>b!==k);while(go.length){const b=go.pop();if(live.has(b))continue;live.add(b);(near[b]||[]).forEach(n=>go.push(n))}return BUS.map((_,i)=>!live.has(i))}
