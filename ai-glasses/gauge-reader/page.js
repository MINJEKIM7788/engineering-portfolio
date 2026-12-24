import {board,T,$,fmt,slider,say,report,testing,still,calm,onLook} from '../../assets/sim.js';
import * as G from './gauge.js';
import * as N from './net.js';
document.querySelectorAll('[data-tex]').forEach(e=>katex.render(e.dataset.tex,e,{throwOnError:false}));
const net=await N.load('weights.bin'),info=await (await fetch('training.json')).json();
const pic=document.createElement('canvas');pic.width=pic.height=160;const pc=pic.getContext('2d',{willReadFrequently:true});
const readGauge=p=>{G.paint(pc,160,p);const small=G.shrink(pic,p);return {small,...N.run(net,G.level(small))}};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),LOW=.9;

// ---------- the camera picture ----------
const cam=$('cam'),cx=cam.getContext('2d'),big=document.createElement('canvas');big.width=big.height=720;const bx=big.getContext('2d');
let seed=still?4:Math.floor(Math.random()*1e6),p=G.randomGauge(G.random(1),.2),got=null;
// Safari cannot blur a canvas by itself, so there the picture is drawn small and then large again.
function soft(src,x,y,w,h,px){if('filter' in cx){cx.filter=px>.4?'blur('+px.toFixed(1)+'px)':'none';cx.drawImage(src,x,y,w,h);cx.filter='none';return}
 const s=Math.max(.04,1/(1+px*.9)),c=document.createElement('canvas');c.width=w*s;c.height=h*s;const q=c.getContext('2d');q.imageSmoothingQuality=cx.imageSmoothingQuality='high';q.drawImage(src,0,0,c.width,c.height);cx.drawImage(c,x,y,w,h)}
const val=(f,q=p)=>{const v=f*q.max;return fmt(v,q.max<30?1:0)+' '+q.unit};
const S={};const add=(k,name,min,max,step,v,show,set)=>S[k]=slider($('sl'),name,min,max,step,v,show,x=>{set(x);look()});
add('f','Needle',0,100,.5,60,v=>val(v/100),v=>p.f=v/100);add('tilt','View from the side',0,45,1,0,v=>v+'°',v=>p.tilt=v*Math.PI/180);add('roll','Head turned',-20,20,1,0,v=>v+'°',v=>p.roll=v*Math.PI/180);add('light','Light',30,140,1,100,v=>v+'%',v=>p.light=v/100);add('blur','Blur',0,2.4,.1,0,v=>fmt(v,1),v=>p.blur=v);add('glare','Glare',0,1,.05,0,v=>fmt(v*100)+'%',v=>p.glare=v);
const sync=()=>{S.f.set(Math.round(p.f*200)/2);S.tilt.set(Math.round(p.tilt*180/Math.PI));S.roll.set(Math.round(p.roll*180/Math.PI));S.light.set(Math.round(p.light*100));S.blur.set(Math.round(p.blur*10)/10);S.glare.set(Math.round(p.glare*20)/20)};
function make(level){const r=G.random(seed);p=G.randomGauge(r,level);p.size=.93;p.x=p.y=0;p.shake=0;p.second=-1;if(level<.6){p.dirt=0;p.shade*=.5;p.grain=3}p.tilt=Math.min(p.tilt,.7);p.f=Math.round(p.f*200)/200;sync();look()}
function look(){got=readGauge(p);
 // the same picture, larger. The wall on the left and the right is the edge of the picture, stretched.
 G.paint(bx,720,p);cx.drawImage(big,0,0,2,720,0,0,122,720);cx.drawImage(big,718,0,2,720,838,0,122,720);cx.drawImage(big,120,0);if(p.blur>.1){cx.save();cx.beginPath();cx.rect(120,0,720,720);cx.clip();soft(big,120,0,720,720,p.blur*5.5);cx.restore()}
 const sure=clamp((got.sure-.35)/.65,0,1),low=got.sure<LOW,h=$('hud'),v=clamp(got.f,0,1);h.className='hud'+(low?' low':'');h.style.setProperty('--w',fmt(sure*100)+'%');h.querySelector('b').textContent=low?'?':val(v);h.querySelector('span').textContent=low?'Not sure. Come closer.':'Read by the network';
 const e=Math.abs(v-p.f)*100;$('out').innerHTML=[[val(v),'The network reads'],[val(p.f),'True value'],[fmt(e,1)+' <small>%</small>','Error, % of the scale'],[fmt(clamp(got.sure,0,1)*100)+' <small>%</small>','How sure it is']].map(([a,b])=>'<div><b class="num">'+a+'</b><span>'+b+'</span></div>').join('');
 say($('say'),low?'The picture is too unclear, so the glasses do not guess.':e<2?'Right. The error is only '+fmt(e,1)+'% of the scale.':e<5?'Close. The error is '+fmt(e,1)+'% of the scale.':'Wrong this time, by '+fmt(e)+'% of the scale.',low?'':e<2?'ok':e<5?'':'bad');layers()}
