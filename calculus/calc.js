/* Page logic: graph, live equation, step player, practice. */
const $ = s => document.querySelector(s);
const css = k => getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim();
const cv = $('#graph');

/* language and light/dark are the same saved choices the other books use */
const saved = k => { try { return localStorage.getItem(k); } catch { return null; } };
const keep = (k,v) => { try { localStorage.setItem(k,v); } catch {} };
let lang = saved('harness-book-lang') === 'en' ? 'en' : 'hi';
let motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let C, T, a, shown = 0, playing = null;
let view, approach = 1, walk = 0;   /* approach: distance of limit points; walk: 0..1 sweep for other graphs */
let state;                /* what the reader changed: pan, zoom, own function, held point */

const t = pair => Array.isArray(pair) ? pair[lang==='en'?0:1] : pair;
const isLimit = () => T.mode==='limit';
const UI = {
  play:['Play solution','Solution chalao'], pause:['Pause','Roko'], back:['Back','Peeche'], next:['Next step','Agla step'], restart:['Restart','Dobara'],
  readHead:['First, read the question','Pehle sawaal samjho'], solHead:['Now solve it','Ab solve karo'],
  practiceHead:['Your turn: build and solve','Tumhari baari: banao aur solve karo'], build:['Build my question','Mera question banao'], check:['Check','Check karo'],
};

/* ---------- graph ---------- */
const fresh = () => ({dx:0, dy:0, zoom:1, fn:null, px:null});
const isFar = () => isLimit() && T.at(a)===Infinity;
const f = x => state.fn ? state.fn(x) : isLimit() ? value(T,a)(x) : T.g(a)[1](x);
const solved = () => shown >= total();
const showAnswer = () => solved() && !state.fn;

/* y range for a non-limit graph, taken from the curve itself */
function autoView(){
  const [x0,x1] = T.x(a);
  if (T.y){ const [y0,y1] = T.y(a); return [x0,x1,y0,y1]; }
  const ys = [0];
  for (const fn of [T.g(a)[1], T.g2?.(a)[1]]) if (fn) for (let i=0;i<=200;i++){ const y = fn(x0+(x1-x0)*i/200); if (Number.isFinite(y)) ys.push(y); }
  ys.sort((p,q)=>p-q);
  const lo = ys[Math.floor(ys.length*.03)], hi = ys[Math.ceil(ys.length*.97)-1], pad = Math.max(.5,(hi-lo)*.15);
  return [x0,x1,Math.min(lo,0)-pad,Math.max(hi,0)+pad];
}
const sweep = () => {
  if (T.range) return T.range(a);
  const [x0,x1] = T.x(a), fn = T.g(a)[1];
  /* stay where the curve exists, so the moving point never starts outside the domain */
  const xs = Array.from({length:201}, (_,i)=>x0+(x1-x0)*i/200).filter(x=>Number.isFinite(fn(x)));
  const lo = xs[0] ?? x0, hi = xs.at(-1) ?? x1, m = (hi-lo)*.08;
  return [lo+m, hi-m];
};
function homeView(){
  if (!isLimit()) return autoView();
  const at = T.at(a), y = T.unknown ? -(a**3)/6 : T.id==='sides' ? a-.5 : T.ans(a);
  if (at===Infinity) return [0, 40, y-2.5, y+2.5];
  if (T.span){ const s = T.span(a); return [-s, s, -s*s, s*s]; }
  const half = T.id==='sides' ? 2 : T.id==='onepow' ? .5/a : T.id==='log' ? .8/a : (typeof T.half==='function' ? T.half(a) : T.half) ?? Math.min(2, 4/a);
  const pad = T.id==='onepow' ? y*1.2 : Math.max(1.5, Math.abs(y)*.8);
  return [at-half, at+half, y-pad, y+pad];
}
/* where the two animated points are */
function samples(){
  if (!isLimit()){
    const [lo,hi] = sweep(); return [lo+(hi-lo)*walk];
  }
  if (isFar()) return [view[1]*(1-.9*approach)];
  const at = T.at(a), reach = (view[1]-view[0])*.4*approach;
  return [at-reach, at+reach];
}

