/* Limits chapter: one entry per question type. Every type builds its own question,
   the reading of the question, the solution lines and the graph from one number a.
   Text pairs are [English, Hinglish]. */
const frac = (n,d) => `<span class="f"><span>${n}</span><span>${d}</span></span>`;
const sup = (b,p) => `${b}<sup>${p}</sup>`;
const arrow = to => to===Infinity ? '∞' : to===Math.PI/2 ? 'π/2' : to;
const lim = to => `lim<sub>x→${arrow(to)}</sub> `;
const L = to => `L = ${lim(to)}`;
const n = v => Number(v.toPrecision(4));
const GIVEN = ['Given question','Diya hua sawaal'];
const SUB = ['Direct substitution','Seedha value daali'];

/* expr: [template, numeric function]; or top and bot for a fraction. X marks where the value goes. */
const TYPES = [
{ id:'factor', name:['0/0: factorise','0/0: factorise'], a:[1,9,3],
  idea:['Both top and bottom become 0 at the same point. That means they share a factor. Remove it.','Upar aur neeche dono ek hi point par 0 hote hain. Matlab dono me ek common factor hai. Use hatao.'],
  make:['Pick a number a. Write any polynomial that is 0 at a on the top, and (x − a) below.','Ek number a lo. Upar aisa polynomial likho jo a par 0 ho, neeche (x − a).'],
  at:a=>a, ans:a=>3*a*a,
  top:a=>[`X³ − ${a**3}`, x=>x**3-a**3], bot:a=>[`X − ${a}`, x=>x-a],
  tool:['a³ − b³ = (a − b)(a² + ab + b²)','a³ − b³ = (a − b)(a² + ab + b²)'],
  steps:a=>[
    [L(a)+frac(`x³ − ${a**3}`,`x − ${a}`), GIVEN],
    [L(a)+frac(`(x − ${a})(x² + ${a}x + ${a*a})`,`x − ${a}`), ['a³ − b³ = (a − b)(a² + ab + b²)','a³ − b³ = (a − b)(a² + ab + b²)']],
    [L(a)+`(x² + ${a}x + ${a*a})`, [`Cancel (x − ${a}). It is not 0, because x only comes near ${a}`,`(x − ${a}) cancel. Ye 0 nahi, kyunki x sirf ${a} ke paas aata hai`]],
    [`L = ${a*a} + ${a*a} + ${a*a} = ${3*a*a}`, SUB]] },

{ id:'power', name:['Power formula','Power formula'], a:[2,9,5],
  idea:['(xⁿ − aⁿ)/(x − a) is so common that its answer is a formula: n·aⁿ⁻¹.','(xⁿ − aⁿ)/(x − a) itna common hai ki iska seedha formula hai: n·aⁿ⁻¹.'],
  make:['Choose any power n and any number a, then write (xⁿ − aⁿ)/(x − a).','Koi bhi power n aur number a lo, phir (xⁿ − aⁿ)/(x − a) likho.'],
  at:()=>1, ans:a=>a,
  top:a=>[`X^${a} − 1`, x=>x**a-1], bot:()=>['X − 1', x=>x-1],
  tool:['Standard limit: (xⁿ − aⁿ)/(x − a) → n·aⁿ⁻¹','Standard limit: (xⁿ − aⁿ)/(x − a) → n·aⁿ⁻¹'],
  steps:a=>[
    [L(1)+frac(sup('x',a)+' − 1','x − 1'), GIVEN],
    [L(1)+frac(sup('x',a)+' − '+sup('1',a),'x − 1'), ['1 = 1ⁿ, so the formula shape appears','1 = 1ⁿ, isse formula wali shakal ban gayi']],
    [`L = ${a} × ${sup('1',a-1)}`, ['(xⁿ − aⁿ)/(x − a) → n·aⁿ⁻¹, with n = '+a+', a = 1','(xⁿ − aⁿ)/(x − a) → n·aⁿ⁻¹, yahan n = '+a+', a = 1']],
    [`L = ${a}`, ['1 to any power is 1','1 ki koi bhi power 1 hoti hai']]] },

{ id:'root', name:['Rationalise','Rationalise'], a:[1,9,3],
  idea:['A square root minus a number gives 0/0. Multiply by the conjugate to remove the root.','Root minus number se 0/0 banta hai. Conjugate se multiply karke root hatao.'],
  make:['Take √(x + a²) − a on top. At x = 0 it is automatically 0.','Upar √(x + a²) − a lo. x = 0 par ye apne aap 0 hota hai.'],
  at:()=>0, ans:a=>1/(2*a),
  top:a=>[`√(X + ${a*a}) − ${a}`, x=>Math.sqrt(x+a*a)-a], bot:()=>['X', x=>x],
  tool:['Conjugate: (p − q)(p + q) = p² − q²','Conjugate: (p − q)(p + q) = p² − q²'],
  steps:a=>{ const r=`√(x + ${a*a})`; return [
    [L(0)+frac(`${r} − ${a}`,'x'), GIVEN],
    [L(0)+frac(`(${r} − ${a})(${r} + ${a})`,`x (${r} + ${a})`), ['Multiply top and bottom by the conjugate','Upar aur neeche conjugate se multiply']],
    [L(0)+frac(`x + ${a*a} − ${a*a}`,`x (${r} + ${a})`), ['(p − q)(p + q) = p² − q²','(p − q)(p + q) = p² − q²']],
    [L(0)+frac(1,`${r} + ${a}`), ['Cancel x. It is not 0','x cancel. Ye 0 nahi hai']],
    [`L = ${frac(1,`${a} + ${a}`)} = ${frac(1,2*a)}`, SUB]]; } },

{ id:'sine', name:['sin x / x','sin x / x'], a:[1,9,3],
  idea:['For a tiny angle t in radians, sin t is almost t. So sin t / t goes to 1.','Chhote angle t (radians) ke liye sin t lagbhag t hai. Isliye sin t / t → 1.'],
  make:['Write sin(ax) over bx. The answer is always a/b.','sin(ax) ko bx se divide karo. Answer hamesha a/b.'],
  at:()=>0, ans:a=>a/2,
  top:a=>[`sin ${a}X`, x=>Math.sin(a*x)], bot:()=>['2X', x=>2*x],
  tool:['Standard limit: sin t / t → 1','Standard limit: sin t / t → 1'],
  steps:a=>[
    [L(0)+frac(`sin ${a}x`,'2x'), GIVEN],
    [L(0)+frac(a,2)+' × '+frac(`sin ${a}x`,`${a}x`), [`Multiply and divide by ${a}, so the angle matches the bottom`,`${a} se multiply aur divide, taaki angle aur neeche same ho`]],
    [`L = ${frac(a,2)} × 1`, [`sin t / t → 1, with t = ${a}x`,`sin t / t → 1, yahan t = ${a}x`]],
    [`L = ${frac(a,2)}`, ['Arithmetic','Hisaab']]] },

{ id:'cosine', name:['1 − cos','1 − cos'], a:[1,9,4],
  idea:['Turn 1 − cos into sin² with the half angle formula, then use sin t / t.','Half angle formula se 1 − cos ko sin² banao, phir sin t / t lagao.'],
  make:['Write 1 − cos(ax) over x². The answer is a²/2.','1 − cos(ax) ko x² se divide karo. Answer a²/2.'],
  at:()=>0, ans:a=>a*a/2,
  top:a=>[`1 − cos ${a}X`, x=>1-Math.cos(a*x)], bot:()=>['X²', x=>x*x],
  tool:['1 − cos 2θ = 2 sin² θ','1 − cos 2θ = 2 sin² θ'],
  steps:a=>[
    [L(0)+frac(`1 − cos ${a}x`,'x²'), GIVEN],
    [L(0)+frac(`2 sin² (${a}x/2)`,'x²'), ['1 − cos 2θ = 2 sin² θ','1 − cos 2θ = 2 sin² θ']],
    [L(0)+frac(a*a,2)+' × ('+frac(`sin (${a}x/2)`,`${a}x/2`)+')²', [`Multiply and divide by (${a}/2)²`,`(${a}/2)² se multiply aur divide`]],
    [`L = ${frac(a*a,2)} × 1²`, ['sin t / t → 1','sin t / t → 1']],
    [`L = ${frac(a*a,2)}`, ['Arithmetic','Hisaab']]] },

{ id:'expo', name:['Exponential','Exponential'], a:[2,9,3],
  idea:['Near 0, the curve aˣ rises with slope ln a. So (aˣ − 1)/x goes to ln a.','0 ke paas aˣ curve ki slope ln a hoti hai. Isliye (aˣ − 1)/x → ln a.'],
  make:['Choose any base a and write (aˣ − 1)/x.','Koi bhi base a lo aur (aˣ − 1)/x likho.'],
  at:()=>0, ans:a=>Math.log(a), shown:a=>`ln ${a}`,
  top:a=>[`${a}^X − 1`, x=>a**x-1], bot:()=>['X', x=>x],
  tool:['Standard limit: (aˣ − 1)/x → ln a','Standard limit: (aˣ − 1)/x → ln a'],
  steps:a=>[
    [L(0)+frac(sup(a,'x')+' − 1','x'), GIVEN],
    [`L = ln ${a}`, ['(aˣ − 1)/x → ln a','(aˣ − 1)/x → ln a']]] },

{ id:'log', name:['Logarithm','Logarithm'], a:[1,9,3],
  idea:['For tiny t, ln(1 + t) is almost t.','Chhote t ke liye ln(1 + t) lagbhag t hai.'],
  make:['Write ln(1 + ax) over x. The answer is a.','ln(1 + ax) ko x se divide karo. Answer a.'],
  at:()=>0, ans:a=>a,
  top:a=>[`ln(1 + ${a}X)`, x=>Math.log(1+a*x)], bot:()=>['X', x=>x],
  tool:['Standard limit: ln(1 + t)/t → 1','Standard limit: ln(1 + t)/t → 1'],
  steps:a=>[
    [L(0)+frac(`ln(1 + ${a}x)`,'x'), GIVEN],
    [L(0)+a+' × '+frac(`ln(1 + ${a}x)`,`${a}x`), [`Multiply and divide by ${a}`,`${a} se multiply aur divide`]],
    [`L = ${a} × 1`, [`ln(1 + t)/t → 1, with t = ${a}x`,`ln(1 + t)/t → 1, yahan t = ${a}x`]],
    [`L = ${a}`, ['Arithmetic','Hisaab']]] },

{ id:'infinity', name:['x → ∞','x → ∞'], a:[1,9,4],
  idea:['When x is huge, only the highest power matters. Divide everything by it.','x bahut bada ho to sirf sabse badi power matter karti hai. Sabko usse divide karo.'],
  make:['Make top and bottom the same degree. The answer is the ratio of the leading numbers.','Upar neeche ki degree same rakho. Answer leading numbers ka ratio hoga.'],
  at:()=>Infinity, ans:a=>a/2,
  top:a=>[`${a}X² + 3X`, x=>a*x*x+3*x], bot:()=>['2X² + 1', x=>2*x*x+1],
  tool:['Divide by the highest power; 1/x → 0','Sabse badi power se divide; 1/x → 0'],
  steps:a=>[
    [L(Infinity)+frac(`${a}x² + 3x`,'2x² + 1'), GIVEN],
    [L(Infinity)+frac(`${a} + 3/x`,'2 + 1/x²'), ['Divide top and bottom by x²','Upar aur neeche x² se divide']],
    [`L = ${frac(`${a} + 0`,'2 + 0')}`, ['1/x → 0 and 1/x² → 0 as x → ∞','x → ∞ par 1/x → 0 aur 1/x² → 0']],
    [`L = ${frac(a,2)}`, ['Arithmetic','Hisaab']]] },

{ id:'minus', name:['∞ − ∞','∞ − ∞'], a:[1,9,6],
  idea:['Two huge numbers subtracted can leave anything. Turn the difference into a fraction.','Do bahut bade numbers ka antar kuch bhi ho sakta hai. Antar ko fraction banao.'],
  make:['Write √(x² + ax) − x. The answer is a/2.','√(x² + ax) − x likho. Answer a/2.'],
  at:()=>Infinity, ans:a=>a/2,
  expr:a=>[`√(X² + ${a}X) − X`, x=>Math.sqrt(x*x+a*x)-x],
  tool:['Multiply by the conjugate','Conjugate se multiply'],
  steps:a=>{ const r=`√(x² + ${a}x)`; return [
    [L(Infinity)+`(${r} − x)`, GIVEN],
    [L(Infinity)+frac(`(${r} − x)(${r} + x)`,`${r} + x`), ['Multiply and divide by the conjugate','Conjugate se multiply aur divide']],
    [L(Infinity)+frac(`${a}x`,`${r} + x`), ['(p − q)(p + q) = p² − q²','(p − q)(p + q) = p² − q²']],
    [L(Infinity)+frac(a,`√(1 + ${a}/x) + 1`), ['Divide top and bottom by x (x is positive)','Upar neeche x se divide (x positive hai)']],
    [`L = ${frac(a,'1 + 1')} = ${frac(a,2)}`, [`${a}/x → 0`,`${a}/x → 0`]]]; } },

{ id:'onepow', name:['1 to power ∞','1 ki power ∞'], a:[1,4,2],
  idea:['A number near 1 raised to a huge power is not simply 1. It leads to a power of e.','1 ke paas wale number ki bahut badi power seedha 1 nahi hoti. Answer e ki power me aata hai.'],
  make:['Write (1 + ax) to the power b/x. The answer is e to the ab.','(1 + ax) ki power b/x likho. Answer e ki power ab.'],
  at:()=>0, ans:a=>Math.exp(2*a), shown:a=>sup('e',2*a), type:a=>`e^${2*a}`,
  expr:a=>[`(1 + ${a}X)^(2/X)`, x=>(1+a*x)**(2/x)],
  tool:['1^∞ form: lim (1 + u)^(1/u) = e','1^∞ form: lim (1 + u)^(1/u) = e'],
  steps:a=>[
    [L(0)+sup(`(1 + ${a}x)`,'2/x'), GIVEN],
    [L(0)+sup(`[ (1 + ${a}x)<sup>1/(${a}x)</sup> ]`,2*a), [`2/x = (1/(${a}x)) × ${2*a}; power rule (pᵐ)ⁿ = pᵐⁿ`,`2/x = (1/(${a}x)) × ${2*a}; power rule (pᵐ)ⁿ = pᵐⁿ`]],
    [`L = ${sup('e',2*a)}`, [`(1 + u)^(1/u) → e, with u = ${a}x`,`(1 + u)^(1/u) → e, yahan u = ${a}x`]]] },

{ id:'lhopital', name:['L’Hôpital','L’Hôpital'], a:[1,6,2],
  idea:['If you get 0/0 or ∞/∞, you may differentiate top and bottom separately and try again.','0/0 ya ∞/∞ aaye to upar aur neeche ko alag alag differentiate karke phir try karo.'],
  make:['Take e^(ax) − 1 − ax over x². It stays 0/0 even after one derivative.','e^(ax) − 1 − ax ko x² se divide karo. Ek derivative ke baad bhi 0/0 rehta hai.'],
  at:()=>0, ans:a=>a*a/2,
  top:a=>[`e^(${a}X) − 1 − ${a}X`, x=>Math.expm1(a*x)-a*x], bot:()=>['X²', x=>x*x],
  tool:['L’Hôpital: lim f/g = lim f′/g′ for 0/0','L’Hôpital: 0/0 par lim f/g = lim f′/g′'],
  steps:a=>{ const e=sup('e',`${a}x`); return [
    [L(0)+frac(`${e} − 1 − ${a}x`,'x²'), GIVEN],
    [L(0)+frac(`${a}${e} − ${a}`,'2x'), ['L’Hôpital rule (form 0/0): differentiate top and bottom','L’Hôpital rule (0/0 form): upar neeche differentiate']],
    [L(0)+frac(`${a*a}${e}`,'2'), ['Still 0/0, so L’Hôpital rule once more','Abhi bhi 0/0, to L’Hôpital ek baar aur']],
    [`L = ${frac(a*a,2)}`, ['Direct substitution, e⁰ = 1','Seedha value daali, e⁰ = 1']]]; } },

{ id:'series', name:['Find the constant','Constant nikalo'], a:[1,6,2],
  idea:['JEE favourite: a constant k is unknown and the limit must stay finite. Expand sin into its series.','JEE ka favourite: constant k unknown hai aur limit finite honi chahiye. sin ko series me kholo.'],
  make:['Put an unknown k where one value alone stops the fraction from blowing up.','Aisi jagah unknown k rakho jahan sirf ek value par fraction infinite hone se bache.'],
  at:()=>0, ans:a=>a, unknown:true,
  top:a=>[`sin ${a}X − ${a}X`, x=>Math.sin(a*x)-a*x], bot:()=>['X³', x=>x**3],
  question:a=>`${lim(0)}${frac(`sin ${a}x − kx`,'x³')} is finite. k = ?`,
  tool:['Series: sin t = t − t³/6 + …','Series: sin t = t − t³/6 + …'],
  steps:a=>[
    [L(0)+frac(`sin ${a}x − kx`,'x³'), GIVEN],
    [L(0)+frac(`(${a}x − ${a**3}x³/6 + …) − kx`,'x³'), [`sin t = t − t³/6 + …, with t = ${a}x`,`sin t = t − t³/6 + …, yahan t = ${a}x`]],
    [L(0)+`[ ${frac(`${a} − k`,'x²')} − ${frac(a**3,6)} + … ]`, ['Divide each term by x³','Har term ko x³ se divide']],
    [`${a} − k = 0, so k = ${a}`, ['(a − k)/x² blows up unless its top is 0','(a − k)/x² infinite ho jayega jab tak upar 0 na ho']],
    [`L = −${frac(a**3,6)}`, ['The remaining terms go to 0','Baaki terms 0 ho jate hain']]] },

{ id:'squeeze', name:['Squeeze theorem','Sandwich theorem'], a:[1,9,1],
  idea:['If a function is trapped between two functions that meet at one value, it must go there too.','Function do functions ke beech phansa ho aur dono ek value par milein, to use bhi wahin jana padega.'],
  make:['Multiply a wildly oscillating sine by something that goes to 0.','Tez oscillate karte sine ko kisi 0 hone wali cheez se multiply karo.'],
  at:()=>0, ans:()=>0,
  expr:a=>[`X² sin(${a}/X)`, x=>x*x*Math.sin(a/x)], walls:[x=>x*x, x=>-x*x], span:()=>.6,
  tool:['Sandwich: g ≤ f ≤ h and lim g = lim h','Sandwich: g ≤ f ≤ h aur lim g = lim h'],
  steps:a=>[
    [L(0)+`x² sin(${a}/x)`, GIVEN],
    [`−1 ≤ sin(${a}/x) ≤ 1`, ['sin of any angle lies between −1 and 1','Kisi bhi angle ka sin −1 aur 1 ke beech']],
    [`−x² ≤ x² sin(${a}/x) ≤ x²`, ['Multiply by x², which is never negative','x² se multiply, jo negative nahi hota']],
    [`lim (−x²) = 0 = lim x²`, SUB],
    [`L = 0`, ['Sandwich theorem','Sandwich theorem']]] },

{ id:'sides', name:['Left and right','Left aur right'], a:[1,6,2],
  idea:['A limit exists only when the left side and the right side agree.','Limit tabhi exist karti hai jab left aur right dono same value dein.'],
  make:['Use [x], the greatest integer function, at a whole number. It always jumps there.','[x] (greatest integer function) ko poore number par lo. Wahan ye hamesha jump karta hai.'],
  at:a=>a, ans:()=>null, shown:()=>'DNE',
  expr:()=>['[X]', Math.floor],
  question:a=>`${lim(a)}[x]  ([x] = greatest integer ≤ x)`,
  tool:['Limit exists only if LHL = RHL','Limit tabhi jab LHL = RHL'],
  steps:a=>[
    [L(a)+'[x]', GIVEN],
    [`LHL = lim<sub>x→${a}⁻</sub> [x] = ${a-1}`, [`Just left of ${a}, the greatest integer is ${a-1}`,`${a} ke thoda left, greatest integer ${a-1}`]],
    [`RHL = lim<sub>x→${a}⁺</sub> [x] = ${a}`, [`Just right of ${a}, the greatest integer is ${a}`,`${a} ke thoda right, greatest integer ${a}`]],
    [`LHL ≠ RHL, so L does not exist (DNE)`, ['Existence of limit: LHL = RHL','Limit ke exist karne ki shart: LHL = RHL']]] },
];

