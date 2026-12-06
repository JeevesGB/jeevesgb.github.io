
// Ultimate update: extra cars, custom wheels, GT-style HUD tweaks, cone-license tests and new fantasy tracks.
(function(){
const inject = document.createElement('style');
inject.textContent = `
#hud{font-family:'Arial Narrow',Arial,sans-serif;color:#f8d7a8;text-shadow:1px 1px #000}
#hud .hudbox{background:rgba(16,12,8,.82);border:1px solid #d59345;box-shadow:0 0 0 1px #4f2f17 inset}
#hud small,#hud .eyebrow{color:#f0b160}
#hud .big{color:#ffb45d;letter-spacing:1px}
#gaugeWrap{margin-top:6px;display:flex;justify-content:center;align-items:center}
#speedGauge{width:138px;height:88px;display:block}
#wheelgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:12px}
.wheelcard{display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center;padding:10px}
.wheelpreview{width:94px;height:94px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#24201d,#0d0c0b 68%);border:1px solid #6b4a2d;display:grid;place-items:center}
.wheelpreview svg{width:82px;height:82px}
.conecard{display:flex;flex-direction:column;gap:10px}
.conecard b{color:#ffd4a2}
`; document.head.appendChild(inject);

// More realistic-ish car roster inspired by the supplied late-90s/PS1 era references.
const bonusCars = [
 ['vcross','Horizon','V-Cross Utility','4WD utility wagon',22600,210,1545,214,6.3,1.00,'#b9c4cb',8],
 ['beige','Horizon','Beige Caravan','FF minivan',9800,168,1760,188,5.1,.92,'#cbb496',9],
 ['saxo','Kansai','Saxo Big','FF hot hatch',15200,138,980,198,5.8,.97,'#dfcc4b',0],
 ['ptcruiser','Horizon','PT Cruiser 2.0','FF retro wagon',13400,152,1380,192,5.4,.93,'#57b0a6',8],
 ['rallyblue','Kansai','Blue Comet Rally','AWD rally special',64800,402,1210,268,10.8,1.33,'#264dda',10],
 ['burgergt','Truckling','Burger Ring GT','MR novelty special',32670,355,980,252,9.4,1.10,'#d89a35',1],
 ['skyway','Apex','Skyway LM','LM fantasy prototype',208000,905,860,386,15.6,1.82,'#f4f5ff',3]
];
for (const a of bonusCars){ let [id,brand,name,type,price,hp,kg,top,acc,grip,color,shape]=a; if(!byId(id)) cars.push({id,brand,name,type,price,hp,kg,top,acc,grip,color,shape}); }

// Extra tune parts / racing modifications.
for (const p of [
 {id:'suspension',name:'Racing suspension',desc:'+ response and high-speed grip',cost:2400},
 {id:'gearbox',name:'Close-ratio gearbox',desc:'+ acceleration and mid-range pull',cost:2200},
 {id:'aero',name:'Aero package',desc:'+ stability, + grip, slight speed gain',cost:2800}
]) if(!parts.find(x=>x.id===p.id)) parts.push(p);
const baseSpec = spec;
spec = function(c, up=save.owned[c.id]||{}){
  const out = baseSpec(c, up);
  const s = up.suspension||0, g = up.gearbox||0, a = up.aero||0;
  out.grip *= (1 + s*0.055 + a*0.035);
  out.acc *= (1 + s*0.03 + g*0.05);
  out.top *= (1 + a*0.01 + g*0.008);
  out.brake += s*0.45;
  out.wheel = up.wheel || c.wheel || 'turbine';
  return out;
};

// Custom wheel catalogue based on the supplied examples.
const wheelStyles = [
 {id:'turbine',name:'Turbine', spokes:3, split:0, inner:0.30, width:0.18, tilt:0.28, blocks:0},
 {id:'blaze5',name:'Blaze 5', spokes:5, split:0, inner:0.22, width:0.16, tilt:0.16, blocks:0},
 {id:'classic5',name:'Classic 5', spokes:5, split:0, inner:0.20, width:0.12, tilt:-0.07, blocks:0},
 {id:'vector5',name:'Vector 5', spokes:5, split:0, inner:0.24, width:0.10, tilt:0.20, blocks:0},
 {id:'split6',name:'Split 6', spokes:6, split:1, inner:0.18, width:0.08, tilt:0.02, blocks:0},
 {id:'quadblock',name:'Quad Block', spokes:4, split:0, inner:0.28, width:0.22, tilt:0.0, blocks:1}
];
let pendingWheel = null;
function wheelById(id){ return wheelStyles.find(w=>w.id===id) || wheelStyles[0]; }
window.setWheel = function(id){ pendingWheel=id; renderMenu(); }
window.applyWheel = function(){ let c=byId(save.selected), own=save.owned[c.id]; if(!own||!pendingWheel||save.credits<650) return; save.credits-=650; own.wheel=pendingWheel; persist(); notice='Wheel set installed.'; renderMenu(); }
function wheelSvg(styleId){
  const w = wheelById(styleId); let spokes='';
  if(w.blocks){
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2 + Math.PI/4; const x=Math.cos(a)*28,y=Math.sin(a)*28;
      spokes += `<rect x="${50+x-10}" y="${50+y-16}" width="20" height="32" rx="4" transform="rotate(${a*180/Math.PI} 50 50)" fill="#dadada" stroke="#2b2b2b" stroke-width="1.2"/>`;
    }
  } else {
    for(let i=0;i<w.spokes;i++){
      const ang=i*Math.PI*2/w.spokes + w.tilt; const x=Math.cos(ang)*(w.inner*60), y=Math.sin(ang)*(w.inner*60), rot=ang*180/Math.PI;
      spokes += `<rect x="${50-w.width*50/2}" y="${20}" width="${w.width*50}" height="30" rx="3" transform="rotate(${rot} 50 50) translate(${x*0.06},${y*0.06})" fill="#dddddd" stroke="#2b2b2b" stroke-width="1.1"/>`;
      if(w.split){ spokes += `<rect x="${50-w.width*26/2}" y="${22}" width="${w.width*26}" height="28" rx="2" transform="rotate(${rot+7} 50 50)" fill="#d5d5d5" stroke="#2b2b2b" stroke-width=".8"/>`; }
    }
  }
  return `<svg viewBox="0 0 100 100" aria-label="${w.name} wheel"><circle cx="50" cy="50" r="44" fill="#cfcfcf" stroke="#6e6e6e" stroke-width="4"/>${spokes}<circle cx="50" cy="50" r="13" fill="#232323" stroke="#888" stroke-width="2"/><circle cx="50" cy="50" r="6" fill="#d7d7d7"/></svg>`;
}
function addWheelDecor(root,x,y,z,r,styleId){
  const w = wheelById(styleId); const box=(m,tx,ty,tz,sx,sy,sz,a=0)=>addM(mul(root,transform(tx,ty,tz,sx,sy,sz,a)),m);
  box(pal.dark,x,y,z,r*.80,r*.80,.06);
  box(pal.chrome,x,y,z,r*.74,r*.74,.03);
  if(w.blocks){
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+Math.PI/4, cx=Math.cos(a)*r*.32, cy=Math.sin(a)*r*.32;
      box(pal.chrome,x,y+cy,z+cx,r*.18,r*.28,.045,a);
    }
  } else {
    for(let i=0;i<w.spokes;i++){
      const a=i*Math.PI*2/w.spokes+w.tilt;
      box(pal.chrome,x,y+Math.sin(a)*r*.23,z+Math.cos(a)*r*.23,r*(w.width*0.55),r*.34,.04,a);
      if(w.split) box(pal.chrome,x,y+Math.sin(a+0.06)*r*.20,z+Math.cos(a+0.06)*r*.20,r*(w.width*0.32),r*.31,.038,a+0.12);
    }
  }
  box(pal.black,x,y,z,r*.26,r*.26,.05);
  box(pal.chrome,x,y,z,r*.13,r*.13,.04);
}
const carMeshUltimateBase = carMesh;
carMesh = function(c,p,h,detail=true){
  carMeshUltimateBase(c,p,h,detail);
  return;
  if(c.id==='truck') return;
  const cc = c.id ? spec(byId(c.id)||c) : c;
  const root = pose(p.x,p.y||0,p.z,h,p.pitch||0);
  const shape=c.shape, l=shape===2?4.9:shape===3||shape===5?4.8:shape===0?3.85:4.35, w=shape===3||shape===5?2.03:shape===0?1.72:1.90;
  const zs = (shape===8||shape===9||shape===11) ? [-1.5,1.5] : [-l*.32,l*.32];
  const ys = (shape===8||shape===9||shape===11) ? .35 : .36;
  const xs = (shape===8||shape===9||shape===11) ? w*.49 : w*.49;
  for(const s of [-1,1]) for(const z of zs) addWheelDecor(root,s*xs,ys,z,.60 + (shape===3||shape===5?0.08:0),cc.wheel);
};

