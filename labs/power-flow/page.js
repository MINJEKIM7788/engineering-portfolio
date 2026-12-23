import {board,C,$,fmt,report,testing,still,calm} from '../../assets/lab.js';
import {solve,BUS,BRANCH} from './solver.js';
const POS=[[.08,.70],[.27,.90],[.80,.90],[.62,.62],[.30,.62],[.30,.36],[.70,.44],[.90,.44],[.66,.28],[.56,.22],[.42,.23],[.16,.17],[.31,.09],[.60,.06]];
const map=board('map',w=>Math.max(380,Math.min(560,w*.52))),conv=board('conv',260),nose=board('nose',260);
let open=[],scale=1,r=solve(),curve=[],hover=-1,clock=1;
const XY=i=>[24+POS[i][0]*(map.w-48),26+POS[i][1]*(map.h-56)];
const name=i=>'bus '+BRANCH[i][0]+' to bus '+BRANCH[i][1];
function sweep(){curve=[];for(let s=.5;s<=6;s+=.05){const q=solve({scale:s,open});if(!q.ok||!q.alive[13])break;curve.push([s,q.V[13]])}}
function draw(t){map.fit();const {ctx}=map,small=map.w<620;
  BRANCH.forEach((b,i)=>{const [x1,y1]=XY(b[0]-1),[x2,y2]=XY(b[1]-1),f=r.flow[i],gone=open.includes(i),live=f.on&&r.ok,p=Math.abs(f.p);
    map.line(x1,y1,x2,y2,hover===i?C.accent:gone?C.bad:live?'#3b4a5b':'#27313d',hover===i?6:gone?2:live?2+p/18:2,gone?[5,7]:null);
    const mx=(x1+x2)/2,my=(y1+y2)/2;
    if(gone){map.line(mx-6,my-6,mx+6,my+6,C.bad,3);map.line(mx-6,my+6,mx+6,my-6,C.bad,3)}
    else if(live&&p>.5){const L=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.round(L/34)),v=.12+p/220;for(let k=0;k<n;k++){let q=((k+t*v*34/20)/n)%1;if(f.p<0)q=1-q;map.dot(x1+(x2-x1)*q,y1+(y2-y1)*q,2+Math.min(3,p/45),C.accent)}
      if(L>(small?120:112)&&(!small||p>25)){const s=fmt(p)+' MW';ctx.font='600 13px "Avenir Next",sans-serif';const w=ctx.measureText(s).width;map.rect(mx-w/2-5,my-11,w+10,20,'rgba(11,15,21,.88)',null,5);map.text(s,mx,my+4,C.dim,13,'center',600)}}});
  BUS.forEach((b,i)=>{const [x,y]=XY(i),v=r.V[i],on=r.alive[i]&&r.ok,low=on&&v<.95;
    map.dot(x,y,13,on?(b[0]>1?C.blue:C.panel):'#0b0f15',on?(low?C.bad:b[0]>1?'#a8d0ff':C.dim):'#46525f');map.text(String(i+1),x,y+5,on?C.ink:'#7d8b99',13,'center',700);
    const left=POS[i][0]<.15?0:1;const s=on?(low?'low ':'')+fmt(v,3):'off';map.text(s,x+15,y-13,on?(low?'#ff9b9b':C.ink):'#7d8b99',13,'left',600)});
  const ky=map.h-10;map.dot(14,ky-4,6,C.blue,'#a8d0ff');map.text('generator',26,ky,C.dim,13);map.dot(110,ky-4,6,C.panel,C.dim);map.text('load',122,ky,C.dim,13);if(!small)map.text('Numbers beside buses: voltage, per unit',170,ky,C.dim,13)}
function charts(){conv.fit();const x0=52,x1=conv.w-16,y0=18,y1=218,L=r.log.map(q=>Math.max(-10,Math.log10(q||1e-10))),n=Math.max(5,L.length-1),X=i=>x0+(x1-x0)*i/n,Y=q=>y0+(y1-y0)*(2-Math.min(2,q))/12;
  for(let e=0;e>=-10;e-=2){conv.line(x0,Y(e),x1,Y(e),C.line);conv.text('1e'+e,x0-8,Y(e)+4,C.dim,13,'right')}
  for(let i=0;i<=n;i+=n>10?4:1)conv.text(String(i),X(i),236,C.dim,13,'center');conv.text('Correction step',(x0+x1)/2,254,C.dim,13,'center');
  conv.path(L.map((q,i)=>[X(i),Y(q)]),r.ok?C.blue:C.bad,2);L.forEach((q,i)=>conv.dot(X(i),Y(q),5,r.ok?C.blue:C.bad,C.bg));
  conv.text(r.ok?'solved':'no answer',X(L.length-1)-8,Math.max(34,Y(L[L.length-1])-14),C.ink,14,'right',600);
  nose.fit();const top=1.1,bot=.4,xm=6,a0=52,a1=nose.w-16,NX=s=>a0+(a1-a0)*(s-.5)/(xm-.5),NY=v=>y0+(y1-y0)*(top-Math.max(bot,v))/(top-bot);
  for(const v of [.4,.6,.8,1]){nose.line(a0,NY(v),a1,NY(v),C.line);nose.text(fmt(v,1),a0-8,NY(v)+4,C.dim,13,'right')}
  for(const s of [1,2,3,4,5,6])nose.text(s*100+'%',NX(s),236,C.dim,13,s===6?'right':'center');nose.text('Load, compared with normal',(a0+a1)/2,254,C.dim,13,'center');
  if(curve.length){nose.path(curve.map(q=>[NX(q[0]),NY(q[1])]),C.blue,2);const e=curve[curve.length-1];nose.dot(NX(e[0]),NY(e[1]),5,C.bad,C.bg);nose.text('limit: '+Math.round(e[0]*100)+'%',NX(e[0])+(e[0]>4.6?-10:10),NY(e[1])+16,C.ink,14,e[0]>4.6?'right':'left',600);
    if(r.ok&&r.alive[13]){nose.line(NX(scale),NY(r.V[13]),NX(scale),y1,C.accent,1.5,[4,4]);nose.dot(NX(scale),NY(r.V[13]),6,C.accent,C.bg);nose.text(fmt(r.V[13],3),NX(scale)+(scale<1?14:0),NY(r.V[13])-12,C.ink,14,'center',600)}}
  else nose.text('Bus 14 has no supply',(a0+a1)/2,120,C.ink,15,'center')}
