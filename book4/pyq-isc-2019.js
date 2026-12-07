// ISC Class 12 Chemistry 2019: organic questions (parts the book marks as out of syllabus are left out).
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2019, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(ii)", 1, "co",
  ["A mixture of conc. HCl and anhydrous ZnCl₂ is called ______, which shows maximum reactivity with ______ alcohol.", "Conc. HCl aur anhydrous ZnCl₂ ka mixture ______ kehlata hai, jo ______ alcohol ke saath sabse zyada reactive hai."],
  [["Lucas reagent; tertiary.", "Lucas reagent; tertiary."], ["A tertiary alcohol forms the most stable carbocation, so it turns cloudy at once.", "Tertiary alcohol sabse stable carbocation banata hai, isliye turant dhundhla."]],
  [["The reagent turns an alcohol into an insoluble alkyl chloride.", "Reagent alcohol ko na ghulne wale alkyl chloride mein badalta hai.", row("(CH₃)₃C OH"), "3° alcohol"],
   ["The tertiary chloride separates immediately.", "Tertiary chloride turant alag ho jata hai.", row("(CH₃)₃C Cl"), "cloudiness at once"]]);

q("1(b)(ii)", 1, "x-polymers",
  ["Which of the following polymers is a polyester?<br>(a) Melamine (b) Bakelite (c) Terylene (d) Polythene", "Inmein polyester kaun hai?<br>(a) Melamine (b) Bakelite (c) Terylene (d) Polythene"],
  [s("(c) Terylene."), ["It is made from ethylene glycol and terephthalic acid, joined by ester links.", "Yeh ethylene glycol aur terephthalic acid se ester link jod kar banta hai."]],
  [["An acid with two COOH groups meets an alcohol with two OH groups.", "Do COOH wala acid do OH wale alcohol se milta hai.", apart("diacid diol"), "HOOC–C₆H₄–COOH + HOCH₂CH₂OH"],
   ["Ester links repeat along the chain: terylene.", "Chain mein ester link dohraata hai: terylene.", row("CO C₆H₄ CO O CH₂CH₂ O"), "polyester"]]);

q("1(d)(iv)", 2, "hc-alkynes",
  ["Identify A, B, C, D: HC≡CH —H₂O, Hg²⁺/H₂SO₄→ A —[O], K₂Cr₂O₇/H₂SO₄→ B —Ca(OH)₂→ C —heat (dry distillation)→ D.", "A, B, C, D pehchano: HC≡CH —H₂O, Hg²⁺/H₂SO₄→ A —[O]→ B —Ca(OH)₂→ C —dry distillation→ D."],
  [s("A = ethanal, B = ethanoic acid, C = calcium ethanoate, D = propanone")],
  [["Water adds to ethyne; the enol rearranges to ethanal.", "Ethyne par paani judta hai; enol badal kar ethanal banta hai.", row("CH₃ CH O", "-="), "A"],
   ["Oxidation gives the acid.", "Oxidation se acid.", row("CH₃ CO OH"), "B"],
   ["Calcium hydroxide gives the calcium salt.", "Calcium hydroxide se calcium salt.", apart("(CH₃COO)₂Ca"), "C"],
   ["Dry distillation gives propanone.", "Dry distillation se propanone.", row("CH₃ CO CH₃"), "D + CaCO₃"]]);

q("4", 2, "rx-elim",
  ["Write balanced equations: (a) chlorobenzene with ammonia in presence of Cu₂O at 475 K and 60 atm (b) ethyl chloride with alcoholic potassium hydroxide.", "Balanced equation: (a) chlorobenzene aur ammonia, Cu₂O, 475 K, 60 atm (b) ethyl chloride aur alcoholic KOH."],
  [s("(a) 2C₆H₅Cl + 2NH₃ + Cu₂O —475 K, 60 atm→ 2C₆H₅NH₂ + Cu₂Cl₂ + H₂O"), s("(b) C₂H₅Cl + KOH(alc.) → CH₂=CH₂ + KCl + H₂O")],
  [["(a) Cu₂O takes the chlorine, ammonia gives the NH₂.", "(a) Cu₂O chlorine leta hai, ammonia NH₂ deta hai.", arom("NH₂"), "aniline"],
   ["(b) Alcoholic KOH acts as a base and removes HCl.", "(b) Alcoholic KOH base ki tarah HCl nikalta hai.", row("CH₂ CH₂", "="), "elimination"]]);