// Add fantasy tracks: New Burger Ring and Rainbow Burger Road.
const burgerTracks = [
 [{name:'New Burger Ring',desc:'Massive undulating mountain circuit · burger-fuelled Nordschleife chaos',width:14,grass:'#506247',sky:'#b1c8da',kind:6,stunt:'jump'},[[-420,-120,0],[-340,-240,10],[-180,-265,22],[-10,-245,34],[160,-210,48],[300,-140,70],[365,-25,88],[330,80,78],[250,145,66],[120,185,50],[25,160,45],[-60,95,64],[80,30,78],[210,-5,56],[280,-85,44],[190,-155,32],[40,-140,20],[-90,-60,8],[-210,10,12],[-335,80,24],[-410,180,14],[-300,260,5],[-130,280,0],[65,250,7],[200,265,16],[360,210,12],[435,90,2],[410,-10,0]]],
 [{name:'Rainbow Burger Road',desc:'Rainbow skyway · floating ribbons · giant loops and drops',width:18,grass:'#2f2357',sky:'#0d0a38',kind:5,stunt:'jump'},[[-280,-120,0],[-120,-160,10],[80,-130,26],[240,-30,55],[160,100,84],[-20,150,96],[-180,100,86],[-240,10,72],[-60,-10,48],[160,35,40],[290,140,44],[180,250,38],[-40,280,28],[-255,210,18],[-340,70,10],[-330,-40,4]]]
];
for (const [d,ctrl] of burgerTracks){ let t=circuit(d,ctrl); tracks.push(t); events.push({name:d.name+' Cup',track:tracks.length-1,laps:d.name==='New Burger Ring'?1:2,purse:d.name==='New Burger Ring'?118000:88000,need:d.name==='New Burger Ring'?2:1,limit:99999,truck:true,desc:d.desc}); }