let turning=false;const turn=v=>{const b=cam.getBoundingClientRect(),x=(v.clientX-b.left)/b.width*960-480,y=(v.clientY-b.top)/b.height*720-360;let a=Math.atan2(x,-y)-p.roll;a=Math.atan2(Math.sin(a),Math.cos(a));p.f=clamp(a/(p.sweep*Math.PI/180)+.5,0,1);S.f.set(Math.round(p.f*200)/2);look()};
cam.addEventListener('pointerdown',v=>{turning=true;cam.setPointerCapture(v.pointerId);turn(v)});cam.addEventListener('pointermove',v=>turning&&turn(v));['pointerup','pointercancel'].forEach(n=>cam.addEventListener(n,()=>turning=false));
$('new').onclick=()=>{seed=Math.floor(Math.random()*1e6);make(.35)};$('easy').onclick=()=>make(0);$('hard').onclick=()=>{seed=Math.floor(Math.random()*1e6);make(1.15);};

// ---------- real photos ----------
const real=await (await fetch('photos.json')).json(),num=(v,m)=>v?fmt(v,m<=3?2:m<=60?1:0):'0',shots=await Promise.all(real.list.map(async o=>{const im=new Image();im.src='photos/'+o.f;await im.decode();const c=document.createElement('canvas');c.width=c.height=160;const z=c.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(im,0,0,160,160);const a=N.run(net,G.level(G.shrink(c))),f=clamp(a.f,0,1);return {o,im,f,e:Math.abs(f-o.t/o.max)*100,low:a.sure<LOW}}));
const said=shots.filter(s=>!s.low),avg=said.reduce((a,s)=>a+s.e,0)/said.length;
shots.forEach(({o,im,f,e,low},i)=>{const g=document.createElement('figure'),t=num(o.t,o.max)+' '+o.u;im.alt='Photo of a gauge that shows '+t;g.dataset.kind=low?'low':e<2?'ok':e<5?'mid':'bad';g.append(im,Object.assign(document.createElement('b'),{textContent:low?'Not sure':num(f*o.max,o.max)+' '+o.u}),Object.assign(document.createElement('span'),{textContent:low?'The true value is '+t:(e<2?'Right. ':e<5?'Close. ':e<10?'Off. ':'Wrong. ')+'True value '+t+', '+fmt(e,1)+'% away'}));$('ph').append(g);if(i>7)g.hidden=true;
 const li=document.createElement('li'),link=(x,u)=>Object.assign(document.createElement('a'),{textContent:x,href:u});li.append(link(o.name,o.page),' by '+o.by+', ',o.ll?link(o.lic,o.ll):o.lic);$('p-c').append(li)});
$('p-all').onclick=()=>{$('ph').querySelectorAll('[hidden]').forEach(g=>g.hidden=false);$('p-all').hidden=true};
say($('p-say'),'It answered '+said.length+' of '+shots.length+'. The average error of these answers is '+fmt(avg,1)+'% of the scale. For the other '+(shots.length-said.length)+' photos it said "not sure".');
$('p-t').innerHTML='<tr><th></th><th scope="col">This network</th><th scope="col">Second network</th></tr>'+[['Photos answered',said.length+' of 16',real.second.answered+' of 16'],['Average error',fmt(avg,1)+'%',fmt(real.second.mean,1)+'%'],['Largest error',fmt(Math.max(...said.map(s=>s.e)),1)+'%',fmt(real.second.worst,1)+'%']].map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('');

// ---------- what each layer sees ----------
const rgb=s=>{const c=document.createElement('canvas').getContext('2d');c.fillStyle=s;c.fillRect(0,0,1,1);return c.getImageData(0,0,1,1).data};
function tiles(id,map,cols){const c=$(id),rows=Math.ceil(map.n/cols),g=1,w=cols*(map.side+g)-g,h=rows*(map.side+g)-g;c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),A=rgb(T.panel),B=rgb(T.blue);
 for(let f=0;f<map.n;f++){let top=1e-6;for(let i=f;i<map.data.length;i+=map.n)top=Math.max(top,map.data[i]);const X=f%cols*(map.side+g),Y=Math.floor(f/cols)*(map.side+g);for(let r=0;r<map.side;r++)for(let q=0;q<map.side;q++){const u=map.data[(r*map.side+q)*map.n+f]/top,o=((Y+r)*w+X+q)*4;for(let j=0;j<3;j++)im.data[o+j]=A[j]+(B[j]-A[j])*u;im.data[o+3]=255}}x.putImageData(im,0,0)}
