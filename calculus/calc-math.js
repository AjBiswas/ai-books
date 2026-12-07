/* Typed expressions to functions, with a small parser and no eval. Shared by the page and the test. */
const FN = {asin:Math.asin, acos:Math.acos, atan:Math.atan, cosec:x=>1/Math.sin(x), sec:x=>1/Math.cos(x), cot:x=>1/Math.tan(x), sin:Math.sin, cos:Math.cos, tan:Math.tan, sqrt:Math.sqrt, log:Math.log, ln:Math.log, exp:Math.exp, abs:Math.abs};

function compile(src){
  const t = src.toLowerCase().replace(/\s+/g,'').match(/\d*\.?\d+|sqrt|asin|acos|atan|cosec|sec|cot|sin|cos|tan|log|ln|exp|abs|pi|[xe()+\-*\/^]|./g) || [];
  let i = 0;
  const bad = () => { throw new Error('bad expression'); };
  const eat = c => t[i]===c ? (i++, true) : false;
  const sum = () => { let a = prod(); while (t[i]==='+'||t[i]==='-'){ const op=t[i++], l=a, r=prod(); a = op==='+' ? x=>l(x)+r(x) : x=>l(x)-r(x); } return a; };
  /* a number, x or bracket right after a factor means multiply: 4x, 2(x+1) */
  const prod = () => { let a = unary(); while (i<t.length && !['+','-',')'].includes(t[i])){ const div = eat('/'); if (!div) eat('*'); const l=a, r=unary(); a = div ? x=>l(x)/r(x) : x=>l(x)*r(x); } return a; };
  const unary = () => { if (eat('-')){ const a = unary(); return x=>-a(x); } return power(); };
  const power = () => { const a = atom(); if (!eat('^')) return a; const b = unary(); return x=>a(x)**b(x); };
  const atom = () => {
    const k = t[i++];
    if (k===undefined) bad();
    if (k==='x') return x=>x;
    if (k==='pi') return ()=>Math.PI;
    if (k==='e') return ()=>Math.E;
    if (k==='('){ const a = sum(); if (!eat(')')) bad(); return a; }
    if (Object.hasOwn(FN,k)){ if (t[i]!=='(') bad(); const a = atom(); return x=>FN[k](a(x)); }
    const n = Number(k); if (Number.isNaN(n)) bad(); return ()=>n;
  };
  const f = sum(); if (i<t.length) bad();
  return f;
}

/* "3/2", "e^6", "ln(3)" give a number; "dne" gives null; anything else gives NaN */
function parseAnswer(s){
  const t = s.trim().toLowerCase();
  if (['dne','does not exist','no limit'].includes(t)) return null;
  if (!t || t.includes('x') && !t.includes('exp')) return NaN;
  try { return compile(t)(0); } catch { return NaN; }
}

/* numeric tools: used to draw tangents and areas, and by the test to check every answer */
const D = (f,x,h=1e-5) => (f(x+h)-f(x-h))/(2*h);
const D2 = (f,x,h=1e-4) => (f(x+h)-2*f(x)+f(x-h))/(h*h);
function integral(f,a,b,n=2000){
  const h = (b-a)/n; let s = f(a)+f(b);
  for (let i=1;i<n;i++) s += (i%2?4:2)*f(a+i*h);
  return s*h/3;
}
/* y' = slope(x,y), from (x0,y0) to x1 */
function rk4(slope,x0,y0,x1,n=2000){
  const h = (x1-x0)/n; let x = x0, y = y0;
  for (let i=0;i<n;i++){
    const a = slope(x,y), b = slope(x+h/2,y+h*a/2), c = slope(x+h/2,y+h*b/2), d = slope(x+h,y+h*c);
    y += h*(a+2*b+2*c+d)/6; x += h;
  }
  return y;
}
function maximise(f,lo,hi){
  for (let i=0;i<200;i++){ const p = lo+(hi-lo)/3, q = hi-(hi-lo)/3; if (f(p)<f(q)) lo = p; else hi = q; }
  return (lo+hi)/2;
}

/* A typed expression is right when it agrees with the target at several points.
   For an integral the student's derivative must match, so any constant is accepted. */
function sameFunction(src, target, byDerivative, points){
  let u;
  try { u = compile(byDerivative ? src.replace(/\+\s*c\s*$/i,'') : src); } catch { return null; }
  const got = byDerivative ? x=>D(u,x) : u;
  let used = 0;
  for (const x of points){
    const w = target(x), g = got(x);
    if (!Number.isFinite(w)) continue;
    if (!(Math.abs(g-w) <= 1e-4*Math.max(1,Math.abs(w)))) return false;
    used++;
  }
  return used >= 3;
}
const POINTS = [.23,.41,.57,.73,.89,1.13,1.37];

const CHAPTERS = [];
