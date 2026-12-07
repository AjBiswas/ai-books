// Reagent chart: what each reagent does to each functional group (the reactions usual in NCERT and JEE).
// A group that is not listed under a reagent is simply not covered; it does not claim "no reaction".
const REAGENT_CHART = (() => {
  const groups = [
    ["alkene", "Alkene C=C"], ["alkyne", "Alkyne C≡C"], ["arene", tr("Alkylbenzene Ar–R", "Alkylbenzene Ar–R")], ["halide", "Haloalkane R–X"],
    ["alcohol", "Alcohol R–OH"], ["phenol", "Phenol Ar–OH"], ["ether", "Ether R–O–R"], ["aldehyde", "Aldehyde –CHO"], ["ketone", "Ketone C=O"],
    ["acid", "Carboxylic acid –COOH"], ["acyl", "Acid chloride –COCl"], ["ester", "Ester –COOR"], ["amide", "Amide –CONH₂"],
    ["nitrile", "Nitrile –CN"], ["nitro", "Nitro –NO₂"], ["amine", "Primary amine –NH₂"]];
  const R = (name, note, acts) => ({ name, note: tr(...note), acts: acts.map(([g, en, hi]) => [g, tr(en, hi || en)]) });
  const reagents = [
    R("H₂ / Ni, Pd or Pt", ["Catalytic hydrogenation: both H add from the same side.", "Catalytic hydrogenation: dono H ek hi taraf se."], [
      ["alkene", "alkane"], ["alkyne", "alkane"], ["aldehyde", "1° alcohol"], ["ketone", "2° alcohol"], ["nitrile", "1° amine"], ["nitro", "1° amine"]]),
    R("H₂ / Pd–BaSO₄", ["Poisoned palladium: stops early (Rosenmund).", "Poison kiya palladium: jaldi rukta hai (Rosenmund)."], [["acyl", "aldehyde"]]),
    R("H₂ / Lindlar catalyst", ["Stops an alkyne at the alkene.", "Alkyne ko alkene par rokta hai."], [["alkyne", "cis-alkene", "cis-alkene"]]),
    R("Na / liquid NH₃", ["The other face of Lindlar.", "Lindlar ka ulta saathi."], [["alkyne", "trans-alkene (non-terminal alkyne)", "trans-alkene (beech wala alkyne)"]]),
    R("LiAlH₄, then H₃O⁺", ["Strong hydride donor; use dry ether.", "Taqatwar hydride donor; dry ether mein."], [
      ["aldehyde", "1° alcohol"], ["ketone", "2° alcohol"], ["acid", "1° alcohol"], ["acyl", "1° alcohol"], ["ester", "two alcohols", "do alcohol"],
      ["amide", "amine (C=O becomes CH₂)", "amine (C=O, CH₂ ban jata hai)"], ["nitrile", "1° amine"], ["halide", "alkane"]]),
    R("NaBH₄", ["Mild hydride donor: leaves acids and esters alone.", "Naram hydride donor: acid aur ester ko nahi chhedta."], [
      ["aldehyde", "1° alcohol"], ["ketone", "2° alcohol"], ["acyl", "1° alcohol"]]),
    R("DIBAL-H, then H₂O", ["One hydride at low temperature.", "Low temperature par ek hi hydride."], [["ester", "aldehyde"], ["nitrile", "aldehyde"]]),
    R("PCC", ["Gentle oxidation in dry CH₂Cl₂.", "Dry CH₂Cl₂ mein naram oxidation."], [["alcohol", "1° → aldehyde; 2° → ketone; 3° unchanged", "1° → aldehyde; 2° → ketone; 3° waisa hi"]]),
    R("KMnO₄ or K₂Cr₂O₇, acid, heat", ["Strong oxidation.", "Tez oxidation."], [
      ["alcohol", "1° → acid; 2° → ketone", "1° → acid; 2° → ketone"], ["aldehyde", "carboxylic acid"], ["arene", "benzoic acid (needs a benzylic H)", "benzoic acid (benzylic H zaroori)"],
      ["alkene", "C=C cut: ketones, acids or CO₂ (KMnO₄)", "C=C kat-ta hai: ketone, acid ya CO₂ (KMnO₄)"]]),
    R("Cold dilute alkaline KMnO₄ (Baeyer)", ["Test for unsaturation: the purple colour goes.", "Unsaturation ka test: baingani rang udta hai."], [
      ["alkene", "diol, two OH on the same side", "diol, dono OH ek taraf"], ["alkyne", "decolorised", "rang udta hai"]]),
    R("Br₂ water", ["The orange colour goes.", "Narangi rang udta hai."], [
      ["alkene", "adds across C=C (mainly bromohydrin in water)", "C=C par judta hai (paani mein mainly bromohydrin)"], ["alkyne", "adds twice", "do baar judta hai"],
      ["phenol", "2,4,6-tribromophenol, white ppt", "2,4,6-tribromophenol, safed ppt"], ["amine", "aniline → 2,4,6-tribromoaniline", "aniline → 2,4,6-tribromoaniline"]]),
    R("HBr", ["Adds to multiple bonds, replaces OH, cuts ethers.", "Multiple bond par judta hai, OH badalta hai, ether kaat-ta hai."], [
      ["alkene", "bromoalkane (Markovnikov; peroxide reverses it)", "bromoalkane (Markovnikov; peroxide se ulta)"], ["alkyne", "gem-dibromide with excess", "excess se gem-dibromide"],
      ["alcohol", "bromoalkane"], ["ether", "alcohol + bromide on heating", "garam karne par alcohol + bromide"]]),
    R("Tollens' reagent", ["Silver mirror test.", "Silver mirror test."], [["aldehyde", "carboxylate + Ag mirror", "carboxylate + Ag mirror"], ["alkyne", "terminal alkyne gives a silver acetylide", "terminal alkyne silver acetylide deta hai"]]),
    R("Fehling's solution", ["Red precipitate test; aromatic aldehydes do not respond.", "Laal precipitate test; aromatic aldehyde jawab nahi dete."], [["aldehyde", "aliphatic: red Cu₂O", "aliphatic: laal Cu₂O"]]),
    R("Sodium metal", ["Gives H₂ with an acidic H.", "Acidic H se H₂ nikalta hai."], [
      ["alcohol", "alkoxide + H₂"], ["phenol", "phenoxide + H₂"], ["acid", "salt + H₂"], ["alkyne", "terminal: acetylide + H₂"]]),
    R("NaHCO₃", ["Tells acids from phenols.", "Acid aur phenol mein fark batata hai."], [["acid", "salt + CO₂ fizz", "salt + CO₂ ke bulbule"]]),
    R("NaOH (aqueous)", ["Base and nucleophile.", "Base aur nucleophile."], [
      ["halide", "alcohol"], ["phenol", "sodium phenoxide"], ["acid", "sodium salt"], ["ester", "salt + alcohol (saponification)"], ["amide", "salt + NH₃ on heating", "garam karne par salt + NH₃"],
      ["aldehyde", "aldol (with α-H) or Cannizzaro (no α-H, conc.)", "aldol (α-H ho) ya Cannizzaro (α-H nahi, conc.)"]]),
    R("KOH in alcohol, heat", ["Removes HX.", "HX hatata hai."], [["halide", "alkene (Saytzeff)"]]),
    R("SOCl₂", ["Both by-products are gases.", "Dono by-product gas."], [["alcohol", "chloroalkane"], ["acid", "acid chloride"]]),
    R("NH₃", ["Nitrogen nucleophile.", "Nitrogen nucleophile."], [
      ["halide", "1°, 2°, 3° amines and a salt (mixture)", "1°, 2°, 3° amine aur salt (mixture)"], ["acyl", "amide"], ["acid", "ammonium salt; amide on strong heating", "ammonium salt; tez garmi se amide"]]),
    R("RMgX, then H₃O⁺", ["Carbon nucleophile; destroyed by acidic H.", "Carbon nucleophile; acidic H se khatam."], [
      ["aldehyde", "2° alcohol (HCHO gives 1°)", "2° alcohol (HCHO se 1°)"], ["ketone", "3° alcohol"], ["ester", "3° alcohol (two R add)", "3° alcohol (do R judte hain)"],
      ["acyl", "3° alcohol with excess", "excess se 3° alcohol"], ["nitrile", "ketone"], ["alcohol", "R–H: reagent is wasted", "R–H: reagent barbaad"], ["acid", "R–H: reagent is wasted", "R–H: reagent barbaad"]]),
    R("Zn–Hg / conc. HCl", ["Clemmensen reduction.", "Clemmensen reduction."], [["aldehyde", "CH₃ group", "CH₃ group"], ["ketone", "CH₂ group", "CH₂ group"]]),
    R("NH₂NH₂, KOH, glycol, heat", ["Wolff–Kishner reduction.", "Wolff–Kishner reduction."], [["aldehyde", "CH₃ group", "CH₃ group"], ["ketone", "CH₂ group", "CH₂ group"]]),
    R("Sn or Fe / HCl", ["Reduces nitro compounds.", "Nitro compound reduce karta hai."], [["nitro", "1° amine"]]),
    R("NaNO₂ + HCl, 273–278 K", ["Nitrous acid.", "Nitrous acid."], [["amine", "aromatic: diazonium salt; aliphatic: alcohol + N₂", "aromatic: diazonium salt; aliphatic: alcohol + N₂"]]),
    R("CHCl₃ + KOH", ["Goes through :CCl₂.", ":CCl₂ ke raaste."], [["amine", "isocyanide (carbylamine)"], ["phenol", "salicylaldehyde (Reimer–Tiemann)"]]),
    R("Br₂ + KOH or NaOH", ["Hypobromite.", "Hypobromite."], [["amide", "amine with one carbon less", "ek carbon kam wala amine"], ["ketone", "methyl ketone: CHBr₃ + acid salt", "methyl ketone: CHBr₃ + acid salt"]])
  ];
  return { groups, reagents };
})();