function draw(){
  const dpr = devicePixelRatio||1, w = cv.clientWidth, h = cv.clientHeight;
  cv.width = w*dpr; cv.height = h*dpr;
  const g = cv.getContext('2d'); g.scale(dpr,dpr);
  const mx = (view[0]+view[1])/2+state.dx, my = (view[2]+view[3])/2+state.dy;
  const hx = (view[1]-view[0])/2*state.zoom, hy = (view[3]-view[2])/2*state.zoom;
  const x0 = mx-hx, x1 = mx+hx, y0 = my-hy, y1 = my+hy;
  cv.seen = [x0,x1,y0,y1];
  const X = x => (x-x0)/(x1-x0)*w, Y = y => h-(y-y0)/(y1-y0)*h;

  g.lineWidth = 1; g.strokeStyle = css('line'); g.fillStyle = css('soft'); g.font = '12px '+css('body');
  for (const [lo,hi,vert] of [[x0,x1,true],[y0,y1,false]]){
    const s = hi-lo, p = 10**Math.floor(Math.log10(s/5)), d = [1,2,5,10].map(m=>m*p).find(v=>v>=s/6);
    for (let v=Math.ceil(lo/d)*d; v<=hi; v+=d){
      g.beginPath();
      if (vert){ g.moveTo(X(v),0); g.lineTo(X(v),h); } else { g.moveTo(0,Y(v)); g.lineTo(w,Y(v)); }
      g.stroke();
      g.fillText(+v.toPrecision(4), vert?X(v)+3:4, vert?h-4:Y(v)-3);
    }
  }
  const curve = (fn,colour,width) => {
    g.strokeStyle = css(colour); g.lineWidth = width; g.beginPath();
    let prev = null;
    for (let i=0;i<=w*2;i++){
      const y = fn(x0+(x1-x0)*i/(w*2)), ok = Number.isFinite(y);
      if (ok) (prev===null || Math.abs(y-prev)>(y1-y0)*.4 || ((T.id==='sides' || T.step) && !state.fn && Math.abs(y-prev)>.3)) ? g.moveTo(i/2,Y(y)) : g.lineTo(i/2,Y(y));
      prev = ok ? y : null;
    }
    g.stroke();
  };
  const dot = (x,y,colour,hollow) => {
    if (!Number.isFinite(y)) return;
    g.beginPath(); g.arc(X(x),Y(y),hollow?6:7,0,7);
    g.fillStyle = css(hollow?'panel':colour); g.fill(); g.strokeStyle = css(colour); g.lineWidth = 2.5; g.stroke();
  };
  const guide = (x,y,colour) => {
    g.setLineDash([4,5]); g.strokeStyle = css(colour); g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(X(x),h); g.lineTo(X(x),Y(y)); g.lineTo(0,Y(y)); g.stroke(); g.setLineDash([]);
  };

  const mode = state.fn ? 'value' : T.mode;
  /* area: shade from the lower limit up to the moving x, all of it once solved */
  const edge = () => { const [lo,hi] = sweep(); return state.px!==null ? Math.min(hi, Math.max(lo, state.px)) : solved() ? hi : lo+(hi-lo)*walk; };
  if (mode==='area'){
    const [lo] = sweep(), end = edge(), top = T.g(a)[1], base = T.g2 ? T.g2(a)[1] : ()=>0;
    g.beginPath();
    for (let i=0;i<=200;i++){ const x = lo+(end-lo)*i/200; i ? g.lineTo(X(x),Y(top(x))) : g.moveTo(X(x),Y(top(x))); }
    for (let i=200;i>=0;i--){ const x = lo+(end-lo)*i/200; g.lineTo(X(x),Y(base(x))); }
    g.globalAlpha = .28; g.fillStyle = css('right'); g.fill(); g.globalAlpha = 1;
  }
  if (T.g2 && !state.fn) curve(T.g2(a)[1],'left',2);
  if (T.walls && !state.fn){ curve(T.walls[0],'left',1.5); curve(T.walls[1],'right',1.5); }
  curve(f,'ink',2.5);

  const at = isLimit() ? T.at(a) : null;
  if (!state.fn && T.id==='sides'){ dot(a,a-1,'left',true); dot(a,a,'right'); }
  if (showAnswer() && T.mark) T.mark(a).forEach(([mx,my])=>{ guide(mx,my,'good'); dot(mx,my,'good'); });
  if (showAnswer() && isLimit() && T.id!=='sides'){
    const y = T.unknown ? -(a**3)/6 : T.ans(a);
    if (at===Infinity){ g.setLineDash([8,6]); g.strokeStyle = css('good'); g.lineWidth = 2; g.beginPath(); g.moveTo(0,Y(y)); g.lineTo(w,Y(y)); g.stroke(); g.setLineDash([]); }
    else { guide(at,y,'good'); dot(at,y,'good'); }
  }

  let x;
  if (state.px===null){
    const pts = state.fn ? [] : samples();
    x = mode==='area' ? edge() : pts.at(-1) ?? (x0+x1)/2;
    if (mode!=='area') pts.forEach((p,i)=>{ const c = i?'right':'left'; guide(p,f(p),c); dot(p,f(p),c); });
    else { guide(x,f(x),'right'); dot(x,f(x),'right'); }
  } else {
    x = state.px;
    const y = f(x);
    guide(x, Number.isFinite(y)?y:y0, Number.isFinite(y)?'good':'bad'); dot(x,y,'good');
  }
  if (mode==='slope'){
    const p = x, y = f(p), m = D(f,p);
    if (Number.isFinite(m)){ curve(q=>y+m*(q-p),'good',2); dot(p,y,'good'); }
  }
  live(x);
}

