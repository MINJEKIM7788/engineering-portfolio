import {THREE,stage,glow,board,T,$,fmt,slider,say,loop,report,testing,still,calm,css,onLook} from '../../assets/sim.js';
import * as F from './faults.js';
document.querySelectorAll('[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{throwOnError:false}));
document.querySelectorAll('[data-f]').forEach(e=>{const [b,t]=e.dataset.f.split(',');e.textContent=fmt(F.fault(+b,t).top,1)});
const COL=()=>['pa','pb','pc'].map(css);                              // the three phase colours, set in the page style
const RELAY=17,CLEAR=67,END=125,CYCLE=1000/60;                       // milliseconds
let bus=2,type='LG',ohm=0,look=2,f=F.fault(bus,type,ohm),ms=-1;      // ms: time since the fault, below zero means a healthy grid
const at=i=>['at the generator terminals','at the North station','at the East station','at the Grid station','at the factory'][i];const quiet=()=>f.top<.2,cleared=()=>ms>=CLEAR&&!quiet();

// ---------- 3D map ----------
const st=stage($('map'),{from:[1.5,16.4,21.4],look:[1.05,.1,.5],fov:31,size:15,sky:'#c3d6e4',floor:null,ratio:.58,turn:[-.8,.8],tilt:[.35,1.25],low:240,phone:1.22,light:2.2,fill:.25}),{k,kit}=st;
const ground=new THREE.Mesh(new THREE.CylinderGeometry(12.6,12.9,.7,96),new THREE.MeshStandardMaterial({color:'#6d9660',roughness:1}));ground.position.y=-.35;ground.receiveShadow=true;st.root.add(ground);
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const P=[[8.6,-4.6],[2.3,-5.2],[2,4.3],[-6.8,-.6],[8.5,4.7]],HOT=['glow:#ff4a3c','glow:#ffffff','glow:#3f8dff'],WIRE=['#b5483f','#33383e','#35609f'].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.5,metalness:.3}));
for(let i=0;i<70;i++){const a=rnd()*6.28,r=3+rnd()*9,x=r*Math.cos(a),z=r*Math.sin(a);if(P.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.7)||z>6&&Math.abs(x)<5)continue;const h=.5+rnd()*.6;k.cone(.3*h+.1,0,h,'green',x,h/2+.1,z);k.cyl(.05,.2,'wood',x,.1,z)}
const vec=p=>new THREE.Vector3(...p),wire=(pts,i,r)=>{const c=new THREE.CatmullRomCurve3(pts.map(vec),false,'catmullrom',.2),m=new THREE.Mesh(new THREE.TubeGeometry(c,40,r||.028,6),WIRE[i]);m.castShadow=true;st.root.add(m);return c};
const flows=[],flow=(pts,i,get)=>{const c=wire(pts,i);flows.push({c,i,get,u:rnd(),dots:k.dots(7,.09,HOT[i])})};
// a station: three bars on insulators
const station=(b)=>{const [x,z]=P[b];k.box(3,.08,2.1,'concrete',x,.04,z);for(const q of [-1,0,1]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,2.5,12),WIRE[q+1]);m.rotation.z=Math.PI/2;m.position.set(x,1.02,z+q*.5);m.castShadow=true;st.root.add(m);for(const d of [-1,1])k.cyl(.06,.95,'white',x+d,.5,z+q*.5)}};[1,2,3].forEach(station);
// towers and lines between stations; the breakers sit where a line enters a station
const breakers={},brk=(b,x,z,dir)=>{for(const q of [-1,0,1]){const g=k.group(x+(dir?q*.34:0),0,z+(dir?0:q*.34));k.cyl(.07,.7,'white',0,.35,0,'y',g);const a=k.group(0,.74,0,g);k.box(dir?.09:.5,.07,dir?.5:.09,'orange',0,0,0,a);(breakers[b]=breakers[b]||[]).push([a,dir])}};
const tower=(x,z,turn)=>{const g=k.group(x,0,z);g.rotation.y=turn;[[-.26,-.2],[.26,-.2],[-.26,.2],[.26,.2]].forEach(([a,b])=>k.tube([[a,0,b],[a*.25,1.9,b*.25]],.03,'grey',g));[.7,1.3].forEach(y=>k.box(.36-.16*y,.03,.3-.12*y,'grey',0,y,0,g));k.box(1.35,.06,.06,'grey',0,1.9,0,g)};
const span=(id,a,b,n)=>{const A=P[a],B=P[b],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,px=-uz,pz=ux,dir=Math.abs(uz)>Math.abs(ux),at=(s,q,y)=>[A[0]+ux*s+px*q*.6,y,A[1]+uz*s+pz*q*.6],s0=dir?1.35:1.75,ts=[];for(let i=1;i<=n;i++)ts.push(L*i/(n+1));ts.forEach(s=>{const p=at(s,0,0);tower(p[0],p[2],Math.atan2(px,pz)-Math.PI/2)});
  brk(a,A[0]+ux*s0,A[1]+uz*s0,dir);brk(b,B[0]-ux*s0,B[1]-uz*s0,dir);const bi=F.BRANCH.findIndex(q=>q.id===id),same=F.BRANCH[bi].from===a;
  [-1,0,1].forEach((q,i)=>{const o=dir?.34/.6:.34/.6,pts=[at(s0*.55,q*o,1.0),at(s0+.25,q*o,.9)];ts.forEach((s,j)=>{const prev=j?ts[j-1]:s0;pts.push(at((prev+s)/2,q,1.55),at(s,q,1.95))});pts.push(at((ts[ts.length-1]+L-s0)/2,q,1.5),at(L-s0-.25,q*o,.9),at(L-s0*.55,q*o,1.0));flow(pts,i,()=>{const x=f.branch[bi].from[i];return same?x:[-x[0],-x[1]]})})};
