// Film: a three-phase fault on a substation bus. Currents are the start values of the page: 12.6 kA + 3.2 kA = 15.8 kA. Relay 17 ms, breaker 50 ms.
window.FILM={title:'The bus fault',music:'tension',mood:'dusk',
build(k,u){const {PI,mix,smooth,clamp,seeded,COL,THREE}=u,TAU=2*PI,s={};const pc=['#ff5a3c','#ffc23d','#3f9dff'],Z=[-1.05,0,1.05],BY=3.1,bay=[-5.1,-1.75,1.75,5.1];s.Z=Z;s.BY=BY;
 k.set('yard',()=>{const gr='paint:#8b96a0:.5';
  // the bus: three metal tubes on porcelain posts
  s.tube=Z.map(()=>k.line('aluminium'));for(const x of [-6.3,-3.4,0,3.4,6.3])Z.forEach((z,i)=>{k.box(.13,1.75,.13,gr,x,.87,z);k.box(.42,.08,.42,gr,x,1.77,z);if(x!==0||i!==2)k.insulator(1.1,.15,'brown',x,2.38,z,'y',null,8);else s.bad=k.insulator(1.1,.15,'brown',x,2.38,z,'y',null,8);k.cyl(.11,.14,'aluminium',x,2.99,z)});for(const x of [-6.3,-3.4,0,3.4,6.3])k.box(.1,.1,2.3,gr,x,1.66,0);
  Z.forEach((z,i)=>{for(const x of [-6.9,6.9])k.cyl(.1,.22,'matte:'+pc[i]+':.5',x,BY,z,'x')});
  // four circuits, each with three breakers and ring sensors
  s.br=[];s.ct=[];s.flow=[[],[],[],[]];s.lampM=[];bay.forEach((bx,b)=>{k.box(2.7,.12,1.7,'concrete',bx,.05,-3.45);Z.forEach((z,i)=>{const x=bx+(i-1)*.82,q=k.breaker({x,y:.1,z:-3.45,s:.92,ry:PI/2});const back=q.left[2]<q.right[2]?q.left:q.right,front=back===q.left?q.right:q.left;const m=new THREE.MeshBasicMaterial({color:new THREE.Color('#ff3b30').multiplyScalar(4)});q.lamp.material=m;s.lampM.push(m);
    const cm=new THREE.MeshStandardMaterial({color:'#e8a72e',roughness:.35,metalness:.3,emissive:'#ffb02e',emissiveIntensity:0});const c=k.put(new THREE.TorusGeometry(.2,.06,16,48),cm,front[0],front[1]-.62,front[2]-.19);c.rotation.x=PI/2-.3;s.ct.push({m:cm,b,p:[front[0],front[1]-.62,front[2]-.19]});
    s.br.push({b,i,x,back,front});s.flow[b].push(k.pulse([[x,BY,z],[x,BY-.28,z-.18],[x,mix(BY,front[1],.7)-.12,mix(z,front[2],.62)],front],.026,pc[i],{n:2,gain:7,base:.3,len:.45}))})});
  // transformer from the grid, a small generator, and two lines out
  const T=k.transformer({x:bay[0],z:-7,s:1.25});const g=k.group(bay[3]-.2,0,-7.4);g.scale.setScalar(.62);k.box(8,.3,3.4,'concrete',0,.15,0,g);s.gen=k.generator({p:g});
  s.far=[[],[],[],[]];s.br.forEach(q=>{let P;if(q.b===0)P=[q.back,[q.back[0],q.back[1]+.12,q.back[2]-.7],T.lv[q.i]];else if(q.b===3)P=[q.back,[q.back[0],q.back[1]+.25,q.back[2]-.8],[bay[3]-1+q.i*.5,2.2,-7.7]];if(P)s.far[q.b].push(k.pulse(P,.026,pc[q.i],{n:1.4,gain:7,base:.3,len:.45}))});
  s.tw=[1,2].map(b=>[k.tower({x:bay[b]*1.25,z:-9.5,h:5.4}),k.tower({x:bay[b]*2.6,z:-19,h:5.4})]);[1,2].forEach((b,j)=>{const [A,B]=s.tw[j];s.br.filter(q=>q.b===b).forEach(q=>{const a=A.hang[q.i*2],d=B.hang[q.i*2];s.far[b].push(k.pulse(k.sag(q.back,a,.1),.024,pc[q.i],{n:2,gain:7,base:.3,len:.4}));s.far[b].push(k.pulse(k.sag(a,d,.45),.02,pc[q.i],{n:2.6,gain:7,base:.3,len:.4}))})});
  const TW=s.tw[0][0];s.city=k.city({x:0,z:-31,w:46,d:9,cell:1.35,tall:6,seed:11,win:3.4});k.box(17.5,.1,17,'matte:#6d675f:.96',0,-.05,-3.2);
  // light that runs along the bus
  s.run=[];const seg=[[bay[0],bay[1]],[bay[1],0],[bay[3],bay[2]],[bay[2],0]];seg.forEach(([a,b],j)=>Z.forEach((z,i)=>s.run.push({j,p:k.pulse([[a,BY,z],[mix(a,b,.5),BY,z],[b,BY,z]],.092,pc[i],{n:Math.abs(b-a)*.42,gain:2.6,base:.1,len:.75,front:.72,sides:20})})));
  s.bz=[0,1,2,3].map(()=>k.bolt(null,{gain:.8}));s.sp=k.sparks(220,'#ffbe70');s.sm=k.smoke(46,'#8c8177');s.fl=k.light(.1,3.6,1.6,'#ffcf9a');s.fl2=k.light(0,3.2,-2,'#ff9d55')});
 s.bend=(a,t)=>Z.forEach((z,i)=>{const q=[];for(let j=0;j<=60;j++){const x=-7+14*j/60,m=x<-6.3||x>6.3?0:Math.sin(PI*(((x+6.3)%3.15)/3.15))**2,w=i===1?.35*Math.sin(t*34):(i?1:-1)*(.72+.28*Math.sin(t*34));q.push([x,BY,z+a*m*w])}s.tube[i].make(q,.085,120)});
 // state of the station: normal flow, fault flow, switched off
 s.state=(f,mode,t)=>{const N=mode==='normal',F=mode==='fault',v=f.T*(F?2.6:.8);s.flow.forEach((L,b)=>L.forEach(p=>{const src=b===0||b===3;p.run(src?-v:v,N?.8:F&&src?1.7:0);p.color(pc[L.indexOf(p)],N?.3:F&&src?.7:.04)}));
  s.far.forEach((L,b)=>L.forEach((p,i)=>{const src=b===0||b===3;p.run(src?-v:v,N?.8:F&&src?1.7:0);p.color(pc[src?i%3:(i>>1)%3],N?.3:F&&src?.7:.04)}));
  s.run.forEach(({j,p},n)=>{const on=N?(j===0||j===2):F;p.mesh.visible=on;p.run(v,F?1.6:.8)});s.lampM.forEach(m=>m.color.set(mode==='off'?'#2ee07a':'#ff3b30').multiplyScalar(4));s.city.power(N?.55:.1,1.5);s.gen.rotor.rotation.x=f.T*8};
 s.arc=(f,e,on)=>{s.bz.forEach((b,i)=>{b.show(on);if(!on)return;const x=.05*Math.sin(f.T*9+i);if(i<2)b.make([x,BY+.05,Z[i]],[x*2,BY+.05,Z[i+1]],f.T+i*3,.42,.03);else if(i===2)b.make([0,BY,Z[2]],[.2,1.75,Z[2]+.1],f.T+7,.3,.03);else b.make([-.2,BY+.1,Z[0]],[.35,BY+.75,Z[2]],f.T+11,.5,.02)});
  if(e>0&&e<3)s.sp.at(e,[0,BY,.9],{speed:6,life:2,seed:5,up:.5});else s.sp.hide();if(on){s.fl.intensity=(70*Math.exp(-Math.max(0,e)*3)+26)*(.7+.3*Math.sin(f.T*71));s.fl2.intensity=.5*s.fl.intensity}};
 s.smoke=(e,k0=1)=>{for(let i=0;i<46;i++){const r=seeded(i+3),b=r()*1.6,q=e-b*.8;if(q<0){s.sm.put(i,0,-9,0,0,0);continue}const w=Math.min(1,q/2.6);s.sm.put(i,(r()-.5)*1.6+q*.35,BY+.2+q*(.55+.5*r()),(r()-.5)*1.8,.5+1.5*w,.34*k0*Math.min(1,q*3)*(1-w*.55),r())}};
 // ---------- the relay ----------
 k.set('relay',()=>{k.round(9,5.4,.4,.08,'paint:#39454f:.5',0,2.7,-.4);k.round(6.3,3.2,.5,.1,'paint:#20272e:.45',0,2.75,.02);s.scr=k.face(3.7,2.05,()=>{},{px:1024,glow:1.25,x:-.95,y:2.95,z:.3});k.round(3.95,2.3,.06,.05,'black',-.95,2.95,.255);s.led=[];for(let i=0;i<4;i++){const m=new THREE.MeshBasicMaterial({color:'#123'});k.put(k.geo.ball(.095,24,16),m,1.75,3.75-i*.5,.28);s.led.push(m)}
  k.face(1.1,1.95,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#e8eef4';c.font='600 '+w*.165+'px Avenir Next';['Healthy','Pickup','Bus zone','TRIP'].forEach((t,i)=>c.fillText(t,4,h*(.115+i*.256)))},{px:256,x:2.5,y:3,z:.29,clear:true});for(let i=0;i<3;i++)k.round(.42,.24,.1,.04,'paint:#4a5763:.5',-1.95+i*.62,1.52,.3);k.cyl(.17,.16,'paint:#c4302a:.35',1.75,1.55,.3,'z');
  // four cables, one from each circuit
  s.cab=[-2.4,-1.2,1.2,2.4].map((x,i)=>k.pulse([[x*1.9,5.6,.7],[x*1.7,5,.5],[x*1.15,4.65,.35],[x*.8,4.34,.2]],.05,i===0||i===3?'#ffb44a':'#58687a',{n:2,gain:6,base:.35,len:.4}))});
 s.paint=(sum,trip)=>s.scr.paint((c,w,h)=>{c.fillStyle='#071a22';c.fillRect(0,0,w,h);c.scale(w/1027,w/1027);w=1027;c.fillStyle='#7fe7ff';c.font='600 58px Menlo';c.fillText('BUS DIFFERENTIAL',46,86);c.font='500 54px Menlo';[['1 Transformer','+12.6'],['2 Line east','0.0'],['3 Line west','0.0'],['4 Generator','+3.2']].forEach(([a,b],i)=>{c.fillStyle='#b9d6df';c.fillText(a,46,182+i*76);c.textAlign='right';c.fillText(b+' kA',w-46,182+i*76);c.textAlign='left'});c.fillStyle='#2b5563';c.fillRect(46,440,w-92,4);c.font='700 66px Menlo';c.fillStyle=trip?'#ff6a5c':'#7fe7ff';c.fillText('Sum',46,526);c.textAlign='right';c.fillText(sum.toFixed(1)+' kA',w-46,526);c.textAlign='left'});
 // the current wave in kA, t in seconds. T = 17/(2 pi 60)
 s.i=t=>Math.SQRT2*15.8042*(Math.exp(-t/(17/(TAU*60)))-Math.cos(TAU*60*t));return s},
shots:[
 {say:['This metal bar is called a bus. Lines, transformers and generators all meet here.'],show:'yard',size:8,blur:.006,sun:[-1.1,.62,.75],hold:.5,fx:[['hum',-1,.3,.8]],
  cam:[[-9.6,3.4,9.8,-2.6,2.3,-2,38],[-3.4,4,10.6,-.6,2.4,-2.2,38],[2.4,4.4,10.8,.6,2.4,-2.4,38]],
  act(s,f){s.bend(0,0);s.state(f,'normal');s.arc(f,-1,false);s.smoke(-1)},
  draw(h,f){h.title('The bus fault','The most violent moment at a substation');h.tag('The bus',[1.2,3.2,1.05],{on:0,off:.5+3,dx:120,dy:150,col:h.C.power})}},
 {say:['On a normal day, the current that comes in equals the current that goes out.'],show:'yard',size:7,blur:.006,sun:[-1.1,.62,.75],hold:.6,fx:[['ping',0,2.6]],
  cam:[[3.4,5.6,9.4,.2,2.2,-2.2,38],[-.6,6.2,9.8,0,2.2,-2.4,38]],
  act(s,f){s.bend(0,0);s.state(f,'normal');s.arc(f,-1,false);s.smoke(-1)},
  draw(h,f){h.tag('+0.9 kA in',[-5.1,2.1,-2.9],{on:0,off:.7,dx:-60,dy:-250,col:h.C.good});h.tag('+0.5 kA in',[5.1,2.1,-2.9],{on:0,off:1,dx:20,dy:-250,col:h.C.good});h.tag('−0.8 kA out',[-1.75,2.1,-2.9],{on:0,off:2,dx:-70,dy:-330,col:h.C.water});h.tag('−0.6 kA out',[1.75,2.1,-2.9],{on:0,off:2.3,dx:20,dy:-330,col:h.C.water});h.note('0.9 + 0.5 − 0.8 − 0.6 = 0',{on:0,off:3,x:960,y:890,size:46,col:h.C.ink})}},
 {say:['Then an insulator breaks, and all three phases short together.','The grid pours in {12.6|twelve point six} thousand amperes, and the generator adds {3.2|three point two}.'],show:'yard',size:6,blur:.007,sun:[-1.1,.62,.75],hold:.3,
  streak:(s,f)=>f.t>1.7?.55*Math.exp(-(f.t-1.7)*.9)+.16:0,flash:(s,f)=>f.t>1.7?.85*Math.exp(-(f.t-1.7)*8):0,exposure:(s,f)=>f.t>1.7?.86:1,fx:[['boom',-1,1.7,1.2],['zap',-1,1.7,1.3],['spark',-1,1.8],['spark',1,.6,.8],['spark',1,2.6,.6]],
  cam(s,f){const e=f.t-1.7,a=e>0?.2*Math.exp(-e*1.7)+.012:0,q=f.smooth(f.q);return [f.mix(3.4,4.6,q)+a*Math.sin(f.t*63),f.mix(3.5,3.9,q)+a*Math.sin(f.t*77+1),f.mix(6.6,8.8,q),f.mix(.2,-.1,q)+a*.4*Math.sin(f.t*59),2.75,-.6,38]},
  act(s,f){const e=f.t-1.7;s.bend(e>0?.06:0,f.T);s.state(f,e>0?'fault':'normal');s.bad.rotation.z=e>0?.34*f.smooth(e*4):0;s.arc(f,e,e>0);s.smoke(e)},
  draw(h,f,s){const a=12.6*f.on(1,1.2,.3),b=3.2*f.on(1,.8,2.4),t=a+b;if(f.since(1)>0)h.big(h.fmt(t,1)+' kA','fault current',{on:1,x:130,y:220,col:h.C.danger,box:true});h.bars([{label:'From the grid',value:a,max:25,text:h.fmt(a,1)+' kA',col:h.C.power},{label:'From the generator',value:b,max:25,text:h.fmt(b,1)+' kA',col:h.C.water}],{on:1,off:.2,x:1240,y:150,w:540})}},
 {say:['The first peak is far higher, about {41,000|forty one thousand} amperes, and the bars push each other apart.'],show:'yard',size:4,blur:.012,sun:[-1.1,.62,.75],hold:.5,streak:.18,exposure:.9,fx:[['hum',0,0,1.6],['spark',0,.3,.7]],
  cam:[[-4.6,4.6,4.6,-2.2,2.95,0,36],[-3.6,4.9,4.4,-1.9,2.95,0,36]],
  act(s,f){s.bend(.2*Math.min(1,f.t*2),f.T);s.state(f,'fault');s.arc(f,4,true);s.smoke(4)},
  draw(h,f,s){h.chart({x:1120,y:110,w:720,h:450,fn:t=>s.i(t/1000),x0:0,x1:100,y0:-30,y1:45,yl:'Fault current (kA)',xl:'time after the fault (ms)',xt:[0,25,50,75,100],yt:[-20,0,20,40],on:0,off:.1,dur:3.6,col:h.C.danger,fill:false,n:500});if(f.t>f.at[0]+1.9)h.note('First peak 41 kA',{x:1500,y:640,size:38,col:h.C.danger,on:0,off:1.9})}},
 {say:['Ring sensors on every circuit send their readings to one relay, and it adds them up.','The sum is not zero, so the fault must be on the bus.'],show:'relay',mood:'studio',size:4,blur:.006,hold:.2,fx:[['tick',0,1],['tick',0,1.7],['tick',0,2.4],['tick',0,3.1],['ping',1,.9]],
  cam:[[-3.4,3.7,7.6,-.2,2.8,0,36],[1.3,3.2,7.2,.1,2.75,0,35]],
  act(s,f){const q=f.clamp((f.since(0)-.9)/3),trip=f.since(1)>.9;s.cab.forEach((c,i)=>c.run(f.T*1.4,1));s.paint(15.8*q,trip);const L=['#2ee07a',q>.05?'#ffb42e':'#2a2212',trip?'#ff4a3d':'#2a1512',trip?'#ff4a3d':'#2a1512'];s.led.forEach((m,i)=>m.color.set(L[i]).multiplyScalar(i===0||(i===1&&q>.05)||trip?2:1))},
  draw(){}},
 {say:['It opens every breaker at once.','After {67|sixty seven} milliseconds, the bus is dead.'],show:'yard',size:7,blur:.006,sun:[-1.1,.62,.75],hold:1,streak:(s,f)=>s.dead?0:.3,exposure:(s,f)=>s.dead?1:.88,fx:[['clunk',1,.1,1.3],['clunk',1,.16,1],['off',1,.2]],
  cam:[[-6.4,4,8.2,-.4,2.4,-1.6,38],[-3,4.4,9.4,-.2,2.4,-2,38]],
  act(s,f){s.ms=f.t<f.at[1]+.1?66*f.clamp((f.t-.2)/(f.at[1]-.1)):67;s.dead=s.ms>=67;s.bend(s.dead?0:.07,f.T);s.state(f,s.dead?'off':'fault');s.arc(f,s.dead?2.9+f.since(1):5,!s.dead);s.smoke(5+f.t*.5,s.dead?.8:1)},
  draw(h,f,s){h.timeline([{t:0,label:'Fault starts',col:h.C.danger},{t:17,label:'Relay decides',col:h.C.power},{t:67,label:'All breakers open',col:h.C.good}],{max:70,now:s.ms,x:330,w:1260,y:180,on:0,off:0})}},
 {say:['What goes in must come out. That simple rule protects the whole station.'],show:'yard',size:8,blur:.006,sun:[-1.1,.62,.75],hold:2.5,fx:[['good',0,.6]],
  cam:[[7.4,3.6,9.8,.6,2.4,-2.2,38],[4,5,12.4,.2,2.4,-3,38]],
  act(s,f){s.bend(0,0);s.state(f,'normal');s.arc(f,-1,false);s.smoke(-1);s.bad.rotation.z=0},
  draw(h){h.end('Current in = current out. If not, open every breaker.',4)}}
]};
