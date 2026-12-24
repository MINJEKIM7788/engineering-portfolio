// Film: how a generator joins the grid. Limits and currents are the same as in the simulator (10 degrees, 5 percent, 0.067 hertz, X = 0.35).
window.FILM={title:'Joining the grid',music:'tension',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp,COL,THREE}=u,TAU=2*PI,s={};
 const blue='#2f9bff',orange='#ff8a2a';
 // ---------- 1. generator, open breaker, live line ----------
 k.set('plant',()=>{k.hall({x0:-9,x1:10,z:-4.4,n:7,gain:.75});k.box(8.2,.3,3.4,'concrete',-3.2,.15,0);s.g=k.generator({x:-3.4});
  // three big switch poles: a fixed contact, a moving arm, porcelain legs
  s.arm=[];s.z=[-1.05,0,1.05];for(const z of s.z){for(const x of [2.35,4.05]){k.box(.34,.5,.34,'paint:#39434d:.6',x,.25,z);k.insulator(1.35,.15,'brown',x,1.2,z,'y',null,9);k.cyl(.13,.16,'aluminium',x,1.95,z)}k.box(.3,.22,.2,'copper',4.05,2.12,z);const a=k.group(2.35,2.12,z);k.cyl(.12,.3,'steel',0,0,0,'z',a);k.box(1.62,.1,.09,'aluminium',.82,0,0,a);k.box(.24,.13,.12,'copper',1.6,0,0,a);s.arm.push(a)}
  k.box(2.4,.16,2.9,'concrete',3.2,.05,0);
  s.gw=[];s.lw=[];s.z.forEach((z,i)=>{s.gw.push(k.pulse([[-3+i*.55,3.05,-.5],[-2.6+i*.55,3.9,-.4],[-.6,3.9-.0*i,z*.8],[1.4,3.2,z],[2.35,2.2,z]],.035,orange,{n:3,gain:6,base:.35}));s.lw.push(k.pulse([[4.05,2.2,z],[5.2,3.1,z],[7.2,3.5,z],[11,3.7,z]],.035,blue,{n:2.4,gain:6,base:.35}))});
  for(let i=0;i<3;i++){k.insulator(.62,.12,'porcelain',-3+i*.55,2.7,-.5)}
  s.sp=k.sparks(170,'#ffc070');s.bz=s.z.map(()=>k.bolt(null,{gain:.6}));s.fl=k.light(3.9,2.4,.8,'#ffd2a0')});
 s.sw=(q,shake=0)=>s.arm.forEach(a=>{a.rotation.z=mix(1.05,0,q)+shake});
 // ---------- 2. two waves in the air ----------
 k.set('waves',()=>{s.w1=k.line('neon:'+blue+':2.6');s.w2=k.line('neon:'+orange+':2.6');s.dots=[k.sphere(.13,'neon:'+blue+':5',0,0,0),k.sphere(.13,'neon:'+orange+':5',0,0,0)];s.post=[k.cyl(.02,3.4,'metal:#8d99a5:.4',5.2,1.75,-.55),k.cyl(.02,3.4,'metal:#8d99a5:.4',5.2,1.75,.55)];k.box(13,.05,2.6,'dark',0,.02,0)});
 // amp and freq of the generator, ph = its angle ahead of the grid
 s.wave=(T,amp,fr,ph)=>{const f=(x,a,w,p)=>1.75+1.25*a*Math.sin(w*(x*1.15)-T*2.4*1+p),A=[],B=[];for(let i=0;i<=110;i++){const x=-6.2+11.4*i/110;A.push([x,f(x,1,1,0),-.55]);B.push([x,1.75+1.25*amp*Math.sin(fr*(x-5.2)*1.15+5.2*1.15-T*2.4+ph),.55])}s.w1.make(A,.05,330);s.w2.make(B,.05,330);const a=A[110],b=B[110];s.dots[0].position.set(...a);s.dots[1].position.set(...b)};
 // ---------- 3. the synchroscope ----------
 k.set('dial',()=>{k.round(8.6,5,.4,.12,'paint:#2b3742:.5',0,2.5,-.32);for(const [x,y] of [[-4,.35],[4,.35],[-4,4.65],[4,4.65]])k.cyl(.07,.06,'steel',x,y,-.1,'z');
  k.pipe(1.9,1.62,.34,'steel',-1.35,2.55,.02,'z');k.pipe(1.64,1.5,.24,'black',-1.35,2.55,.02,'z');
  s.face=k.face(3.2,3.2,(c,w,h)=>{const R=w/2;c.translate(R,R);c.fillStyle='#f4f1e8';c.beginPath();c.arc(0,0,R*.95,0,7);c.fill();c.strokeStyle='#38a169';c.lineWidth=R*.075;c.beginPath();c.arc(0,0,R*.76,-PI/2-PI/18,-PI/2+PI/18);c.stroke();c.strokeStyle='#1b222a';for(let i=0;i<36;i++){c.save();c.rotate(i*PI/18);c.lineWidth=i%3?4:10;c.beginPath();c.moveTo(0,-R*.87);c.lineTo(0,-R*(i%3?.81:.76));c.stroke();c.restore()}c.fillStyle='#1b222a';c.textAlign='center';c.font='700 '+R*.13+'px Avenir Next';c.fillText('SLOW',-R*.36,-R*.09);c.fillText('FAST',R*.36,-R*.09);c.font='600 '+R*.085+'px Avenir Next';c.fillText('SYNCHROSCOPE',0,R*.42);c.lineWidth=7;for(const e of [-1,1]){c.beginPath();c.arc(0,0,R*.55,-PI/2+e*.5,-PI/2+e*1.0,e<0);c.stroke();const a=-PI/2+e*1.03;c.save();c.translate(R*.55*Math.cos(a),R*.55*Math.sin(a));c.rotate(a+e*PI/2);c.beginPath();c.moveTo(18,0);c.lineTo(-12,13);c.lineTo(-12,-13);c.fill();c.restore()}},{px:1024,x:-1.35,y:2.55,z:.06,clear:true});
  s.needle=k.group(-1.35,2.55,.16);k.box(.085,1.35,.03,'paint:#c4302a:.35',0,.56,0,s.needle);k.cone(.1,.004,.24,'paint:#c4302a:.35',0,1.33,0,'y',s.needle).scale.z=.3;k.box(.13,.42,.03,'paint:#1b222a:.4',0,-.24,0,s.needle);k.cyl(.14,.1,'brass',0,0,.02,'z',s.needle);
  k.cyl(1.5,.02,'clear:#dfefff:.08',-1.35,2.55,.26,'z');
  // breaker handle and lamp
  k.cyl(.62,.1,'black',2.35,1.55,-.06,'z');s.hand=k.group(2.35,1.55,.06);k.round(.26,.98,.2,.07,'paint:#c4302a:.35',0,0,.08,s.hand);k.round(.05,.36,.03,.01,'white',0,.27,.2,s.hand);k.cyl(.27,.1,'steel',2.35,3.0,-.05,'z');s.lamp=k.put(new THREE.SphereGeometry(.2,32,16,0,TAU,0,PI/2),new THREE.MeshStandardMaterial({color:'#2ecc71',emissive:'#2ecc71',emissiveIntensity:1.5}),2.35,3.0,-.02);s.lamp.rotation.x=PI/2;
  k.face(1.9,.3,(c,w,h)=>{c.fillStyle='#10161c';c.fillRect(0,0,w,h);c.fillStyle='#f3f6fa';c.font='600 '+h*.52+'px Avenir Next';c.textAlign='center';c.fillText('BREAKER',w/2,h*.68)},{px:256,x:2.35,y:2.42,z:-.105});s.dl=k.light(-1.35,3.6,2.2,'#ffd9a8')});
 // ---------- 4. the shaft that twists ----------
 k.set('shaft',()=>{s.disc=k.many(60,k.geo.rod(.42,.42,.105,56),'metal:#aab6c1:.3');s.str=[0,1,2,3].map(()=>k.many(60,k.geo.box(.104,.03,.09,.004),'neon:#ffb44a:1.6'));k.cyl(1.15,.34,'metal:#7d8995:.35',-3.3,1.6,0,'x');k.cyl(1.15,.34,'metal:#7d8995:.35',3.3,1.6,0,'x');k.bolts(Array.from({length:14},(_,i)=>{const a=i/14*TAU;return [-3.08,1.6+.86*Math.cos(a),.86*Math.sin(a)]}),.08,.14,'steel',null,'x');k.bolts(Array.from({length:14},(_,i)=>{const a=i/14*TAU;return [3.08,1.6+.86*Math.cos(a),.86*Math.sin(a)]}),.08,.14,'steel',null,'x');for(const e of [-1,1])k.round(.5,.72,1.5,.08,'paint:#2b3742:.5',e*3.3,.36,0);s.sl=k.light(.4,2.9,1.2,'#ff5a3a');s.sp2=k.sparks(120,'#ff9a50')});
 s.twist=(a,tw)=>{for(let i=0;i<60;i++){const x=-3.12+i*.1058,q=a+tw*(i/59-.5);s.disc.put(i,x,1.6,0,{rx:q});s.str.forEach((m,j)=>{const b=q+j*TAU/4;m.put(i,x,1.6+.425*Math.cos(b),.425*Math.sin(b),{rx:b})})}};
 // ---------- 5. two rotors, one grid ----------
 k.set('two',()=>{s.c=k.city({x:0,z:-6.6,w:17,d:6,cell:.8,tall:3.1,seed:8,win:1.7});s.rr=[-2.5,2.5].map((x,j)=>{k.round(1.5,.24,1.2,.05,'concrete',x,.12,0);k.box(.28,1.5,.4,'paint:#2b3742:.5',x,.8,-.5);k.pipe(1.5,1.26,.8,j?'paint:#1f6db3:.4':'paint:#d9711c:.4',x,1.85,0,'z');const r=k.group(x,1.85,0);k.cyl(.9,.7,'metal:#7d8995:.34',0,0,0,'z',r);for(let q=0;q<4;q++){const g=k.group(0,0,0,r);g.rotation.z=q*PI/2;k.box(.2,.62,.74,q%2?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',1,0,0,g)}k.cyl(.2,1.2,'steel',0,0,.1,'z',r);k.box(.9,.07,.03,'neon:#ffffff:2.5',.45,0,.38,r);return r});s.link=k.pulse([[-2.5,3.35,0],[-1.6,3.95,0],[0,4.1,0],[1.6,3.95,0],[2.5,3.35,0]],.04,'#ffd08a',{n:3,gain:7,base:.4})});
 // the first current in times the rated current: E = generator voltage, d = angle in degrees, X = 0.35
 s.amps=(E,d)=>Math.hypot(E*Math.cos(d*PI/180)-1,E*Math.sin(d*PI/180))/.35;s.SLIP=22;return s},
shots:[
 {say:['This generator is spinning at full speed, but it is not connected yet.','Before it joins the grid, it must match the grid almost perfectly.'],show:'plant',mood:'hall',size:6,blur:.01,hold:.2,fx:[['spin',-1,0],['hum',1,0,.7]],fog:[14,46],
  cam:[[-8.2,3.4,6.6,-2.6,1.8,0,36],[-1.2,3,7.6,.4,1.9,0,36],[4.6,3.1,7,2.7,2,0,35]],
  act(s,f){s.g.rotor.rotation.x=f.T*9;s.sw(0);s.gw.forEach(w=>w.run(f.T*.9,.8));s.lw.forEach(w=>w.run(-f.T*.9,1));s.sp.hide();s.bz.forEach(b=>b.show(false))},
  draw(h,f){h.title('Joining the grid','How to connect a generator without breaking it');h.tag('Open breaker',[3.1,3.05,0],{on:1,off:.4,dx:-250,dy:-120,col:h.C.power});h.tag('Live grid',[4.9,2.9,0],{on:1,off:1.1,dx:70,dy:150,col:h.C.water})}},
 {say:['First, it needs the same voltage.','Then, almost the same speed.'],show:'waves',size:6,hold:1.1,blur:.006,fx:[['ping',0,2.1],['ping',1,2.5]],shine:1.2,
  cam:[[-2.4,3.5,10.6,.7,1.25,0,36],[1.4,2.9,10.9,.7,1.3,0,36]],
  act(s,f){s.va=f.mix(.52,1.02,f.on(0,1.9,.2));s.vf=f.mix(1.42,1,f.on(1,2.2,.2));s.wave(f.T,s.va,s.vf,1.1)},
  draw(h,f,s){const v=f.on(0,.4,2),w=f.on(1,.4,2.4);h.steps([{text:'Voltage, 0 to 5% high',sub:h.fmt((s.va-1)*100,0)+'%',done:v},{text:'Speed, within 0.067 Hz',sub:'+'+h.fmt(f.mix(1.8,.06,f.on(1,2.2,.2)),2)+' Hz',done:w},{text:'Angle, within 10°',sub:'',done:0}],{x:120,y:150,w:640,off:.1});h.tag('Grid',[5.2,s.dots[0].position.y,-.55],{on:0,off:0,dx:-60,dy:-170,col:h.C.water});h.tag('Generator',[5.2,s.dots[1].position.y,.55],{on:0,off:.3,dx:-120,dy:190,col:'#ff9a4a'})}},
 {say:['Last comes the angle. This needle shows how far apart the two waves are.','It turns slowly clockwise, so the generator is a little fast. That is good.'],show:'dial',size:4.4,blur:.007,fx:[['tick',0,1],['tick',0,2],['tick',0,3],['tick',0,4],['tick',1,1],['tick',1,2],['tick',1,3],['tick',1,4]],
  cam:[[1.9,3.2,7.4,-.6,2.55,0,35],[-.4,2.9,7.1,-.55,2.5,0,35]],
  act(s,f){s.deg=-2-s.SLIP*(f.d-.35+.85-f.t);s.needle.rotation.z=-s.deg*Math.PI/180;s.hand.rotation.z=.75;s.dl.intensity=1.2;s.lamp.material.color.set('#2ecc71');s.lamp.material.emissive.set('#2ecc71')},
  draw(h,f,s){h.big(h.fmt(Math.abs(s.deg))+'°','apart',{on:0,off:1.2,x:1760,y:210,align:'right',col:h.C.power})}},
 {say:['Close the breaker just before the top, because it needs a moment to move.','The current stays small, and the rotor slips gently into step.'],show:'dial',cut:true,size:4.4,blur:.007,hold:.3,fx:[['clunk',-1,.95,1.2],['good',1,.1]],
  cam:[[-.4,2.9,7.1,-.55,2.5,0,35],[.7,2.8,7,-.1,2.5,0,35]],
  act(s,f){const t0=.95,a=-2-s.SLIP*(t0-.1-f.t),q=f.smooth((f.t-t0)/.16);s.deg=f.t<t0?a:Math.max(-2,a)*0+3.2*Math.sin((f.t-t0)*7)*Math.exp(-(f.t-t0)*1.1);s.needle.rotation.z=-s.deg*Math.PI/180;s.hand.rotation.z=.75*(1-q);s.q=q;const c=q>.5?'#ff3b30':'#2ecc71';s.lamp.material.color.set(c);s.lamp.material.emissive.set(c);s.dl.intensity=1.2+3*q*Math.exp(-(f.t-t0)*2)},
  draw(h,f,s){if(s.q>.5)h.note('Breaker closed',{x:1540,y:106,size:40,col:h.C.good,on:0,off:.6});h.big('0.1 ×','the rated current',{on:1,off:.4,x:1760,y:258,size:92,align:'right',col:h.C.good})}},
 {say:['But close it upside down, and twice the normal voltage hits the machine.'],show:'plant',mood:'night',size:5,blur:.008,hold:.4,streak:(s,f)=>f.t>1.5?.5*Math.exp(-(f.t-1.5)*1.2)+.12:0,flash:(s,f)=>f.t>1.5?.75*Math.exp(-(f.t-1.5)*9):0,exposure:1.25,fx:[['boom',-1,1.5,1.1],['zap',-1,1.5,1.2],['spark',-1,1.6]],fog:[14,46],
  cam(s,f){const e=Math.max(0,f.t-1.5),a=f.t>1.5?.16*Math.exp(-e*2.2):0,q=f.smooth(f.q);return [f.mix(.4,1.5,q)+a*Math.sin(f.t*61),f.mix(2.9,2.6,q)+a*Math.sin(f.t*73+1),f.mix(6.6,5.4,q),3.1+a*.5*Math.sin(f.t*57),2.1,0,36]},
  act(s,f){const e=f.t-1.5,q=f.smooth((f.t-1.36)/.14);s.g.rotor.rotation.x=f.T*9;s.sw(q,e>0?.05*Math.sin(e*70)*Math.exp(-e*4):0);s.gw.forEach(w=>w.run(f.T*2.4,e>0?1.8:.8));s.lw.forEach(w=>w.run(-f.T*2.4,e>0?1.8:1));const on=f.t>1.42;s.bz.forEach((b,i)=>{b.show(on);if(on)b.make([3.85,2.2,s.z[i]],[4.25+.2*i,2.95,s.z[i]+.3],f.T+i*2,.34,.028)});if(e>0){s.sp.at(e,[3.95,2.2,.4],{speed:5.4,life:1.7,seed:3});s.fl.intensity=(60*Math.exp(-e*4)+16)*(.7+.3*Math.sin(f.T*67))}else s.sp.hide()},
  draw(h,f){h.big('2 ×','the normal voltage across the breaker',{on:0,off:1.5,x:130,y:220,col:h.C.danger,box:true})}},
 {say:['The current jumps to almost six times its rating, and the shaft can crack.'],show:'shaft',size:4.2,blur:.008,hold:.4,exposure:1.1,fx:[['hum',0,0,1.3],['clunk',0,.4],['clunk',0,1.5,.7]],
  cam:[[-3.6,2.9,7.6,-.3,1.6,0,35],[1.2,2.6,6.6,.1,1.6,0,34]],
  act(s,f){const tw=1.15*Math.exp(-f.t*.32)*Math.sin(f.t*7.5);s.twist(-f.T*2.2,tw);s.sl.intensity=4+16*Math.abs(tw);s.sp2.at((f.t%1.1),[0,2,.2],{speed:2.4,life:.8,seed:2+Math.floor(f.t/1.1)})},
  draw(h,f){h.bars([{label:'Current, good closing',value:.1,max:6,text:'0.1 ×',col:h.C.good},{label:'Current, upside down',value:5.7*f.smooth((f.t-.6)/.8),max:6,text:h.fmt(5.7*f.smooth((f.t-.6)/.8),1)+' ×',col:h.C.danger}],{x:1160,y:170,w:620})}},
 {say:['Match the voltage, the speed and the angle. Then the machines move as one.'],show:'two',mood:'night',size:6.4,hold:2.6,blur:.007,exposure:1.35,bloom:1.2,fx:[['good',0,.8]],fog:[16,60],
  cam:[[-4.8,2.8,9.6,-.4,2,-.6,37],[1.6,3,11.2,.2,2.1,-.8,37]],
  act(s,f){s.rr.forEach(r=>r.rotation.z=-f.T*1.7);s.link.run(f.T*.8,1);s.c.power(.75,2.4)},
  draw(h){h.end('Same voltage, same speed, same angle. Then close.',4)}}
]};