span('CA',3,1,2);span('BC',3,2,2);span('AB',1,2,2);
// the outside grid, on the left
[[-9.9,-.9],[-11.9,-1.1]].forEach(([x,z])=>tower(x,z,Math.PI/2));brk(3,-8.55,-.6,false);[-1,0,1].forEach((q,i)=>flow([[-14,1.9,-1.2+q*.6],[-11.9,1.95,-1.1+q*.6],[-10.9,1.6,-1+q*.6],[-9.9,1.95,-.9+q*.6],[-8.8,.95,-.6+q*.34],[-7.4,1,-.6+q*.5]],i,()=>f.source[1].i[i]));
const trafo=(x,z)=>{k.box(.95,.95,.8,'blue',x,.6,z);for(const d of [-1,1])k.box(.8,.6,.1,'darkSteel',x,.55,z+d*.48);[-.28,0,.28].forEach(q=>{k.cyl(.05,.35,'white',x-.25,1.22,z+q);k.cyl(.05,.35,'white',x+.25,1.22,z+q)});k.box(1.3,.08,1.3,'concrete',x,.04,z)};
// power plant and transformer T1
{const [x,z]=P[0];k.box(3.2,.08,3,'concrete',x+.6,.04,z);k.box(2.3,1.3,1.5,'grey',x+1,.72,z-.45);k.box(2.4,.1,1.6,'blue',x+1,1.42,z-.45);[.4,1.2].forEach(q=>k.cyl(.17,2.6,'white',x+q+.3,1.4,z-1.4));trafo(5.75,-4.9);brk(1,4.3,-5.1,false);brk(0,6.95,-4.8,false);
 [-1,0,1].forEach((q,i)=>{flow([[x-.15,.9,z-.1+q*.2],[7.3,.85,-4.78+q*.34],[6.6,.8,-4.8+q*.34],[6,1.4,-4.9+q*.28]],i,()=>f.source[0].i[i]);flow([[5.5,1.4,-4.9+q*.28],[4.6,.85,-5.1+q*.34],[4,.85,-5.1+q*.34],[3.3,1.02,-5.2+q*.5]],i,()=>f.branch[0].to[i])})}