q("5", 2, "x-polymers",
  ["(a) Name the monomer and the type of polymerisation when PTFE is formed. (b) Name the monomers of nylon-6,6.", "(a) PTFE ka monomer aur polymerisation ka prakar batao. (b) Nylon-6,6 ke monomer batao."],
  [["(a) Tetrafluoroethene, CF₂=CF₂; addition polymerisation.", "(a) Tetrafluoroethene, CF₂=CF₂; addition polymerisation."], ["(b) Hexamethylenediamine and adipic acid.", "(b) Hexamethylenediamine aur adipic acid."]],
  [["(a) The double bonds open and the units add to each other.", "(a) Double bond khulte hain aur unit aapas mein judte hain.", row("CF₂ CF₂", "="), "addition"],
   ["Nothing is lost: PTFE.", "Kuch nahi nikalta: PTFE.", row("CF₂ CF₂"), "[–CF₂CF₂–]ₙ"],
   ["(b) A diamine and a diacid join, losing water.", "(b) Diamine aur diacid paani nikal kar judte hain.", apart("H₂N(CH₂)₆NH₂ HOOC(CH₂)₄COOH"), "nylon-6,6"]]);

q("6", 2, "bio-vitdna",
  ["Name two water soluble vitamins and the diseases caused by their deficiency.", "Do water soluble vitamin aur unki kami se hone wali bimari batao."],
  [["Vitamin B₁ (thiamine): beriberi. Vitamin C (ascorbic acid): scurvy.", "Vitamin B₁ (thiamine): beriberi. Vitamin C (ascorbic acid): scurvy."]],
  [["The B group and C dissolve in water, so the body needs them regularly.", "B group aur C paani mein ghulte hain, isliye roz chahiye.", apart("B₁ C"), "water soluble"],
   ["Lack of each gives its own disease.", "Har ek ki kami ki apni bimari.", apart("beriberi scurvy"), "deficiency"]]);

q("7(a)", 2, "co",
  ["How will you obtain (give balanced equations): (i) benzene from phenol (ii) iodoform from ethanol?", "Balanced equation ke saath: (i) phenol se benzene (ii) ethanol se iodoform."],
  [s("(i) C₆H₅OH + Zn —heat→ C₆H₆ + ZnO"), s("(ii) C₂H₅OH + 4I₂ + 6NaOH → CHI₃ + HCOONa + 5NaI + 5H₂O")],
  [["(i) Zinc dust removes oxygen.", "(i) Zinc dust oxygen nikalta hai.", arom(""), "C₆H₆"],
   ["(ii) Ethanol is first oxidised to ethanal.", "(ii) Ethanol pehle ethanal banta hai.", row("CH₃ CH O", "-="), "CH₃CHO"],
   ["Iodination and alkali give iodoform and sodium formate.", "Iodination aur alkali se iodoform aur sodium formate.", apart("CHI₃ HCOONa"), "yellow CHI₃"]]);

q("7(b) OR", 2, "banana",
  ["How will you obtain (give equations): (i) salicylaldehyde from phenol (ii) propan-2-ol using a Grignard reagent?", "Equation ke saath: (i) phenol se salicylaldehyde (ii) Grignard reagent se propan-2-ol."],
  [s("(i) C₆H₅OH + CHCl₃ + NaOH, 340 K, then H₃O⁺ → o-HOC₆H₄CHO"), s("(ii) CH₃CHO + CH₃MgBr, then H₃O⁺ → CH₃CH(OH)CH₃")],
  [["(i) Reimer–Tiemann puts CHO next to OH.", "(i) Reimer–Tiemann OH ke bagal mein CHO lagata hai.", arom("OH", "CHO"), "salicylaldehyde"],
   ["(ii) The Grignard methyl attacks ethanal.", "(ii) Grignard ka methyl ethanal par hamla karta hai.", mol("a:CH₃@0,1.4 c:CH@1.5,1.4 o:O@3,1.4 m:CH₃@1.5,0", "a-c c=o"), "CH₃MgBr", [["m", "c"]]],
   ["Hydrolysis gives propan-2-ol.", "Hydrolysis se propan-2-ol.", mol("a:CH₃@0,1.4 c:CH@1.5,1.4 o:OH@3,1.4 m:CH₃@1.5,0", "a-c c-o c-m"), "2° alcohol"]]);

