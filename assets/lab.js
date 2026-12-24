// Small helpers shared by the lab pages: sharp canvases, text, colours and the page test.
export const C={bg:'#0b0f15',panel:'#18202a',line:'#2b3644',ink:'#e9edf2',dim:'#9dabbb',accent:'#ffb44a',blue:'#338ced',orange:'#e76624',aqua:'#00a888',yellow:'#d28e05',magenta:'#e24d8b',green:'#0aac23',good:'#0aac23',warn:'#fbb315',bad:'#dc3c3d'};
export const $=id=>document.getElementById(id);
export const fmt=(x,d=0)=>Number.isFinite(x)?x.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/^-(0(\.0+)?)$/,'$1'):'none';
export const errors=[];
addEventListener('error',e=>errors.push(e.message));
export const testing=location.search.includes('test'),still=location.search.includes('shot');
export const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// A canvas that is drawn in real screen pixels, so text keeps its size on a phone.
export function board(id,height){const c=$(id),ctx=c.getContext('2d');
  const b={c,ctx,w:0,h:0,fit(){const r=Math.min(3,devicePixelRatio||1),w=c.clientWidth||900,h=typeof height==='function'?height(w):height;
      if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r);c.style.height=h+'px'}
      ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);b.w=w;b.h=h;return b},
    line(x1,y1,x2,y2,col,w,dash){ctx.strokeStyle=col||C.dim;ctx.lineWidth=w||1;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])},
    path(p,col,w,fill){ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(col){ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.lineJoin='round';ctx.stroke()}},
    rect(x,y,w,h,fill,col,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r||0);if(fill){ctx.fillStyle=fill;ctx.fill()}if(col){ctx.strokeStyle=col;ctx.lineWidth=1.5;ctx.stroke()}},
    dot(x,y,r,fill,col){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(col){ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke()}},
    text(s,x,y,col,size,align,weight){ctx.font=(weight||500)+' '+(size||14)+'px "Avenir Next","Segoe UI",system-ui,sans-serif';ctx.textAlign=align||'left';ctx.fillStyle=col||C.ink;ctx.fillText(s,x,y)},
    at(e){const q=c.getBoundingClientRect();return [e.clientX-q.left,e.clientY-q.top]}};
  return b}

// The daily checker opens the page with ?test and reads this result.
export function report(checks){if(!testing)return;
  try{checks.forEach(([name,ok])=>{if(!ok())errors.push(name)})}catch(e){errors.push(String(e))}
  document.body.setAttribute('data-test',errors.length?'FAIL '+errors.join(' | '):'PASS')}
