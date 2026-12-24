// Film: how a synchronous generator turns motion into three-phase electricity.
window.FILM={title:'The spinning magnet',music:'wonder',mood:'studio',
build(k,u){const {PI,mix,smooth,clamp,COL,THREE}=u,TAU=2*PI,s={};
 // ---------- 1. turbine hall ----------
 k.set('hall',()=>{k.hall({x0:-10.5,x1:7,z:-4.6,n:7});k.box(15.2,.34,3.7,'concrete',-2.4,.17,0);for(const e of [-1,1])k.box(15.2,.05,.12,'paint:#e5a823:.5',-2.4,.36,e*1.78);
  s.t=[k.turbine({x:-7.7,len:1.7,r0:.42,r1:.72,n:5,double:false,paint:'paint:#5d6a76:.42',hub:.24}),k.turbine({x:-5.1,len:2.35,r1:1.2}),k.turbine({x:-2.05+-.25,len:2.35,r1:1.2})];
  s.g1=k.generator({x:1.55});
  s.beams=[-8,-4.2,-.5,3.2].map(x=>k.beam([x,5.4,-4.4],[x+1.6,.2,2.2],.5,1.1,'#ffe2b4',.16))});
 // ---------- 2. the generator alone ----------
 k.set('gen',()=>{s.g2=k.generator({});k.box(8.4,.24,3.4,'concrete',.5,.12,0)});
 // ---------- 3. looking along the shaft ----------
 const face=k.set('face',()=>{const o={};k.pipe(2.52,2.34,1.2,'paint:#1b5c98:.4',0,0,-.1,'z');k.pipe(2.34,1.6,1,'metal:#8b97a3:.42',0,0,-.1,'z');for(const x of [-1.25,1.25])k.round(.8,.7,1.1,.08,'paint:#1b5c98:.4',x,-2.45,-.1);k.round(4.4,.16,1.7,.04,'concrete',0,-2.86,-.1);
  const col=['#ff3c22','#ffae1a','#1c7bff'];o.side=[];for(let i=0;i<12;i++){const a=i*TAU/12,ph=[0,2,1][i%3],g=k.group(0,0,.02);g.rotation.z=a;const m=new THREE.MeshStandardMaterial({color:col[ph],emissive:col[ph],emissiveIntensity:.3,roughness:.4});k.round(.34,.27,1.16,.05,m,1.8,0,0,g);k.box(.44,.36,1.02,'dark',1.79,0,-.11,g);o.side.push({m,ph,sign:Math.floor(i/3)%2?-1:1})}
  // the coils: each one joins two slots that are a quarter turn apart
  o.coil=[];[[0,3,0],[6,9,0],[2,5,1],[8,11,1],[4,7,2],[10,13,2]].forEach(([a,b,ph])=>{const r=1.93+ph*.13,q=[],A=a*TAU/12,B=b*TAU/12;q.push([1.8*Math.cos(A),1.8*Math.sin(A),.55],[r*Math.cos(A),r*Math.sin(A),.72+ph*.05]);for(let i=1;i<10;i++){const w=mix(A,B,i/10);q.push([r*Math.cos(w),r*Math.sin(w),.74+ph*.05])}q.push([r*Math.cos(B),r*Math.sin(B),.72+ph*.05],[1.8*Math.cos(B),1.8*Math.sin(B),.55]);const m=new THREE.MeshStandardMaterial({color:col[ph],emissive:col[ph],emissiveIntensity:.3,roughness:.35});k.tube(q,.055,m,null,{type:'centripetal',tension:.5,seg:70});o.coil.push({m,ph})});
  // the rotor: four magnets, north red and south blue
  const r=o.rotor=k.group(0,0,-.1);k.cyl(.62,1,'metal:#7c8792:.35',0,0,0,'z',r);k.cyl(.24,2.4,'steel',0,0,.2,'z',r);for(let q=0;q<4;q++){const g=k.group(0,0,0,r);g.rotation.z=q*PI/2;k.box(.72,.56,.94,'metal:#8f9aa4:.35',.85,0,0,g);const p=[];for(let i=-8;i<=8;i++){const a=i/8*.56;p.push([1.46*Math.cos(a),1.46*Math.sin(a)])}for(let i=8;i>=-8;i--){const a=i/8*.56;p.push([1.18*Math.cos(a*.98),1.18*Math.sin(a*.98)])}k.plate(p,.98,q%2?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',0,0,0,g);for(const e of [-1,1])for(let i=0;i<3;i++)k.round(.12,.17,1.08,.03,'copper',.74+i*.14,e*.4,0,g)}
  // field lines: out of a north pole, through the steel ring, into the next south pole, and back
  o.lines=[];for(let q=0;q<4;q++)for(const e of [-1,1]){if(q%2)continue;[.09,.24,.4].forEach((f,i)=>{const A=q*PI/2+e*f,B=(q+e)*PI/2-e*f,ry=2.17-.2*i,rh=.36+.1*i,pts=[],at=(a,r)=>pts.push([r*Math.cos(a),r*Math.sin(a),.66]);at(A,.95);at(A,1.2);at(A,1.6);const n=7;for(let j=0;j<=n;j++)at(mix(A+e*.1,B-e*.1,j/n),ry);at(B,1.6);at(B,1.2);at(B,.95);if(e<0&&q%2===0)pts.reverse(),pts.reverse();o.lines.push(k.pulse(pts,.015,'#8fe3ff',{n:4,gain:5,base:.55,len:.5,in:r,seg:130}))})}
  o.arc=k.slice('#ffb44a',null,.5);o.mark=k.arrow(.03,.55,'neon:#ffb44a:3',0,0,.95,'x',r);o.mark.position.x=1.05;return o});s.face=k;s.f=null;
 s.fo=face;
 // e = voltage of phase j when the rotor has turned by a (4 poles: two waves for each turn)
 s.e=(a,j)=>Math.cos(2*a-j*TAU/3);
 s.pose=(a,field=1,run=0)=>{const o=s.fo;o.rotor.rotation.z=a;for(const c of o.side)c.m.emissiveIntensity=.1+2.3*field*Math.abs(s.e(a,c.ph))**1.5;for(const c of o.coil)c.m.emissiveIntensity=.1+1.9*field*Math.abs(s.e(a,c.ph))**1.5;for(const l of o.lines){l.run(run,field);l.color('#8fe3ff',.12+.5*field)}};
 // ---------- 4. three rotors at their real relative speeds ----------
 k.set('speeds',()=>{s.rot=[];const stand=(x,h)=>{k.round(1.1,.2,1,.05,'concrete',x,.1,0);k.box(.2,h,.34,'paint:#2c3a47:.5',x,h/2,-.42)};
  const small=(x,n)=>{stand(x,1.15);const r=k.group(x,1.3,0);k.cyl(.78,.8,'metal:#76828e:.34',0,0,0,'z',r);for(let q=0;q<n;q++){const w=TAU/n*.5,c=q*TAU/n,p=[];for(let i=0;i<=12;i++){const a=c-w/2+w*i/12;p.push([.86*Math.cos(a),.86*Math.sin(a)])}for(let i=12;i>=0;i--){const a=c-w/2+w*i/12;p.push([.72*Math.cos(a),.72*Math.sin(a)])}k.plate(p,.82,q%2?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',0,0,0,r)}k.cyl(.15,1.5,'steel',0,0,.1,'z',r);k.box(.05,.34,.03,'neon:#ffffff:2',.0,.42,.42,r);s.rot.push(r)};
  small(-3.7,2);small(-1.35,4);stand(2.55,1.9);const r=k.group(2.55,2.35,0);k.pipe(2.02,1.78,.62,'metal:#76828e:.34',0,0,0,'z',r);for(let i=0;i<8;i++){const g=k.group(0,0,0,r);g.rotation.z=i*TAU/8;k.box(1.6,.17,.2,'paint:#2c3a47:.5',.98,0,0,g)}k.cyl(.36,.8,'steel',0,0,0,'z',r);const N=48;for(let q=0;q<N;q++){const g=k.group(0,0,0,r);g.rotation.z=q*TAU/N;k.round(.2,.19,.66,.03,q%2?'paint:#2a66c4:.35':'paint:#cf3f2e:.35',2.11,0,0,g)}k.box(.06,.5,.03,'neon:#ffffff:2',0,1.35,.18,r);s.rot.push(r)});
 // ---------- 5. the grid at night ----------
 k.set('grid',()=>{s.city=k.city({x:7.2,z:-1.2,w:8.5,d:6.8,tall:2.7});s.tw=[-7.6,-3.6,.4].map(x=>k.tower({x,h:3.6,ry:PI/2}));s.wires=[];for(let i=0;i<2;i++)for(let j=0;j<6;j++){const a=s.tw[i].hang[j],b=s.tw[i+1].hang[j];s.wires.push(k.pulse(k.sag(a,b,.3),.012,j%2?'#ffd9a0':'#ffc070',{n:2.2,gain:9,base:.35,len:.3}))}for(let j=0;j<6;j++){const a=s.tw[2].hang[j];s.wires.push(k.pulse(k.sag(a,[3.6,1.1+.16*(j>>1),a[2]*.6-.6],.18),.012,'#ffc070',{n:1.6,gain:9,base:.35,len:.3}));s.wires.push(k.pulse(k.sag([-11.8,s.tw[0].hang[j][1]-.1,s.tw[0].hang[j][2]],s.tw[0].hang[j],.3),.012,'#ffc070',{n:2.2,gain:9,base:.35,len:.3}))}});
 return s},
shots:[
 {say:["Most of the world's electricity comes from one simple idea.",'Spin a magnet inside coils of copper.'],show:'hall',mood:'hall',size:6,blur:.011,hold:.3,fx:[['spin',-1,.1],['hum',1,.4]],fog:[14,48],
  cam:[[-11.6,2.5,5.6,-6.6,1.9,-.2,36],[-6.2,2.3,6.4,-2.6,1.8,0,36],[-.6,2.6,6.4,.9,1.75,0,35]],
  act(s,f){for(const t of s.t)t.spin.rotation.x=f.T*8.5;s.g1.rotor.rotation.x=f.T*8.5},
  draw(h,f){h.title('The spinning magnet','How a synchronous generator makes electricity')}},
 {say:['This is the rotor. Electric current turns it into a strong magnet.','Around it sits the stator, with three sets of copper coils that never move.'],show:'gen',size:4.2,blur:.009,
  cam:[[-5.4,3.4,6.6,-.3,1.7,0,34],[-1.4,3.7,6.9,.1,1.7,0,33],[3.6,3.3,6.3,.5,1.7,0,33]],
  act(s,f){s.g2.rotor.rotation.x=f.T*.9;const q=f.on(1,1.4,-.5);s.g2.coils.visible=true;s.g2.shell.position.set(0,0,0)},
  draw(h,f){h.tag('Rotor',[-.6,2.15,.62],{on:0,off:.3,dx:-190,dy:-150,col:h.C.a,sub:'the magnet that turns'});h.tag('Stator',[1.1,3.05,.55],{on:1,off:.5,dx:130,dy:-90,col:h.C.c,sub:'three coils that stay still'})}},
 {say:['As the magnetic field sweeps past a coil, it makes a voltage that rises, falls and changes direction.','Three coils make three waves, each one a third of a cycle apart.'],show:'face',size:3.4,hold:.2,blur:.006,nofloor:false,
  cam:[[.6,1.3,11,1.75,-.15,0,34],[1.9,.8,10.4,1.8,-.15,0,34],[2.6,.5,10.1,1.85,-.15,0,34]],
  act(s,f){s.fo.arc.mesh.visible=false;s.fo.mark.visible=false;s.pose(f.T*.75,1,f.T*.5)},
  draw(h,f,s){const w=.75,all=f.t>f.at[1]-.2;h.scope({x:1150,y:120,w:680,h:430,title:'Voltage of each coil',now:f.T,span:5.4,max:1.15,on:0,off:.4,series:[{fn:t=>s.e(t*w,0),col:h.C.a,label:'Coil A'},...(all?[{fn:t=>s.e(t*w,1),col:h.C.b,label:'Coil B'},{fn:t=>s.e(t*w,2),col:h.C.c,label:'Coil C'}]:[])]});h.note('Shown about 250 times slower',{on:0,off:.8,x:1490,y:620,size:30,col:h.C.dim})}},
 {say:['This rotor has four poles, so every turn makes two full waves.','{30|Thirty} turns a second gives {60|sixty} hertz.'],show:'face',size:3.4,hold:.7,blur:.006,fx:[['ping',1,1.6]],
  cam:[[1.7,.5,10.4,1.85,-.12,0,34],[2.3,.7,10.2,1.9,-.12,0,34]],
  act(s,f){const q=TAUQ(f);s.q=q;s.fo.arc.mesh.visible=true;s.fo.mark.visible=true;s.fo.arc.make(.5,.62,0,Math.max(.001,q),1.02);s.pose(q,1,f.T*.5)},
  draw(h,f,s){h.chart({x:1150,y:110,w:680,h:400,fn:a=>Math.cos(2*a*Math.PI/180),x0:0,x1:360,y0:-1.1,y1:1.1,yl:'Coil A, one turn of the rotor',xl:'rotor angle (degrees)',xt:[0,90,180,270,360],yt:[[-1,'−'],[0,'0'],[1,'+']],upto:s.q*180/Math.PI,col:h.C.a,fill:false,on:0,off:0});h.formula(['f = ',['4 poles × 1,800 rpm','120'],' = 60 Hz'],{x:1080,y:660,size:52,on:1,off:.2})}},
 {say:['With two poles, it must turn twice as fast.','A water turbine with {48|forty eight} poles turns slowly, and still makes {60|sixty} hertz.'],show:'speeds',size:5,hold:.6,blur:.01,
  cam:[[-5.6,2.3,8.4,-2.3,1.5,0,35],[-1.2,2.3,10.4,-.6,1.75,0,35],[2.2,2.3,11,-.2,1.8,0,35]],
  act(s,f){const w=[60,30,2.5];s.rot.forEach((r,i)=>r.rotation.z=-f.T*w[i]*6.2832/75)},
  draw(h,f){h.tag('3,600 rpm',[-3.7,2.16,.3],{on:0,off:.2,dx:-60,dy:-150,col:h.C.a,sub:'2 poles'});h.tag('1,800 rpm',[-1.35,2.16,.3],{on:0,off:.7,dx:-40,dy:-190,col:h.C.b,sub:'4 poles'});h.tag('150 rpm',[2.55,4.4,.3],{on:1,off:.3,dx:-250,dy:-20,col:h.C.c,sub:'48 poles'})}},
 {say:['A stronger magnet makes a higher voltage, here about {24,000|twenty four thousand} volts.'],show:'face',size:3.4,hold:.9,blur:.006,fx:[['rise',0,.2,.6]],
  cam:[[2.4,.6,10.4,1.85,-.12,0,34],[1.5,.9,9.4,1.7,-.08,0,34]],
  act(s,f){s.fo.arc.mesh.visible=false;s.fo.mark.visible=false;s.fq=f.smooth((f.t-.7)/2.6);s.pose(f.T*.75,.18+1.05*s.fq,f.T*.5)},
  draw(h,f,s){const q=.1+.9*s.fq;h.bars([{label:'Magnet current',value:q,max:1,text:h.fmt(q*100)+'%',col:h.C.power},{label:'Voltage',value:q,max:1,text:h.fmt(24*q,1)+' kV',col:h.C.c}],{x:1180,y:210,w:600})}},
 {say:['Every generator on the grid turns in step, and together they keep the lights on.'],show:'grid',mood:'night',size:8,hold:2.3,blur:.006,exposure:1.4,bloom:1.3,fx:[['good',0,1.2]],shine:1.1,fog:[16,60],
  cam:[[-8.4,2.4,9.6,-2.2,1.9,-.4,38],[-1.5,2.8,11.4,2.4,1.6,-.6,38],[2,3.4,12.6,3.4,1.5,-.8,38]],
  act(s,f){s.wires.forEach(w=>w.run(f.T*.8,1));s.city.power(f.smooth((f.t-.6)/3))},
  draw(h){h.end('Speed and poles set the frequency. The magnet sets the voltage.',3)}}
]};
function TAUQ(f){return 6.2832*f.clamp((f.t-.35)/(f.at[1]+.9-.35))}
