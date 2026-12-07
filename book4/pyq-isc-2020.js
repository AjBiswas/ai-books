// ISC Class 12 Chemistry 2020: organic questions.
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2020, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(ii)", 1, "rx-poly",
  ["Bleaching powder on treatment with ethanol or acetone gives ______. This is an example of the ______ reaction.", "Bleaching powder ethanol ya acetone se ______ deta hai. Yeh ______ reaction ka example hai."],
  [["Chloroform; haloform reaction.", "Chloroform; haloform reaction."], ["Bleaching powder supplies chlorine and Ca(OH)₂.", "Bleaching powder chlorine aur Ca(OH)₂ deta hai."]],
  [["Chlorine replaces the three hydrogens of the methyl group next to C=O.", "Chlorine C=O ke bagal wale methyl ke teeno hydrogen badal deta hai.", row("CH₃ CO CCl₃"), "CH₃COCCl₃"],
   ["Ca(OH)₂ breaks off CCl₃ as chloroform.", "Ca(OH)₂ CCl₃ ko chloroform bana kar tod deta hai.", apart("CHCl₃ (CH₃COO)₂Ca"), "CHCl₃ + calcium acetate"]]);

q("1(b)(ii)", 1, "co-addition",
  ["When acetone is treated with a Grignard reagent followed by hydrolysis, the product is a:<br>(a) Secondary alcohol (b) Tertiary alcohol (c) Primary alcohol (d) Aldehyde",
   "Acetone ko Grignard reagent aur phir hydrolysis se milta hai:<br>(a) Secondary alcohol (b) Tertiary alcohol (c) Primary alcohol (d) Aldehyde"],
  [s("(b) Tertiary alcohol."), s("CH₃COCH₃ + RMgX, then H₃O⁺ → (CH₃)₂C(OH)R")],
  [["The R group of the Grignard reagent attacks the carbonyl carbon of acetone.", "Grignard ka R group acetone ke carbonyl carbon par hamla karta hai.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:O@1.5,0 r:R@1.5,2.9", "a-c c-b c=o"), "ketone + RMgX", [["r", "c"]]],
   ["The carbon now has three carbon groups and OH: tertiary.", "Ab us carbon par teen carbon group aur OH: tertiary.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:OH@1.5,0 r:R@1.5,2.9", "a-c c-b c-o c-r"), "3° alcohol"]]);

q("1(b)(iv)", 1, "am-tests",
  ["On heating an aliphatic primary amine with chloroform and alcoholic KOH, the organic compound formed is an:<br>(a) Alkyl isocyanide (b) Alkanol (c) Alkanal (d) Alkyl cyanide",
   "Aliphatic primary amine ko chloroform aur alcoholic KOH ke saath garam karne par banta hai:<br>(a) Alkyl isocyanide (b) Alkanol (c) Alkanal (d) Alkyl cyanide"],
  [s("(a) Alkyl isocyanide."), s("RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O")],
  [["Dichlorocarbene from chloroform is attacked by the amine.", "Chloroform se bane dichlorocarbene par amine hamla karta hai.", apart("RNH₂ CCl₂"), ":CCl₂", [["p0", "p1"]]],
   ["The isocyanide forms: carbon is joined through nitrogen.", "Isocyanide banta hai: carbon nitrogen ke through juda hai.", row("R N C", "-#"), "R–NC"]]);

q("1(d)(i)", 2, "x-polymers",
  ["What is the common name of the polymer obtained by polymerisation of caprolactam? Is it an addition or a condensation polymer?", "Caprolactam ke polymerisation se bane polymer ka aam naam kya hai? Yeh addition polymer hai ya condensation?"],
  [["Nylon-6; it is classed as a condensation polymer (it is a polyamide).", "Nylon-6; ise condensation polymer mana jata hai (yeh polyamide hai)."]],
  [["Caprolactam is a ring containing one amide group.", "Caprolactam ek ring hai jisme ek amide group hai.", apart("caprolactam H₂O"), "ring amide"],
   ["The ring opens and the pieces join into a long chain of amide links.", "Ring khulti hai aur tukde amide link wali lambi chain banate hain.", row("NH (CH₂)₅ CO"), "[–NH(CH₂)₅CO–]ₙ nylon-6"]],
  ["Its formation is a ring-opening polymerisation; textbooks class nylon-6 with condensation polymers.", "Iska banna ring-opening polymerisation hai; textbook nylon-6 ko condensation polymer mein rakhti hai."]);

