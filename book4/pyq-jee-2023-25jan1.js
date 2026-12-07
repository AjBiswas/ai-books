// JEE Main 2023, 25 January Shift 1: organic questions. Numbers are the paper's. All 4 marks.
{
const P = "j23-25jan1", s = t => [t, t];

mcqQ(P, "1", "phenol", ["In the preparation of phenol from cumene in presence of air, the intermediate is:", "Hawa ki maujoodgi mein cumene se phenol banane mein intermediate hai:"],
  ["Phenyl ethanoate", "Isopropyl phenyl ether", "Cumene hydroperoxide, C₆H₅C(CH₃)₂OOH", "Cumene itself"], 2,
  [s("C₆H₅CH(CH₃)₂ —O₂→ C₆H₅C(CH₃)₂OOH —H⁺, H₂O→ C₆H₅OH + (CH₃)₂CO")],
  [["Cumene is isopropylbenzene.", "Cumene isopropylbenzene hai.", arom("CH(CH₃)₂"), "cumene"],
   ["Oxygen enters at the tertiary C–H next to the ring.", "Oxygen ring ke bagal wale tertiary C–H mein ghusti hai.", arom("C(CH₃)₂OOH"), "hydroperoxide"],
   ["Acid rearranges it to phenol and acetone.", "Acid ise phenol aur acetone mein badalta hai.", arom("OH"), "phenol + acetone"]],
  undefined, ["Phenyl ethanoate", "Isopropyl phenyl ether", "Cumene hydroperoxide, C₆H₅C(CH₃)₂OOH", "Cumene khud"]);

mcqQ(P, "2", "rx-aryl", ["Which compound reacts slowest in nucleophilic aromatic substitution with OH⁻?", "OH⁻ ke saath nucleophilic aromatic substitution sabse dheema kisme?"],
  ["o-Nitrochlorobenzene", "p-Nitrochlorobenzene", "m-Nitrochlorobenzene", "2,4-Dinitrochlorobenzene"], 2,
  [["A nitro group at ortho or para takes the negative charge of the intermediate by resonance. From meta it cannot.", "Ortho ya para par nitro group resonance se intermediate ka negative charge le leta hai. Meta se nahi le sakta."]],
  [["OH⁻ adds to the carbon holding Cl and a negative charge appears in the ring.", "OH⁻ Cl wale carbon par judta hai aur ring mein negative charge aata hai.", arom("Cl"), "intermediate: carbanion"],
   ["With NO₂ at para or ortho, the charge moves onto the nitro group.", "NO₂ para ya ortho par ho to charge nitro group par chala jata hai.", arom("Cl", "", "NO₂"), "stabilised: fast"],
   ["With NO₂ at meta there is no such help: slowest.", "NO₂ meta par ho to aisi madad nahi: sabse dheema.", arom("Cl", "", "", "NO₂"), "slowest"]]);

mcqQ(P, "4", "b-isomer", ["Which conformation of butane (Newman projection along C2–C3) is the most stable?", "Butane ka kaunsa conformation (C2–C3 ke Newman projection) sabse stable hai?"],
  ["Staggered, methyl groups 60° apart (gauche)", "Staggered, methyl groups 180° apart (anti)", "Eclipsed, methyl over hydrogen", "Eclipsed, methyl over methyl"], 1,
  [["Anti: no torsional strain, and the two bulky methyl groups are as far apart as possible.", "Anti: torsional strain nahi, aur dono bade methyl sabse door."]],
  [["When the methyl groups eclipse each other, strain is greatest.", "Methyl ek doosre ke saamne hon to strain sabse zyada.", mol("a:CH₃@1.2,0.4 c:C@2,1.5 b:CH₃@2.8,0.4", "a-c c-b"), "eclipsed: unstable"],
   ["Turning one carbon by 180° puts them opposite.", "Ek carbon 180° ghumane par woh aamne-saamne ho jate hain.", mol("a:CH₃@0.6,0.4 c:C@2,1.5 b:CH₃@3.4,2.6", "a-c c-b"), "anti: most stable"]],
  undefined, ["Staggered, methyl 60° par (gauche)", "Staggered, methyl 180° par (anti)", "Eclipsed, methyl hydrogen ke saamne", "Eclipsed, methyl methyl ke saamne"]);

mcqQ(P, "6", "co-addition", ["Assertion: Acetal or ketal is stable in basic medium. Reason: The high leaving tendency of the alkoxide ion makes acetal/ketal stable in basic medium.", "Assertion: Acetal ya ketal basic medium mein stable hai. Reason: Alkoxide ion ki zyada leaving tendency ise stable banati hai."],
  ["A is true but R is false", "A is false but R is true", "Both true, R is not the explanation", "Both true, R is the explanation"], 0,
  [["Alkoxide is a poor leaving group, and an acetal has no acidic hydrogen for a base to take. It needs acid to be broken.", "Alkoxide kharab leaving group hai, aur acetal mein base ke lene layak acidic hydrogen nahi. Ise todne ke liye acid chahiye."]],
  [["An acetal has two OR groups on one carbon.", "Acetal mein ek carbon par do OR group.", mol("a:R@0,1.4 c:CH@1.5,1.4 o:OR@3,1.4 p:OR@1.5,0", "a-c c-o c-p"), "acetal"],
   ["A base cannot push RO⁻ out. Acid can, by first protonating the oxygen.", "Base RO⁻ ko bahar nahi kar sakta. Acid pehle oxygen par proton lagakar kar sakta hai.", mol("a:R@0,1.4 c:CH@1.5,1.4 o:O⁺HR@3,1.4 p:OR@1.5,0", "a-c c-o c-p"), "H⁺ needed"]],
  undefined, ["A sahi, R galat", "A galat, R sahi", "Dono sahi, R wajah nahi", "Dono sahi, R wajah hai"]);

mcqQ(P, "9", "bio-vitdna", ["Which statement about antibiotics is incorrect?", "Antibiotic ke baare mein kaunsa statement galat hai?"],
  ["An antibiotic must be a product of metabolism", "An antibiotic should promote the growth or survival of microorganisms", "An antibiotic can be a synthetic analogue of a natural antibiotic", "An antibiotic should be effective in low concentration"], 1,
  [["An antibiotic kills microorganisms or stops their growth.", "Antibiotic keetanu ko maarta hai ya unki badhat rokta hai."]],
  [["The medicine reaches the bacteria.", "Dawa bacteria tak pahunchti hai.", apart("antibiotic bacteria"), "low concentration", [["p0", "p1"]]],
   ["It stops them; it never helps them grow.", "Woh unhe rokti hai; badhne mein madad kabhi nahi.", apart("antibiotic"), "kill or inhibit"]],
  ["Option (a) reflects the old definition. Today synthetic antibiotics also count, but option (b) is the one that is plainly wrong.", "Option (a) purani definition hai. Aaj synthetic antibiotic bhi gine jate hain, par saaf galat option (b) hai."],
  ["Antibiotic metabolism ka product hona hi chahiye", "Antibiotic keetanu ki badhat ya jeevan ko badhaye", "Antibiotic natural antibiotic ka synthetic analogue ho sakta hai", "Antibiotic kam concentration mein asardaar ho"]);

mcqQ(P, "10", "am-basicity", ["The correct order of basic strength of methyl amines in aqueous medium is:", "Paani mein methyl amines ka sahi basic strength order:"],
  ["Me₃N > Me₂NH > MeNH₂ > NH₃", "Me₂NH > MeNH₂ > Me₃N > NH₃", "Me₂NH > Me₃N > MeNH₂ > NH₃", "NH₃ > Me₃N > MeNH₂ > Me₂NH"], 1,
  [["The +I effect favours more methyl groups, but hydration of the cation and steric hindrance favour fewer. Dimethylamine has the best balance.", "+I effect zyada methyl ko achha maanta hai, par cation ka hydration aur steric hindrance kam ko. Dimethylamine mein santulan sabse achha."]],
  [["Dimethylamine: two electron pushing groups and still two H for hydrogen bonding in the cation.", "Dimethylamine: do electron dhakelne wale group, aur cation mein hydrogen bond ke liye do H.", row("CH₃ NH CH₃"), "strongest"],
   ["Trimethylammonium ion is poorly hydrated.", "Trimethylammonium ion ka hydration kamzor.", mol("a:CH₃@0,1.4 n:N@1.5,1.4 b:CH₃@3,1.4 c:CH₃@1.5,0", "a-n n-b n-c"), "less than MeNH₂"],
   ["Ammonia has no methyl group at all.", "Ammonia mein ek bhi methyl nahi.", apart("NH₃"), "weakest"]]);

mcqQ(P, "15", "am-diazo", ["p-Nitrotoluene —Br₂→ A —Sn/HCl→ B —NaNO₂/HCl, 273–278 K→ C —H₃PO₂/H₂O→ D —(i) KMnO₄/KOH (ii) H₃O⁺→ E. Choose the correct pair.", "p-Nitrotoluene —Br₂→ A —Sn/HCl→ B —NaNO₂/HCl→ C —H₃PO₂→ D —KMnO₄, phir H₃O⁺→ E. Sahi jodi chuno."],
  ["A = 2,6-dibromo-4-nitrotoluene, E = 3,5-dibromobenzoic acid", "A = 2-bromo-4-nitrotoluene, E = 2-bromotoluene", "A = 2-bromo-4-nitrotoluene, E = 2-bromobenzoic acid", "A = 2-bromo-4-nitrotoluene, E = 2-bromo-4-hydroxybenzoic acid"], 2,
  [s("A = 2-bromo-4-nitrotoluene; B = 3-bromo-4-methylaniline; C = diazonium salt; D = 2-bromotoluene; E = 2-bromobenzoic acid")],
  [["Br enters ortho to the methyl group, which is also meta to NO₂.", "Br methyl ke ortho par aata hai, jo NO₂ ke meta par bhi hai.", arom("CH₃", "Br", "NO₂"), "A"],
   ["Sn/HCl reduces NO₂ to NH₂.", "Sn/HCl NO₂ ko NH₂ banata hai.", arom("CH₃", "Br", "NH₂"), "B"],
   ["Diazotisation.", "Diazotisation.", arom("CH₃", "Br", "N₂⁺"), "C"],
   ["H₃PO₂ replaces N₂⁺ by H.", "H₃PO₂ N₂⁺ ki jagah H lagata hai.", arom("CH₃", "Br"), "D: 2-bromotoluene"],
   ["KMnO₄ oxidises the methyl group to COOH.", "KMnO₄ methyl ko COOH banata hai.", arom("COOH", "Br"), "E: 2-bromobenzoic acid"]]);

mcqQ(P, "16", "bio-carbs", ["Haworth structures: A = glucose six-membered ring with the C1 OH down; B = glucose ring with C1 OH up; C = fructose five-membered ring with the C2 OH down; D = fructose ring with C2 OH up. Names: (i) α-D-fructofuranose (ii) β-D-fructofuranose (iii) α-D-glucopyranose (iv) β-D-glucopyranose. Match them.", "Haworth structure: A = glucose ki chhe wali ring, C1 OH neeche; B = C1 OH upar; C = fructose ki paanch wali ring, C2 OH neeche; D = C2 OH upar. Naam: (i) α-D-fructofuranose (ii) β-D-fructofuranose (iii) α-D-glucopyranose (iv) β-D-glucopyranose. Milao."],
  ["A-i, B-ii, C-iii, D-iv", "A-iv, B-iii, C-i, D-ii", "A-iii, B-iv, C-ii, D-i", "A-iii, B-iv, C-i, D-ii"], 3,
  [["In a D sugar Haworth drawing, the anomeric OH down means α, up means β. Six-membered ring = pyranose, five = furanose.", "D sugar ke Haworth mein anomeric OH neeche matlab α, upar matlab β. Chhe wali ring pyranose, paanch wali furanose."]],
  [["Glucose forms a six-membered ring: pyranose.", "Glucose chhe wali ring banata hai: pyranose.", apart("A:α B:β"), "A-iii, B-iv"],
   ["Fructose here forms a five-membered ring: furanose.", "Fructose yahan paanch wali ring: furanose.", apart("C:α D:β"), "C-i, D-ii"]],
  ["D-Glucose is dextrorotatory, (+). Writing it as (−), as the printed names do, is a mistake in the paper; it does not change the match.", "D-Glucose dextrorotatory, yaani (+) hai. Paper ke naam mein (−) likhna galti hai; match par asar nahi."]);

mcqQ(P, "19", "co-redox", ["n-Heptane (P) is converted into benzoic acid (Q) and benzyl alcohol (R). The correct sequence of reagents is:", "n-Heptane (P) se benzoic acid (Q) aur benzyl alcohol (R) banane ka sahi reagent kram:"],
  ["CrO₂Cl₂/H₃O⁺; Cr₂O₃, 770 K, 20 atm; NaOH; H₃O⁺", "KMnO₄/OH⁻; Mo₂O₃, heat; NaOH; H₃O⁺", "Cr₂O₃, 770 K, 20 atm; CrO₂Cl₂/H₃O⁺; NaOH; H₃O⁺", "Mo₂O₃, heat; CrO₂Cl₂/H₃O⁺; NaOH; H₃O⁺"], 2,
  [s("Heptane → toluene → benzaldehyde → (Cannizzaro) benzoic acid + benzyl alcohol")],
  [["Cr₂O₃ at high temperature turns heptane into an aromatic ring: toluene.", "Garam Cr₂O₃ heptane ko aromatic ring banata hai: toluene.", arom("CH₃"), "aromatisation"],
   ["Chromyl chloride (Étard reaction) oxidises only up to the aldehyde.", "Chromyl chloride (Étard reaction) sirf aldehyde tak oxidise karta hai.", arom("CHO"), "benzaldehyde"],
   ["NaOH: Cannizzaro gives alcohol and salt.", "NaOH: Cannizzaro se alcohol aur salt.", arom("CH₂OH"), "R: benzyl alcohol"],
   ["Acid frees benzoic acid.", "Acid benzoic acid deta hai.", arom("COOH"), "Q: benzoic acid"]],
  ["Option (d) says only “Mo₂O₃, heat”. Aromatisation needs an oxide catalyst (Cr₂O₃, V₂O₅ or Mo₂O₃ on alumina) at about 773 K and 10–20 atm, so (c), which states these conditions, is the intended answer.", "Option (d) mein sirf “Mo₂O₃, heat” hai. Aromatisation ko oxide catalyst (alumina par Cr₂O₃, V₂O₅ ya Mo₂O₃), lagbhag 773 K aur 10–20 atm chahiye, isliye conditions batane wala (c) expected jawab hai."]);

mcqQ(P, "23", "b-quant", ["In estimation of sulphur, 0.471 g of an organic compound gave 1.4439 g of barium sulphate. The percentage of sulphur (nearest integer) is: [Ba = 137, S = 32, O = 16]", "Sulphur estimation mein 0.471 g organic compound se 1.4439 g BaSO₄ mila. Sulphur ka percentage (nearest integer): [Ba = 137, S = 32, O = 16]"],
  ["14", "31", "42", "58"], 2,
  [s("% S = (32 / 233) × (1.4439 / 0.471) × 100 = 42.1 ≈ 42")],
  [["233 g of BaSO₄ contains 32 g of sulphur.", "233 g BaSO₄ mein 32 g sulphur.", apart("BaSO₄"), "32/233"],
   ["So 1.4439 g contains 0.198 g of sulphur.", "To 1.4439 g mein 0.198 g sulphur.", apart("S"), "0.198 g"],
   ["Divide by the mass of the compound and multiply by 100.", "Compound ke mass se bhaag dekar 100 se guna.", apart("42%"), "0.198/0.471 × 100"]]);
}