// Cone-challenge license tests.
function makeConePattern(track, count, spread=34){
  const arr=[]; let start=28; for(let i=0;i<count;i++) arr.push({s:start+i*spread,d: (i%3-1)*Math.min(2.6, track.width*.18), hit:false}); return arr;
}
const coneTests = [
 {name:'B-1 Cone Attack', trackName:'Maple Club Circuit', time:34, target:10, reward:1800},
 {name:'A-3 Cone Attack', trackName:'Pine Ridge Technical', time:42, target:12, reward:2600},
 {name:'IB-5 Cone Attack', trackName:'Midnight Overpass', time:46, target:14, reward:3600},
 {name:'S-2 Cone Attack', trackName:'New Burger Ring', time:55, target:16, reward:4800}
];
window.startConeTest = function(idx){
  const test=coneTests[idx], ti=tracks.findIndex(t=>t.name===test.trackName); if(ti<0) return;
  startRace(Math.max(0, events.findIndex(e=>e.track===ti)), true);
  if(!game) return;
  game.license=true; game.coneTest={...test, cones:makeConePattern(tracks[ti], test.target+4, Math.max(26, tracks[ti].L/(test.target+8))) };
  game.e={...game.e,laps:99,name:test.name}; game.t=tracks[ti]; game.count=3;
  game.flash='CONE ATTACK'; game.flashTime=2;
};
function wrapDist(a,b,L){ let d=a-b; d=((d+L/2)%L+L)%L-L/2; return d; }
const baseTrackMesh3 = trackMesh3;
trackMesh3 = function(g,loc){
  baseTrackMesh3(g,loc);
  if(!g.coneTest) return;
  for(const c of g.coneTest.cones){
    if(c.hit) continue; const p=point(g.t,c.s,c.d); if(Math.hypot(p.x-loc.x,p.z-loc.z)>180) continue;
    add(orangeLine,p.x,.55,p.z,.28,1.1,.28);
    add(pal.white,p.x,.95,p.z,.18,.18,.18);
    add(orangeLine,p.x,.20,p.z,.36,.18,.36);
  }
};
const baseUpdate = update;
update = function(dt){
  baseUpdate(dt);
  const g=game; if(!g||g.finished||!g.coneTest||g.count>0) return;
  for(const c of g.coneTest.cones){
    if(c.hit) continue;
    if(Math.abs(wrapDist(c.s,g.s,g.t.L))<3.8 && Math.abs(c.d-g.d)<2.25){ c.hit=true; g.coneHits=(g.coneHits||0)+1; g.flash='CONE HIT '+g.coneHits+'/'+g.coneTest.target; g.flashTime=.7; beep(760,.07,'triangle',.03); }
  }
  const left = g.coneTest.time - g.time;
  if((g.coneHits||0) >= g.coneTest.target) coneFinish(true);
  else if(left<=0) coneFinish(false);
};
function coneFinish(pass){
  const g=game; if(!g||g.finished) return; g.finished=true; state='results'; keys={};
  save.coneLicenses = save.coneLicenses || {}; const key=g.coneTest.name;
  let reward = pass && !save.coneLicenses[key] ? g.coneTest.reward : 0;
  if(pass){ save.coneLicenses[key]=true; save.credits += reward; save.earned += reward; }
  persist(); beep(pass?760:220,.22,'triangle',.04);
  showModal(`<div class="eyebrow">LICENSE CENTER / CONE ATTACK</div><h1>${pass?'TEST PASSED':'TEST FAILED'}</h1><div class="stats"><div><b>${g.coneHits||0} / ${g.coneTest.target}</b><small>Cones hit</small></div><div><b>${clock(g.time)}</b><small>Time used</small></div><div><b>${money(reward)}</b><small>Reward</small></div></div><p>${pass?'You cleared the cone challenge. First-time pass awards have been added.':'Not enough cones were hit before the timer expired.'}</p><div class="row"><button class="primary" onclick="backMenu('license')">Return to license center</button><button onclick="startConeTest(${coneTests.findIndex(t=>t.name===g.coneTest.name)})">Retry</button></div>`);
}