// factory and transformer T2
{const [x,z]=P[4];k.box(3.2,.08,2.7,'concrete',x+.5,.04,z);for(let i=0;i<3;i++){k.box(.8,1,1.9,'wood',x+.1+i*.82,.55,z);k.plate([[-.4,0],[.4,0],[.4,.42]],1.9,'darkSteel',x+.1+i*.82,1.06,z)}k.cyl(.13,1.7,'red',x+1.9,1.2,z-1);trafo(5.55,4.5);brk(2,4,4.4,false);brk(4,6.75,4.55,false);
 [-1,0,1].forEach((q,i)=>{flow([[3,1.02,4.3+q*.5],[3.7,.85,4.4+q*.34],[4.35,.85,4.4+q*.34],[5.3,1.4,4.5+q*.28]],i,()=>f.branch[4].from[i]);flow([[5.8,1.4,4.5+q*.28],[6.4,.8,4.55+q*.34],[7.1,.8,4.55+q*.34],[8.15,.7,4.7+q*.25]],i,()=>f.branch[4].to[i])})}
// lightning, sparks and names
const SPOT=[[6.95,1.1,-4.8],[2.3,1.1,-5.2],[2,1.1,4.3],[-6.8,1.1,-.6],[7.3,1,4.6]],bolt=k.group(0,0,0),jag=[[0,0],[.35,1.3],[-.12,2.1],[.42,3.5],[.05,4.4],[.6,6.2]];for(let i=1;i<jag.length;i++){const a=vec([jag[i-1][0],jag[i-1][1],0]),b=vec([jag[i][0],jag[i][1],0]),m=new THREE.Mesh(new THREE.CylinderGeometry(.03+i*.012,.03+i*.01,a.distanceTo(b),8),new THREE.MeshBasicMaterial({color:'#fff7d8'}));m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());bolt.add(m)}
const flash=glow('#ff4d12',3.4),core=glow('#fff3c0',1.3);st.root.add(flash,core);
const tags=F.BUS.map((b,i)=>st.tag('',[P[i][0]+(i===4||i===0?.9:0),i===0?2.9:i===4?2.45:2.15,P[i][1]-(i===2?-.2:.2)],'',()=>pick(i)));

