(function(){
"use strict";
const AR = n => Number(n).toLocaleString('ar-EG');
const pad2 = n => AR(0) + AR(n);

/* ---------------- data ---------------- */
const STAGES = [
  {img:'img/poster1.jpg', title:'التحطيب في مصر القديمة', era:'بداية التحطيب المصري القديم',
   intro:'العصا في إيد المصري القديم.. تدريب على القتال ودفاع عن النفس، ومرسومة على جدران المعابد.',
   facts:['مصر القديمة','نقوش ورسومات','تدريب ودفاع'],
   text:['بدأت حكاية التحطيب من آلاف السنين، من قلب مصر القديمة، لما كانت العصا جزءًا من حياة المصريين، واستخدموها في التدريب على القتال والدفاع عن النفس.',
         'وتظهر مشاهد ممارسة ألعاب العصا في الرسومات والنقوش المصرية القديمة، لتكون شاهدًا على ارتباط هذا الفن بتاريخ مصر.'],
   alt:'مصريان قديمان يمسكان العصي في مشهد مرسوم بالألوان المائية على طريقة النقوش الفرعونية'},
  {img:'img/poster2.jpg', title:'التحطيب القتالي في الصعيد', era:'التحطيب القتالي للدفاع عن النفس',
   intro:'في الصعيد، بقت العصا علامة على القوة والشجاعة والمهارة في المبارزة.',
   facts:['صعيد مصر','الجلابية والعمّة','مبارزة ودفاع'],
   text:['مع مرور الزمن، انتقل التحطيب إلى صعيد مصر، وهناك أصبح جزءًا من ثقافة أهل الصعيد.',
         'ماكانش مجرد لعبة، لكنه كان وسيلة لإظهار القوة والشجاعة والمهارة، وكان بيتستخدم في المبارزات والدفاع عن النفس.'],
   alt:'رجلان من الصعيد بالجلابية يتبارزان بالعصي وسط الزرع تحت سماء زرقاء'},
  {img:'img/poster3.jpg', title:'التحطيب الرياضي', era:'التحطيب الرياضي للمنافسة',
   intro:'من المبارزة للمنافسة.. قواعد واضحة، والفوز للي عنده سرعة وتوازن وإتقان.',
   facts:['منافسة منظّمة','قواعد وحكّام','مهارة وتوازن'],
   text:['وبعد كده، بدأت صورة التحطيب تتطور، فتحوّل من ممارسة قتالية إلى منافسة رياضية.',
         'بقى التركيز على المهارة والسرعة والتوازن، مع وجود قواعد تنظّم المواجهة بين اللاعبين، وأصبح الفوز مرتبط بالإتقان مش بالقوة بس.'],
   alt:'لاعبان يتنافسان في التحطيب في ملعب أمام الجمهور وأحدهما يقفز في الهواء'},
  {img:'img/poster4.jpg', title:'التحطيب الاحتفالي', era:'التحطيب الاحتفالي للتعبير عن الفرح',
   intro:'العصا بقت فرحة.. إيقاع وموسيقى وحركات مميزة في الأفراح والمناسبات الشعبية.',
   facts:['الأفراح والمناسبات','إيقاع وموسيقى','تراث حيّ'],
   text:['ومع الوقت، خرج التحطيب من إطار المنافسة، وبقى جزء من الأفراح والمناسبات والاحتفالات الشعبية.',
         'اتحولت العصا من أداة للمبارزة إلى أداة للتعبير عن الفرحة والتراث، وبقى ليه إيقاعه وموسيقاه وحركاته المميزة.'],
   alt:'راقصا تحطيب على مسرح احتفالي تحت الأضواء وحولهما الجمهور'}
];

/* ---------------- scratches & dots (poster texture) ---------------- */
function drawScratches(){
  document.querySelectorAll('canvas.scratches').forEach(cv=>{
    const host = cv.parentElement, r = host.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio||1);
    cv.width = r.width*dpr; cv.height = r.height*dpr; cv.style.width=r.width+'px'; cv.style.height=r.height+'px';
    const c = cv.getContext('2d'); c.scale(dpr,dpr); c.clearRect(0,0,r.width,r.height);
    let seed = 11; const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647);
    const n = +cv.dataset.scratch || 60;
    c.fillStyle='rgba(255,255,255,.85)'; c.strokeStyle='rgba(255,255,255,.75)'; c.lineCap='round';
    for(let i=0;i<n;i++){
      const x=rnd()*r.width, y=rnd()*r.height;
      if(rnd()<.55){ c.beginPath(); c.arc(x,y,rnd()*2.2+.6,0,Math.PI*2); c.fill(); }
      else { c.lineWidth=rnd()*1.6+.6; c.beginPath(); c.moveTo(x,y); const len=rnd()*26+6, a=rnd()*Math.PI;
        c.quadraticCurveTo(x+Math.cos(a)*len*.5+rnd()*6, y+Math.sin(a)*len*.5+rnd()*6, x+Math.cos(a)*len, y+Math.sin(a)*len); c.stroke(); }
    }
  });
}