/* ---------- live equation: both sides, with the rule ---------- */
const num = v => Number(v.toPrecision(5)) || 0;
function live(raw){
  const en = lang==='en', x = num(raw), y = f(x);
  const undef = en?'not defined':'defined nahi', out = Number.isFinite(y) ? num(y) : undef;
  const put = s => s.replaceAll('X',`(${x})`), name = s => s.replaceAll('X','x');
  let chain, why = en?'Substitution, then arithmetic':'Substitution, phir hisaab';
  if (state.fn) chain = [`f(x) = ${cv.parentElement.querySelector('.tools input').value.replace(/[<>&]/g,'')}`, `f(${x}) = ${out}`];
  else if (!isLimit()){
    const [text] = T.g(a), v = T.v ?? 'x';
    chain = [`f(${v}) = ${text.replaceAll('X',v)}`, `f(${x}) = ${put(text)} = ${out}`];
    if (T.g2){ const [text2,g2] = T.g2(a); chain.push(`g(${v}) = ${text2.replaceAll('X',v)}`, `g(${x}) = ${num(g2(x))}`); }
    if (T.mode==='slope'){
      const m = D(f,x);
      chain.push(`f′(${x}) = ${Number.isFinite(m)?num(m):undef}`);
      why = en?'Substitution; slope of the tangent = derivative':'Substitution; tangent ki slope = derivative';
    }
    if (T.mode==='area'){
      const [lo] = sweep(), base = T.g2 ? T.g2(a)[1] : ()=>0;
      chain.push(`A = ∫ ${T.g2?'(f − g)':'f'} d${v}, ${num(lo)} → ${x} = ${num(integral(q=>f(q)-base(q), lo, x, 400))}`);
      why = en?'Substitution; shaded area = definite integral':'Substitution; shaded area = definite integral';
    }
  }
  else if (T.expr){
    const [text] = T.expr(a);
    chain = [`f(x) = ${name(text)}`, `f(${x}) = ${put(text)}`, `= ${out}`];
  } else {
    const [top,nt] = T.top(a), [bot,nb] = T.bot(a), p = num(nt(x)), q = num(nb(x));
    chain = [`f(x) = ${frac(name(top),name(bot))}`, `f(${x}) = ${frac(put(top),put(bot))}`, `= ${frac(p,q)}`, `= ${out}`];
    if (p===0 && q===0) why = en?'Substitution gave 0/0: indeterminate form':'Substitution se 0/0: indeterminate form';
  }
  $('.live').innerHTML = `<div class="math">${chain.map(c=>`<span>${c}</span>`).join('')}</div><div class="rule">${en?'Rule':'Niyam'}: ${why}</div>`;
}