// ---------- controls ----------
const btn=(home,list,cur,act)=>{home.textContent='';list.forEach(([v,n])=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',v===cur);b.onclick=()=>act(v);home.append(b)})};
const solve=()=>{f=F.fault(bus,type,ohm);ms=-1;panel()},pick=b=>{bus=b;look=b;solve()};
const rf=slider($('rf'),'Resistance at the fault',0,20,.5,0,v=>fmt(v,1)+' ohm',v=>{ohm=v;solve()});
$('go').onclick=()=>{ms=ms<0||ms>=END?0:-1;if(ms===0)flashFor=1};let flashFor=0;
function panel(){btn($('where'),F.BUS.map((b,i)=>[i,b.name]),bus,pick);btn($('type'),Object.entries(F.TYPES),type,v=>{type=v;solve()});btn($('look'),F.BUS.map((b,i)=>[i,b.name]),look,v=>{look=v;panel()});
 const ka=x=>x<.2?fmt(x*1000)+' <small>A</small>':fmt(x,1)+' <small>kA</small>',low=Math.min(...f.volts.flatMap((v,i)=>i===bus?[]:v.map(F.abs)));
 $('out').innerHTML=[['Fault current',ka(f.top)],['Current in the ground',f.ground<1e-4?'0 <small>A</small>':ka(f.ground)],['Fault level',fmt(f.mva)+' <small>MVA</small>'],['Lowest voltage at another station',fmt(low*100)+' <small>%</small>']].map(([a,b])=>'<div><b class="num">'+b+'</b><span>'+a+'</span></div>').join('');
 const T4=Object.keys(F.TYPES),all=F.BUS.map((_,b)=>T4.map(t=>F.fault(b,t,ohm).top)),max=Math.max(...all.flat());
 $('mx').innerHTML='<tr><th>Station</th>'+T4.map(t=>'<th>'+F.TYPES[t]+'</th>').join('')+'</tr>'+F.BUS.map((b,i)=>'<tr><th>'+b.name+', '+b.kv+' kV</th>'+T4.map((t,j)=>{const s=Math.round(all[i][j]/max*78);return '<td><button data-b="'+i+'" data-t="'+t+'" aria-pressed="false" style="background:color-mix(in srgb,var(--hot) '+s+'%,var(--panel));color:'+(s>45?'light-dark(#fff,#0a1a2c)':'var(--ink)')+(i===bus&&t===type?';outline:3px solid var(--ink);outline-offset:1px':'')+'">'+(all[i][j]<.2?fmt(all[i][j],2):fmt(all[i][j],1))+'</button></td>'}).join('')+'</tr>').join('');
 $('mx').querySelectorAll('button').forEach(b=>b.onclick=()=>{type=b.dataset.t;pick(+b.dataset.b)});inside()}

// ---------- waves ----------
const wave=board('wave',w=>Math.max(190,w*.3)),phi=f0=>f0.amps.map(x=>[F.abs(x),F.ang(x)*Math.PI/180]);
const cur=(t,[m,p])=>{const w=2*Math.PI*.06;return Math.SQRT2*m*(Math.sin(w*t+p)-Math.sin(p)*Math.exp(-t*w/f.xr))};
function drawWave(){const b=wave.fit(),l=58,r=b.w-24,m=b.h*.47,ph=phi(f),peak=Math.max(...ph.map(q=>q[0]))*2.75,A=b.h*.4/peak,X=t=>l+(r-l)*t/END,C3=COL(),now=ms<0?0:Math.min(END,ms),small=peak<.2;b.line(l,m,r,m,T.mut,1);
 for(const t of [0,25,50,75,100,125])b.text(String(t),X(t),b.h-8,T.mut,14,'center');b.text('ms',r,b.h-24,T.mut,14,'right');const u=small?Math.round(peak*500):[1,2,5,10,20,50,100].find(v=>v>=peak*.45)||100;[u,-u].forEach(v=>{const y=m-(small?v/1000:v)*A;b.line(l,y,r,y,T.line,1);b.text(v+(small?' A':' kA'),l-7,y+5,T.mut,14,'right')});
 const mark=(t,s,al)=>{b.line(X(t),12,X(t),b.h-26,T.ink,1.5,[5,5]);b.text(s,X(t)+(al==='right'?-6:6),20,T.ink,14,al||'left',600)};if(ms>=RELAY&&!quiet())mark(RELAY,'Relay');if(ms>=CLEAR&&!quiet())mark(CLEAR,'Breakers open');
 [1,2,0].forEach(i=>{const p=[];for(let t=0;t<=now;t+=.4)p.push([X(t),m-A*(t>=CLEAR&&!quiet()?0:cur(t,ph[i]))]);if(p.length>1)b.path(p,C3[i],2.6)});
 if(ms<0)b.text('Press "Make the fault"',(l+r)/2,m-14,T.mut,16,'center',600)}

// ---------- inside: networks and arrows ----------
const seqs=board('seqs',w=>Math.max(250,w*.5)),phv=board('phv',w=>w*.82);
function inside(){const b=seqs.fit(),w=b.w,h=b.h,names=['Positive','Negative','Zero'],use=type==='LLL'?[1,0,0]:type==='LL'?[1,1,0]:[1,1,1],bw=w*.24,bh=h*.34,y=h*.28,X=i=>w*(.05+i*.33),I=f.seq.map(F.abs);
 names.forEach((n,i)=>{const c=use[i]?T.ink:T.line;b.rect(X(i),y,bw,bh,null,c,6);b.text(n,X(i)+bw/2,y+bh*.42,use[i]?T.ink:T.mut,16,'center',600);const z=F.abs(f.z[i]);b.text('Z = '+(z>100?fmt(z):fmt(z,3)),X(i)+bw/2,y+bh*.78,use[i]?T.ink:T.mut,15,'center');b.text('I = '+fmt(I[i],I[i]<.1?3:1),X(i)+bw/2,y-12,use[i]?T.hot:T.mut,15,'center',600)});
 const L=(...p)=>b.path(p,T.hot,3),yb=y+bh,t=(i,s)=>X(i)+bw*(s?.78:.22),low=yb+h*.13;[0,1,2].forEach(i=>{if(use[i])[0,1].forEach(s=>L([t(i,s),yb],[t(i,s),yb+h*.05]))});
 if(type==='LLL')L([t(0,0),yb],[t(0,0),low],[t(0,1),low],[t(0,1),yb]);
 if(type==='LG'){L([t(0,1),yb],[t(0,1),low],[t(1,0),low],[t(1,0),yb]);L([t(1,1),yb],[t(1,1),low],[t(2,0),low],[t(2,0),yb]);L([t(2,1),yb],[t(2,1),low+h*.12],[t(0,0),low+h*.12],[t(0,0),yb]);if(ohm){b.rect(w*.42,low+h*.12-11,w*.16,22,T.panel,T.hot,3);b.text('3 × '+fmt(ohm,1)+' Ω',w*.5,low+h*.12+5,T.ink,14,'center')}}
 if(type==='LL'){L([t(0,0),yb],[t(0,0),low+h*.12],[t(1,0),low+h*.12],[t(1,0),yb]);L([t(0,1),yb],[t(0,1),low],[t(1,1),low],[t(1,1),yb])}
 if(type==='LLG'){L([t(0,0),yb],[t(0,0),low+h*.12],[t(2,0),low+h*.12],[t(2,0),yb]);L([t(1,0),yb],[t(1,0),low+h*.12]);L([t(0,1),yb],[t(0,1),low],[t(2,1),low],[t(2,1),yb]);L([t(1,1),yb],[t(1,1),low])}
 $('seq-h').textContent=F.TYPES[type]+': '+{LLL:'only the positive network',LG:'all three in series',LL:'positive and negative together',LLG:'all three side by side'}[type];
 $('seq-p').textContent=at(bus)[0].toUpperCase()+at(bus).slice(1)+'. Z and I are per unit on 100 MVA. '+(type==='LG'&&bus===0?'The zero network has a very large Z here, because of the resistor in the neutral of the generator. It limits the current for the whole loop.':type==='LG'?'The same current goes through all three networks.':type==='LL'?'No current goes through the ground, so the zero network is not used.':type==='LLL'?'All three phases are still equal, so the other two networks have no current.':'The positive current splits between the negative and the zero network.');
 const c=phv.fit(),cx=c.w/2,cy=c.h/2,R=c.h*.4/1.8,C3=COL();[1].forEach(q=>{c.ctx.beginPath();c.ctx.arc(cx,cy,R*q,0,7);c.ctx.strokeStyle=T.line;c.ctx.lineWidth=1.5;c.ctx.stroke()});c.text('100%',cx+R*.72,cy+R*.86,T.mut,14);
 f.volts[look].forEach((v,i)=>{const m=F.abs(v),e=[cx+v[0]*R,cy-v[1]*R];if(m<.02){c.dot(cx,cy,5,C3[i]);return}c.line(cx,cy,...e,C3[i],4);const a=Math.atan2(e[1]-cy,e[0]-cx);c.path([[e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7],[e[0]+Math.cos(a+2.4)*9,e[1]+Math.sin(a+2.4)*9],[e[0]+Math.cos(a-2.4)*9,e[1]+Math.sin(a-2.4)*9]],null,0,C3[i]);c.text('ABC'[i]+' '+fmt(m*100)+'%',cx+(v[0]*R)+Math.cos(a)*36,cy-(v[1]*R)+Math.sin(a)*24+5,T.ink,16,'center',600)});
 const mags=f.volts[look].map(F.abs);$('ph-p').textContent='The circle is the normal voltage. Lowest phase: '+fmt(Math.min(...mags)*100)+'%. Highest phase: '+fmt(Math.max(...mags)*100)+'%.'+(Math.max(...mags)>1.3?' The healthy lines rise a lot, so the insulation must stand it.':'')}

// ---------- every frame ----------
function words(){const q=quiet(),off=F.dark(bus),lost=[0,1,2,3,4].filter(i=>off[i]&&i!==bus).map(i=>at(i).slice(7));
 if(ms<0)return ['The grid is healthy. Next: '+{LLL:'a three-phase fault',LG:'one line to ground',LL:'a line to line fault',LLG:'two lines to ground'}[type]+', '+at(bus)+'.',''];
 if(q&&ms>RELAY)return ['Only '+fmt(f.top*1000)+' A flows. The usual relay cannot see it, so generators have a special relay that watches the neutral voltage.',''];
 if(ms<RELAY)return ['Fault! The current jumps to '+(q?fmt(f.top*1000)+' A':fmt(f.top,1)+' kA')+'. The relay is measuring.','bad'];
 if(ms<CLEAR)return ['After '+RELAY+' ms the relay sends the trip signal. The breakers need 50 ms more to open.','bad'];
 return ['Cleared after '+CLEAR+' ms. Only the breakers around the fault opened.'+(lost.length?' The '+lost.join(' and the ')+' also lost power, because no other line feeds it.':' All other stations still have power.'),'ok']}
function draw3(dt){const on=ms>=0&&!cleared(),off=F.dark(bus),clear=cleared();flashFor=Math.max(0,flashFor-dt*1.5);
 tags.forEach((t,i)=>{const d=clear&&off[i];t.write(d?F.BUS[i].name+': no power':F.BUS[i].name);t.d.className='tag3'+(d?' dark':'');t.d.setAttribute('aria-pressed',i===bus)});
 Object.entries(breakers).forEach(([b,l])=>l.forEach(([a,dir])=>{const to=clear&&+b===bus?1.05:0,ax=dir?'x':'z';a.rotation[ax]+=(to-a.rotation[ax])*Math.min(1,dt*9)}));
 const s=SPOT[bus],hot=on?(calm?.8:.62+.38*Math.sin(ms*.9)):0;bolt.visible=flashFor>.25&&!calm;bolt.position.set(...s);[flash,core].forEach(g=>g.position.set(...s));const big=quiet()?.35:.6+Math.min(1,f.top/25);flash.material.opacity=Math.max(hot*.95,flashFor);core.material.opacity=Math.max(hot,flashFor);flash.scale.setScalar((4.2+flashFor*5)*big);core.scale.setScalar((1.9+flashFor*1.5)*big);
 const refs=f.amps.map(F.abs),bi=refs.indexOf(Math.max(...refs)),ref=f.amps[bi];
 flows.forEach(q=>{const x=q.get(),m=F.abs(x),go=on&&m>.05;const r=f.amps[q.i],use=F.abs(r)>1e-3?r:ref,dir=x[0]*use[0]+x[1]*use[1]>=0?1:-1;q.u=(q.u+dt*dir*(.09+.05*Math.log10(1+m*3))+1)%1;const sz=.65+.5*Math.log10(1+m);q.dots.forEach((d,i)=>{d.visible=go;if(go){d.position.copy(q.c.getPoint((q.u+i/7)%1));d.scale.setScalar(sz)}})});st.render()}
function frame(dt){if(ms>=0&&ms<END)ms=Math.min(END,ms+dt*CYCLE/.95);draw3(dt);drawWave();const [t,c]=words();say($('say'),t,c);const g=ms<0?'Make the fault':ms<END?'Stop':'Again';if($('go').textContent!==g)$('go').textContent=g}
st.onpick=ray=>{const p=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-.6),new THREE.Vector3());if(!p)return;const d=P.map(q=>Math.hypot(q[0]-p.x,q[1]-p.z)),i=d.indexOf(Math.min(...d));if(d[i]<2.4)pick(i)};
panel();addEventListener('resize',inside);onLook(()=>setTimeout(panel));document.fonts?.ready.then(inside);
if(testing||still){if(still){ms=44;flashFor=.5}for(let i=0;i<4;i++)frame(.02);
 report([['the 3D map is empty',()=>st.colours()>80],['currents at the fault should add up',()=>F.BUS.every((b,k)=>Object.keys(F.TYPES).every(t=>{const x=F.fault(k,t),s=[[0,0],[0,0],[0,0]];F.BRANCH.forEach((q,i)=>{if(q.to===k)x.branch[i].to.forEach((c,p)=>s[p]=F.add(s[p],c));if(q.from===k)x.branch[i].from.forEach((c,p)=>s[p]=F.sub(s[p],c))});x.source.forEach(q=>{if(q.bus===k)q.i.forEach((c,p)=>s[p]=F.add(s[p],c))});return s.every((c,p)=>F.abs(F.sub(c,x.amps[p]))<1e-6)}))],['the faulted phase should have no voltage',()=>F.abs(F.fault(2,'LG').volts[2][0])<1e-9],['a ground fault at the generator should be about 10 A',()=>Math.abs(F.fault(0,'LG').top-.01)<.0005]]);
}else loop(frame);
