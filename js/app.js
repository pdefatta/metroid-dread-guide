{
const $=s=>document.querySelector(s),view=$('#view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='dread-guide-v1',TIP='dread-guide-tip';
const APP=document.documentElement.hasAttribute('data-app'); // true in the installable version
// own: upgrades.  got: items.  been: areas you said you reached.  hint: 0 nudge, 1 where, 2 steps.  step: how far through the steps.  beat, art: fights won and endings earned.
const fresh=()=>({own:{},got:{},been:{},hint:0,step:0,spoil:false,fin:false,beat:{},art:{},area:'Artaria'});
const S=fresh();
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// What the current page is showing. None of this is saved.
const V={just:'',light:0,open:{},allobs:false,peek:false,tab:0,mode:1,locks:true,sel:'',lock:-1,cam:{},full:false,zdr:'',part:{},msg:'',pending:null,wipe:false,keep:new Set};

// ---- lookups
const UPS=ROUTE.filter(u=>!u.end),NAMES=UPS.map(u=>u.n),PLACES=Object.keys(ITEMS),AREA={};AREAS.forEach(a=>AREA[a.n]=a);
const IT={};PLACES.forEach(a=>ITEMS[a].forEach((x,i)=>IT[x.id]=Object.assign(x,{a,no:i+1})));
const KIND={m:['Missile Tank','#ff6a55'],p:['Missile+ Tank','#ff6a55'],t:['Energy Tank','#c591f7'],e:['Energy Part','#c591f7'],b:['Power Bomb Tank','#ffd95e']};
const has=u=>!!S.own[u];
const kind=x=>x.t==='b'&&!known('Power Bomb')?'Special tank':KIND[x.t][0];
// Where you are on the route: the first upgrade you don't have. 23 is the way to the last fight, 24 is after it.
const leg=()=>S.fin?24:(i=>i<0?23:i)(NAMES.findIndex(n=>!has(n)));
const known=u=>S.spoil||S.fin||has(u)||NAMES.indexOf(u)<=leg()+1;
const reachedSet=()=>{const l=leg(),r=new Set(Object.keys(S.been));ROUTE.forEach((u,i)=>{if(i<l)[u.from,u.to,...(u.via||[])].forEach(a=>r.add(a));if(i===l){r.add(u.from);if(S.hint>1)u.steps.slice(0,S.step+1).forEach(s=>r.add(s[0]))}});return r};
let R=reachedSet();
const reached=a=>S.fin||R.has(a);
const seen=a=>S.spoil||reached(a)||(S.hint>0&&!S.fin&&[ROUTE[leg()].to,...(S.hint>1?ROUTE[leg()].steps.map(s=>s[0]):[])].includes(a));
const nameOf=a=>seen(a)?a:PLACES.includes(a)?'Area '+(PLACES.indexOf(a)+1):'New area';
const hue=a=>seen(a)?AREA[a].c:'#b5d2d6';
const mask=t=>AREAS.reduce((s,a)=>seen(a.n)?s:s.replaceAll(a.n,nameOf(a.n)),t);
const now=x=>reached(x.a)&&x.need.every(has);
const shy=x=>!S.got[x.id]&&!x.need.every(known);
const and=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1);
const needs=x=>{const m=x.need.filter(u=>!has(u));return!x.need.length?'Needs nothing':!m.length?'You have what it needs':m.every(known)?'Needs '+and(m):"Needs something you haven't found"};
const left=a=>ITEMS[a].filter(x=>!S.got[x.id]),ready=a=>left(a).filter(now);
const count=()=>Object.keys(IT).filter(id=>S.got[id]).length;
const many=(n,a)=>n+' '+a+(n===1?'':'s');
const fight=b=>S.spoil||S.fin||b.leg<leg()||b.leg===leg()&&S.hint>0;

// ---- pieces
const RULE='<svg viewBox="0 0 350 10" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 2H196L204 8H350" fill="none" stroke="#b9d3d7" stroke-width="2"/><path d="M214 3H236" stroke="#b9d3d7" stroke-width="2"/></svg>';
const top=(t,sub='',c='',back='')=>`${back?`<a class="back" href="#${back[0]}">${PREV}${back[1]}</a>`:''}<header class="top"><h1 tabindex="-1" ${c?`style="color:${c}"`:''}>${t}</h1>${RULE}${sub?`<p class="mu">${sub}</p>`:''}</header>`;
const btn=(t,act,c='',x='')=>`<button class="btn ${c}" data-act="${act}" ${x}>${t}</button>`;
const row=(h,a,b,c='')=>`<a class="row ${c}" href="#${h}"><span><b>${esc(a)}</b><span>${esc(b)}</span></span>${NEXT}</a>`;
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const skin=(c,ok,on)=>`--b:${on?'#d5eaea':ok?'#04121a':c};--f:${on?'#24495a':ok?c:'#071c27'};--k:${on?'#d5eaea':ok?'#04121a':c};--t:${c}`;

// ---- 1 next
function installTip(){
  let hid=false;try{hid=!!localStorage.getItem(TIP)}catch(e){}
  if(!APP||hid||standalone())return'';
  return`<aside class="tip"><b>Add this to your Home Screen first</b><p>iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app. On iPhone, what you tick here won't carry over to the icon.</p><button class="txt" data-act="tip">Hide</button></aside>`;
}
const gem=(c,t='',goal=false)=>`<svg viewBox="0 0 84 84" width="84" height="84" aria-hidden="true" style="color:${c}"><path d="M42 ${goal?14:10}L${goal?70:74} 42 42 ${goal?70:74} ${goal?14:10} 42z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="3"/>${goal?`<path d="M4 20V4H20M64 4H80V20M80 64V80H64M20 80H4V64" fill="none" stroke="#ff4a3d" stroke-width="4"/>${t?`<text x="42" y="52" text-anchor="middle" font-family="Oxanium,sans-serif" font-weight="700" font-size="28" fill="currentColor">${t}</text>`:''}`:'<path d="M42 28L56 42 42 56 28 42z" fill="currentColor"/>'}</svg>`;
function justGot(){
  const u=UPS.find(x=>x.n===V.just);if(!u)return'';
  const n=Object.values(IT).filter(x=>!S.got[x.id]&&now(x)&&x.need.includes(u.n)).length;
  return`<section class="card new" role="status"><h2>You got the ${u.n}</h2><p>${u.give}</p><p><b>Now you can pass:</b> ${u.open}</p>${n?`<p>${many(n,'more item')} just came within reach.</p>`:''}</section>`;
}
function next(){
  if(S.fin)return finished();
  const l=leg(),u=ROUTE[l],h=S.hint,shown=h>0||u.end,from=u.from,to=u.to,last=l?UPS[l-1].n:'None yet';
  const early=NAMES.slice(l+1).filter(has).length;
  let steps='';
  if(h>1){let a='';steps=`<ol class="steps">${u.steps.map(([p,t],i)=>{const hd=p!==a?`<h3 style="color:${AREA[p].c}">${p}${MAPS[p]?`<a href="#items" data-act="goto" data-a="${p}" style="color:inherit">Show on the map</a>`:''}</h3>`:'';a=p;return`<li class="${i<S.step?'past':i===S.step?'now':''}">${hd}<button data-act="step" data-v="${i}" ${i===S.step?'aria-current="step"':''}><b>${i+1}</b><span>${esc(t)}</span></button></li>`}).join('')}</ol><p class="mu">Tap the step you're on to keep your place.</p>`}
  const b=BOSSES.filter(x=>x.leg===l),near=[...new Set([from,to])].filter(a=>ITEMS[a]&&reached(a)&&ready(a).length);
  return installTip()+top('Where next?',l?'':'A new game starts here. Follow the nudge, and ask for more only if you want it.')
  +justGot()
  +`<div class="last"><button data-act="back" aria-label="Go back one upgrade" ${l?'':'disabled'}>${PREV}</button><div><span>Last upgrade</span><b>${last}</b></div><button data-act="found" aria-label="I found the next upgrade" ${u.end?'disabled':''}>${NEXT}</button></div>`
  +`<div class="trip" role="img" aria-label="From ${from} to ${shown?to:'somewhere not shown yet'}"><div style="color:${AREA[from].c}">${gem(AREA[from].c)}${from}</div><svg viewBox="0 0 140 84" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="${shown?AREA[to].c:'#a9c8cd'}" stroke-width="4">${[8,34,60,86,112].map((x,i)=>`<path d="M${x} 34L${x+8} 42 ${x} 50" style="animation-delay:${i*.16}s"/>`).join('')}</g></svg><div style="color:${shown?AREA[to].c:'#a9c8cd'}">${gem(shown?AREA[to].c:'#a9c8cd',shown?'':'?',true)}${shown?to:'Not shown'}</div></div>`
  +`<section class="g"><p class="nudge">${esc(u.nudge)}</p>${h?`<p>${esc(u.where)}</p>`:''}${steps}<div class="${h===1?'two':'g'}">${btn(['Show me where','Show every step','Hide the hints'][h],'hint')}${h===1?`<a class="btn" href="#items" data-act="goto" data-a="${u.way.find(w=>w[0]===from)?from:u.way[0][0]}">See the map</a>`:''}</div></section>`
  +(u.end?btn('I finished the game','finish','pri'):btn('I found the next upgrade','found','pri'))
  +(early?`<p class="mu">You also have ${many(early,'upgrade')} from later on. Nice skip.</p>`:'')
  +`<div class="g6">`+b.filter(fight).map(x=>row('boss-'+x.id,x.n+(S.beat[x.id]?', beaten':' is on the way'),S.beat[x.id]?'Look at the moves again.':'See its moves and what to bring.')).join('')
  +near.map(a=>`<a class="row" href="#list" data-act="list" data-a="${a}"><span><b>${many(ready(a).length,'item')} you can get in ${a}</b><span>${left(a).length} left there in all.</span></span>${NEXT}</a>`).join('')
  +row('fights','A robot is hunting me','Hide, break the grab, get out.','red')+row('way',"What's in my way?",'Match the door or block to what opens it.')+row('extras','Skips and rewards','Early items, Shinespark help and gallery art.')+row('options','Options and backup','Spoilers, already playing, and moving to another phone.')+`</div>`;
}
function finished(){
  const n=count(),all=Object.keys(IT).length;
  return installTip()+top(n===all?'100%':'You did it',n===all?'Every item, every area. Nothing left to find.':`<b style="color:#fff">${n} of ${all}</b> items found. Load your last save to go back for the rest.`)
  +`<div class="g6">${PLACES.map(a=>{const m=left(a).length;return`<a class="row" href="#list" data-act="list" data-a="${a}"><span><b style="color:${AREA[a].c}">${a}</b><span>${m?many(m,'item')+' left':'All '+ITEMS[a].length+' found'}</span></span>${NEXT}</a>`}).join('')}</div>`
  +`<div class="g6">`+row('extras','Skips and rewards','Clear times, gallery art and second-run tricks.')+row('options','Options and backup','Backup, sources and starting over.')+`</div>${btn('Go back to the last fight','unfinish')}`;
}

// ---- 2 map of the planet
const SPOT={Itorash:[196,34],Hanubia:[196,112],Elun:[48,196],Ghavoran:[166,196],Ferenia:[302,196],Burenia:[66,306],Dairon:[248,306],Artaria:[130,414],Cataris:[300,414]};
const PAIRS=[['Artaria','Cataris'],['Artaria','Dairon'],['Artaria','Burenia'],['Cataris','Dairon'],['Dairon','Burenia'],['Dairon','Ghavoran'],['Dairon','Ferenia'],['Burenia','Ghavoran'],['Ferenia','Ghavoran'],['Ferenia','Hanubia'],['Ghavoran','Hanubia'],['Ghavoran','Elun'],['Hanubia','Itorash']];
function map(){
  let at=V.zdr||S.area;const l=PAIRS.map(([a,b])=>{const hot=a===at||b===at,p=SPOT[a],q=SPOT[b];return`<path d="M${p}L${q}" stroke="${hot?hue(at):'#3d6574'}" stroke-width="${hot?4:2}"/>`}).join('');
  const A=AREA[at],ok=seen(at),here=reached(at),n=ITEMS[at]?left(at).length:0;
  return top('Planet ZDR','Tap an area for its exits and what you left behind.')
  +`<div class="zdr"><svg viewBox="0 0 348 488" fill="none" aria-hidden="true">${l}</svg>${AREAS.map(({n:a})=>{const [x,y]=SPOT[a],s=seen(a);return`<button data-act="zdr" data-a="${a}" aria-pressed="${a===at}" style="left:${x/3.48}%;top:${y/4.88}%;color:${s?AREA[a].c:'#8fb0b7'}">${svg(`<path d="M22 3L41 22 22 41 3 22z" fill="${a===at?'currentColor':'#0d2f3d'}" stroke="currentColor" stroke-width="3"/>`,38,'0 0 44 44')}<span>${s?a:'New'}</span></button>`}).join('')}</div>`
  +`<section class="g"><h2 style="color:${hue(at)};font-size:26px">${ok?at:'Not reached yet'}</h2>${ok?`<p>${A.about}</p>`:'<p>Its name and details show up when you get there.</p>'}`
  +(ok?`<h3>Ways out</h3><ul class="outs">${LINKS[at].map(([a,b])=>`<li><b style="color:${hue(a)}">${seen(a)?a:'New area'}</b><span>${b}</span></li>`).join('')}</ul>`:'')
  +(ITEMS[at]&&ok?`<a class="row" href="#items" data-act="goto" data-a="${at}"><span><b>Open the room map</b><span>${n?`${n} of ${ITEMS[at].length} items left, ${ready(at).length} you can get now.`:'Every item found.'}</span></span>${NEXT}</a>`:'')
  +(here?'':btn("I've reached this area",'been','',`data-a="${at}"`))+(S.been[at]?`<button class="txt" data-act="unbeen" data-a="${at}">Undo "reached"</button>`:'')+`</section>`;
}

// ---- 3 suit
function suit(){
  const n=NAMES.filter(has).length,g=[...new Set(UPS.map(u=>u.group))],show=S.spoil||V.peek||S.fin;
  const c=k=>Object.values(IT).filter(x=>S.got[x.id]&&x.t===k).length,e=c('e');
  return top('Suit',`<b style="color:#fff">${n} of 23</b> upgrades. Tick what you own and the rest of the guide updates.`)
  +g.map(t=>`<section class="g"><h2>${t}</h2><div class="two">${UPS.filter(u=>u.group===t).map(u=>{const on=has(u.n),k=known(u.n)||show;return k?`<button class="up" role="checkbox" aria-checked="${on}" data-act="own" data-n="${u.n}">${DOT(on)}<span>${u.n}</span></button>`:`<button class="up hid" disabled>${DOT(false)}<span>Later</span></button>`}).join('')}</div></section>`).join('')
  +(S.spoil||S.fin?'':btn(V.peek?'Hide later upgrades':'Show later upgrades','peek'))
  +`<section class="g"><h2>What your counters should say</h2><div class="nums"><div><b>${15+2*c('m')+10*c('p')}</b><span>Missiles</span></div><div><b>${99+100*c('t')+100*Math.floor(e/4)}</b><span>Energy</span></div>${known('Power Bomb')?`<div><b>${has('Power Bomb')?2+c('b'):c('b')}</b><span>Power Bombs</span></div>`:''}</div><p class="mu">Worked out from the items you ticked${e%4?`, plus ${e%4} of 4 Energy Parts`:''}. If the game shows more, something is missing here.</p></section>`;
}

// ---- 4 items
const areaBar=()=>`<div class="areas" role="group" aria-label="Area">${PLACES.map((a,i)=>`<button data-act="area" data-a="${a}" aria-pressed="${a===S.area}" aria-label="${nameOf(a)}" style="--c:${hue(a)}">${i+1}</button>`).join('')}</div>`;
const itemTop=r=>{const a=S.area,n=ITEMS[a].length-left(a).length;return top(nameOf(a),`<b style="color:#fff">${n} of ${ITEMS[a].length}</b> found here, ${count()} of 123 in all.`,hue(a))+areaBar()+`<div class="seg"><a href="#items" ${r==='items'?'aria-current="page"':''}>Map</a><a href="#list" ${r==='list'?'aria-current="page"':''}>List</a></div>`};
const notHere=()=>reached(S.area)?'':`<div class="card"><p>You haven't reached this area yet, so names stay hidden and nothing counts as "Get now".</p>${btn("I've reached this area",'been','',`data-a="${S.area}"`)}</div>`;
const shown=()=>ITEMS[S.area].filter(x=>V.mode||now(x));
const pick=()=>{const l=shown();return IT[V.sel]&&l.includes(IT[V.sel])?IT[V.sel]:l.find(x=>!S.got[x.id]&&now(x))||l[0]};
function itemCard(){
  const L=MAPS[S.area].locks[V.lock];
  if(L){const [x,y,u,n]=L,[g,t]=LOCKS[u],c=GLYPH[g][0],ok=has(u);
    return`<section class="card on" aria-live="polite"><div class="what" style="${skin(c,ok)}"><i class="r">${svg(GLYPH[g][1])}</i><span><b>${t}</b><span>${ok?'You can pass it: '+u:known(u)?'Needs the '+u:"Not yet. You'll find what opens it later"}</span></span></div><p>On the way to item ${n}. It's drawn near the item, so the exact spot can differ a little.</p><div class="acts">${btn('Go to item '+n,'lockitem','pri',`data-id="${ITEMS[S.area][n-1].id}"`)}<button class="btn" data-act="step2" data-v="-1" aria-label="Previous item">${PREV}</button><button class="btn" data-act="step2" data-v="1" aria-label="Next item">${NEXT}</button></div></section>`}
  const x=pick();if(!x)return`<section class="card on"><p>${reached(S.area)?'Nothing here you can get right now. Come back with a new upgrade.':'Nothing to show yet.'}</p></section>`;
  const on=!!S.got[x.id],h=shy(x),c=KIND[x.t][1];
  return`<section class="card on" aria-live="polite"><div class="what" style="${skin(c,now(x),on)}"><i>${on?'✓':x.no}</i><span><b>${esc(mask(x.where))}</b><span>${kind(x)}</span></span></div><div class="g6"><p>${h?'Steps show once you own what it needs.':esc(mask(x.how))}</p><p class="mu">${needs(x)}${x.q?'. The spot on the map is a best guess':''}</p></div><div class="acts">${btn(on?'Undo':'Found it','got',on?'':'pri',`data-id="${x.id}" aria-pressed="${on}"`)}<button class="btn" data-act="step2" data-v="-1" aria-label="Previous item">${PREV}</button><button class="btn" data-act="step2" data-v="1" aria-label="Next item">${NEXT}</button></div></section>`;
}
function items(){
  const a=S.area,M=MAPS[a],l=shown(),ids=new Set(l.map(x=>x.no)),sel=V.lock<0?pick()?.id:'',u=ROUTE[leg()];
  const way=S.hint>0&&!S.fin&&seen(a)?u.way.filter(w=>w[0]===a):[];
  const pins=l.map(x=>{const on=!!S.got[x.id],ok=now(x);return`<button class="pin" data-pin="${x.id}" data-x="${x.x}" data-y="${x.y}" aria-pressed="${x.id===sel}" aria-label="Item ${x.no}, ${kind(x)}${on?', found':ok?', get now':', later'}" style="${skin(KIND[x.t][1],ok,on)}"><i>${on?'✓':x.no}</i></button>`}).join('');
  const locks=V.locks?M.locks.map(([x,y,n,k],i)=>{if(!ids.has(k)||S.got[ITEMS[a][k-1].id])return'';const [g,t]=LOCKS[n],ok=has(n);return`<button class="lock" data-pin="lock-${i}" data-x="${x}" data-y="${y}" aria-pressed="${V.lock===i}" aria-label="${t}${ok?', you can pass':', not yet'}" style="${skin(GLYPH[g][0],ok)}"><i>${svg(GLYPH[g][1],16)}</i></button>`}).join(''):'';
  const exits=M.exits.map(([x,y,t,c])=>`<span class="exit" data-x="${x}" data-y="${y}" ${c?'data-tele="1"':''} style="color:${hue(t)}">${seen(t)?t:'New area'}</span>`).join('');
  const goals=way.map(([,x,y,t])=>`<span class="goal" data-x="${x}" data-y="${y}"><svg viewBox="0 0 54 54" width="54" height="54" aria-hidden="true"><path d="M3 15V3H15M39 3H51V15M51 39V51H39M15 51H3V39" fill="none" stroke="#ff4a3d" stroke-width="4.5"/></svg><span>${t}</span></span>`).join('');
  const n=ready(a).length,f=V.full;
  return itemTop('items')+notHere()
  +`<div class="tabs" role="group" aria-label="Show"><button data-act="mode" data-v="0" aria-pressed="${!V.mode}">Get now <b>${n}</b></button><button data-act="mode" data-v="1" aria-pressed="${!!V.mode}">All items <b>${ITEMS[a].length}</b></button><button data-act="locks" aria-pressed="${V.locks}">Locks ${V.locks?'on':'off'}</button></div>`
  +`<div class="stage"><div class="bar">${areaBar()}<button class="btn" data-act="full">Close</button></div>
<button class="strip" aria-label="Whole area. Tap to move the map"><svg viewBox="-10 -10 ${M.w+20} ${M.h+20}" aria-hidden="true"><use href="#rooms" opacity=".8"/>${l.map(x=>`<circle cx="${x.x}" cy="${x.y}" r="${M.w>1400?15:9}" fill="${S.got[x.id]?'#d5eaea':KIND[x.t][1]}" stroke="#04121a" stroke-width="2.5"/>`).join('')}<rect fill="#fff" fill-opacity=".1" stroke="#ff4a3d" stroke-width="${M.w>1400?9:5}"/></svg></button>
<div class="mp"><svg class="rooms" role="img" aria-label="Rooms of ${nameOf(a)}"><g id="rooms">${shapes(a)}</g>${M.exits.filter(e=>e[3]).map(e=>tele(e[0],e[1],e[3])).join('')}</svg><div class="pins">${locks}${pins}${goals}${exits}</div><div class="tools"><button data-act="zoom" data-v="1" aria-label="Zoom in">${PLUS}</button><button data-act="zoom" data-v="0" aria-label="Zoom out">${MINUS}</button><button data-act="full" aria-label="${f?'Leave full screen':'Full screen map'}">${f?SHRINK:WHOLE}</button></div></div>
<div class="key">${[['#c9a233','Station'],['#8468c4','Way out'],['#2f7a55','EMMI zone'],['#a83424','Hot'],['#3a4fd0','Freezing'],['#2a9aa0','Water']].map(([c,t])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('')}<span><i class="d"></i>Teleportal</span></div>
${itemCard()}</div>
<p class="mu">Filled means you can reach or pass it now. Outlined means later.${way.length?' Red corners mark where the story goes next.':''}</p>`;
}
function list(){
  const a=S.area,l=ITEMS[a],T=[['Get now',l.filter(x=>!S.got[x.id]&&now(x))],['Later',l.filter(x=>!S.got[x.id]&&!now(x))],['Found',l.filter(x=>S.got[x.id])]];
  const rows=l.filter(x=>V.keep.has(x.id)||T[V.tab][1].includes(x));
  return itemTop('list')+notHere()+`<div class="tabs" role="group" aria-label="Show">${T.map(([t,m],i)=>`<button data-act="tab" data-v="${i}" aria-pressed="${V.tab===i}">${t} <b>${m.length}</b></button>`).join('')}</div>`
  +(rows.length?`<div class="g6">${rows.map(x=>{const on=!!S.got[x.id],c=KIND[x.t][1];return`<div class="wrap"><button class="tick" role="checkbox" aria-checked="${on}" data-act="got" data-id="${x.id}" data-keep="1" style="${skin(c,now(x),on)}"><i>${x.no}</i><span><b>${esc(mask(x.where))}</b><em>${kind(x)}</em>${shy(x)?'Steps show once you own what it needs.':esc(mask(x.how))}<small>${needs(x)}</small></span>${BOX(on)}</button><button class="onmap" data-act="show" data-id="${x.id}" aria-label="Show item ${x.no} on the map">${svg(TAB.Map,22)}Map</button></div>`}).join('')}</div>`
  :`<p class="card">${['Nothing here you can get right now.','Nothing left for later.','Tick an item and it moves here.'][V.tab]}</p>`);
}

// ---- 5 fights
const fightTabs=r=>`<div class="seg"><a href="#fights" ${r==='fights'?'aria-current="page"':''}>EMMI</a><a href="#bosses" ${r==='bosses'?'aria-current="page"':''}>Bosses</a></div>`;
function fights(){
  const m=LIGHTS[V.light],[x,a,b]=m.cone,e=EMMIS.filter(x=>S.spoil||S.fin||x.leg<=leg());
  return fightTabs('fights')+top('Being hunted','What color is its light?')
  +`<div class="lights" role="group" aria-label="Light color">${LIGHTS.map((t,i)=>`<button data-act="light" data-v="${i}" aria-pressed="${i===V.light}" style="--c:${t.c}">${t.t}</button>`).join('')}</div>`
  +`<div class="scene"><svg viewBox="0 0 350 180" role="img" aria-label="${m.alt}"><path d="M0 154H350V180H0zM0 0H350V20H0z" fill="#24495a"/><path d="M0 154H350M0 20H350" stroke="#6d97a2" stroke-width="2"/><path d="M78 86L${x} ${a}V${b}z" fill="${m.c}" fill-opacity=".36" stroke="${m.c}" stroke-width="2"/><circle cx="48" cy="86" r="30" fill="#0d2f3d" stroke="#b9d3d7" stroke-width="3"/><circle cx="48" cy="86" r="17" fill="none" stroke="${m.c}" stroke-width="3"/><circle cx="48" cy="86" r="8" fill="${m.c}"/><path d="M${m.you} 122l13 13l-13 13l-13 -13z" fill="#fff" fill-opacity="${m.fill}" stroke="#fff" stroke-width="2.5"/><text x="${m.you}" y="112" text-anchor="middle" font-family="Oxanium,sans-serif" font-weight="600" font-size="16" fill="#fff" stroke="#020a10" stroke-width="4" paint-order="stroke">You</text></svg></div>`
  +`<section class="g" aria-live="polite"><h2 style="font-size:26px">${m.h}</h2><ul class="do">${m.do.map(t=>`<li>${t}</li>`).join('')}</ul></section>`
  +`<section class="card"><h2>Taking one down</h2><ol class="do">${TAKEDOWN.map(t=>`<li>${t}</li>`).join('')}</ol></section>`
  +(e.length?`<section class="g"><h2>What each one does</h2><div class="pairs">${e.map(t=>`<div><b><span style="color:${t.c}">${t.n}</span><br><span class="mu">${t.a}</span></b><span>${t.does}</span></div>`).join('')}</div></section>`:'')
  +(e.length<EMMIS.length?`<p class="mu">${e.length?'The others appear':'Each one appears here'} when you're about to meet it.</p>`:'');
}
function bosses(){
  const l=BOSSES.filter(fight),n=BOSSES.length-l.length;
  return fightTabs('bosses')+top('Bosses','Moves, openings and what to bring.')
  +(l.length?`<div class="g6">${[...l].reverse().map(b=>row('boss-'+b.id,b.n,b.a+(S.beat[b.id]?', beaten':''))).join('')}</div>`:'')
  +(n?`<p class="card">${l.length?many(n,'more fight')+' to come.':'No fights shown yet.'} A name appears once you ask Next to show you where.</p>`:'')
  +`<section class="g"><h2>Good habits</h2><div class="pairs">${TIPS.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>`;
}
function boss(id){
  const b=BOSSES.find(x=>x.id===id);if(!b||!fight(b))return bosses();
  const k=Math.min(V.part[id]||0,b.parts.length-1),[,aim,rows]=b.parts[k],w=!!S.beat[id];
  return top(b.n,`${b.a}. Bring: ${b.bring}`,AREA[b.a].c,['bosses','Bosses'])
  +(b.parts.length>1?`<div class="seg">${b.parts.map((p,i)=>`<button data-act="part" data-id="${id}" data-v="${i}" aria-pressed="${i===k}">${p[0]}</button>`).join('')}</div>`:'')
  +`<section class="card red aim"><span>Aim here</span><b>${aim}</b></section><section class="g" aria-live="polite"><h2>What it does</h2><div class="pairs">${rows.map(([x,y])=>`<div><b>${x}</b><span>${y}</span></div>`).join('')}</div></section>`
  +`<section class="card"><h3>Lost a few times?</h3><p>Dodge first, shoot second. Save your missiles for the openings, and shoot what it throws when you run low.</p></section>`
  +btn(w?'Not beaten yet':'I won','won',w?'':'pri',`data-id="${id}"`);
}

// ---- what's in my way, extras, options
function way(){
  const l=leg(),max=S.spoil||S.fin||V.allobs?OBSTACLES.length:Math.min(OBSTACLES.length,l+7),n=OBSTACLES.length-max;
  return top("What's in my way?",'Tap the thing you see. The tag says if you can pass it yet.','',['next','Next'])
  +`<div class="obs">${OBSTACLES.slice(0,max).map((o,i)=>{const ok=has(o.need),op=!!V.open[i];return`<button class="${ok?'ok':''}" data-act="obs" data-v="${i}" aria-expanded="${op}"><span>${look(o.look)}<em>${ok?'Open':'Not yet'}</em></span><b>${o.t}</b><small>${op||S.spoil?o.need:ok?'You have this':'Tap to name it'}</small></button>`}).join('')}</div>`
  +(n?btn(`Show ${n} more from later on`,'allobs'):'')
  +`<section class="g"><h2>You can always pass these</h2><div class="pairs">${ALWAYS.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>`;
}
function extras(){
  const l=leg(),s=SKIPS.filter(x=>S.spoil||S.fin||x.leg<=l),n=SKIPS.length-s.length,e=Object.keys(S.art).length;
  return top('Skips and rewards','For a second run, or a brave first one.','',['next','Next'])
  +`<section class="card"><h2>How to Shinespark</h2>${has('Speed Booster')||S.spoil||S.fin?`<ol class="do">${SPARK.map(t=>`<li>${t}</li>`).join('')}</ol>`:'<p>Shows up here once you have the upgrade for it.</p>'}</section>`
  +`<section class="g"><h2>Skips worth learning</h2>${s.length?`<div class="pairs">${s.map(x=>`<div><b>${x.t}</b><span>${x.d}${x.link?` <a href="${x.link}" target="_blank" rel="noopener">Exact inputs at Game8</a>`:''}</span></div>`).join('')}</div>`:''}${n?`<p class="mu">${n} hidden for now. They name later upgrades.</p>`:''}</section>`
  +`<section class="g"><h2>Ending art</h2><p>Tap what you've earned. Items don't count, only time and difficulty.</p><div class="ends"><span></span><b class="h">Normal</b><b class="h">Hard</b>${ENDINGS.map(([t,a,x,b,y])=>`<b>${t}</b>${[[a,x],[b,y]].map(([k,v])=>`<button role="checkbox" aria-checked="${!!S.art[k]}" data-act="art" data-id="${k}">${v}</button>`).join('')}`).join('')}</div><p class="card">${e>5?'All six. The bonus picture is yours.':`Bonus picture: earn all six on one save file. ${e} of 6 so far.`}</p></section>`
  +`<section class="g"><h2>Chozo Archives</h2><p>Find every item in an area to unlock its picture. The last one comes when you have all the others.</p><p class="mu">${many(PLACES.filter(a=>!left(a).length).length,'area')} complete out of 8.</p></section>`;
}
const say=t=>{V.msg=t;draw();$('#msg')?.scrollIntoView({block:'center'})};
const backupText=()=>JSON.stringify({app:'dread-guide',v:1,saved:new Date().toLocaleDateString('en-CA'),progress:S});
function options(){
  return top('Options','','',['next','Next'])+`<button class="sw" role="switch" aria-checked="${S.spoil}" data-act="spoil"><span><b>Show spoilers</b><span class="mu">Names, bosses and areas before you reach them.</span></span><i></i></button>`
  +`<section class="g"><h2>Already playing?</h2><p>Open Suit and tick every upgrade you own. The rest of the guide catches up by itself. Then tick the items you've found under Items.</p><a class="btn" href="#suit">Go to Suit</a></section>`
  +`<section class="g"><h2>Back up</h2><p>Save what you've ticked, or bring it in from another device. Clearing your browser data would erase it.</p>${APP?`<div class="two">${btn('Back up','backup')}<label class="btn"><input type="file" id="file" accept="application/json,.json,.txt">Restore</label></div>`:''}${btn('Copy as text','copy')}<label for="paste">Or paste copied text</label><textarea class="field" id="paste" rows="3" autocomplete="off" spellcheck="false"></textarea>${btn('Read it','paste')}`
  +(V.msg?`<p class="note" id="msg" role="status">${esc(V.msg)}</p>`:'')+(V.pending?`<div class="two">${btn("Replace what's here",'restore','pri')}${btn('Cancel','cancel')}</div>`:'')+`</section>`
  +`<section class="g"><h2>Start over</h2><p>Goes back to a new game and clears every tick.</p>${btn(V.wipe?'Tap again to clear':'Clear everything','wipe')}</section>`
  +`<footer><details><summary>Sources</summary><ul>${SOURCES.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></details><p>Checked December 30, 2026. Room shapes are simplified, and locks are drawn near their item. Three item spots are a best guess, and their cards say so.</p><p>Unofficial fan guide. Metroid belongs to Nintendo. Everything you enter stays on this device.</p></footer>`;
}
// A backup is checked field by field, so a damaged or edited file can't break the guide.
function clean(p){
  const o=fresh(),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
  for(const n of NAMES)if(p.own?.[n])o.own[n]=1;
  for(const id in IT)if(p.got?.[id])o.got[id]=1;
  for(const a of AREAS)if(p.been?.[a.n])o.been[a.n]=1;
  for(const b of BOSSES)if(p.beat?.[b.id])o.beat[b.id]=1;
  for(const r of ENDINGS)for(const k of[r[1],r[3]])if(p.art?.[k])o.art[k]=1;
  if(int(p.hint,0,2))o.hint=p.hint;if(int(p.step,0,20))o.step=p.step;
  o.spoil=p.spoil===true;o.fin=p.fin===true;if(PLACES.includes(p.area))o.area=p.area;
  return o;
}
Object.assign(S,clean(S));
function read(text){
  V.pending=null;
  try{const o=JSON.parse(text);if(o.app!=='dread-guide'||!o.progress)throw 0;
    const p=V.pending=clean(o.progress);say(`Found a backup${/^\d{4}-\d\d-\d\d$/.test(o.saved)?' from '+o.saved:''}: ${many(Object.keys(p.own).length,'upgrade')} and ${many(Object.keys(p.got).length,'item')}.`);
  }catch(e){say("That isn't a backup from this guide.")}
}

// ---- pages
const ROUTES={next,map,suit,items,list,fights,bosses,way,extras,options};
const HOME={next:'next',way:'next',extras:'next',options:'next',map:'map',suit:'suit',items:'items',list:'items',fights:'fights',bosses:'fights'};
const route=()=>{const h=location.hash.slice(1);return Object.hasOwn(ROUTES,h)||h.startsWith('boss-')?h:'next'};
let last='',ctl=null;
function draw(){
  R=reachedSet();
  const r=route(),el=document.activeElement,key=el&&view.contains(el)?JSON.stringify(el.dataset):'',moved=r!==last,open=[...view.querySelectorAll('details')].map(d=>d.open),paste=$('#paste')?.value;
  if(moved&&last){V.msg='';V.pending=null;V.wipe=false;V.keep.clear();if(last==='next')V.just='';if(r!=='items')V.full=false}
  document.body.classList.toggle('full',r==='items'&&V.full);
  view.innerHTML=r.startsWith('boss-')?boss(r.slice(5)):ROUTES[r]();
  $('nav div').innerHTML=Object.keys(TAB).map(n=>{const h=n.toLowerCase();return`<a href="#${h}" ${(HOME[r]||'fights')===h?'aria-current="page"':''}>${svg(TAB[n])}${n}</a>`}).join('');
  if(r==='items'){
    const a=S.area;if(!V.cam[a]){const w=S.hint>0&&!S.fin&&ROUTE[leg()].way.find(w=>w[0]===a),x=pick();V.cam[a]=w?{x:w[1],y:w[2]}:x?{x:x.x,y:x.y}:{x:MAPS[a].w/2,y:MAPS[a].h/2}}
    ctl=mountMap($('.mp'),a,V.cam[a],id=>{if(id.startsWith('lock-'))V.lock=+id.slice(5);else{V.sel=id;V.lock=-1}draw();view.querySelector(`[data-pin="${id}"]`)?.focus({preventScroll:true})});
  }
  if(moved){last=r;scrollTo(0,0)}
  else{
    if(paste&&$('#paste'))$('#paste').value=paste;
    view.querySelectorAll('details').forEach((d,i)=>{if(open[i])d.open=true});
    if(key&&key!=='{}')[...view.querySelectorAll('[data-act],[data-pin]')].find(e=>JSON.stringify(e.dataset)===key)?.focus({preventScroll:true});
  }
}
const go=h=>{if(route()===h)draw();else location.hash=h};
const up=()=>{save();draw();scrollTo(0,0);view.querySelector('h1')?.focus({preventScroll:true})};
const center=(a,x,y)=>{V.cam[a]={...V.cam[a],x,y}};
const setArea=a=>{S.area=a;V.sel='';V.lock=-1;V.keep.clear();if(!ready(a).length&&!V.tab)V.tab=1;else if(ready(a).length&&V.tab===1)V.tab=0};
const ACT={
  tip(){try{localStorage.setItem(TIP,'1')}catch(e){}},
  hint(){S.hint=(S.hint+1)%3;if(!S.hint)S.step=0},
  step(d){S.step=+d.v},
  found(){const u=ROUTE[leg()];if(u.end)return;S.own[u.n]=1;S.hint=0;S.step=0;V.just=u.n;up();return 1},
  back(){const l=leg();if(l)delete S.own[NAMES[l-1]];S.hint=0;S.step=0;V.just=''},
  finish(){S.fin=true;V.just='';S.hint=0;up();return 1},
  unfinish(){S.fin=false;up();return 1},
  goto(d){const a=d.a;setArea(a);const w=S.hint>0&&!S.fin&&ROUTE[leg()].way.find(w=>w[0]===a);if(w)center(a,w[1],w[2]);V.lock=-1;save();go('items');return 1},
  list(d){setArea(d.a);V.tab=S.fin?(left(d.a).length?ready(d.a).length?0:1:2):0;save();go('list');return 1},
  zdr(d){V.zdr=d.a;if(ITEMS[d.a])S.area=d.a},
  been(d){S.been[d.a]=1},unbeen(d){delete S.been[d.a]},
  own(d){if(has(d.n))delete S.own[d.n];else S.own[d.n]=1;S.hint=0;S.step=0;V.just=''},
  peek(){V.peek=!V.peek},
  area(d){setArea(d.a)},
  mode(d){V.mode=+d.v;V.lock=-1},locks(){V.locks=!V.locks;V.lock=-1},
  full(){V.full=!V.full},
  zoom(d){ctl.zoom(+d.v?1.5:1/1.5);return 1},
  step2(d){const l=shown();if(!l.length)return;const i=l.indexOf(pick()),x=l[(i+ +d.v+l.length)%l.length];V.sel=x.id;V.lock=-1;center(S.area,x.x,x.y)},
  lockitem(d){const x=IT[d.id];V.sel=x.id;V.lock=-1;center(x.a,x.x,x.y)},
  got(d){if(d.keep)V.keep.add(d.id);else V.sel=d.id;if(S.got[d.id])delete S.got[d.id];else{S.got[d.id]=1;S.been[IT[d.id].a]=1}},
  show(d){const x=IT[d.id];V.sel=x.id;V.lock=-1;V.mode=1;center(x.a,x.x,x.y);go('items');return 1},
  tab(d){V.tab=+d.v;V.keep.clear()},
  light(d){V.light=+d.v},part(d){V.part[d.id]=+d.v},
  won(d){if(S.beat[d.id])delete S.beat[d.id];else S.beat[d.id]=1},
  obs(d){V.open[d.v]=!V.open[d.v]},allobs(){V.allobs=true},
  art(d){if(S.art[d.id])delete S.art[d.id];else S.art[d.id]=1},
  spoil(){S.spoil=!S.spoil},
  async backup(){
    const name='metroid-dread-guide-backup.json',f=new File([backupText()],name,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}say('Backup saved.')}
    catch(e){say('No file was saved. Try again, or use Copy as text.')}
  },
  async copy(){try{await navigator.clipboard.writeText(backupText());say('Copied. Paste it somewhere safe, or into the guide on another device.')}catch(e){say('Copying was blocked in this view.')}},
  paste(){read($('#paste').value);return 1},
  cancel(){V.pending=null;V.msg=''},
  restore(){for(const k in S)delete S[k];Object.assign(S,V.pending);V.pending=null;V.cam={};save();say('Restored.');return 1},
  wipe(){if(!V.wipe){V.wipe=true;return}V.wipe=false;Object.assign(S,fresh());V.cam={};V.sel='';save();say('Cleared. You are back at a new game.');return 1}};
view.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  if(b.tagName==='A')e.preventDefault();
  if(b.dataset.act!=='wipe')V.wipe=false;
  const r=ACT[b.dataset.act](b.dataset);
  if(r instanceof Promise||r===1){save();return}
  save();draw();
});
view.addEventListener('change',async e=>{const t=e.target;if(t.id==='file'&&t.files[0])read(await t.files[0].text())});
addEventListener('hashchange',draw);
addEventListener('keydown',e=>{if(e.key==='Escape'&&V.full){V.full=false;draw()}});
// Keep two open tabs in step.
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue)try{const n=clean(JSON.parse(e.newValue));for(const k in S)delete S[k];Object.assign(S,n);draw()}catch(x){}});
draw();
}