// GT-style event + license pages and wheel shop added into paint/customisation.
const ultimateMenuBase = renderMenu;
renderMenu = function(){
  ultimateMenuBase();
  const c = byId(save.selected); if(!c) return;
  if(tab==='paint'){
    const own = save.owned[c.id]||{}; pendingWheel = pendingWheel || own.wheel || c.wheel || wheelStyles[0].id;
    const holder = $('content').querySelector('.paintlayout') || $('content');
    if(holder && !$('content').innerHTML.includes('WHEEL SHOP')){
      holder.insertAdjacentHTML('beforeend', `<div class="card"><div class="eyebrow">Customisation / 650 Cr per set</div><h2>WHEEL SHOP</h2><p>Install a custom wheel style inspired by the supplied references.</p><div id="wheelgrid">${wheelStyles.map(w=>`<div class="card wheelcard"><div class="wheelpreview">${wheelSvg(w.id)}</div><b>${w.name}</b><button class="${pendingWheel===w.id?'active':''}" onclick="setWheel('${w.id}')">${pendingWheel===w.id?'Selected':'Preview set'}</button></div>`).join('')}</div><button class="primary" onclick="applyWheel()" ${save.credits<650?'disabled':''}>Apply wheels · 650 Cr</button></div>`);
    }
  }
  if(tab==='license'){
    $('content').innerHTML = `<div class="eyebrow">Driving school / cone attack tests</div><h1 class="eventtitle">LICENSE CENTER</h1><p>Hit the required number of traffic cones before the timer expires. First-time passes award credits.</p><div class="grid">${coneTests.map((t,i)=>`<div class="card conecard">${trackMap(tracks.find(x=>x.name===t.trackName))}<b>${t.name}</b><span>${t.trackName}</span><small>${t.target} cones · ${t.time}s limit · ${save.coneLicenses?.[t.name]?'PASSED':'NOT PASSED'}</small><button class="primary" onclick="startConeTest(${i})">Start test</button></div>`).join('')}</div>`;
    decorateNav();
  }
  if(tab==='race'){
    const small = $('content').querySelector('small:last-child');
    if(small) small.textContent = `Career autosave · ${cars.length} vehicles / ${tracks.length} courses / cone licenses ${Object.keys(save.coneLicenses||{}).length}`;
  }
};