function layers(){const c=$('m0');c.width=c.height=64;const x=c.getContext('2d'),im=x.createImageData(64,64);got.small.forEach((v,i)=>{im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255});x.putImageData(im,0,0);tiles('m1',got.maps[0],4);tiles('m2',got.maps[1],5);tiles('m3',got.maps[2],6);
 const d=$('m4').getContext('2d'),R=92;d.clearRect(0,0,256,256);d.fillStyle=T.panel;d.fillRect(0,0,256,256);d.strokeStyle=T.line;d.lineWidth=3;d.beginPath();d.arc(128,128,R,0,7);d.stroke();const pt=(a,r)=>[128+Math.sin(a)*R*r,128-Math.cos(a)*R*r],t=(p.f-.5)*N.TURN*Math.PI/180,[tx,ty]=pt(t,1);d.strokeStyle=T.good;d.lineWidth=5;d.beginPath();d.arc(tx,ty,13,0,7);d.stroke();const gx=128+got.point[1]*R,gy=128-got.point[0]*R;d.strokeStyle=T.hot;d.lineWidth=4;d.beginPath();d.moveTo(128,128);d.lineTo(gx,gy);d.stroke();d.fillStyle=T.hot;d.beginPath();d.arc(gx,gy,8,0,7);d.fill()}

// ---------- the test in the browser ----------
const hist=board('hist',w=>Math.max(210,w*.26));let errs=[];
function drawHist(){const b=hist.fit(),l=54,r=b.w-14,t=18,h=b.h-52,n=20,bins=Array(n+1).fill(0);errs.forEach(e=>bins[Math.min(n,Math.floor(e*2))]++);const top=Math.max(10,...bins),W=(r-l)/(n+1);
 [0,.5,1].forEach(q=>{const y=t+h*(1-q);b.line(l,y,r,y,T.line,1);b.text(String(Math.round(top*q)),l-8,y+5,T.mut,14,'right')});bins.forEach((v,i)=>{const H=h*v/top;if(v)b.rect(l+i*W+2,t+h-H,W-4,H,i>=10?T.hot:T.blue,null,Math.min(4,H/2))});[0,2,4,6,8].forEach(e=>b.text(String(e),l+e*2*W,t+h+20,T.mut,14,'center'));b.text('10+',l+20.5*W,t+h+20,T.mut,14,'center');b.text('Error, % of the scale',r,b.h-4,T.mut,14,'right');if(!errs.length)b.text('No test yet',(l+r)/2,t+h*.5,T.mut,17,'center',600)}
async function runTest(n,s0){const r=G.random(s0);errs=[];const all=[];let skip=0;for(let i=0;i<n;i++){const q=G.randomGauge(r),a=readGauge(q),e=Math.abs(clamp(a.f,0,1)-q.f)*100;if(a.sure<LOW)skip++;else errs.push(e);all.push({q,e,a});if(i%12===11&&!testing){say($('t-say'),(i+1)+' of '+n+' gauges');drawHist();await new Promise(f=>setTimeout(f))}}
 const mean=errs.reduce((a,b)=>a+b,0)/errs.length,good=errs.filter(e=>e<2).length/errs.length*100;say($('t-say'),'Average error '+fmt(mean,1)+'% of the scale. '+fmt(good)+'% of the readings are within 2%. For '+skip+' unclear pictures the network said "not sure".','ok');drawHist();
 $('w-h').hidden=false;$('worst').textContent='';all.filter(o=>o.a.sure>=LOW).sort((a,b)=>b.e-a.e).slice(0,6).forEach(({q,e,a})=>{const d=document.createElement('div'),c=document.createElement('canvas');c.width=c.height=240;G.paint(c.getContext('2d'),240,q);d.append(c);const t=document.createElement('p');t.textContent='Read '+val(clamp(a.f,0,1),q)+', true '+val(q.f,q)+'. Error '+fmt(e,1)+'%';d.append(t);$('worst').append(d)});return {mean,good}}
$('run').onclick=async()=>{$('run').disabled=true;await runTest(300,Math.floor(Math.random()*1e9));$('run').disabled=false};

