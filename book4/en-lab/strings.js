// all strings the labs can show that look Hinglish; writes one numbered file per chapter
const fs=require("fs");const r=f=>fs.readFileSync(f,"utf8");
const hing=/\b(hai|hain|ka|ki|ke|ko|nahi|se|aur|mein|kya|kyun|karo|karta|karte|banta|bante|banao|wala|wale|wali|par|bhi|sirf|ya|hota|hoti|tak|phir|chahiye|lo|dono|zyada|kam|tez|dheere|gaya|safed|peela|laal|jata|jati|jate|hoga|hui|saath|garam|thanda|liye|koi|sabse|bina|pehle|baad|lekar|yeh|woh|isliye|kyunki|jaisa|rang|banega|banti|ghulta|nikalta|nikalti|gandh|heat do|dikhega|milao|banata|deta|hone|karne|tootta|judta|alag|ek|apne|jalao|paani|kuch|saare|yahan|jab|agar|raha|rahe|rehta|sakta|sakte|diya|liya|wapas|andar|upar|neeche|taraf|mil|milta|milti)\b/i;
const seen=new Set(), files={};
for (const n of ["alcohols","haloalkanes","carbonyl","amines","hydrocarbons","biomolecules"]) {
  const {CHAPTER,products}=new Function(r("core.js")+r(`ch-${n}.js`)+";return {CHAPTER,products}")();
  const out=[]; const add=t=>{ if(typeof t==="string" && hing.test(t) && !seen.has(t)){seen.add(t);out.push(t);} };
  add(CHAPTER.title); add(CHAPTER.intro); CHAPTER.missions.forEach(m=>add(m[0]));
  Object.values(CHAPTER.compounds).forEach(c=>{add(c.name);add(c.sub)});
  for (const g of CHAPTER.reagents) { [g.g,g.n,g.need,g.cond].forEach(add);
    for (const cid in CHAPTER.compounds) for (const h of [false,true]) { const x=g.run(cid,h);
      [x.eq,x.see,x.alt,x.bond,x.exam,x.cond].forEach(add); x.why.forEach(add); (x.made||products(x.eq)).forEach(p=>{add(p[0]);add(p[1])}); } }
  files[n]=out;
}


console.log(JSON.stringify(files));