q("1(d)(iv)", 2, "am-diazo",
  ["Identify A, B, C and D: C₆H₅COOH —SOCl₂→ A —NH₃→ B —Br₂/KOH→ C —NaNO₂ + HCl, 0–5 °C→ D.", "A, B, C, D pehchano: C₆H₅COOH —SOCl₂→ A —NH₃→ B —Br₂/KOH→ C —NaNO₂ + HCl, 0–5 °C→ D."],
  [s("A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅NH₂, D = C₆H₅N₂⁺Cl⁻")],
  [["SOCl₂ gives benzoyl chloride.", "SOCl₂ se benzoyl chloride.", arom("COCl"), "A"],
   ["Ammonia gives benzamide.", "Ammonia se benzamide.", arom("CONH₂"), "B"],
   ["Br₂/KOH removes the carbonyl carbon: aniline.", "Br₂/KOH carbonyl carbon nikalta hai: aniline.", arom("NH₂"), "C"],
   ["Cold nitrous acid gives the diazonium salt.", "Thanda nitrous acid diazonium salt deta hai.", arom("N₂⁺Cl⁻"), "D"]]);

q("4", 2, "bio-carbs",
  ["(i) Write the equation for the reaction of glucose with bromine water. (ii) Write the zwitter ion structure of glycine.", "(i) Glucose aur bromine water ka equation. (ii) Glycine ka zwitter ion structure."],
  [s("(i) HOCH₂(CHOH)₄CHO + [O] —Br₂/H₂O→ HOCH₂(CHOH)₄COOH (gluconic acid)"), s("(ii) ⁺H₃N–CH₂–COO⁻")],
  [["Bromine water is a mild oxidising agent: it oxidises only the CHO end.", "Bromine water halka oxidising agent hai: sirf CHO sire ko oxidise karta hai.", row("HOCH₂ (CHOH)₄ CHO"), "glucose"],
   ["Gluconic acid forms.", "Gluconic acid banta hai.", row("HOCH₂ (CHOH)₄ COOH"), "gluconic acid"],
   ["In glycine, H⁺ moves from COOH to NH₂.", "Glycine mein H⁺ COOH se NH₂ par chala jata hai.", row("NH₃⁺ CH₂ COO⁻"), "zwitter ion"]]);

q("5", 2, "x-everyday",
  ["(i) How do antiseptics differ from disinfectants? (ii) Name a substance that can be used as an antiseptic as well as a disinfectant.", "(i) Antiseptic aur disinfectant mein kya fark hai? (ii) Ek padarth jo dono ban sake."],
  [["(i) Antiseptics are safe on living tissue; disinfectants kill microbes on non-living objects and harm living tissue.", "(i) Antiseptic jeevit tissue par safe hain; disinfectant nirjeev cheezon par keetanu maarte hain aur jeevit tissue ko nuksaan karte hain."],
   ["(ii) Phenol: about 0.2% solution is antiseptic, about 1% is disinfectant.", "(ii) Phenol: lagbhag 0.2% antiseptic, lagbhag 1% disinfectant."]],
  [["(i) Skin and wounds need an antiseptic; floors and drains need a disinfectant.", "(i) Twacha aur ghaav ke liye antiseptic; farsh aur naali ke liye disinfectant.", apart("skin floor"), "living / non-living"],
   ["(ii) Dilute phenol does the first job, stronger phenol the second.", "(ii) Halka phenol pehla kaam karta hai, tez phenol doosra.", arom("OH"), "0.2% / 1%"]]);

