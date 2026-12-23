// Shared page engine: every project page supplies window.PROJECT, this file draws it.
(function(){
var P=window.PROJECT, errors=[];
window.addEventListener('error',function(e){errors.push(e.message)});
var C={bg:'#0b0f15',ink:'#e9edf2',dim:'#8b9aab',a:'#ffb44a',b:'#5cc8ff',c:'#ff6b6b',d:'#7ddf9a',grid:'#24303d'};
function $(id){return document.getElementById(id)}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function fmt(x,d){return Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}):'not possible'}
var v={};P.inputs.forEach(function(i){v[i.key]=i.value});
var o=P.compute(Object.assign({},v));

// Text parts
$('title').textContent=P.title;$('summary').textContent=P.summary;$('why').textContent=P.why;
P.theory.forEach(function(s){var d=el('div','step');d.append(el('p','',s.text));if(s.tex)d.append(el('div','','$$'+s.tex+'$$'));$('theory').append(d)});
P.takeaways.forEach(function(s){$('take').append(el('li','',s))});
$('limits').textContent=P.limits;
var stepVals=[];
P.steps.forEach(function(s,i){var d=el('div','step');d.append(el('strong','',(i+1)+'. '+s.title));d.append(el('div','','$$'+s.tex+'$$'));
  var out=P.outputs.find(function(x){return x.key===s.key});if(out){var b=el('div','dim');d.append(b);stepVals.push([b,out])}$('steps').append(d)});

// Sliders and results
P.inputs.forEach(function(i){var w=el('label','ctl');w.append(el('span','',i.label));var val=el('output');w.append(val);
  var r=el('input');r.type='range';r.min=i.min;r.max=i.max;r.step=i.step;r.value=i.value;w.append(r);$('inputs').append(w);
  var d=(String(i.step).split('.')[1]||'').length;
  function show(){val.textContent=fmt(v[i.key],d)+' '+i.unit}
  r.addEventListener('input',function(){v[i.key]=+r.value;show();update()});show()});
var outEls=P.outputs.map(function(q){var w=el('div','out');w.append(el('span','',q.label));var b=el('b');w.append(b);$('outputs').append(w);return [b,q]});
function update(){o=P.compute(Object.assign({},v));
  outEls.concat(stepVals).forEach(function(p){p[0].textContent=fmt(o[p[1].key],p[1].digits)+' '+p[1].unit});drawPlot()}

// Canvas helpers given to every animation
function setup(c,W,H){var k=Math.min(2,window.devicePixelRatio||1);c.width=W*k;c.height=H*k;var x=c.getContext('2d');x.scale(k,k);return x}
var W=960,H=420,ctx=setup($('scene'),W,H);
function line(x1,y1,x2,y2,col,w){ctx.strokeStyle=col||C.ink;ctx.lineWidth=w||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function arrow(x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<1)return;var s=Math.min(12,L);line(x1,y1,x2,y2,col,w);ctx.fillStyle=col||C.ink;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-s*Math.cos(a-.42),y2-s*Math.sin(a-.42));ctx.lineTo(x2-s*Math.cos(a+.42),y2-s*Math.sin(a+.42));ctx.fill()}
function text(s,x,y,col,size,align){ctx.fillStyle=col||C.ink;ctx.font=(size||17)+'px "Avenir Next","Segoe UI",sans-serif';ctx.textAlign=align||'left';ctx.fillText(s,x,y)}
function box(x,y,w,h,col,fill){if(fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}ctx.strokeStyle=col||C.ink;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h)}
function circle(x,y,r,col,fill){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=col||C.ink;ctx.lineWidth=2;ctx.stroke()}
function wave(x,y,w,amp,phase,cycles,col){ctx.strokeStyle=col||C.a;ctx.lineWidth=2.5;ctx.beginPath();for(var i=0;i<=w;i+=2){var yy=y-amp*Math.sin(2*Math.PI*cycles*i/w+phase);i?ctx.lineTo(x+i,yy):ctx.moveTo(x,yy)}ctx.stroke()}
function frame(t){ctx.save();ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);P.scene({ctx:ctx,t:t,v:v,o:o,W:W,H:H,C:C,line:line,arrow:arrow,text:text,box:box,circle:circle,wave:wave,fmt:fmt});ctx.restore()}

