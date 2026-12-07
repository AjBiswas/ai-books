/* node calculus/test.js : every question type, for every allowed number, is checked numerically */
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const files = [...html.matchAll(/<script src="([^"]+)">/g)].map(m=>m[1]).filter(f=>f!=='calc.js');
const code = files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n;\n') +
  '\n;globalThis.api = {CHAPTERS, compile, parseAnswer, sameFunction, POINTS, D, value, reading, question};';
const box = {console}; vm.createContext(box); vm.runInContext(code, box);
const {CHAPTERS, compile, parseAnswer, sameFunction, POINTS, D, value, reading, question} = box.api;

const fails = [];
let types = 0, questions = 0;
const close = (got,want) => got===null||want===null ? got===want : Math.abs(got-want) <= .01*Math.max(1,Math.abs(want));
for (const C of CHAPTERS){
  assert(new Set(C.types.map(T=>T.id)).size===C.types.length, `duplicate id in ${C.id}`);
  for (const T of C.types){
    types++;
    for (let a=T.a[0]; a<=T.a[1]; a++){
      questions++;
      const tag = `${C.id}/${T.id} a=${a}`;
      const check = (ok,msg) => { if (!ok) fails.push(`${tag}: ${msg}`); };
      try {
        const steps = T.steps(a);
        for (const [eq,rule] of steps){
          check(/[=≤≥≠≈∈→:<>]|&lt;|&gt;/.test(eq.replace(/<[^>]*>/g,'')), `line has one side only: ${eq}`);
          check(rule && String(rule).length, 'line without a rule');
        }
        const text = JSON.stringify([steps, T.idea, T.make, T.name, T.mode==='limit' ? [reading(T,a), question(T,a)] : [T.q(a), T.ask, T.think, T.tool]]);
        check(!/undefined|NaN|\[object|null,null/.test(text), 'broken text: '+text.match(/.{0,30}(undefined|NaN|\[object|null,null).{0,20}/)?.[0]);
        check(!text.includes('null'), 'missing text');
        if (T.mode==='limit'){
          const f = value(T,a), at = T.at(a), want = T.ans(a);
          const near = h => at===Infinity ? f(1/h) : f(at+h);
          if (T.id==='sides' || T.jump) check(f(at-1e-6)!==f(at+1e-6) && want===null, 'expected a jump');
          else if (T.unknown) check(close(near(1e-3), -(a**3)/6), 'series value');
          else {
            const h = at===Infinity ? 1e-6 : 1e-4;
            check(close(near(h),want), `limit ${near(h)} != ${want}`);
            if (at!==Infinity) check(close(near(-h),want), `left limit ${near(-h)} != ${want}`);
          }
        } else if (T.target){
          const pts = T.points ?? POINTS;
          check(sameFunction(T.F(a), T.target(a), T.byDerivative, pts)===true, `shown answer ${T.F(a)} does not match`);
          if (T.verify) check(pts.every(x=>Math.abs(T.verify(a)(x))<1e-4), 'verify failed');
        } else check(close(T.check(a), T.ans(a)), `check ${T.check(a)} != answer ${T.ans(a)}`);
        if (T.type) check(close(parseAnswer(T.type(a)), T.ans(a)), 'typed form');
        if (T.mode!=='limit'){
          const [x0,x1] = T.x(a), f = T.g(a)[1];
          let finite = 0; for (let i=0;i<=40;i++) if (Number.isFinite(f(x0+(x1-x0)*i/40))) finite++;
          check(x1>x0 && finite>10, 'graph is mostly empty');
        }
      } catch (e){ check(false, e.message); }
    }
  }
}
assert.strictEqual(parseAnswer('3/2'), 1.5);
assert.strictEqual(parseAnswer('DNE'), null);
assert(Number.isNaN(parseAnswer('abc')) && Number.isNaN(parseAnswer('')));
assert.strictEqual(compile('-x^2')(3), -9);
assert.strictEqual(compile('2(x+1)x')(2), 12);
for (const bad of ['alert(1)','x+','sin x','constructor']) assert.throws(()=>compile(bad), bad);
assert.strictEqual(sameFunction('x^3/3 + c', x=>x*x, true, POINTS), true);
assert.strictEqual(sameFunction('x^3', x=>x*x, true, POINTS), false);
if (fails.length){ console.log(fails.slice(0,40).join('\n')); console.log(`FAILED: ${fails.length}`); process.exit(1); }
console.log(`ok: ${CHAPTERS.length} chapters, ${types} question types, ${questions} questions`);