q("7(a)", 2, "am-basicity",
  ["State reasons: (i) Ethylamine is soluble in water whereas aniline is insoluble. (ii) Aliphatic amines are stronger bases than aromatic amines.", "Wajah batao: (i) Ethylamine paani mein ghulta hai par aniline nahi. (ii) Aliphatic amine aromatic amine se strong base hain."],
  [["(i) Ethylamine hydrogen bonds with water; the large phenyl group of aniline prevents it from dissolving.", "(i) Ethylamine paani se hydrogen bond banata hai; aniline ka bada phenyl group use ghulne nahi deta."],
   ["(ii) In aromatic amines the lone pair is delocalised into the ring; alkyl groups instead push electrons onto nitrogen.", "(ii) Aromatic amine mein lone pair ring mein phaila hota hai; alkyl group ulta nitrogen par electron dhakelte hain."]],
  [["(i) A small amine mixes with water through hydrogen bonds.", "(i) Chhota amine hydrogen bond se paani mein mil jata hai.", apart("C₂H₅NH₂ H₂O"), "H-bond"],
   ["(ii) Aniline's lone pair is shared with the ring, so it is less free to take H⁺.", "(ii) Aniline ka lone pair ring ke saath bata hai, isliye H⁺ lene ko kam khaali.", arom("NH₂"), "resonance"],
   ["In ethylamine the ethyl group makes the lone pair more available.", "Ethylamine mein ethyl group lone pair ko zyada uplabdh banata hai.", row("CH₃ CH₂ NH₂"), "+I effect"]]);

q("7(b) OR", 2, "am-tests",
  ["Complete and balance: (i) C₆H₅NH₂ + CH₃COCl → ______ + ______ (ii) C₂H₅NH₂ + HNO₂ → ______ + ______ + ______", "Poora aur balance karo: (i) C₆H₅NH₂ + CH₃COCl → ______ + ______ (ii) C₂H₅NH₂ + HNO₂ → ______ + ______ + ______"],
  [s("(i) C₆H₅NH₂ + CH₃COCl → C₆H₅NHCOCH₃ + HCl"), s("(ii) C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O")],
  [["(i) Aniline is acetylated.", "(i) Aniline ka acetylation.", arom("NHCOCH₃"), "acetanilide + HCl"],
   ["(ii) Nitrous acid replaces NH₂ by OH.", "(ii) Nitrous acid NH₂ ki jagah OH lagata hai.", row("CH₃ CH₂ OH"), "N₂ + H₂O"]]);

q("11", 3, "rx-aryl",
  ["How will you convert: (i) chlorobenzene to biphenyl (ii) propene to 1-bromopropane (iii) chlorobenzene to aniline?", "Kaise badloge: (i) chlorobenzene se biphenyl (ii) propene se 1-bromopropane (iii) chlorobenzene se aniline?"],
  [s("(i) 2C₆H₅Cl + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaCl (Fittig)"), s("(ii) CH₃CH=CH₂ + HBr —peroxide→ CH₃CH₂CH₂Br"), s("(iii) C₆H₅Cl + 2NH₃ —Cu₂O, 475 K, high pressure→ C₆H₅NH₂ + NH₄Cl")],
  [["(i) Sodium joins two phenyl groups.", "(i) Sodium do phenyl group jodta hai.", row("C₆H₅ C₆H₅"), "Fittig"],
   ["(ii) With peroxide, Br goes to the end carbon: anti-Markovnikov.", "(ii) Peroxide ke saath Br aakhri carbon par jata hai: anti-Markovnikov.", row("CH₃ CH₂ CH₂ Br"), "peroxide effect"],
   ["(iii) Ammonia with a copper catalyst under pressure replaces Cl.", "(iii) Copper catalyst aur pressure mein ammonia Cl ko badalta hai.", arom("NH₂"), "C₆H₅NH₂"]]);

