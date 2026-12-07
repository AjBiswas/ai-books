// Real skeletal structures. Each entry states its molecular formula; the build check counts the atoms.
// "·" is a carbon vertex with its hydrogens implied. Loaded after all lesson files.
const STRUCT = (() => {
  const S = {};
  const add = (name, formula, atoms, bonds, rep) => { S[name] = { formula, m: mol(atoms, bonds), rep: rep || atoms.split(":")[0] }; };
  // benzene ring, flat sides top and bottom (c1 points right) / pointed top (a1 points up)
  const FLAT = "c1:·@1,0 c2:·@0.5,-0.87 c3:·@-0.5,-0.87 c4:·@-1,0 c5:·@-0.5,0.87 c6:·@0.5,0.87";
  const FLATB = "c1=c2 c2-c3 c3=c4 c4-c5 c5=c6 c6-c1";
  const UP = "a1:·@0,-1 a2:·@0.87,-0.5 a3:·@0.87,0.5 a4:·@0,1 a5:·@-0.87,0.5 a6:·@-0.87,-0.5";
  const UPB = "a1-a2 a2=a3 a3-a4 a4=a5 a5-a6 a6=a1";
  const NAPH = UP + " b1:·@1.73,-1 b2:·@2.6,-0.5 b3:·@2.6,0.5 b4:·@1.73,1";
  const NAPHB = "a5=a6 a6-a1 a1=a2 a2-a3 a3=a4 a4-a5 a2-b1 b1=b2 b2-b3 b3=b4 b4-a3";

  add("aniline", "C₆H₇N", FLAT + " n:NH₂@2,0", FLATB + " c1-n", "c1");
  add("phenol", "C₆H₆O", FLAT + " o:OH@2,0", FLATB + " c1-o", "c1");
  add("styrene", "C₈H₈", FLAT + " v:·@2,0 w:·@2.5,-0.87", FLATB + " c1-v v=w", "c1");
  add("naphthol", "C₁₀H₈O", NAPH + " o:OH@3.47,-1", NAPHB + " b2-o", "a5");
  add("naphthyl", "C₁₀H₉N", NAPH + " n:NH₂@1.73,-2.1", NAPHB + " b1-n", "a5");
  add("anhydride", "C₈H₄O₃", UP + " k:·@1.85,-0.81 o:O@2.45,0 l:·@1.85,0.81 p:O@2.3,-1.75 q:O@2.3,1.75", UPB + " a2-k k-o o-l l-a3 k=p l=q", "a5");
  add("saccharin", "C₇H₅NO₃S", UP + " k:·@1.85,-0.81 n:NH@2.45,0 s:S@1.85,0.81 p:O@2.3,-1.75 q:O@1.5,1.9 r:O@2.9,1.4", UPB + " a2-k k-n n-s s-a3 k=p s=q s=r", "a5");
  add("aspirin", "C₉H₈O₄", FLAT + " k:·@2,0 p:O@2.5,-0.87 h:OH@2.5,0.87 e:O@1,-1.73 f:·@0.5,-2.6 g:O@-0.55,-2.6 m:CH₃@1,-3.47", FLATB + " c1-k k=p k-h c2-e e-f f=g f-m", "c4");
  add("paracetamol", "C₈H₉NO₂", FLAT + " h:OH@-2,0 n:NH@2,0 k:·@2.5,-0.87 p:O@2,-1.73 m:CH₃@3.55,-0.87", FLATB + " c4-h c1-n n-k k=p k-m", "c4");
  add("caprolactam", "C₆H₁₁NO", "k:·@0.5,-1.1 n:NH@-0.5,-1.1 a:·@-1.15,-0.3 b:·@-0.9,0.7 c:·@0,1.15 d:·@0.9,0.7 e:·@1.15,-0.3 o:O@1,-2.05", "k-n n-a a-b b-c c-d d-e e-k k=o", "k");
  add("camphor", "C₁₀H₁₆O", "c1:·@0,-0.4 c2:·@1.2,0.4 c3:·@1.2,1.6 c4:·@0,2.4 c5:·@-0.6,1.5 c6:·@-0.6,0.5 c7:·@-2,1 m:CH₃@0,-1.5 o:O@2.3,0 x:CH₃@-3.1,0.4 y:CH₃@-3.1,1.6",
    "c1-c2 c2-c3 c3-c4 c4-c5 c5-c6 c6-c1 c1-c7 c7-c4 c1-m c2=o c7-x c7-y", "c4");
  add("phenylcyclohexanol", "C₁₂H₁₆O", "q:·@0,0 h1:·@-0.87,-0.5 h2:·@-1.73,0 h3:·@-1.73,1 h4:·@-0.87,1.5 h5:·@0,1 o:OH@0,-1.1 c4:·@1,0 c3:·@1.5,-0.87 c2:·@2.5,-0.87 c1:·@3,0 c6:·@2.5,0.87 c5:·@1.5,0.87",
    "q-h1 h1-h2 h2-h3 h3-h4 h4-h5 h5-q q-o q-c4 c4=c3 c3-c2 c2=c1 c1-c6 c6=c5 c5-c4", "q");
  add("terpineol", "C₁₀H₁₈O", "r1:·@1,0 r2:·@0.5,-0.87 r3:·@-0.5,-0.87 r4:·@-1,0 r5:·@-0.5,0.87 r6:·@0.5,0.87 m:CH₃@-2.1,0 q:·@2.1,0 o:OH@3.2,0 x:CH₃@2.1,-1.1 y:CH₃@2.1,1.1",
    "r1-r2 r2-r3 r3=r4 r4-r5 r5-r6 r6-r1 r4-m r1-q q-o q-x q-y", "r1");
  add("glucose", "C₆H₁₂O₆", "o:O@1,-0.7 c1:·@2,0 c2:·@1.2,0.9 c3:·@-0.2,0.9 c4:·@-1,0 c5:·@-0.2,-0.7 c6:·@-0.6,-1.7 h6:OH@-1.7,-1.7 h1:OH@3.1,0 h2:OH@1.4,2 h3:OH@-0.5,2 h4:OH@-2.1,0",
    "o-c1 c1-c2 c2-c3 c3-c4 c4-c5 c5-o c5-c6 c6-h6 c1-h1 c2-h2 c3-h3 c4-h4", "c4");
  add("fructose", "C₆H₁₂O₆", "a:·@0,0 b:·@1,-0.6 c:·@2,0 d:·@3,-0.6 e:·@4,0 f:·@5,-0.6 h1:OH@-1.1,-0.4 o:O@1,-1.7 h3:OH@2,1.1 h4:OH@3,-1.7 h5:OH@4,1.1 h6:OH@6.1,-0.4",
    "a-b b-c c-d d-e e-f a-h1 b=o c-h3 d-h4 e-h5 f-h6", "b");
  add("pantolactone", "C₆H₁₀O₃", "o:O@1,0.6 k:·@0.6,-0.5 a:·@-0.6,-0.5 b:·@-1,0.7 c:·@0,1.5 p:O@1.4,-1.4 h:OH@-1.4,-1.4 x:CH₃@-2.1,0.5 y:CH₃@-1.6,1.8",
    "o-k k-a a-b b-c c-o k=p a-h b-x b-y", "k");
  add("brlactone", "C₅H₇BrO₂", "o:O@1,0.6 k:·@0.6,-0.5 a:·@-0.6,-0.5 b:·@-1,0.7 c:·@0,1.5 p:O@1.4,-1.4 m:·@0,2.7 x:Br@1.1,3.1",
    "o-k k-a a-b b-c c-o k=p c-m m-x", "k");
  add("aspartame", "C₁₄H₁₈N₂O₅", "n1:NH₂@-0.6,0 a:·@0.5,0 s:·@0.5,1.1 t:·@1.5,1.7 t1:O@2.5,1.1 t2:OH@1.5,2.8 k:·@1.5,-0.6 k1:O@1.5,-1.7 n2:NH@2.5,0 b:·@3.5,-0.6 e:·@4.5,0 e1:O@4.5,1.1 e2:O@5.5,-0.6 me:CH₃@6.6,0 z:·@3.5,-1.7 p1:·@3.5,-2.7 p2:·@4.37,-3.2 p3:·@4.37,-4.2 p4:·@3.5,-4.7 p5:·@2.63,-4.2 p6:·@2.63,-3.2",
    "n1-a a-s s-t t=t1 t-t2 a-k k=k1 k-n2 n2-b b-e e=e1 e-e2 e2-me b-z z-p1 p1=p2 p2-p3 p3=p4 p4-p5 p5=p6 p6-p1", "a");
  add("alitame", "C₁₄H₂₅N₃O₄S", "n1:NH₂@-0.6,0 a:·@0.5,0 s:·@0.5,1.1 t:·@1.5,1.7 t1:O@2.5,1.1 t2:OH@1.5,2.8 k:·@1.5,-0.6 k1:O@1.5,-1.7 n2:NH@2.5,0 b:·@3.5,-0.6 bm:CH₃@3.5,-1.7 l:·@4.5,0 l1:O@4.5,1.1 n3:NH@5.5,-0.6 q:·@6.6,-0.6 u:·@7.4,-1.5 sx:S@8.4,-0.6 w:·@7.4,0.3 m1:CH₃@6.5,-2.4 m2:CH₃@8,-2.5 m3:CH₃@6.5,1.2 m4:CH₃@8,1.3",
    "n1-a a-s s-t t=t1 t-t2 a-k k=k1 k-n2 n2-b b-bm b-l l=l1 l-n3 n3-q q-u u-sx sx-w w-q u-m1 u-m2 w-m3 w-m4", "a");
  add("sucralose", "C₁₂H₁₉Cl₃O₈", "o:O@1,-0.7 c1:·@2,0 c2:·@1.2,0.9 c3:·@-0.2,0.9 c4:·@-1,0 c5:·@-0.2,-0.7 c6:·@-0.6,-1.7 h6:OH@-1.7,-1.7 h2:OH@1.4,2 h3:OH@-0.5,2 cl4:Cl@-2.1,0 l:O@3.1,0 f2:·@4.2,0 fo:O@4.9,-1 f5:·@6,-0.5 f4:·@5.9,0.7 f3:·@4.8,1 f1:·@3.9,-1.2 cl1:Cl@3,-2 g3:OH@4.5,2.1 g4:OH@6.8,1.5 f6:·@7.1,-1.1 cl6:Cl@8.2,-0.7",
    "o-c1 c1-c2 c2-c3 c3-c4 c4-c5 c5-o c5-c6 c6-h6 c2-h2 c3-h3 c4-cl4 c1-l l-f2 f2-fo fo-f5 f5-f4 f4-f3 f3-f2 f2-f1 f1-cl1 f3-g3 f4-g4 f5-f6 f6-cl6", "c4");
  add("ranitidine", "C₁₃H₂₂N₄O₃S", "m1:CH₃@-3.6,-0.9 n1:N@-2.6,-0.3 m2:CH₃@-2.6,0.9 c:·@-1.6,-0.9 f5:·@-0.5,-0.3 fo:O@0.3,-1.1 f2:·@1.2,-0.4 f3:·@0.8,0.7 f4:·@-0.3,0.7 d:·@2.3,-0.9 s:S@3.3,-0.3 e:·@3.3,1 g:·@2.3,1.6 n2:NH@1.3,1 q:·@0.3,1.6 v:·@0.3,2.8 np:N⁺@-0.7,3.4 ox:O@-1.7,2.8 om:O⁻@-0.7,4.5 n3:NH@-0.7,1 m3:CH₃@-1.8,1.6",
    "m1-n1 n1-m2 n1-c c-f5 f5-fo fo-f2 f2=f3 f3-f4 f4=f5 f2-d d-s s-e e-g g-n2 n2-q q=v v-np np=ox np-om q-n3 n3-m3", "f2");
  add("thyroxine", "C₁₅H₁₁I₄NO₄", "h:OH@-2,0 c4:·@-1,0 c3:·@-0.5,-0.87 c2:·@0.5,-0.87 c1:·@1,0 c6:·@0.5,0.87 c5:·@-0.5,0.87 i3:I@-1,-1.8 i5:I@-1,1.8 o:O@2,0 d4:·@3,0 d3:·@3.5,-0.87 d2:·@4.5,-0.87 d1:·@5,0 d6:·@4.5,0.87 d5:·@3.5,0.87 j3:I@3,-1.8 j5:I@3,1.8 b:·@6,0 a:·@6.5,-0.87 n:NH₂@6,-1.8 k:·@7.6,-0.87 k1:O@8.1,-1.8 k2:OH@8.1,0",
    "h-c4 c4=c3 c3-c2 c2=c1 c1-c6 c6=c5 c5-c4 c3-i3 c5-i5 c1-o o-d4 d4=d3 d3-d2 d2=d1 d1-d6 d6=d5 d5-d4 d3-j3 d5-j5 d1-b b-a a-n a-k k=k1 k-k2", "c4");
  add("cyclohexanone", "C₆H₁₀O", UP + " o:O@0,-2.1", "a1-a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-a1 a1=o", "a1");
  add("trimethylcyclohexene", "C₉H₁₆", UP + " m1:CH₃@0,-2.1 m2:CH₃@1.9,-1.05 m3:CH₃@1.9,1.05", "a1=a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-a1 a1-m1 a2-m2 a3-m3", "a1");
  add("histamine", "C₅H₉N₃", "n1:NH@-0.95,-0.3 c2:·@0,-1 n3:N@0.95,-0.3 c4:·@0.6,0.8 c5:·@-0.6,0.8 a:·@1.5,1.6 b:·@2.6,1.1 n:NH₂@3.6,1.7",
    "n1-c2 c2=n3 n3-c4 c4=c5 c5-n1 c4-a a-b b-n", "c4");
  add("thiazolylpropanal", "C₆H₇NOS", "s:S@-0.95,-0.3 c2:·@0,-1 n3:N@0.95,-0.3 c4:·@0.6,0.8 c5:·@-0.6,0.8 a:·@0,-2.1 b:·@1,-2.7 k:·@2,-2.1 o:O@3.1,-2.7",
    "s-c2 c2=n3 n3-c4 c4=c5 c5-s c2-a a-b b-k k=o", "c2");
  add("cyclopropane", "C₃H₆", "a:·@0,-0.7 b:·@-0.7,0.5 c:·@0.7,0.5", "a-b b-c c-a");
  add("propene", "C₃H₆", "a:·@0,0 b:·@1,-0.6 c:·@2,0", "a=b b-c");
  return S;
})();