// Graph: sweep one input, keep the others at the slider values
var pctx=setup($('plot'),960,380);
function drawPlot(){var q=pctx,xi=P.inputs.find(function(i){return i.key===P.plot.x}),yo=P.outputs.find(function(i){return i.key===P.plot.y});
  var pts=[],lo=Infinity,hi=-Infinity;for(var i=0;i<=160;i++){var x=xi.min+(xi.max-xi.min)*i/160,vv=Object.assign({},v);vv[xi.key]=x;var y=P.compute(vv)[yo.key];if(Number.isFinite(y)){lo=Math.min(lo,y);hi=Math.max(hi,y)}pts.push([x,y])}
  if(!(hi>lo)){hi=(hi||0)+1;lo=(lo||0)-1}
  if(lo>0&&lo<hi*.5)lo=0;var X=function(x){return 90+830*(x-xi.min)/(xi.max-xi.min)},Y=function(y){return 315-280*(y-lo)/(hi-lo)};
  q.fillStyle=C.bg;q.fillRect(0,0,960,380);q.font='15px "Avenir Next",sans-serif';
  for(var g=0;g<=4;g++){var yy=lo+(hi-lo)*g/4,xx=xi.min+(xi.max-xi.min)*g/4;q.strokeStyle=C.grid;q.lineWidth=1;q.beginPath();q.moveTo(90,Y(yy));q.lineTo(920,Y(yy));q.stroke();q.fillStyle=C.dim;q.textAlign='right';q.fillText(+yy.toPrecision(3),82,Y(yy)+5);q.textAlign='center';q.fillText(+xx.toPrecision(3),X(xx),338)}
  q.fillStyle=C.ink;q.fillText(xi.label+' ('+(xi.unit||'no unit')+')',505,364);q.textAlign='left';q.fillText(yo.label+' ('+(yo.unit||'no unit')+')',90,22);
  q.strokeStyle=C.a;q.lineWidth=3;q.beginPath();var pen=false;pts.forEach(function(p){if(!Number.isFinite(p[1])){pen=false;return}pen?q.lineTo(X(p[0]),Y(p[1])):q.moveTo(X(p[0]),Y(p[1]));pen=true});q.stroke();
  if(Number.isFinite(o[yo.key])){q.fillStyle=C.b;q.beginPath();q.arc(X(v[xi.key]),Y(o[yo.key]),7,0,7);q.fill()}}

update();
if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});

// Test mode (?test): draw fixed frames and report problems in the page, for the daily checker
if(location.search.indexOf('test')>0){
  try{var seen=[];[0.4,1.7,3.1].forEach(function(t){frame(t);var d=ctx.getImageData(0,0,$('scene').width,$('scene').height).data,n=0,h=0;for(var i=0;i<d.length;i+=16){if(d[i]+d[i+1]+d[i+2]>90){n++;h=(h*31+i+d[i])%1000000007}}seen.push([n,h])});
    if(seen[0][0]<400)errors.push('animation is almost empty');
    if(seen[0][1]===seen[1][1]&&seen[1][1]===seen[2][1])errors.push('animation does not move')}catch(e){errors.push(String(e))}
  if(document.querySelector('.katex-error'))errors.push('bad formula: '+document.querySelector('.katex-error').title);
  document.body.setAttribute('data-test',errors.length?'FAIL '+errors.join(' | '):'PASS');return}
var playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,clock=1.7,last=0;
$('play').textContent=playing?'Pause':'Play';
$('play').onclick=function(){playing=!playing;this.textContent=playing?'Pause':'Play'};
function loop(ms){var dt=Math.min(.05,(ms-last)/1000);last=ms;if(playing)clock+=dt;frame(clock);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
