import {board,C,$,report,testing,still,calm} from '../../assets/lab.js';
import {RUNGS,LABEL,TESTS,machine,scan,passes} from './plc.js';
const m=machine(),P=board('plant',400),L=board('ladder',w=>RUNGS.length*(w<520?100:100)+36);let spin=0,wave=0;
const hold=(id,key)=>{const b=$(id),on=v=>()=>{m[key]=v};b.addEventListener('pointerdown',on(true));for(const e of ['pointerup','pointerleave','pointercancel','blur'])b.addEventListener(e,on(false));b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')m[key]=true});b.addEventListener('keyup',on(false))};
hold('start','start');hold('stop','stop');
const flip=(id,key)=>$(id).onclick=()=>{m[key]=!m[key];$(id).setAttribute('aria-pressed',m[key])};flip('estop','estop');flip('jam','jam');flip('wire','wire');
$('reset').onclick=()=>{m.heat=0;m.bits.OL=false};$('drain').oninput=e=>{m.drain=+e.target.value;show()};const show=()=>$('do').textContent=m.drain+' % per second';show();
function plant(){P.fit();const b=P,w=b.w,x=w/2-20,W=Math.min(210,w*.42),tx=w-W-24,ty=46,H=250,on=m.bits,y=ty+H*(1-m.level/100);
  b.rect(tx,ty,W,H,'#101823',null,8);b.ctx.save();b.ctx.beginPath();b.ctx.roundRect(tx,ty,W,H,8);b.ctx.clip();const p=[[tx,ty+H]];for(let i=0;i<=W;i+=6)p.push([tx+i,y+Math.sin(i/16+wave*3)*(on.PUMP&&!m.jam?3:1)]);p.push([tx+W,ty+H]);b.path(p,null,0,'#2370cd');b.ctx.restore();b.rect(tx,ty,W,H,null,'#8fa0b1',8);
  b.text(Math.round(m.level)+'%',tx+W/2,ty+H/2+8,C.ink,26,'center',700);
  for(const [lv,n,bit] of [[85,'High',on.HIGH],[25,'Low',on.LOW]]){const q=ty+H*(1-lv/100);b.line(tx+W-34,q,tx+W,q,bit?C.accent:C.dim,3);b.dot(tx+W-38,q,7,bit?C.accent:'#26323f',bit?C.accent:C.dim);b.text(n,tx+W-50,q+5,C.ink,13,'right')}
  const py=ty+H+44,px=w*.17,vx=w*.36,pipe='#5f7184',wet=on.PUMP&&!m.jam;b.path([[8,py],[tx-22,py],[tx-22,ty+20],[tx+22,ty+20]],pipe,13);if(wet){b.path([[8,py],[tx-22,py],[tx-22,ty+20],[tx+22,ty+20]],'#338ced',7);b.path([[tx+22,ty+20],[tx+26,y]],'#338ced',7)}
  b.dot(px,py,27,m.jam?'#5a2a2b':on.PUMP?'#1f4e36':'#26323f',on.PUMP?C.good:C.dim);for(let i=0;i<3;i++){const a=spin+i*2.094;b.line(px,py,px+20*Math.cos(a),py+20*Math.sin(a),C.ink,4)}b.text('Pump',px,py-38,C.ink,14,'center',600);b.text(m.jam&&on.PUMP?'jammed':on.PUMP?'running':'stopped',px,py+46,C.dim,13,'center');
  b.path([[vx-15,py-13],[vx+15,py+13],[vx+15,py-13],[vx-15,py+13]],C.ink,2,on.VALVE?C.good:'#26323f');b.text('Valve',vx,py-38,C.ink,14,'center',600);b.text(on.VALVE?'open':'closed',vx,py+46,C.dim,13,'center');
  b.path([[tx+W/2,ty+H],[tx+W/2,py+20]],pipe,11);if(m.drain&&m.level>0)b.path([[tx+W/2,ty+H],[tx+W/2,py+20]],'#338ced',2+m.drain/2);b.text('To users',tx+W/2+12,py+18,C.dim,13);
  b.dot(28,40,11,on.ALARM?C.bad:'#26323f',on.ALARM?'#ff9b9b':C.dim);b.text(on.ALARM?'ALARM: overload':'Alarm off',48,45,C.ink,14);b.dot(28,72,11,on.READY?C.good:'#26323f',on.READY?'#8fe39b':C.dim);b.text(on.READY?'System on':'System off',48,77,C.ink,14);
  b.text('Motor heat',18,112,C.dim,13);b.rect(18,120,Math.min(130,w*.3),9,'#26323f',null,4);b.rect(18,120,Math.min(130,w*.3)*Math.min(1,m.heat),9,m.heat>.6?C.bad:C.warn,null,4)}
function ladder(){L.fit();const b=L,x0=14,x1=b.w-14,rh=100,HOT='#53c556',COLD='#46566a',small=b.w<520;b.line(x0,8,x0,b.h-8,HOT,4);b.line(x1,8,x1,b.h-8,COLD,4);
  const name=s=>small?({START:'Start',STOP_OK:'Stop',ESTOP_OK:'E-stop',OL:'Overl.',HIGH:'High',LOW:'Low',READY:'On',FILL:'Fill',VALVE:'Valve',T1:'Timer',PUMP:'Pump',ALARM:'Alarm'})[s]:LABEL[s];
  const contact=(c,x,y,hot)=>{const ok=passes(m,c),col=ok?HOT:COLD;b.line(x-8,y-12,x-8,y+12,col,3);b.line(x+8,y-12,x+8,y+12,col,3);if(!c.want)b.line(x-11,y+11,x+11,y-11,col,2);b.text(name(c.b),x,y-18,C.ink,small?11:12,'center',600);return hot&&ok};
  RUNGS.forEach((r,i)=>{const y=40+i*rh,n=1+r.all.length,cw=(x1-x0-(small?58:120))/Math.max(4,n),any=r.any.map(c=>passes(m,c)),hot0=any.some(Boolean);let x=x0;
    const cx=x0+cw/2;b.line(x0,y,cx-8,y,HOT,3);contact(r.any[0],cx,y,true);b.line(cx+8,y,x0+cw,y,any[0]?HOT:hot0?HOT:COLD,3);
    if(r.any[1]){const y2=y+48;b.line(x0,y2,cx-8,y2,HOT,3);contact(r.any[1],cx,y2,true);b.line(cx+8,y2,x0+cw-4,y2,any[1]||hot0?HOT:COLD,3);b.line(x0+cw-4,y2,x0+cw-4,y,hot0?HOT:COLD,3)}
    let hot=hot0;x=x0+cw;r.all.forEach(c=>{const q=x+cw/2;b.line(x,y,q-8,y,hot?HOT:COLD,3);hot=contact(c,q,y,hot);b.line(q+8,y,x+cw,y,hot?HOT:COLD,3);x+=cw});
    const ox=x1-(small?28:56);b.line(x,y,ox-15,y,hot?HOT:COLD,3);b.line(ox+15,y,x1,y,hot?HOT:COLD,3);const on=m.bits[r.out];b.dot(ox,y,15,on?'#1f4e36':C.bg,on?HOT:COLD);if(r.timer)b.text(m.timer.toFixed(1),ox,y+5,C.ink,12,'center',700);b.text(name(r.out),ox,y-22,C.ink,small?11:13,'center',700);
    if(!small)b.text(r.note,r.any[1]?x0+cw+10:x0+14,y+40,C.dim,12.5)})}
function why(){const b=m.bits,t=m.estop?'E-stop is pressed. The latch is broken.':m.wire?'The Stop wire is cut. The program reads this as Stop.':b.OL?'The overload tripped. Clear the jam, reset the overload, then press Start.':!b.READY?'Press Start.':b.PUMP?(m.jam?'The pump is jammed, and the motor is heating up.':'Filling until the high float.'):b.VALVE?'The valve is open. The pump waits for the timer.':'The tank has enough water. The pump starts again at the low float.';if($('why').textContent!==t)$('why').textContent=t}
$('tests').append(...TESTS.map(([n,f])=>{const li=document.createElement('li'),ok=f();li.textContent=(ok?'✓ Passed: ':'✗ Failed: ')+n;li.className=ok?'ok':'no';return li}));
let left=0;function frame(dt){left+=dt;while(left>=.02){scan(m);left-=.02}if(m.bits.PUMP&&!m.jam)spin+=dt*9;wave+=dt;plant();ladder();why()}
if(testing||still){m.level=22;m.start=true;scan(m);m.start=false;for(let i=0;i<250;i++)scan(m);frame(.01);report(TESTS.map(([n,f])=>[n,f]))}
else{m.level=30;let last=performance.now();const loop=ms=>{const dt=Math.min(.1,Math.max(0,(ms-last)/1000));last=ms;frame(dt);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