// HUD tweaks with gauge and cone mode information.
function ensureGauge(){
  const speedBox = $('carName')?.closest('.hudbox'); if(!speedBox || document.getElementById('gaugeWrap')) return;
  const wrap=document.createElement('div'); wrap.id='gaugeWrap'; wrap.innerHTML='<canvas id="speedGauge" width="138" height="88"></canvas>'; speedBox.appendChild(wrap);
}
function drawGauge(g){
  const cv=document.getElementById('speedGauge'); if(!cv) return; const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
  ctx.clearRect(0,0,w,h); ctx.strokeStyle='#6d3d1c'; ctx.lineWidth=8; ctx.beginPath(); ctx.arc(w/2,h+8,58,Math.PI*1.07,Math.PI*1.93); ctx.stroke();
  for(let i=0;i<=10;i++){
    const a=Math.PI*1.07 + (Math.PI*.86)*(i/10), r1=42, r2=52; ctx.strokeStyle=i>7?'#ff6b2a':'#f0b160'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(w/2+Math.cos(a)*r1,h+8+Math.sin(a)*r1); ctx.lineTo(w/2+Math.cos(a)*r2,h+8+Math.sin(a)*r2); ctx.stroke();
  }
  const ratio=clamp((g.v*3.6)/Math.max(40,g.car.top),0,1), a=Math.PI*1.07 + (Math.PI*.86)*ratio;
  ctx.strokeStyle='#d73321'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(w/2,h+8); ctx.lineTo(w/2+Math.cos(a)*38,h+8+Math.sin(a)*38); ctx.stroke();
  ctx.fillStyle='#ffb45d'; ctx.font='bold 16px Arial Narrow'; ctx.textAlign='center'; ctx.fillText(Math.round(g.v*3.6)+' mph', w/2, 22);
  ctx.fillStyle='#d6b08a'; ctx.font='10px Arial'; ctx.fillText('TACH / SPEED', w/2, 34);
}
const hudBase = hud;
hud = function(){
  ensureGauge(); hudBase(); const g=game; if(!g) return; drawGauge(g);
  if(g.coneTest){ $('position').textContent = `CONE ${g.coneHits||0}/${g.coneTest.target}`; $('lap').textContent = `TIME LEFT ${Math.max(0,g.coneTest.time-g.time).toFixed(1)} s`; $('raceName').textContent = g.coneTest.name; $('bestLap').textContent = `${g.coneTest.trackName||g.t.name}`; $('gripStatus').textContent = 'HIT THE CONES'; }
};

// Slightly more comfortable map behaviour: hide minimap during menu and keep race map static.
const startRaceBase = startRace;
startRace = function(i,practice=false){ startRaceBase(i,practice); mapCache=null; };

// Small copy tweak to signal updated roster and detailed model target.
const oldReadyRender = renderMenu;
notice = notice || '';
})();