/* ---------------- nav highlight & smooth scroll ---------------- */
const links=[...document.querySelectorAll('.nav a.lk')];
const secs=['top','story','stages','game'].map(id=>document.getElementById(id));
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{es.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.toggle('on', l.getAttribute('href')==='#'+e.target.id)); } });},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s=>io.observe(s));
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a) return;
  const t=document.querySelector(a.getAttribute('href')); if(!t) return;
  e.preventDefault(); t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth', block:'start'});
});

/* ---------------- video player ---------------- */
const vid=document.getElementById('vid'), player=document.getElementById('player'), cover=document.getElementById('cover');
const pp=document.getElementById('pp'), ppIcon=document.getElementById('ppIcon'), seek=document.getElementById('seek'), time=document.getElementById('time');
const mute=document.getElementById('mute'), muteIcon=document.getElementById('muteIcon'), vol=document.getElementById('vol'), fs=document.getElementById('fs');
const noVideo=document.getElementById('noVideo'), vidFile=document.getElementById('vidFile');
const ICON_PLAY='<path d="M7 4l13 8-13 8z" fill="currentColor"/>', ICON_PAUSE='<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>';
const ICON_VOL='<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>';
const ICON_MUTE='<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';
const fmt=s=>{ if(!isFinite(s)) return '0:00'; s=Math.floor(s); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
let videoMissing=false;
function setRangeFill(el, frac){ el.style.background=`linear-gradient(to left, var(--gold) ${frac*100}%, rgba(255,255,255,.3) ${frac*100}%)`; }
function showMissing(){ videoMissing=true; noVideo.hidden=false; cover.classList.add('gone'); }
const srcEl=vid.querySelector('source');
srcEl.addEventListener('error', showMissing);
vid.addEventListener('error', showMissing);
vid.addEventListener('loadedmetadata',()=>{ time.textContent=fmt(0)+' / '+fmt(vid.duration); document.getElementById('coverNote').textContent='مدة الفيلم '+fmt(vid.duration); });
function togglePlay(){ if(videoMissing) return; if(vid.paused||vid.ended){ const p=vid.play(); if(p&&p.catch) p.catch(()=>{}); } else vid.pause(); }
cover.addEventListener('click',()=>{ cover.classList.add('gone'); togglePlay(); });
pp.addEventListener('click',togglePlay);
vid.addEventListener('click',togglePlay);
vid.addEventListener('play',()=>{ ppIcon.innerHTML=ICON_PAUSE; pp.setAttribute('aria-label','إيقاف مؤقت'); cover.classList.add('gone'); bump(); });
vid.addEventListener('pause',()=>{ ppIcon.innerHTML=ICON_PLAY; pp.setAttribute('aria-label','تشغيل'); player.classList.remove('idle'); });
vid.addEventListener('timeupdate',()=>{ if(!vid.duration) return; const f=vid.currentTime/vid.duration; if(!seeking){ seek.value=Math.round(f*1000); setRangeFill(seek,f);} time.textContent=fmt(vid.currentTime)+' / '+fmt(vid.duration); });
let seeking=false;
seek.addEventListener('input',()=>{ seeking=true; const f=seek.value/1000; setRangeFill(seek,f); if(vid.duration) vid.currentTime=f*vid.duration; });
seek.addEventListener('change',()=>{ seeking=false; });
function syncVol(){ muteIcon.innerHTML=(vid.muted||vid.volume===0)?ICON_MUTE:ICON_VOL; mute.setAttribute('aria-label',vid.muted?'تشغيل الصوت':'كتم الصوت'); setRangeFill(vol, vid.muted?0:vid.volume); vol.value=vid.muted?0:vid.volume; }
mute.addEventListener('click',()=>{ vid.muted=!vid.muted; if(!vid.muted && vid.volume===0) vid.volume=.6; syncVol(); });
vol.addEventListener('input',()=>{ vid.volume=+vol.value; vid.muted=vid.volume===0; syncVol(); });
vid.addEventListener('volumechange',syncVol);
fs.addEventListener('click',()=>{
  const d=document;
  if(d.fullscreenElement||d.webkitFullscreenElement){ (d.exitFullscreen||d.webkitExitFullscreen).call(d); return; }
  const req=player.requestFullscreen||player.webkitRequestFullscreen;
  if(req){ const p=req.call(player); if(p&&p.catch) p.catch(()=>{ if(vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); }); }
  else if(vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
});
let idleT; function bump(){ player.classList.remove('idle'); clearTimeout(idleT); idleT=setTimeout(()=>{ if(!vid.paused) player.classList.add('idle'); },2600); }
player.addEventListener('pointermove',bump); player.addEventListener('focusin',bump);
player.addEventListener('keydown',e=>{ if(e.key===' '&&e.target===vid){e.preventDefault();togglePlay();} });
vidFile.addEventListener('change',()=>{
  const f=vidFile.files&&vidFile.files[0]; if(!f) return;
  srcEl.removeEventListener('error',showMissing); vid.removeEventListener('error',showMissing);
  vid.src=URL.createObjectURL(f); videoMissing=false; noVideo.hidden=true; vid.load(); togglePlay();
});
setRangeFill(seek,0); syncVol();

/* ---------------- timeline ---------------- */
const tl=document.getElementById('timeline');
STAGES.forEach((s,i)=>{
  const el=document.createElement('article'); el.className='stage'; el.dataset.i=i;
  el.innerHTML=`
    <button class="card" type="button" aria-label="افتح مرحلة ${s.title}">
      <div class="stamp-shadow"><div class="stamp"><img src="${s.img}" alt="${s.alt}" loading="lazy" width="1080" height="1350"></div></div>
      <span class="peek">دوس واكتشف</span>
    </button>
    <div class="node" aria-hidden="true"><small>المرحلة</small><b>${pad2(i+1)}</b></div>
    <div class="info">
      <span class="era">${s.era}</span>
      <h3 class="big">${s.title}</h3>
      <p>${s.intro}</p>
      <button class="btn small" type="button" data-open>اكتشف المرحلة
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>`;
  el.querySelector('.card').addEventListener('click',()=>openStage(i));
  el.querySelector('[data-open]').addEventListener('click',()=>openStage(i));
  tl.appendChild(el);
});
const tlSvg=document.getElementById('tlSvg'), tlBase=document.getElementById('tlBase'), tlDraw=document.getElementById('tlDraw');
let tlLen=0;
function layoutArrow(){
  const box=tl.getBoundingClientRect();
  const nodes=[...tl.querySelectorAll('.node')].map(n=>{const r=n.getBoundingClientRect(); return {x:r.left+r.width/2-box.left, y:r.top+r.height/2-box.top, h:r.height};});
  if(!nodes.length) return;
  tlSvg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
  const narrow = innerWidth<=860;
  let d=`M ${nodes[0].x} ${Math.max(0,nodes[0].y-nodes[0].h/2-40)} L ${nodes[0].x} ${nodes[0].y-nodes[0].h/2}`;
  d+=` M ${nodes[0].x} ${nodes[0].y+nodes[0].h/2}`;
  for(let i=0;i<nodes.length-1;i++){
    const a=nodes[i], b=nodes[i+1], y0=a.y+a.h/2, y1=b.y-b.h/2-14, dy=y1-y0;
    const sw = narrow ? (i%2? -22:22) : (i%2? -1:1)*Math.min(260, box.width*.22);
    d+=` C ${a.x+sw} ${y0+dy*.3}, ${b.x-sw} ${y0+dy*.7}, ${b.x} ${y1}`;
    if(i<nodes.length-2) d+=` M ${b.x} ${b.y+b.h/2}`;
  }
  tlBase.setAttribute('d',d); tlDraw.setAttribute('d',d);
  tlLen=tlDraw.getTotalLength(); tlDraw.style.strokeDasharray=tlLen; progressArrow();
}
function progressArrow(){
  if(!tlLen) return;
  const r=tl.getBoundingClientRect(), vh=innerHeight;
  let f=(vh*.75 - r.top)/(r.height); f=Math.max(.04,Math.min(1,f));
  tlDraw.style.strokeDashoffset = tlLen*(1-f);
  tlDraw.style.opacity = f>.03?1:0;
}
addEventListener('scroll',progressArrow,{passive:true});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const so=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.remove('pre'); so.unobserve(e.target);} }),{rootMargin:'0px 0px -12% 0px'});
  tl.querySelectorAll('.stage').forEach(s=>{ const r=s.getBoundingClientRect(); if(r.top>innerHeight){ s.classList.add('pre'); so.observe(s);} });
}