q("14", 3, "am-diazo",
  ["Give balanced equations: (i) aniline with bromine water (ii) ethylamine heated with chloroform and alcoholic KOH (iii) benzene diazonium chloride with ice-cold aniline in acidic medium.", "Balanced equation: (i) aniline aur bromine water (ii) ethylamine, chloroform, alcoholic KOH (iii) benzene diazonium chloride aur thanda aniline, acidic medium."],
  [s("(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr"), s("(ii) C₂H₅NH₂ + CHCl₃ + 3KOH → C₂H₅NC + 3KCl + 3H₂O"), s("(iii) C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂ —H⁺→ p-H₂NC₆H₄N=NC₆H₅ + HCl (yellow dye)")],
  [["(i) Three bromines enter the ring.", "(i) Ring mein teen bromine.", arom("NH₂", "Br", "Br", "Br"), "white ppt"],
   ["(ii) Carbylamine reaction.", "(ii) Carbylamine reaction.", row("CH₃ CH₂ N C", "--#"), "C₂H₅NC"],
   ["(iii) The diazonium ion couples at the para position of aniline.", "(iii) Diazonium ion aniline ke para par judta hai.", row("C₆H₅ N N C₆H₄NH₂", "-=-"), "p-aminoazobenzene"]]);

q("18(a)", 5, "co-addition",
  ["(i) Give balanced equations: (1) acetaldehyde with hydrogen cyanide (2) acetone with phenylhydrazine (3) acetic acid with ethanol and a drop of conc. H₂SO₄. (ii) Give a test to distinguish: (1) acetone and benzaldehyde (2) phenol and benzoic acid.", "(i) Balanced equation: (1) acetaldehyde aur HCN (2) acetone aur phenylhydrazine (3) acetic acid, ethanol, conc. H₂SO₄. (ii) Test se pehchano: (1) acetone aur benzaldehyde (2) phenol aur benzoic acid."],
  [s("(1) CH₃CHO + HCN → CH₃CH(OH)CN"), s("(2) (CH₃)₂C=O + H₂NNHC₆H₅ → (CH₃)₂C=NNHC₆H₅ + H₂O"), s("(3) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
   ["(ii)(1) Tollens' reagent: benzaldehyde gives a silver mirror, acetone does not.", "(ii)(1) Tollens reagent: benzaldehyde silver mirror deta hai, acetone nahi."], ["(ii)(2) NaHCO₃: benzoic acid gives CO₂, phenol does not.", "(ii)(2) NaHCO₃: benzoic acid CO₂ deta hai, phenol nahi."]],
  [["(1) CN⁻ adds to the carbonyl carbon: a cyanohydrin.", "(1) CN⁻ carbonyl carbon par judta hai: cyanohydrin.", row("CH₃ CHOH C N", "--#"), "cyanohydrin"],
   ["(2) Water leaves and a C=N bond forms.", "(2) Paani nikalta hai aur C=N banta hai.", row("(CH₃)₂C N NHC₆H₅", "=-"), "phenylhydrazone"],
   ["(3) An ester with a fruity smell forms.", "(3) Phal jaisi khushboo wala ester.", row("CH₃ CO O C₂H₅"), "ethyl ethanoate"],
   ["(ii) Only the aldehyde reduces Tollens' reagent.", "(ii) Sirf aldehyde Tollens ko reduce karta hai.", arom("CHO"), "Ag mirror"],
   ["Only the acid frees CO₂.", "Sirf acid CO₂ nikalta hai.", arom("COOH"), "CO₂↑"]]);

q("18(b) OR", 5, "co-aldol",
  ["(i) Illustrate: (1) aldol condensation (2) Cannizzaro reaction (3) benzoin condensation. (ii) Identify A and B: (1) benzene —CH₃Cl, anhyd. AlCl₃→ A —[O], K₂Cr₂O₇/H₂SO₄→ B (2) CH₃COCH₃ —[O], conc. HNO₃→ A —PCl₅→ B.", "(i) Equation do: (1) aldol (2) Cannizzaro (3) benzoin condensation. (ii) A, B pehchano: (1) benzene —CH₃Cl, AlCl₃→ A —[O]→ B (2) CH₃COCH₃ —[O], conc. HNO₃→ A —PCl₅→ B."],
  [s("(1) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO"), s("(2) 2HCHO + conc. KOH → CH₃OH + HCOOK"), s("(3) 2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅"),
   s("(ii)(1) A = toluene, B = benzoic acid"), s("(ii)(2) A = ethanoic acid, B = ethanoyl chloride")],
  [["(1) Two ethanal molecules join.", "(1) Do ethanal judte hain.", row("CH₃ CHOH CH₂ CHO"), "aldol"],
   ["(2) One HCHO is reduced, one oxidised.", "(2) Ek HCHO reduce, ek oxidise.", apart("CH₃OH HCOOK"), "Cannizzaro"],
   ["(3) Two benzaldehyde molecules give benzoin.", "(3) Do benzaldehyde se benzoin.", row("C₆H₅ CHOH CO C₆H₅"), "benzoin"],
   ["(ii) Methylation then strong oxidation.", "(ii) Methylation, phir tez oxidation.", arom("COOH"), "B: benzoic acid"],
   ["Vigorous oxidation breaks acetone to ethanoic acid, then PCl₅ gives the acid chloride.", "Tez oxidation acetone ko ethanoic acid banata hai, phir PCl₅ se acid chloride.", row("CH₃ CO Cl"), "B: CH₃COCl"]],
  ["In (ii)(1), B is benzoic acid. A key that calls B “benzoin” is wrong.", "(ii)(1) mein B benzoic acid hai. B ko “benzoin” kehne wali key galat hai."]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2019-1aii": ["Lucas reagent; tertiary", "Lucas reagent; primary", "Tollens' reagent; tertiary", "Grignard reagent; secondary"],
  "pyq-2019-1div": ["A ethanal, B ethanoic acid, C calcium ethanoate, D propanone", "A ethanol, B ethanoic acid, C calcium ethanoate, D ethane", "A ethanal, B ethanol, C calcium ethoxide, D propanone", "A ethene, B ethanoic acid, C calcium carbide, D ethyne"],
  "pyq-2019-4": ["(a) aniline  (b) ethene", "(a) aniline  (b) ethanol", "(a) benzonitrile  (b) ethene", "(a) phenol  (b) diethyl ether"],
  "pyq-2019-5": [["CF₂=CF₂, addition; hexamethylenediamine + adipic acid", "CF₂=CF₂, addition; hexamethylenediamine + adipic acid"], ["CF₂=CF₂, condensation; hexamethylenediamine + adipic acid", "CF₂=CF₂, condensation; hexamethylenediamine + adipic acid"], ["CH₂=CHCl, addition; hexamethylenediamine + adipic acid", "CH₂=CHCl, addition; hexamethylenediamine + adipic acid"], ["CF₂=CF₂, addition; ethylene glycol + terephthalic acid", "CF₂=CF₂, addition; ethylene glycol + terephthalic acid"]],
  "pyq-2019-6": ["B₁: beriberi; C: scurvy", "A: night blindness; D: rickets", "B₁: scurvy; C: beriberi", "C: rickets; K: beriberi"],
  "pyq-2019-7a": ["(i) heat with Zn dust  (ii) I₂ and NaOH", "(i) heat with conc. H₂SO₄  (ii) I₂ and NaOH", "(i) heat with Zn dust  (ii) HI and red P", "(i) bromine water  (ii) KI solution"],
  "pyq-2019-7bOR": ["(i) CHCl₃/NaOH then acid  (ii) CH₃CHO + CH₃MgBr", "(i) CO₂/NaOH then acid  (ii) CH₃CHO + CH₃MgBr", "(i) CHCl₃/NaOH then acid  (ii) HCHO + CH₃MgBr", "(i) Zn dust  (ii) CH₃COCH₃ + CH₃MgBr"],
  "pyq-2019-14": ["tribromoaniline; C₂H₅NC; p-aminoazobenzene", "m-bromoaniline; C₂H₅NC; p-aminoazobenzene", "tribromoaniline; C₂H₅CN; p-aminoazobenzene", "tribromoaniline; C₂H₅NC; phenol"],
  "pyq-2019-18a": [["cyanohydrin, phenylhydrazone, ester; Tollens', NaHCO₃", "cyanohydrin, phenylhydrazone, ester; Tollens, NaHCO₃"], ["nitrile, oxime, ether; Tollens', NaHCO₃", "nitrile, oxime, ether; Tollens, NaHCO₃"], ["cyanohydrin, phenylhydrazone, ester; Na₂CO₃ for both pairs", "cyanohydrin, phenylhydrazone, ester; dono ke liye Na₂CO₃"], ["cyanohydrin, phenylhydrazone, anhydride; litmus, Fehling", "cyanohydrin, phenylhydrazone, anhydride; litmus, Fehling"]],
  "pyq-2019-18bOR": ["(1) toluene, benzoic acid  (2) ethanoic acid, ethanoyl chloride", "(1) toluene, benzoin  (2) ethanoic acid, ethanoyl chloride", "(1) chlorobenzene, phenol  (2) ethanoic acid, ethanoyl chloride", "(1) toluene, benzoic acid  (2) propan-2-ol, 2-chloropropane"]
});
}