/* the number the function reaches, whatever its shape */
const value = (T,a) => T.expr ? T.expr(a)[1] : (x => T.top(a)[1](x) / T.bot(a)[1](x));
const question = (T,a) => T.question ? T.question(a) : T.steps(a)[0][0].replace('L = ','');

/* How to read the question: given, asked, what direct substitution gives, which tool */
function reading(T,a){
  const at = T.at(a), where = arrow(at);
  const e = T.expr ? T.expr(a) : null;
  let form;
  if (T.form) form = T.form;
  else if (T.id==='sides') form = [`[x] jumps at ${a}`,`[x] ${a} par jump karta hai`];
  else if (T.id==='squeeze') form = [`0 × (something that keeps oscillating)`,`0 × (jo oscillate karta rehta hai)`];
  else if (T.id==='onepow') form = ['1^∞ form (indeterminate)','1^∞ form (indeterminate)'];
  else if (T.id==='minus') form = ['∞ − ∞ form (indeterminate)','∞ − ∞ form (indeterminate)'];
  else if (at===Infinity) form = ['∞/∞ form (indeterminate)','∞/∞ form (indeterminate)'];
  else form = ['0/0 form (indeterminate)','0/0 form (indeterminate)'];
  return [
    [['What is given','Kya diya hai'], e ? [`The expression ${question(T,a)}`,`Expression ${question(T,a)}`] : [`A fraction: ${question(T,a)}`,`Ek fraction: ${question(T,a)}`]],
    [['What is asked','Kya poocha hai'], T.unknown ? [`The k that keeps the value finite as x → ${where}`,`Wo k jisse x → ${where} par value finite rahe`] : [`The value approached as x → ${where}`,`x → ${where} par kis value ke paas jata hai`]],
    [['Try x directly','Seedha x daal kar dekho'], form],
    [['Which tool','Kaunsa hathiyar'], T.tool],
  ];
}

CHAPTERS.push({id:'limits', name:'Limits', types:TYPES.map(T=>({mode:'limit', ...T}))});
