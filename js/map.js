// The room map: drag, pinch, wheel, zoom buttons, and pins that keep their size at every zoom.
const FILL=['#4a657a','#1f5a3d','#a83424','#e8752c','#3a4fd0','#2a9aa0','#c9a233','#8468c4'];
const ORDER=[0,2,3,4,5,6,7,1]; // hunting zones go last, so their green outline stays on top
const shapes=a=>{const r=MAPS[a].rooms;return ORDER.map(i=>`<path d="${r[i]}" fill="none" stroke="${i===1?'#7fcf9b':'#bcd2d9'}" stroke-width="2.4" stroke-linejoin="round"/>`).join('')+FILL.map((c,i)=>`<path d="${r[i]}" fill="${c}"/>`).join('')};
const tele=(x,y,c)=>`<path d="M${x} ${y-11}l11 11l-11 11l-11 -11z" fill="#071c27" stroke="${c}" stroke-width="3"/>`;

// box: the element with the map in it.  cam: {x,y,k}, the middle and pixels per unit. It is kept between redraws.
function mountMap(box,area,cam,onPick){
  const M=MAPS[area],art=box.querySelector('svg.rooms'),layer=box.querySelector('.pins'),mini=document.querySelector('.strip rect');
  const pins=[...layer.children].map(el=>({el,x:+el.dataset.x,y:+el.dataset.y,tag:el.classList.contains('exit')}));
  let w=box.clientWidth,h=box.clientHeight,frame=0,moved=false;
  const least=()=>Math.min(w/(M.w+30),h/(M.h+30)),most=3.4/M.dense;
  const hold=(v,size,span)=>size+30<=span?size/2:Math.max(span/2-15,Math.min(size-span/2+15,v));
  if(!cam.k)cam.k=Math.max(least(),1.5/M.dense);
  function draw(){
    frame=0;cam.k=Math.max(least(),Math.min(most,cam.k));const k=cam.k;
    cam.x=hold(cam.x,M.w,w/k);cam.y=hold(cam.y,M.h,h/k);
    const x0=cam.x-w/k/2,y0=cam.y-h/k/2,far=k*M.dense<1.15;
    art.setAttribute('viewBox',`${x0} ${y0} ${w/k} ${h/k}`);
    box.classList.toggle('far',far);
    const spots=[];
    for(const p of pins){
      const x=(p.x-x0)*k,y=(p.y-y0)*k,on=x>-20&&y>-20&&x<w+20&&y<h+20;
      p.el.hidden=!on;if(!on)continue;
      if(p.tag){p.at=[x,y];continue}
      if(!(far&&p.el.classList.contains('lock')))spots.push([x,y]);
      p.el.style.transform=`translate(${x}px,${y}px)`;
    }
    for(const p of pins)if(p.tag&&!p.el.hidden){ // move a name up or down until it covers no pin
      const [x,y]=p.at,dx=p.el.offsetWidth/2+(far?9:15),dy=far?19:26,t=p.el.dataset.tele?[-28,28,-50,50]:[0,-26,26,-46,46];
      const o=t.find(o=>spots.every(s=>Math.abs(s[0]-x)>dx||Math.abs(s[1]-y-o)>dy))??t[0],half=p.el.offsetWidth/2+4;
      const cx=Math.max(half,Math.min(w-half,x));spots.push([cx,y+o]);p.el.style.transform=`translate(${cx}px,${y+o}px)`;
    }
    if(mini){mini.setAttribute('x',x0);mini.setAttribute('y',y0);mini.setAttribute('width',w/k);mini.setAttribute('height',h/k)}
  }
  const later=()=>{frame||=requestAnimationFrame(draw)};
  const zoom=(f,px=w/2,py=h/2)=>{const a=cam.k,b=Math.max(least(),Math.min(most,a*f));cam.x+=(px-w/2)*(1/a-1/b);cam.y+=(py-h/2)*(1/a-1/b);cam.k=b;later()};
  const down=new Map;let start=null;
  const spot=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const grip=()=>{const p=[...down.values()];return p.length>1?{x:(p[0][0]+p[1][0])/2,y:(p[0][1]+p[1][1])/2,d:Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])}:{x:p[0][0],y:p[0][1],d:0}};
  box.addEventListener('pointerdown',e=>{if(e.target.closest('.tools')||e.button)return;if(!down.size)moved=false;down.set(e.pointerId,spot(e));start=grip()});
  box.addEventListener('pointermove',e=>{
    if(!down.has(e.pointerId))return;
    down.set(e.pointerId,spot(e));const g=grip(),dx=g.x-start.x,dy=g.y-start.y;
    if(!moved&&down.size<2&&Math.hypot(dx,dy)<7)return;
    if(!moved){moved=true;for(const id of down.keys())try{box.setPointerCapture(id)}catch(x){}}
    cam.x-=dx/cam.k;cam.y-=dy/cam.k;if(start.d&&g.d)zoom(g.d/start.d,g.x,g.y);start=g;later();
  });
  const up=e=>{if(down.delete(e.pointerId)&&down.size)start=grip()};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  box.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0022),...spot(e))},{passive:false});
  box.addEventListener('click',e=>{if(moved&&e.detail){moved=false;e.stopPropagation();return}const b=e.target.closest('[data-pin]');if(b){e.stopPropagation();onPick(b.dataset.pin)}},true);
  const strip=document.querySelector('.strip');
  strip?.addEventListener('click',e=>{const s=strip.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());cam.x=p.x;cam.y=p.y;later()});
  const ro=new ResizeObserver(()=>{if(!box.isConnected){ro.disconnect();return}w=box.clientWidth;h=box.clientHeight;later()});ro.observe(box);
  draw();
  return{zoom,all(){cam.k=least();later()}};
}