/* ---------------- modal ---------------- */
const modal=document.getElementById('modal'), panel=document.getElementById('panel');
const mImg=document.getElementById('mImg'), mNum=document.getElementById('mNum'), mEra=document.getElementById('mEra'), mTitle=document.getElementById('mTitle'), mTxt=document.getElementById('mTxt'), mFacts=document.getElementById('mFacts'), mDots=document.getElementById('mDots');
const mPrev=document.getElementById('mPrev'), mNext=document.getElementById('mNext');
let cur=0, lastFocus=null;
STAGES.forEach((s,i)=>{ const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','المرحلة '+AR(i+1)); b.addEventListener('click',()=>fillStage(i)); mDots.appendChild(b); });
function fillStage(i){
  cur=i; const s=STAGES[i];
  mImg.src=s.img; mImg.alt=s.alt; mNum.textContent=pad2(i+1); mEra.textContent=s.era; mTitle.textContent=s.title;
  mFacts.innerHTML=s.facts.map(f=>`<li>${f}</li>`).join('');
  mTxt.innerHTML=s.text.map(t=>`<p>${t}</p>`).join('');
  [...mDots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
  mPrev.disabled=i===0;
  mNext.textContent = i===STAGES.length-1 ? 'روح للعبة ←' : 'المرحلة اللي بعدها ←';
  panel.querySelectorAll('.anim').forEach(a=>{ a.style.animation='none'; void a.offsetWidth; a.style.animation=''; });
  panel.scrollTop=0;
}
function openStage(i){
  lastFocus=document.activeElement; fillStage(i); modal.hidden=false; document.body.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>modal.classList.add('open')));
  setTimeout(()=>panel.querySelector('.x').focus(),60);
}
function closeStage(){
  modal.classList.remove('open'); document.body.style.overflow='';
  setTimeout(()=>{ modal.hidden=true; if(lastFocus) lastFocus.focus({preventScroll:true}); },450);
}
modal.addEventListener('click',e=>{ if(e.target.closest('[data-close]')) closeStage(); });
mPrev.addEventListener('click',()=>{ if(cur>0) fillStage(cur-1); });
mNext.addEventListener('click',()=>{ if(cur<STAGES.length-1) fillStage(cur+1); else { closeStage(); setTimeout(()=>document.getElementById('game').scrollIntoView({behavior:'smooth'}),300); } });
document.addEventListener('keydown',e=>{
  if(!modal.hidden){
    if(e.key==='Escape') closeStage();
    if(e.key==='ArrowLeft' && cur<STAGES.length-1) fillStage(cur+1);
    if(e.key==='ArrowRight' && cur>0) fillStage(cur-1);
    if(e.key==='Tab'){ const f=[...panel.querySelectorAll('button:not([disabled])')]; const first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){e.preventDefault(); last.focus();} else if(!e.shiftKey && document.activeElement===last){e.preventDefault(); first.focus();} }
  } else if(!win.hidden && e.key==='Escape'){ hideWin(); }
});