// ---------- the training ----------
$('l-text').textContent='The computer drew '+fmt(info.pictures)+' gauges. The network has '+fmt(info.numbers)+' numbers inside, and it learned them in '+fmt(info.minutes)+' minutes on a laptop. On '+fmt(info.test)+' new pictures the average error is '+fmt(info.mean,1)+'% of the scale. Half of the errors are below '+fmt(info.median,1)+'%.';
const cv=board('curve',w=>Math.max(220,w*.3));function drawCurve(){const b=cv.fit(),l=54,r=b.w-30,t=26,h=b.h-72,pts=info.curve.filter(q=>q[0]>=50),x0=Math.log10(50),x1=Math.log10(info.steps),X=s=>l+(r-l)*(Math.log10(s)-x0)/(x1-x0),Y=e=>t+h*(1-(Math.log10(e)-Math.log10(.5))/(Math.log10(50)-Math.log10(.5)));[.5,1,2,5,10,20,50].forEach(e=>{b.line(l,Y(e),r,Y(e),T.line,1);b.text(e+'%',l-8,Y(e)+5,T.mut,14,'right')});[50,200,1000,4000,16000].filter(s=>s<=info.steps).forEach(s=>b.text(fmt(s),X(s),t+h+22,T.mut,14,'center'));b.path(pts.map(q=>[X(q[0]),Y(q[2])]),T.blue,3);const e=pts[pts.length-1];b.dot(X(e[0]),Y(e[2]),6,T.blue);b.text('Average error on new pictures',l+6,t-9,T.ink,15,'left',600);b.text('Training steps, 128 pictures each',r,b.h-6,T.mut,14,'right')}

// ---------- your own photo ----------
const own=$('own-c'),ox=own.getContext('2d');let photo=null,ring={x:460,y:345,r:210},scale={max:100};
const OS={r:slider($('own-sl'),'Size of the circle',60,340,2,210,v=>v+'',v=>{ring.r=v;drawOwn()}),max:slider($('own-sl'),'End of the scale',1,600,1,100,v=>v+'',v=>{scale.max=v;drawOwn()})};
function drawOwn(){ox.fillStyle=T.panel;ox.fillRect(0,0,920,690);if(!photo){ox.fillStyle=T.mut;ox.font='600 30px Barlow,sans-serif';ox.textAlign='center';ox.fillText('Choose a photo',460,350);return}const k=Math.min(920/photo.width,690/photo.height),w=photo.width*k,h=photo.height*k,X=(920-w)/2,Y=(690-h)/2;ox.drawImage(photo,X,Y,w,h);
 const c=document.createElement('canvas');c.width=c.height=160;const z=c.getContext('2d'),R=ring.r*1.12;z.fillStyle='#777';z.fillRect(0,0,160,160);z.imageSmoothingQuality='high';z.drawImage(photo,(ring.x-R-X)/k,(ring.y-R-Y)/k,2*R/k,2*R/k,0,0,160,160);const a=N.run(net,G.level(G.shrink(c))),v=clamp(a.f,0,1);
 ox.lineWidth=6;ox.strokeStyle='#00e0ff';ox.beginPath();ox.arc(ring.x,ring.y,ring.r,0,7);ox.stroke();say($('own-say'),a.sure<LOW?'Not sure. Move the circle so that it fits the gauge, or take the photo from the front.':'The network reads '+fmt(v*scale.max,scale.max<30?1:0)+', which is '+fmt(v*100)+'% of the scale.',a.sure<LOW?'':'ok')}
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;photo=await createImageBitmap(f);ring.x=460;ring.y=345;drawOwn()};let hold=false;const drag=v=>{const b=own.getBoundingClientRect();ring.x=(v.clientX-b.left)/b.width*920;ring.y=(v.clientY-b.top)/b.height*690;drawOwn()};own.addEventListener('pointerdown',v=>{if(!photo)return;hold=true;own.setPointerCapture(v.pointerId);drag(v)});own.addEventListener('pointermove',v=>hold&&drag(v));['pointerup','pointercancel'].forEach(n=>own.addEventListener(n,()=>hold=false));

make(still?.35:.2);const redraw=()=>{layers();drawHist();drawCurve();drawOwn()};redraw();addEventListener('resize',redraw);onLook(()=>setTimeout(redraw));document.fonts?.ready.then(redraw);
if(testing||still){const saved=await (await fetch('samples.json')).json(),bytes=new Uint8Array(await (await fetch('samples.pics')).arrayBuffer()),res=await runTest(120,77);
 report([['the picture is empty',()=>{const d=cx.getImageData(0,0,960,720).data,s=new Set();for(let i=0;i<d.length;i+=4004)s.add(d[i]<<16|d[i+1]<<8|d[i+2]);return s.size>60}],['Python and the browser should read the same',()=>saved.every((o,i)=>Math.abs(N.run(net,G.level(bytes.subarray(i*4096,i*4096+4096))).f-o.read)<1e-4)],['the average error is too large',()=>res.mean<Math.max(3,info.mean*1.8)]])}