q("13(a)", 3, "co-acidrxn",
  ["Convert, giving balanced equations: (i) benzoyl chloride to benzaldehyde (ii) methyl chloride to acetic acid (iii) acetic acid to methane.", "Balanced equation ke saath badlo: (i) benzoyl chloride se benzaldehyde (ii) methyl chloride se acetic acid (iii) acetic acid se methane."],
  [s("(i) C₆H₅COCl + H₂ —Pd/BaSO₄→ C₆H₅CHO + HCl"), s("(ii) CH₃Cl —KCN→ CH₃CN —H₃O⁺→ CH₃COOH"), s("(iii) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃")],
  [["(i) Rosenmund reduction.", "(i) Rosenmund reduction.", arom("CHO"), "C₆H₅CHO"],
   ["(ii) Cyanide adds a carbon.", "(ii) Cyanide ek carbon jodta hai.", row("CH₃ C N", "-#"), "CH₃CN"],
   ["Hydrolysis turns it into the acid.", "Hydrolysis use acid banata hai.", row("CH₃ CO OH"), "CH₃COOH"],
   ["(iii) The sodium salt with soda lime loses CO₂ as carbonate.", "(iii) Sodium salt soda lime se carbonate bana kar methane deta hai.", apart("CH₄ Na₂CO₃"), "CH₄"]]);

q("13(b) OR", 3, "co",
  ["A ketone A, C₄H₈O, which gives the iodoform reaction, gives B on reduction. B with conc. H₂SO₄ at 443 K gives C, which forms ozonide D. D on hydrolysis with Zn dust gives only E. Identify A to E and write the iodoform reaction of A.", "Ketone A, C₄H₈O, iodoform deta hai aur reduction par B. B conc. H₂SO₄ se 443 K par C, jo ozonide D banata hai. D Zn dust ke saath hydrolysis par sirf E. A se E pehchano aur A ka iodoform reaction likho."],
  [s("A = butanone, B = butan-2-ol, C = but-2-ene, D = but-2-ene ozonide, E = ethanal"), s("CH₃COC₂H₅ + 3I₂ + 4NaOH → CHI₃ + C₂H₅COONa + 3NaI + 3H₂O")],
  [["A C₄H₈O ketone is butanone.", "C₄H₈O ketone butanone hai.", row("CH₃ CO CH₂ CH₃"), "A"],
   ["Reduction gives the secondary alcohol.", "Reduction se secondary alcohol.", row("CH₃ CHOH CH₂ CH₃"), "B"],
   ["Dehydration gives mainly but-2-ene.", "Dehydration se zyaadatar but-2-ene.", row("CH₃ CH CH CH₃", "-=-"), "C"],
   ["Ozone adds across the double bond.", "Ozone double bond par judta hai.", apart("CH₃CH O₃ CHCH₃"), "D: ozonide"],
   ["Both halves are the same, so only ethanal forms.", "Dono hisse ek jaise hain, isliye sirf ethanal.", row("CH₃ CH O", "-="), "E: 2CH₃CHO"]]);

q("18(a)", 5, "phenol",
  ["(i) Give balanced equations: (1) phenol with ice-cold alkaline benzene diazonium chloride (2) diethyl ether with PCl₅ (3) ethyl alcohol with thionyl chloride. (ii) Give a test to distinguish: (1) ethanol and dimethyl ether (2) propan-1-ol and propan-2-ol.", "(i) Balanced equation: (1) phenol aur thanda alkaline benzene diazonium chloride (2) diethyl ether aur PCl₅ (3) ethyl alcohol aur thionyl chloride. (ii) Test se pehchano: (1) ethanol aur dimethyl ether (2) propan-1-ol aur propan-2-ol."],
  [s("(1) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻→ p-HOC₆H₄N=NC₆H₅ + HCl"), s("(2) C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃"), s("(3) C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl"),
   ["(ii)(1) Sodium metal: ethanol gives H₂, dimethyl ether does not.", "(ii)(1) Sodium metal: ethanol H₂ deta hai, dimethyl ether nahi."], ["(ii)(2) Iodoform test: propan-2-ol gives yellow CHI₃, propan-1-ol does not.", "(ii)(2) Iodoform test: propan-2-ol peela CHI₃ deta hai, propan-1-ol nahi."]],
  [["(1) Coupling gives an orange azo dye.", "(1) Coupling se narangi azo dye.", row("C₆H₅ N N C₆H₄OH", "-=-"), "azo dye"],
   ["(2) PCl₅ cuts the ether into two chlorides.", "(2) PCl₅ ether ko do chloride mein kaatta hai.", apart("C₂H₅Cl C₂H₅Cl"), "+ POCl₃"],
   ["(3) Thionyl chloride gives a clean alkyl chloride; both by-products are gases.", "(3) Thionyl chloride saaf alkyl chloride deta hai; dono by-product gas hain.", row("CH₃ CH₂ Cl"), "SO₂↑ HCl↑"],
   ["(ii) Only ethanol has an O–H for sodium.", "(ii) Sirf ethanol mein sodium ke liye O–H hai.", row("CH₃ CH₂ OH"), "H₂↑"],
   ["Propan-2-ol has the CH₃CH(OH) unit.", "Propan-2-ol mein CH₃CH(OH) unit hai.", row("CH₃ CHOH CH₃"), "CHI₃↓"]]);