/* ---------------- puzzle ---------------- */
const LEVELS=[{c:3,r:3},{c:3,r:4},{c:4,r:4},{c:4,r:5}];
const LV_NAMES=['مصر القديمة','الصعيد','الرياضي','الاحتفالي'];
const IW=1080, IH=1350;
const board=document.getElementById('board'), tray=document.getElementById('tray'), levelsEl=document.getElementById('levels');
const progTxt=document.getElementById('progTxt'), progBar=document.getElementById('progBar'), refImg=document.getElementById('refImg'), refCap=document.getElementById('refCap');
const win=document.getElementById('win'), winNext=document.getElementById('winNext'), winAgain=document.getElementById('winAgain'), winImg=document.getElementById('winImg'), winSub=document.getElementById('winSub');
const ghostBtn=document.getElementById('ghostBtn');
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
let unlocked=Math.max(1,Math.min(4,store.get('tahtib-unlocked',1)));
let solved=store.get('tahtib-solved',[]); if(!Array.isArray(solved)) solved=[];
let level=0, pieces=[], placed=0, selected=null, imgCache={};
const LOCK='<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>';
const CHECK='<span class="done" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
function renderLevels(){
  levelsEl.innerHTML='';
  LEVELS.forEach((L,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='lvl'+(i===level?' on':''); b.setAttribute('role','tab'); b.setAttribute('aria-selected',i===level);
    const locked=i>=unlocked; b.disabled=locked;
    b.setAttribute('aria-label', `المستوى ${AR(i+1)}: ${LV_NAMES[i]}، ${AR(L.c*L.r)} قطعة` + (locked?'، مقفول لحد ما تخلّص اللي قبله':''));
    b.innerHTML=`<img src="${STAGES[i].img}" alt="">${locked?LOCK:''}${solved.includes(i)?CHECK:''}<span>${AR(i+1)}. ${LV_NAMES[i]}<br>${AR(L.c*L.r)} قطعة</span>`;
    b.addEventListener('click',()=>{ if(!locked) startLevel(i); });
    levelsEl.appendChild(b);
  });
}
function loadImg(src){ if(imgCache[src]) return imgCache[src]; imgCache[src]=new Promise((res,rej)=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=rej; im.src=src; }); return imgCache[src]; }
function edgePath(ctx, ax, ay, bx, by, s){
  if(!s){ ctx.lineTo(bx,by); return; }
  const dx=bx-ax, dy=by-ay, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L;
  const nx=uy*s, ny=-ux*s; // outward normal for clockwise traversal
  const P=(t,o)=>[ax+ux*L*t+nx*L*o, ay+uy*L*t+ny*L*o];
  const seg=[[.40,0],[.44,0,.44,.04,.41,.07],[.36,.12,.40,.20,.50,.20],[.60,.20,.64,.12,.59,.07],[.56,.04,.56,0,.60,0]];
  ctx.lineTo(...P(seg[0][0],seg[0][1]));
  for(let k=1;k<seg.length;k++){ const q=seg[k]; ctx.bezierCurveTo(...P(q[0],q[1]),...P(q[2],q[3]),...P(q[4],q[5])); }
  ctx.lineTo(bx,by);
}
function sizeBoard(){
  const L=LEVELS[level], wrapW=board.parentElement.parentElement.getBoundingClientRect().width;
  const narrow=innerWidth<=760;
  let bw = narrow ? Math.min(wrapW-20, 460) : Math.min(470, (wrapW-24)*0.56);
  bw=Math.max(220, Math.floor(bw)); const bh=bw*IH/IW;
  const root=board.closest('.table');
  root.style.setProperty('--bw', bw+'px'); root.style.setProperty('--bh', bh+'px');
  const cw=IW/L.c, ch=IH/L.r, p=0.22*Math.max(cw,ch), k=bw/IW;
  root.style.setProperty('--pw', ((cw+2*p)*k)+'px'); root.style.setProperty('--ph', ((ch+2*p)*k)+'px');
  root.style.setProperty('--ts', narrow? .7 : (L.c*L.r>12? .55 : .62));
}
async function startLevel(i){
  level=i; renderLevels(); hideWin(true);
  const L=LEVELS[i], s=STAGES[i];
  refImg.src=s.img; refImg.alt='الصورة المرجعية: '+s.title; refCap.textContent=s.title;
  board.style.setProperty('--ghost',`url("${s.img}")`);
  board.innerHTML=''; tray.querySelectorAll('.piece').forEach(p=>p.remove()); pieces=[]; placed=0; selected=null; updateProg();
  sizeBoard();
  const img=await loadImg(s.img);
  const cw=IW/L.c, ch=IH/L.r, p=0.22*Math.max(cw,ch);
  // edges: h[r][c] for r<R-1, v[r][c] for c<C-1
  const rs=()=>Math.random()<.5?1:-1;
  const h=[...Array(L.r)].map(()=>[...Array(L.c)].map(rs)), v=[...Array(L.r)].map(()=>[...Array(L.c)].map(rs));
  // slots
  for(let r=0;r<L.r;r++) for(let c=0;c<L.c;c++){
    const sl=document.createElement('button'); sl.type='button'; sl.className='slot';
    sl.style.cssText=`left:${c*100/L.c}%;top:${r*100/L.r}%;width:${100/L.c}%;height:${100/L.r}%`;
    sl.dataset.idx=r*L.c+c; sl.setAttribute('aria-label',`مكان الصف ${AR(r+1)} العمود ${AR(c+1)}`);
    sl.addEventListener('click',()=>tryPlaceSelected(+sl.dataset.idx));
    board.appendChild(sl);
  }
  const list=[];
  for(let r=0;r<L.r;r++) for(let c=0;c<L.c;c++){
    const top = r===0?0:-h[r-1][c], bottom = r===L.r-1?0:h[r][c];
    const left = c===0?0:-v[r][c-1], right = c===L.c-1?0:v[r][c];
    const W=Math.ceil(cw+2*p), H=Math.ceil(ch+2*p);
    const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    const ctx=cv.getContext('2d'); ctx.translate(p,p);
    ctx.beginPath(); ctx.moveTo(0,0);
    edgePath(ctx,0,0,cw,0,top); edgePath(ctx,cw,0,cw,ch,right); edgePath(ctx,cw,ch,0,ch,bottom); edgePath(ctx,0,ch,0,0,left);
    ctx.closePath();
    ctx.save(); ctx.clip(); ctx.drawImage(img,-c*cw,-r*ch,IW,IH);
    ctx.lineWidth=6; ctx.strokeStyle='rgba(41,45,96,.35)'; ctx.stroke(); ctx.restore();
    ctx.lineWidth=2.5; ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.stroke();
    const el=document.createElement('button'); el.type='button'; el.className='piece'; el.appendChild(cv);
    el.setAttribute('aria-label',`قطعة من الصورة`);
    const pc={el, r, c, idx:r*L.c+c, p, cw, ch, done:false};
    el.addEventListener('pointerdown',ev=>dragStart(ev,pc));
    el.addEventListener('click',()=>{ if(pc.justDragged){pc.justDragged=false;return;} select(pc); });
    pieces.push(pc); list.push(pc);
  }
  for(let k=list.length-1;k>0;k--){ const j=Math.floor(Math.random()*(k+1)); [list[k],list[j]]=[list[j],list[k]]; }
  list.forEach(pc=>tray.appendChild(pc.el));
  updateProg();
}
function select(pc){
  if(pc.done) return;
  if(selected) selected.el.classList.remove('sel');
  selected = (selected===pc)? null : pc;
  if(selected) selected.el.classList.add('sel');
}
function tryPlaceSelected(idx){
  if(!selected) return;
  if(selected.idx===idx){ place(selected); selected=null; }
  else { const el=selected.el; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
}
function place(pc){
  const L=LEVELS[level];
  pc.done=true; pc.el.classList.remove('sel','dragging'); pc.el.style.left=pc.el.style.top='';
  pc.el.disabled=true; pc.el.tabIndex=-1;
  board.appendChild(pc.el);
  pc.el.style.cssText=`left:${(pc.c*pc.cw-pc.p)/IW*100}%;top:${(pc.r*pc.ch-pc.p)/IH*100}%;width:${(pc.cw+2*pc.p)/IW*100}%;height:${(pc.ch+2*pc.p)/IH*100}%`;
  pc.el.classList.add('snap');
  const slot=board.querySelector(`.slot[data-idx="${pc.idx}"]`); if(slot) slot.remove();
  placed++; updateProg();
  if(placed===L.c*L.r) setTimeout(complete,450);
}
function updateProg(){
  const L=LEVELS[level], n=L.c*L.r;
  progTxt.textContent=`${AR(placed)} / ${AR(n)}`; progBar.style.width=(placed/n*100)+'%';
}
let drag=null;
function dragStart(ev,pc){
  if(pc.done || ev.button>0) return;
  const el=pc.el, r=el.getBoundingClientRect();
  drag={pc, sx:ev.clientX, sy:ev.clientY, moved:false, fx:(ev.clientX-r.left)/r.width, fy:(ev.clientY-r.top)/r.height, id:ev.pointerId};
  el.setPointerCapture(ev.pointerId);
  el.addEventListener('pointermove',dragMove); el.addEventListener('pointerup',dragEnd); el.addEventListener('pointercancel',dragEnd);
}
function dragMove(ev){
  if(!drag || ev.pointerId!==drag.id) return;
  const el=drag.pc.el;
  if(!drag.moved){ if(Math.hypot(ev.clientX-drag.sx, ev.clientY-drag.sy)<6) return; drag.moved=true;
    if(selected){ selected.el.classList.remove('sel'); selected=null; }
    el.classList.add('dragging'); }
  const w=el.getBoundingClientRect().width, h=el.getBoundingClientRect().height;
  el.style.left=(ev.clientX - drag.fx*w)+'px'; el.style.top=(ev.clientY - drag.fy*h)+'px';
}
function dragEnd(ev){
  if(!drag) return;
  const {pc,moved}=drag, el=pc.el; drag=null;
  el.removeEventListener('pointermove',dragMove); el.removeEventListener('pointerup',dragEnd); el.removeEventListener('pointercancel',dragEnd);
  if(!moved) return;
  pc.justDragged=true; setTimeout(()=>pc.justDragged=false,50);
  const br=board.getBoundingClientRect(), k=br.width/IW, r=el.getBoundingClientRect();
  const tx=br.left+(pc.c*pc.cw-pc.p)*k, ty=br.top+(pc.r*pc.ch-pc.p)*k;
  if(Math.hypot(r.left-tx, r.top-ty) < pc.cw*k*0.32){ place(pc); }
  else {
    el.classList.remove('dragging'); el.style.left=el.style.top='';
    const overBoard = ev.clientX>br.left && ev.clientX<br.right && ev.clientY>br.top && ev.clientY<br.bottom;
    if(overBoard){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  }
}
function complete(){
  if(!solved.includes(level)){ solved.push(level); store.set('tahtib-solved',solved); }
  if(level+1>=unlocked && level<3){ unlocked=level+2; store.set('tahtib-unlocked',unlocked); }
  renderLevels();
  winImg.src=STAGES[level].img;
  if(level<3){ winSub.textContent=`فتحت المستوى ${AR(level+2)}: ${STAGES[level+1].title}`; winNext.hidden=false; winNext.textContent='البوستر اللي بعده'; }
  else { winSub.textContent='جمعت الأربع حكايات! اختار أي بوستر وكمّله تاني.'; winNext.hidden=false; winNext.textContent='ابدأ من البوستر الأول'; }
  win.hidden=false; burst(); setTimeout(()=>winNext.focus(),100);
}
function hideWin(silent){ win.hidden=true; stopConfetti(); }
winNext.addEventListener('click',()=>{ startLevel(level<3? level+1 : 0); document.getElementById('levels').scrollIntoView({behavior:'smooth',block:'start'}); });
winAgain.addEventListener('click',()=>startLevel(level));
win.querySelector('.win-bg').addEventListener('click',()=>hideWin());
document.getElementById('restart').addEventListener('click',()=>startLevel(level));
ghostBtn.addEventListener('click',()=>{ const on=board.classList.toggle('ghost'); ghostBtn.setAttribute('aria-pressed',on); ghostBtn.textContent=on?'إخفاء ظل الصورة':'إظهار ظل الصورة'; });

/* confetti: gold & white paper bits */
const cf=document.getElementById('confetti'); let cfRAF=0, bits=[];
function burst(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dpr=Math.min(2,devicePixelRatio||1); cf.width=innerWidth*dpr; cf.height=innerHeight*dpr;
  const c=cf.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
  const cols=['#F9C900','#FFFFFF','#BD704A','#E9C69A','#292D60'];
  bits=[...Array(160)].map(()=>({x:innerWidth/2+(Math.random()-.5)*120, y:innerHeight*.45, vx:(Math.random()-.5)*16, vy:-Math.random()*16-4, s:Math.random()*8+5, a:Math.random()*6, va:(Math.random()-.5)*.3, col:cols[Math.floor(Math.random()*cols.length)]}));
  cancelAnimationFrame(cfRAF); let t=0;
  (function loop(){ c.clearRect(0,0,innerWidth,innerHeight); t++;
    bits.forEach(b=>{ b.vy+=.35; b.vx*=.99; b.x+=b.vx; b.y+=b.vy; b.a+=b.va; c.save(); c.translate(b.x,b.y); c.rotate(b.a); c.fillStyle=b.col; c.fillRect(-b.s/2,-b.s/4,b.s,b.s/2); c.restore(); });
    if(t<240) cfRAF=requestAnimationFrame(loop); else c.clearRect(0,0,innerWidth,innerHeight); })();
}
function stopConfetti(){ cancelAnimationFrame(cfRAF); const c=cf.getContext('2d'); c.clearRect(0,0,cf.width,cf.height); }

/* ---------------- init & resize ---------------- */
let rzT;
function onResize(){ drawScratches(); layoutArrow(); sizeBoard(); }
addEventListener('resize',()=>{ clearTimeout(rzT); rzT=setTimeout(onResize,120); });
renderLevels();
startLevel(Math.min(unlocked-1, 3) >= 0 ? 0 : 0);
drawScratches(); layoutArrow();
if(document.fonts && document.fonts.ready) document.fonts.ready.then(()=>{ layoutArrow(); drawScratches(); });
addEventListener('load',()=>{ layoutArrow(); drawScratches(); });
tl.querySelectorAll('img').forEach(im=>im.addEventListener('load',layoutArrow));
})();