/* ---------- graph controls ---------- */
function buildTools(){
  const bar = document.createElement('div');
  bar.className = 'tools';
  bar.innerHTML = `<label>y = <input name="fn" placeholder="(1-cos(4x))/x^2" spellcheck="false" autocomplete="off"></label>
    <button type="button" data-z="0.7" aria-label="Zoom in">+</button>
    <button type="button" data-z="1.4" aria-label="Zoom out">−</button>
    <button type="button" data-z="0" aria-label="Reset graph" title="Reset graph"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 4v6h6"/><path d="M5 15a8 8 0 1 0 1-8l-2 3"/></svg></button>`;
  const eq = document.createElement('div');
  eq.className = 'live';
  cv.after(bar, eq);
  const box = bar.querySelector('input');
  box.oninput = ()=>{
    try { state.fn = box.value.trim() ? compile(box.value) : null; box.removeAttribute('aria-invalid'); }
    catch { box.setAttribute('aria-invalid','true'); return; }
    draw();
  };
  bar.querySelectorAll('button').forEach(b=>b.onclick = ()=>{
    const z = Number(b.dataset.z);
    if (z){ state.zoom = Math.min(20, Math.max(.01, state.zoom*z)); draw(); } else { resetGraph(); animate(); }
  });

  /* press on the curve to move the point; press elsewhere to pan */
  let from = null, holding = false;
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  const near = e => {
    const [px,py] = at(e), [x0,x1,y0,y1] = cv.seen;
    const y = f(x0+px/cv.clientWidth*(x1-x0));
    return Math.abs(py-(y1-y)/(y1-y0)*cv.clientHeight) < 28 || (state.px!==null && Math.abs(px-(state.px-x0)/(x1-x0)*cv.clientWidth) < 16);
  };
  /* x snaps to a round step so exact values like 0 or 2 can be reached */
  const place = x => {
    const [x0,x1] = cv.seen, step = 10**Math.floor(Math.log10((x1-x0)/200)), places = Math.max(0,Math.round(-Math.log10(step)));
    state.px = Number((Math.round(Math.min(x1,Math.max(x0,x))/step)*step).toFixed(places)) || 0;
    draw();
  };
  const follow = e => place(cv.seen[0]+at(e)[0]/cv.clientWidth*(cv.seen[1]-cv.seen[0]));
  cv.tabIndex = 0;
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); holding = near(e); if (holding) follow(e); else from = [e.clientX,e.clientY]; };
  cv.onpointerup = cv.onpointercancel = ()=>{ from = null; holding = false; };
  cv.onpointermove = e => {
    if (holding) return follow(e);
    if (!from) return void (cv.style.cursor = near(e)?'pointer':'');
    const [x0,x1,y0,y1] = cv.seen;
    state.dx -= (e.clientX-from[0])/cv.clientWidth*(x1-x0);
    state.dy += (e.clientY-from[1])/cv.clientHeight*(y1-y0);
    from = [e.clientX,e.clientY]; draw();
  };
  cv.onkeydown = e => {
    const d = {ArrowLeft:-1, ArrowRight:1}[e.key];
    if (!d) return;
    e.preventDefault();
    place((state.px ?? (cv.seen[0]+cv.seen[1])/2) + d*(cv.seen[1]-cv.seen[0])/100);
  };
}
function resetGraph(){
  state = fresh();
  const box = $('.tools input');
  box.value = ''; box.removeAttribute('aria-invalid');
}