// Put the structures into the step animations that used only a compound's name.
// A name that is part of a chain (a bonded sugar unit) becomes its short form instead.
{
  const NAME = { Glucose: "glucose", Fructose: "fructose", aniline: "aniline", phenol: "phenol", styrene: "styrene", naphthol: "naphthol", naphthyl: "naphthyl",
    anhydride: "anhydride", saccharin: "saccharin", Saccharin: "saccharin", aspirin: "aspirin", paracetamol: "paracetamol", caprolactam: "caprolactam", camphor: "camphor",
    "1-phenylcyclohexanol": "phenylcyclohexanol", terpineol: "terpineol", aspartame: "aspartame", Aspartame: "aspartame", alitame: "alitame", sucralose: "sucralose",
    ranitidine: "ranitidine", Ranitidine: "ranitidine", thyroxine: "thyroxine" };
  const SHORT = { Glucose: "Glc", Fructose: "Fru" };
  const width = m => { const xs = Object.values(m.A).map(a => a[1]); return [Math.min(...xs), Math.max(...xs)]; };
  for (const L of Object.values(LESSONS)) for (let i = 0; i < L.beats.length; i++) {
    const beat = L.beats[i];
    if (beat.m.A.later) { beat.m = STRUCT[beat.m.A.later[0]].m; continue; }
    const found = Object.entries(beat.m.A).filter(([, a]) => NAME[a[0]]);
    if (!found.length) continue;
    const bonded = id => beat.m.B.some(([p, q]) => p === id || q === id);
    if (beat.m.B.length) {                         // a drawn molecule or chain: shorten the labels
      const A = {};
      for (const [id, a] of Object.entries(beat.m.A)) A[id] = SHORT[a[0]] && bonded(id) ? [SHORT[a[0]], a[1], a[2]] : a;
      beat.m = { A, B: beat.m.B };
      continue;
    }
    if (found.filter(([, a]) => Object.keys(STRUCT[NAME[a[0]]].m.A).length > 12).length > 1) {
      const at = L.beats.indexOf(beat);
      const only = keep => ({ ...beat, m: { A: Object.fromEntries(Object.entries(beat.m.A).filter(([id, a]) => !NAME[a[0]] || id === keep)), B: [] }, a: undefined });
      L.beats.splice(at, 1, ...found.map(([id]) => only(id)));
      i--;                                         // look at the first of the new steps again
      continue;
    }
    const A = {}, B = [];                          // separate pieces: place them side by side
    let x = 0;
    for (const [id, a] of Object.entries(beat.m.A)) {
      const s = NAME[a[0]] && S_(NAME[a[0]]);
      if (!s) { A[id] = [a[0], x + 0.4, 0]; x += 2; continue; }
      const [lo, hi] = width(s.m), ys = Object.values(s.m.A).map(v => v[2]), mid = (Math.min(...ys) + Math.max(...ys)) / 2;
      const rename = k => k === s.rep ? id : `${id}_${k}`;          // arrows keep pointing at the old id
      for (const [k, v] of Object.entries(s.m.A)) A[rename(k)] = [v[0], v[1] - lo + x, v[2] - mid];
      for (const [p, q, order] of s.m.B) B.push([rename(p), rename(q), order]);
      x += hi - lo + 2;
    }
    beat.m = { A, B };
  }
  function S_(name) { return STRUCT[name]; }
}
