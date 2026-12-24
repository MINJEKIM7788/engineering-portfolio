// Film: what happens when one wire touches ground. Drawn by studio/film.js.
window.FILM={/*world*/moods:{yard:'dusk',arrows:'night'},place:{yard:['town',{gain:.45}],arrows:'lamps'},
title:'When one wire touches ground',
build(k,u){const {PI,mix}=u,s={};
 k.set('yard',g=>{s.pg=u.page();const step=s.pg.build();
  // hide the page's own arc and current dots: the film draws moving ones
  const seen=new Map();step(.05);g.traverse(q=>seen.set(q,[q.position.x,q.position.y,q.visible]));step(.25);const moved=[];g.traverse(q=>{const a=seen.get(q);if(a&&(a[2]!==q.visible||Math.abs(a[0]-q.position.x)+Math.abs(a[1]-q.position.y)>1e-6))moved.push(q)});moved.forEach(q=>q.visible=false);
  s.top=[[-1.9,1.27],[-1.45,1.17],[-.95,1.14],[-.5,1.2],[3.2,1.2]];
  s.path=[...s.top.slice(0,4).map(p=>[...p,.9]),[2.9,1.2,.9],[2.9,1.15,1.02],[2.66,.1,1.02],[2.6,.04,1.04],[2.6,-1.52,1.04],[2.6,-1.52,1.46],[2.6,-2.1,1.46],[-2.7,-2.1,1.46],[-2.7,.72,1.46],[-2.7,.72,.9]];
  s.along=(P,q)=>{let L=0;const d=[];for(let i=1;i<P.length;i++){const e=Math.hypot(...P[i].map((c,j)=>c-P[i-1][j]));d.push(e);L+=e}let x=q*L;for(let i=0;i<d.length;i++){if(x<=d[i]||i===d.length-1)return P[i].map((c,j)=>mix(c,P[i+1][j],Math.min(1,x/d[i])));x-=d[i]}};
  s.norm=['#ffb44a','#5fd38a','#46b4ff'].map(c=>k.drops(26,.062,'glow:'+c));s.cur=k.drops(120,.055,'glow:#ff7a2a');
  s.bolt=k.bolt();s.fl=k.light(3.2,.8,1.7,'#ffb060');s.gl=k.light(-.4,-1.6,3.6,'#ff7a2a')});
 // three equal arrows, as in the page: positive, negative and zero sequence
 k.set('arrows',()=>{const mats=['blue','green','orange'];
  k.box(9.6,.12,5.4,'darkSteel',0,-2.5,0);
  const row=(x,y)=>{const p=k.group(x,y,0);return mats.map(m=>{const a=k.group(0,0,0,p);k.cyl(.075,1.12,m,.56,0,0,'x',a);k.cone(.2,.005,.38,m,1.31,0,0,'x',a);return a})};
  s.rows=[row(-2.2,1.55),row(-2.4,-.35),row(3.4,-1.65)];for(const [x,y] of [[-2.2,1.55],[-2.4,-.35],[3.4,-1.65]])k.sphere(.13,'white',x,y,0)});
 // lay arrows head to tail: spread 0 puts them all at the start, 1 joins them
 s.lay=(row,angles,q)=>{let x=0,y=0;row.forEach((a,i)=>{a.position.set(x*q,y*q,i*.02);a.rotation.z=angles[i];x+=1.5*Math.cos(angles[i]);y+=1.5*Math.sin(angles[i])})};
 s.ac=(f,amp)=>s.norm.forEach((d,j)=>{const z=.9-j*.9,P=s.top.map(p=>[...p,z]);for(let i=0;i<d.n;i++){const q=(i+.5)/d.n+.017*Math.sin(f.T*5-j*2*PI/3),w=s.along(P,Math.max(0,Math.min(1,q)));d.put(i,w[0],w[1]+.02,w[2]+.0,j===0?amp:1)}});
 s.run=(f,reach)=>{for(let i=0;i<s.cur.n;i++){const q=(i/s.cur.n+f.T*.085)%1;if(q<reach){const w=s.along(s.path,q);s.cur.put(i,w[0],w[1],w[2],1)}else s.cur.hide(i)}};
 s.fire=(f,on,since)=>{s.bolt.show(on);if(on){s.bolt.make([2.92,1.17,1.0],[2.64,.08,1.05],f.T,.17,.03);s.fl.intensity=(30*Math.exp(-since*3)+8)*(.75+.25*Math.sin(f.T*57))}};
 return s},
shots:[
 {say:['Three wires carry power through this substation.','The current is balanced, so almost none flows in the ground.'],show:'yard',size:5,
  cam:[[-5.2,3.2,10.6,-2.3,.35,0,35],[-1.6,2.9,11,-2.1,.35,0,35],[2.4,2.2,8.6,0,-.1,0,34]],
  act(s,f){s.ac(f,1);s.run(f,0);s.fire(f,false)},
  draw(h,f){h.title('One wire, one spark','What happens when a phase touches ground')}},
 {say:['Then one wire flashes over to its steel support.'],show:'yard',size:4,fx:[['boom',0,.7],['spark',0,.7]],hold:.3,
  cam:[[5.4,1.9,5.8,2.3,.3,.6,32],[4.9,1.4,4.6,2.6,.5,.8,30]],
  act(s,f){s.ac(f,f.t>1.1?0:1);s.run(f,0);const e=f.t-f.at[0]-.7;s.fire(f,e>0,e)},
  draw(h,f){const e=f.t-f.at[0]-.7,c=h.ctx;if(e>0&&e<.35){c.globalAlpha=.6*(1-e/.35);c.fillStyle='#fff3da';c.fillRect(0,0,h.W,h.H);c.globalAlpha=1}h.tag('Flashover',[2.85,.65,1.1],{on:0,off:1.3,dx:180,dy:-160,col:h.C.power})}},
 {say:['Current pours down the steel, through the ground, and back to the transformer.'],show:'yard',size:5,fx:[['rise',0,0]],hold:.5,
  cam:[[4.4,.6,5.2,2.2,-.4,.9,34],[1.6,-.2,6.2,.4,-1.1,1,36],[-3.9,.9,6.6,-1.7,-.7,.6,36]],
  act(s,f){s.ac(f,0);s.run(f,f.mix(.4,1,f.smooth((f.t-.3)/(f.d-1.5))));s.fire(f,true,9);s.gl.intensity=4*f.smooth(f.t/2)},
  draw(h,f){h.tag('Through the ground',[.4,-2.1,1.5],{on:0,off:1.8,dx:120,dy:-190,col:h.C.power});h.tag('Neutral point',[-2.7,.72,1],{on:0,off:3.4,dx:-130,dy:-160})}},
 {say:['How much current? We can split it into three equal parts.','In the faulted wire, the three parts line up and add.','In the other two wires, they close a triangle and cancel out.'],show:'arrows',size:6,hold:.3,
  cam:[[-1.6,1.4,13.6,0,-.35,0,34],[.6,.9,12.6,0,-.35,0,34]],
  act(s,f){const A=2*Math.PI/3,q=f.on(1,1),w=f.on(2,1.1),sp=.9*(1-q);s.lay(s.rows[0],[sp,-sp,0],q);s.lay(s.rows[1],[-A,A,0],w);s.lay(s.rows[2],[A,-A,0],w)},
  draw(h,f){const c=h.ctx;[['Positive',h.C.water],['Negative',h.C.good],['Zero',h.C.power]].forEach((r,i)=>{const u=f.on(0,.5,1.4+i*.35);if(u<=0)return;c.globalAlpha=u;c.fillStyle=h.C.glass;c.beginPath();c.roundRect(1440,110+i*78,330,62,14);c.fill();c.fillStyle=r[1];c.beginPath();c.arc(1476,141+i*78,12,0,7);c.fill();c.font='600 34px "Avenir Next"';c.fillStyle=h.C.ink;c.fillText(r[0]+' part',1504,153+i*78);c.globalAlpha=1});
   h.tag('Faulted wire: 3 times one part',[-1.4,1.62,0],{on:1,off:.7,dx:-60,dy:-110,col:h.C.power});h.tag('Healthy wire: zero',[-3.15,-.95,0],{on:2,off:.9,dx:-170,dy:150});h.tag('Healthy wire: zero',[2.65,-1.05,0],{on:2,off:1.1,dx:200,dy:-130})}},
 {say:['Here, that adds up to {1,540 amps|fifteen hundred and forty amps}.','A fault on all three wires would give less.','So one wire touching ground can be the bigger fault.'],show:'yard',size:5,
  cam:[[-1.8,2.6,11,-2,.1,0,34],[1,2.9,11.2,-1.9,.1,0,34]],
  act(s,f){s.ac(f,0);s.run(f,1);s.fire(f,true,9);s.gl.intensity=3.5},
  draw(h,f){const a=1544,b=1458;h.bars([{label:'One wire to ground',value:h.count(0,a,{on:0,dur:1.6}),max:1700,text:h.fmt(h.count(0,a,{on:0,dur:1.6}))+' A',col:h.C.power},{label:'All three wires',value:h.count(0,b,{on:1,dur:1.2}),max:1700,text:f.t>f.at[1]?h.fmt(h.count(0,b,{on:1,dur:1.2}))+' A':'',col:h.C.water}],{x:110,y:140,w:600})}},
 {say:['A relay feels the ground current, and tells the breaker to open.','The arc dies in an instant.'],show:'yard',size:4.5,fx:[['click',1,-.15]],hold:1.9,
  cam:[[4.9,1.5,5.4,2.2,.2,.7,32],[2.6,2.6,9.6,-.4,-.4,.2,34]],
  act(s,f){const off=f.t>f.at[1]-.15;for(const d of s.norm)for(let i=0;i<d.n;i++)d.hide(i);s.run(f,off?0:1);s.fire(f,!off,9);s.gl.intensity=off?0:3.5},
  draw(h,f){h.end('Ground current is the warning sign that protection looks for.',1.2)}}
]};