q("18(b) OR", 5, "co",
  ["(i) Illustrate: (1) Williamson synthesis (2) esterification (3) Reimer–Tiemann reaction. (ii) Identify A and B: (1) C₂H₅OH —Cu, heat→ A —dil. NaOH→ B (2) phenol —Zn dust→ A —CH₃COCl, anhyd. AlCl₃→ B.", "(i) Equation do: (1) Williamson synthesis (2) esterification (3) Reimer–Tiemann. (ii) A, B pehchano: (1) C₂H₅OH —Cu, heat→ A —dil. NaOH→ B (2) phenol —Zn dust→ A —CH₃COCl, anhyd. AlCl₃→ B."],
  [s("(1) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr"), s("(2) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)"), s("(3) C₆H₅OH + CHCl₃ + NaOH, 340 K, H⁺ → salicylaldehyde"),
   s("(ii)(1) A = ethanal, B = 3-hydroxybutanal"), s("(ii)(2) A = benzene, B = acetophenone")],
  [["(1) Alkoxide plus alkyl halide gives an ether.", "(1) Alkoxide aur alkyl halide se ether.", row("C₂H₅ O C₂H₅"), "Williamson"],
   ["(2) Acid plus alcohol gives an ester.", "(2) Acid aur alcohol se ester.", row("CH₃ CO O C₂H₅"), "ester"],
   ["(3) CHO enters next to OH.", "(3) OH ke bagal mein CHO aata hai.", arom("OH", "CHO"), "salicylaldehyde"],
   ["(ii) Hot copper removes hydrogen from ethanol.", "(ii) Garam copper ethanol se hydrogen nikalta hai.", row("CH₃ CH O", "-="), "A: CH₃CHO"],
   ["Dilute alkali gives the aldol.", "Dilute alkali se aldol.", row("CH₃ CHOH CH₂ CHO"), "B"],
   ["Zinc dust gives benzene, then acylation gives acetophenone.", "Zinc dust se benzene, phir acylation se acetophenone.", arom("COCH₃"), "acetophenone"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2020-1aii": ["chloroform; haloform", "iodoform; haloform", "chloroform; carbylamine", "carbon tetrachloride; Sandmeyer"],
  "pyq-2020-1di": ["nylon-6; condensation polymer", "nylon-6,6; addition polymer", "terylene; condensation polymer", "polythene; addition polymer"],
  "pyq-2020-1div": ["A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅NH₂, D = C₆H₅N₂⁺Cl⁻", "A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅CH₂NH₂, D = C₆H₅CH₂OH", "A = C₆H₅Cl, B = C₆H₅NH₂, C = C₆H₅NHBr, D = C₆H₆", "A = C₆H₅COCl, B = C₆H₅CN, C = C₆H₅NH₂, D = C₆H₅OH"],
  "pyq-2020-4": ["(i) gluconic acid  (ii) ⁺H₃NCH₂COO⁻", "(i) saccharic acid  (ii) ⁺H₃NCH₂COO⁻", "(i) gluconic acid  (ii) H₃N⁻CH₂COO⁺", "(i) sorbitol  (ii) H₂NCH₂COOH"],
  "pyq-2020-5": [["antiseptics are used on living tissue, disinfectants on objects; phenol", "antiseptic jeevit tissue par, disinfectant cheezon par; phenol"], ["antiseptics are used on objects, disinfectants on living tissue; phenol", "antiseptic cheezon par, disinfectant jeevit tissue par; phenol"], ["antiseptics relieve pain, disinfectants reduce fever; aspirin", "antiseptic dard ghatate hain, disinfectant bukhaar; aspirin"], ["there is no difference in how they are used; saccharin", "istemaal mein koi fark nahi; saccharin"]],
  "pyq-2020-7a": [["(i) aniline's large phenyl group resists water  (ii) aromatic lone pair is delocalised", "(i) aniline ka bada phenyl group paani se door  (ii) aromatic lone pair phaila hua"], ["(i) aniline has no N–H bond  (ii) aromatic lone pair is delocalised", "(i) aniline mein N–H bond nahi  (ii) aromatic lone pair phaila hua"], ["(i) aniline's large phenyl group resists water  (ii) alkyl groups pull electrons from nitrogen", "(i) aniline ka bada phenyl group paani se door  (ii) alkyl group nitrogen se electron kheenchte hain"], ["(i) ethylamine is ionic  (ii) aromatic amines have no lone pair", "(i) ethylamine ionic hai  (ii) aromatic amine mein lone pair nahi"]],
  "pyq-2020-7bOR": ["(i) C₆H₅NHCOCH₃ + HCl  (ii) C₂H₅OH + N₂ + H₂O", "(i) C₆H₅COCH₃ + NH₄Cl  (ii) C₂H₅OH + N₂ + H₂O", "(i) C₆H₅NHCOCH₃ + HCl  (ii) C₂H₅NO₂ + H₂ + H₂O", "(i) C₆H₅NHCH₃ + HCl  (ii) C₂H₄ + NH₃ + O₂"],
  "pyq-2020-11": ["(i) Na, dry ether  (ii) HBr with peroxide  (iii) NH₃ with Cu₂O, pressure", "(i) Na, dry ether  (ii) HBr without peroxide  (iii) NH₃ with Cu₂O, pressure", "(i) Zn dust  (ii) HBr with peroxide  (iii) HNO₂", "(i) Na, dry ether  (ii) Br₂ in CCl₄  (iii) aqueous KOH"],
  "pyq-2020-13a": ["(i) H₂, Pd/BaSO₄  (ii) KCN, then hydrolysis  (iii) NaOH, then soda lime", "(i) LiAlH₄  (ii) KCN, then hydrolysis  (iii) NaOH, then soda lime", "(i) H₂, Pd/BaSO₄  (ii) aqueous KOH  (iii) NaOH, then soda lime", "(i) H₂, Pd/BaSO₄  (ii) KCN, then hydrolysis  (iii) conc. H₂SO₄"],
  "pyq-2020-13bOR": ["A butanone, B butan-2-ol, C but-2-ene, E ethanal", "A butanal, B butan-1-ol, C but-1-ene, E propanal", "A butanone, B butan-2-ol, C but-1-ene, E propanal", "A butanone, B butane, C but-2-ene, E propanone"],
  "pyq-2020-18a": [["azo dye; 2C₂H₅Cl; C₂H₅Cl; tests: Na metal, iodoform", "azo dye; 2C₂H₅Cl; C₂H₅Cl; test: Na metal, iodoform"], ["chlorobenzene; 2C₂H₅Cl; C₂H₅Cl; tests: Na metal, iodoform", "chlorobenzene; 2C₂H₅Cl; C₂H₅Cl; test: Na metal, iodoform"], ["azo dye; C₂H₅OH; C₂H₄; tests: Na metal, iodoform", "azo dye; C₂H₅OH; C₂H₄; test: Na metal, iodoform"], ["azo dye; 2C₂H₅Cl; C₂H₅Cl; tests: litmus, Tollens' reagent", "azo dye; 2C₂H₅Cl; C₂H₅Cl; test: litmus, Tollens reagent"]],
  "pyq-2020-18bOR": ["(1) A = ethanal, B = 3-hydroxybutanal  (2) A = benzene, B = acetophenone", "(1) A = ethene, B = ethanediol  (2) A = benzene, B = acetophenone", "(1) A = ethanal, B = 3-hydroxybutanal  (2) A = toluene, B = benzoic acid", "(1) A = ethanoic acid, B = sodium ethanoate  (2) A = benzene, B = chlorobenzene"]
});
}