/* ---------- animation: the points walk in again and again ---------- */
let frame, start;
function animate(){
  cancelAnimationFrame(frame); start = null;
  if (!motion){ approach = .08; walk = .6; draw(); return; }
  const tick = now => {
    start ??= now;
    const p = ((now-start) % 5200) / 5200;           /* 4s walking in, then a short hold */
    const q = Math.min(1, p/.77);
    walk = q*q*(3-2*q);
    approach = 10**(-2*walk);
    if (state.px===null) draw();
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange', ()=> document.hidden || onContents() ? cancelAnimationFrame(frame) : animate());

/* ---------- steps: four to read the question, then the solution lines ---------- */
const readingOf = () => isLimit() ? reading(T,a) : [
  [['What is given','Kya diya hai'], T.q(a)],
  [['What is asked','Kya poocha hai'], T.ask],
  [['How to begin','Shuru kaise karein'], T.think],
  [['Which tool','Kaunsa hathiyar'], T.tool],
];
const total = () => readingOf().length + T.steps(a).length;
function renderSteps(){
  const read = readingOf(), sol = T.steps(a);
  const nowClass = i => i===shown-1 ? ' now' : '';
  const keep = (list,html) => {   /* add or drop only what changed, so old lines do not replay */
    while (list.children.length > html.length) list.lastChild.remove();
    html.forEach((h,i)=>{
      const li = list.children[i] || list.appendChild(document.createElement('li'));
      li.className = 'card' + h.now;
      if (li.dataset.h !== h.body){ li.innerHTML = h.body; li.dataset.h = h.body; }
    });
  };
  keep($('#reading'), read.slice(0,shown).map(([head,body],i)=>({now:nowClass(i), body:`<b>${i+1}. ${t(head)}</b><div class="wide-text">${t(body)}</div>`})));
  keep($('#solution'), sol.slice(0,Math.max(0,shown-read.length)).map(([eq,rule],i)=>({now:nowClass(i+read.length),
    body:`<div class="math">${eq}</div><div class="rule">${lang==='en'?'Rule':'Niyam'}: ${t(rule)}</div>`})));
  $('#readHead').hidden = shown===0;
  $('#solHead').hidden = shown<=read.length;
  $('#back').disabled = shown===0;
  $('#next').disabled = solved();
  $('#play').textContent = t(playing ? UI.pause : UI.play);
  draw();
}
function stop(){ clearInterval(playing); playing = null; }
function step(d){
  shown = Math.min(total(), Math.max(0, shown+d));
  if (solved()) stop();
  renderSteps();
  const now = document.querySelector('li.now');
  if (now && d>0) now.scrollIntoView({block:'nearest', behavior: motion?'smooth':'auto'});
}
$('#play').onclick = ()=>{
  if (playing){ stop(); return renderSteps(); }
  if (solved()) shown = 0;
  playing = setInterval(()=>step(1), 2600);
  step(1);
};
$('#next').onclick = ()=>{ stop(); step(1); };
$('#back').onclick = ()=>{ stop(); step(-1); };
$('#restart').onclick = ()=>{ stop(); shown = 0; renderSteps(); };

/* ---------- topic, practice ---------- */
function say(cls,pair){ $('#msg').className = cls; $('#msg').textContent = pair ? t(pair) : ''; }
function texts(){
  for (const [id,pair] of Object.entries(UI)) if (id!=='play' && id!=='pause') $('#'+id).textContent = t(pair);
  $('#title').textContent = t(T.name);
  $('#idea').textContent = t(T.idea);
  $('#make').textContent = t(T.make);
  $('#q').innerHTML = isLimit() ? question(T,a) : T.q(a);
  fillSelects();
  $('#ans').placeholder = T.target ? (T.byDerivative ? 'x^3/3 + c' : '2x*sin(x)') : '3/2, e^4, ln(3), pi/2, dne';
}
function open(type, number){
  stop();
  T = type; a = number; C = CHAPTERS.find(c=>c.types.includes(type)); shown = 0; approach = 1; walk = 0;
  resetGraph(); view = homeView();
  $('#a').value = a; $('#a').min = T.a[0]; $('#a').max = T.a[1];
  $('#ans').value = ''; say('');
  texts(); renderSteps(); animate();
}
$('#build').onclick = ()=>{
  const v = Number($('#a').value);
  if (!Number.isInteger(v) || v<T.a[0] || v>T.a[1]) return say('bad',[`a must be a whole number from ${T.a[0]} to ${T.a[1]}.`,`a ${T.a[0]} se ${T.a[1]} tak ka poora number ho.`]);
  open(T, v);
};
$('#random').onclick = ()=> open(T, T.a[0]+Math.floor(Math.random()*(T.a[1]-T.a[0]+1)));
$('#form').onsubmit = e=>{
  e.preventDefault();
  let ok;
  if (T.target){
    ok = sameFunction($('#ans').value, T.target(a), T.byDerivative, T.points ?? POINTS);
    if (ok===null) return say('bad',['Write it with x, like 2x*cos(x) or x^3/3. Use brackets after sin, ln.','x me likho, jaise 2x*cos(x) ya x^3/3. sin, ln ke baad bracket lagao.']);
  } else {
    const got = parseAnswer($('#ans').value), want = T.ans(a);
    if (Number.isNaN(got)) return say('bad',['Type a number, a fraction, e^4, ln(3), pi/2 or dne.','Number, fraction, e^4, ln(3), pi/2 ya dne likho.']);
    ok = want===null ? got===null : got!==null && Math.abs(got-want) <= Math.max(1e-5, 2e-3*Math.abs(want));
  }
  if (!ok) return say('bad',['Not yet. Press Next step to get a hint.','Abhi nahi. Hint ke liye Agla step dabao.']);
  stop(); shown = total(); renderSteps();
  say('good',['Correct. The full solution is above.','Sahi. Poora solution upar hai.']);
};

/* chapter and topic pickers; topics are grouped by method */
const ORDER = ['functions','limits','continuity','differentiability','derivatives','applications','integrals','definite','area','equations'];
CHAPTERS.sort((p,q)=>ORDER.indexOf(p.id)-ORDER.indexOf(q.id));
function fillSelects(){
  $('#chapter').replaceChildren(...CHAPTERS.map((c,i)=>new Option(`${i+1}. ${t(c.name)}`, c.id, false, c===C)));
  const groups = new Map();
  C.types.forEach((type,i)=>{
    const key = type.group ? t(type.group) : t(C.name);
    if (!groups.has(key)){ const g = document.createElement('optgroup'); g.label = key; groups.set(key,g); }
    groups.get(key).append(new Option(`${i+1}. ${t(type.name)}`, type.id, false, type===T));
  });
  $('#topic').replaceChildren(...groups.values());
  $('#count').textContent = `${C.types.indexOf(T)+1} / ${C.types.length}`;
}
const goTo = (c,type) => { location.hash = `${c.id}/${type.id}`; };
$('#chapter').onchange = ()=>{ const c = CHAPTERS.find(c=>c.id===$('#chapter').value); goTo(c, c.types[0]); };
$('#topic').onchange = ()=> goTo(C, C.types.find(x=>x.id===$('#topic').value));
/* previous and next topic, running on into the neighbouring chapter */
const all = () => CHAPTERS.flatMap(c=>c.types.map(type=>[c,type]));
const hop = d => { const list = all(), i = list.findIndex(([,type])=>type===T); goTo(...list[(i+d+list.length)%list.length]); scrollTo(0,0); };
$('#prevTopic').onclick = ()=>hop(-1);
$('#nextTopic').onclick = ()=>hop(1);
document.querySelectorAll('[data-set]').forEach(b=>b.onclick = ()=>{
  lang = b.dataset.set; keep('harness-book-lang', lang);
  pressLang();
  if (onContents()) return contents();
  texts(); say(''); renderSteps();
});
const pressLang = ()=> document.querySelectorAll('[data-set]').forEach(x=>x.setAttribute('aria-pressed', x.dataset.set===lang));
$('#theme').onclick = ()=>{
  const next = document.documentElement.dataset.theme==='dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  keep('harness-book-theme', next);
  draw();
};
$('#motion').onclick = ()=>{
  motion = !motion;
  $('#motion').setAttribute('aria-pressed', motion);
  document.body.classList.toggle('still', !motion);
  animate();
};
function contents(){
  stop(); cancelAnimationFrame(frame);
  $('#title').textContent = 'Calculus in Motion';
  $('#idea').textContent = t(['Pick a topic. Every question has a moving graph, step-by-step working and practice.','Koi topic chuno. Har sawaal me chalta graph, stepwise solution aur practice hai.']);
  $('#contents').innerHTML = CHAPTERS.map((c,i)=>`<section class="part"><h2><span class="pn">${t(['Chapter','Chapter'])} ${i+1}</span>${t(c.name)}</h2><ol class="chapters">`
    + c.types.map((type,j)=>`<li><span class="cn">${j+1}</span><a class="ct" href="#${c.id}/${type.id}">${t(type.name)}<span>${type.group ? t(type.group) : t(c.name)}</span></a></li>`).join('')
    + '</ol></section>').join('');
}
const onContents = ()=> !CHAPTERS.some(c=>c.id===location.hash.slice(1).split('/')[0]);
const route = ()=>{
  const list = onContents();
  document.body.classList.toggle('reading', !list);
  $('#contents').hidden = !list; $('#reader').hidden = list; $('#toContents').hidden = list;
  if (list){ contents(); scrollTo(0,0); return; }
  const [c,id] = location.hash.slice(1).split('/');
  const chapter = CHAPTERS.find(x=>x.id===c) ?? CHAPTERS[0];
  const type = chapter.types.find(x=>x.id===id) ?? chapter.types[0];
  open(type, type.a[2]);
  scrollTo(0,0);
};
addEventListener('hashchange', route);
addEventListener('resize', ()=>{ if (!onContents()) draw(); });
buildTools();
state = fresh();
pressLang();
$('#motion').setAttribute('aria-pressed', motion);
document.body.classList.toggle('still', !motion);
route();
document.fonts?.ready.then(()=>{ if (!onContents()) draw(); });