function update(){r=solve({scale,open});sweep();$('so').textContent=Math.round(scale*100)+'%';
  const dark=r.alive.filter(a=>!a).length,on=r.V.map((v,i)=>[v,i+1]).filter((_,i)=>r.alive[i]),low=on.reduce((a,b)=>b[0]<a[0]?b:a);
  const rows=r.ok?[['Load served',fmt(r.load,1)+' MW'],['Supplied by bus 1',fmt(r.slack,1)+' MW'],['Lost as heat in the lines',fmt(r.loss,1)+' MW'],['Lowest voltage',fmt(low[0],3)+' at bus '+low[1]],['Buses without power',String(dark)]]:[['Result','No answer: voltage collapse']];
  $('outs').replaceChildren(...rows.map(([a,b])=>{const d=document.createElement('div'),s=document.createElement('span'),q=document.createElement('b');d.className='out';s.textContent=a;q.textContent=b;d.append(s,q);return d}));
  $('say').textContent=!r.ok?'The solver finds no answer. The grid cannot carry this load. Lower the load or close a line.':open.length?'Open: '+open.map(name).join(', ')+'. Click a red line to close it.':'Click a line to open or close it.';charts();draw(clock)}
function near(e){const [x,y]=map.at(e);let best=-1,d=16;BRANCH.forEach((b,i)=>{const [x1,y1]=XY(b[0]-1),[x2,y2]=XY(b[1]-1),L=(x2-x1)**2+(y2-y1)**2,q=Math.max(0.08,Math.min(.92,((x-x1)*(x2-x1)+(y-y1)*(y2-y1))/L)),k=Math.hypot(x-x1-q*(x2-x1),y-y1-q*(y2-y1));if(k<d){d=k;best=i}});return best}
map.c.addEventListener('pointermove',e=>{hover=near(e);map.c.style.cursor=hover<0?'default':'pointer'});map.c.addEventListener('pointerleave',()=>hover=-1);
const flip=i=>{open=open.includes(i)?open.filter(q=>q!==i):[...open,i];update()};
map.c.addEventListener('click',e=>{const i=near(e);if(i>=0)flip(i)});
$('scale').addEventListener('input',e=>{scale=+e.target.value;update()});
$('reset').onclick=()=>{open=[];scale=1;$('scale').value=1;update()};
$('worst').onclick=()=>{let m=-1,p=0;r.flow.forEach((f,i)=>{if(f.on&&Math.abs(f.p)>p){p=Math.abs(f.p);m=i}});if(m>=0)flip(m)};
{const base=solve(),dv=Math.max(...BUS.map((b,i)=>Math.abs(base.V[i]-b[6]))),da=Math.max(...BUS.map((b,i)=>Math.abs(base.A[i]-b[7])));
  $('proof').textContent='With all lines closed and normal load, the largest difference from the published IEEE 14-bus answer is '+fmt(dv,4)+' per unit in voltage and '+fmt(da,2)+' degrees in angle. The published voltages are rounded to three decimals.';
  const rows=[['Bus','Voltage here','Published','Angle here','Published'],...BUS.map((b,i)=>[i+1,fmt(base.V[i],4),fmt(b[6],3),fmt(base.A[i],2)+'°',fmt(b[7],2)+'°'])];
  $('tab').replaceChildren(...rows.map((r,i)=>{const t=document.createElement('tr');t.append(...r.map(q=>{const c=document.createElement(i?'td':'th');c.textContent=q;return c}));return t}));
  if(still)open=[0];update();
  report([['does not match the published answer',()=>dv<.002&&da<.05],['loss is wrong',()=>Math.abs(base.loss-13.39)<.05],['opening a line changed nothing',()=>{flip(0);const q=r.flow[1].p;flip(0);return q>r.flow[1].p+50}],['overload should have no answer',()=>!solve({scale:6}).ok],['bus 8 should go dark',()=>!solve({open:[13]}).alive[7]]])}
addEventListener('resize',()=>{charts();draw(clock)});
if(!still&&!testing&&!calm){let last=0;const loop=ms=>{clock+=Math.min(.05,(ms-last)/1000);last=ms;draw(clock);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
