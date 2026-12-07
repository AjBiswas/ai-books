// JEE Main 2022, 29 June Shift 1: organic questions.
{
const P = "j22-29jun1", s = t => [t, t];

mcqQ(P, "13", "hc-alkenes", ["An isomer A of C₄H₈, oxidised with KMnO₄/H⁺, gives off a gas and forms a ketone. A is:", "C₄H₈ ka isomer A, KMnO₄/H⁺ se oxidise karne par gas deta hai aur ketone banata hai. A hai:"],
  ["But-1-ene", "cis-But-2-ene", "trans-But-2-ene", "2-Methylpropene"], 3,
  [["A =CH₂ end is oxidised to CO₂. A carbon with two alkyl groups becomes a ketone.", "=CH₂ sira CO₂ ban jata hai. Do alkyl wala carbon ketone banta hai."]],
  [["2-Methylpropene has =CH₂ on one side and two methyl groups on the other.", "2-Methylpropene mein ek taraf =CH₂ aur doosri taraf do methyl.", mol("c:C@1.5,1.4 a:CH₃@0,0.5 b:CH₃@0,2.3 d:CH₂@3,1.4", "c-a c-b c=d"), "A"],
   ["The double bond breaks: propanone and CO₂.", "Double bond toot-ta hai: propanone aur CO₂.", apart("CH₃COCH₃ CO₂↑", 2.4), "ketone + gas"]]);

mcqQ(P, "14", "rx-elim", ["o-Bromophenol is treated with (CH₃)₃CLi to give A, which with CO₂ and then water gives salicylic acid. A is:", "o-Bromophenol (CH₃)₃CLi se A deta hai, jo CO₂ aur phir paani se salicylic acid banata hai. A hai:"],
  ["2-Lithiophenol (ring Li, free OH)", "Dilithium compound: ring C–Li and O–Li", "2-Bromophenyl tert-butyl ether", "2-tert-Butylphenol"], 1,
  [["The organolithium first takes the acidic O–H proton, then exchanges Br for Li.", "Organolithium pehle O–H ka acidic proton leta hai, phir Br ki jagah Li lagata hai."]],
  [["The O–H is acidic, so one equivalent is used to make the lithium phenoxide.", "O–H acidic hai, isliye ek equivalent lithium phenoxide banane mein lagta hai.", arom("OLi", "Br"), "O–Li"],
   ["More reagent exchanges bromine for lithium.", "Aur reagent bromine ko lithium se badalta hai.", arom("OLi", "Li"), "A"],
   ["The carbon bonded to Li attacks CO₂; water gives salicylic acid.", "Li wala carbon CO₂ par hamla karta hai; paani se salicylic acid.", arom("OH", "COOH"), "product"]]);

mcqQ(P, "15", "co-acidrxn", ["Statement I: Esterification of a carboxylic acid with an alcohol is a nucleophilic acyl substitution. Statement II: Electron withdrawing groups in the acid increase the rate of esterification.", "Statement I: Carboxylic acid ka alcohol se esterification nucleophilic acyl substitution hai. Statement II: Acid mein electron kheenchne wale group esterification ki speed badhate hain."],
  ["Both statements are correct", "Both statements are incorrect", "Only Statement I is correct", "Only Statement II is correct"], 0,
  [["The alcohol attacks the acyl carbon and OH is replaced by OR. A more electron poor carbonyl carbon is attacked faster.", "Alcohol acyl carbon par hamla karta hai aur OH ki jagah OR aata hai. Jitna electron-gareeb carbonyl carbon, utna tez hamla."]],
  [["The alcohol is the nucleophile; the carbonyl carbon is its target.", "Alcohol nucleophile hai; carbonyl carbon nishana.", apart("R'OH RCOOH", 2.2), "addition, then elimination", [["p0", "p1"]]],
   ["Water leaves and the ester remains.", "Paani nikalta hai aur ester bachta hai.", row("R CO OR'"), "substitution"],
   ["An electron withdrawing group makes the carbon more positive.", "Electron kheenchne wala group carbon ko aur positive karta hai.", row("Cl CH₂ COOH"), "faster"]],
  null, ["Dono statement sahi", "Dono statement galat", "Sirf Statement I sahi", "Sirf Statement II sahi"]);

mcqQ(P, "16", "am-tests", ["A: aniline with excess bromine water. B: aniline with (i) (CH₃CO)₂O (ii) Br₂/CH₃COOH (iii) HCl. A and B are:", "A: aniline excess bromine water ke saath. B: aniline (i) (CH₃CO)₂O (ii) Br₂/CH₃COOH (iii) HCl. A aur B:"],
  ["p-Bromoaniline and p-bromoaniline", "2,4,6-Tribromoaniline and 2,4,6-tribromoaniline", "2,4,6-Tribromoaniline and p-bromoaniline", "p-Bromoaniline and 2,4,6-tribromoaniline"], 2,
  [["A free NH₂ makes the ring so active that three Br enter. Acetylation tames it, giving one para bromine.", "Khula NH₂ ring ko itna active karta hai ki teen Br ghus jate hain. Acetylation use shaant karta hai: ek para Br."]],
  [["Bromine water on aniline: all of 2, 4 and 6.", "Aniline par bromine water: 2, 4, 6 teeno.", arom("NH₂", "Br", "Br", "Br"), "A"],
   ["Acetylation first: the N lone pair is partly held by C=O.", "Pehle acetylation: N ka lone pair kuch had tak C=O sambhalta hai.", arom("NHCOCH₃"), "protect"],
   ["One bromine goes para, then acid frees NH₂.", "Ek bromine para par, phir acid NH₂ azad karta hai.", arom("NH₂", "", "Br"), "B"]]);

mcqQ(P, "17", "x-polymers", ["Which polymer can be stretched and returns to its shape when the force is removed?", "Kaunsa polymer kheencha ja sakta hai aur force hatane par wapas apne roop mein aata hai?"],
  ["Bakelite", "Nylon-6,6", "Buna-N", "Terylene"], 2,
  [s("Buna-N is a synthetic rubber, an elastomer")],
  [["Elastomers have coiled chains with weak forces and a few cross links.", "Elastomer ki chain kundli jaisi, kamzor force aur kuch cross link.", row("chain S chain"), "springs back"],
   ["Buna-N is such a rubber; nylon and terylene are fibres, bakelite is hard.", "Buna-N aisa rubber hai; nylon aur terylene fibre, bakelite sakht.", apart("Buna-N"), "elastomer"]]);

mcqQ(P, "18", "bio-vitdna", ["The sugars in DNA and RNA respectively are:", "DNA aur RNA mein sugar kramashah:"],
  ["β-D-2-deoxyribose and β-D-deoxyribose", "β-D-2-deoxyribose and β-D-ribose", "β-D-ribose and β-D-2-deoxyribose", "β-D-deoxyribose and β-D-2-deoxyribose"], 1,
  [s("DNA: β-D-2-deoxyribose; RNA: β-D-ribose")],
  [["RNA has ribose, with an OH on carbon 2.", "RNA mein ribose, carbon 2 par OH.", row("C2 OH"), "ribose"],
   ["DNA's sugar lacks that oxygen: 2-deoxyribose.", "DNA ki sugar mein woh oxygen nahi: 2-deoxyribose.", row("C2 H"), "2-deoxyribose"]]);

mcqQ(P, "19", "x-everyday", ["Which compound does NOT contain a sulphur atom?", "Kis compound mein sulphur atom NAHI hai?"],
  ["Cimetidine", "Ranitidine", "Histamine", "Saccharin"], 2,
  [s("Histamine contains only C, H and N")],
  [["Cimetidine and ranitidine each carry sulphur in a side chain.", "Cimetidine aur ranitidine ki side chain mein sulphur.", apart("C N S"), "S present"],
   ["Saccharin has an SO₂ group in its ring.", "Saccharin ki ring mein SO₂ group.", apart("SO₂"), "S present"],
   ["Histamine is an imidazole ring with CH₂CH₂NH₂: no sulphur.", "Histamine imidazole ring aur CH₂CH₂NH₂ hai: sulphur nahi.", mol("n1:NH@-0.95,0.7 c2:C@0,0 n3:N@0.95,0.7 c4:C@0.6,1.8 c5:C@-0.6,1.8 a:CH₂@1.7,2.6 b:CH₂@3,2.1 n:NH₂@4.2,2.7", "n1-c2 c2=n3 n3-c4 c4=c5 c5-n1 c4-a a-b b-n"), "histamine: no S"]]);

mcqQ(P, "20", "acidity", ["Statement I: Phenols are weakly acidic. Statement II: Therefore they dissolve freely in NaOH and are weaker acids than alcohols and water.", "Statement I: Phenol halka acidic hai. Statement II: Isliye woh NaOH mein aasani se ghulta hai aur alcohol aur paani se kamzor acid hai."],
  ["Both statements are correct", "Both statements are incorrect", "Only Statement I is correct", "Only Statement II is correct"], 2,
  [["Phenols do dissolve in NaOH, but they are stronger acids than alcohols and water.", "Phenol NaOH mein ghulta hai, par woh alcohol aur paani se strong acid hai."]],
  [["Phenol gives phenoxide with NaOH.", "Phenol NaOH se phenoxide deta hai.", arom("O⁻"), "dissolves"],
   ["The ring spreads the charge, which water and alkoxide cannot do.", "Ring charge ko phaila deti hai, jo paani aur alkoxide nahi kar sakte.", arom("O⁻"), "phenol > water > alcohol"]],
  null, ["Dono statement sahi", "Dono statement galat", "Sirf Statement I sahi", "Sirf Statement II sahi"]);

mcqQ(P, "28", "b-quant", ["In Kjeldahl's method, NH₃ from 0.55 g of a compound neutralised 12.5 mL of 1 M H₂SO₄. The percentage of nitrogen (nearest integer) is:", "Kjeldahl method mein 0.55 g compound ke NH₃ ne 12.5 mL 1 M H₂SO₄ neutralise kiya. Nitrogen % (nearest integer):"],
  ["32", "45", "64", "72"], 2,
  [s("H⁺ = 2 × 12.5 = 25 mmol = mmol NH₃; N = 25 × 14 = 350 mg; 350/550 × 100 = 63.6, so 64")],
  [["H₂SO₄ gives two H⁺ per molecule.", "H₂SO₄ har molecule se do H⁺ deta hai.", apart("H₂SO₄ 2NH₃", 2), "25 mmol NH₃"],
   ["Each NH₃ carries one N.", "Har NH₃ mein ek N.", apart("N"), "0.35 g"],
   ["Divide by the sample mass.", "Sample ke mass se bhaag do.", apart("64%"), "63.6 ≈ 64"]]);

mcqQ(P, "29", "b-isomer", ["How many of these have an asymmetric carbon: 2-chlorobutane, H₂NCH₂COBr, alanine, styrene, menthol?", "Inmein se kitno mein asymmetric carbon hai: 2-chlorobutane, H₂NCH₂COBr, alanine, styrene, menthol?"],
  ["2", "3", "4", "5"], 1,
  [s("2-Chlorobutane, alanine and menthol: 3")],
  [["2-Chlorobutane: C2 has H, Cl, CH₃, C₂H₅.", "2-Chlorobutane: C2 par H, Cl, CH₃, C₂H₅.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:Cl@1.3,0 d:C₂H₅@2.8,1.4", "c-a c-x c-d"), "yes"],
   ["Alanine has H, NH₂, CH₃, COOH on one carbon. Menthol has such carbons in its ring.", "Alanine ke ek carbon par H, NH₂, CH₃, COOH. Menthol ki ring mein aise carbon hain.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:NH₂@1.3,0 d:COOH@2.8,1.4", "c-a c-x c-d"), "yes, yes"],
   ["Styrene and the glycine bromide have no carbon with four different groups.", "Styrene aur glycine bromide mein chaar alag group wala carbon nahi.", apart("styrene"), "total 3"]]);

mcqQ(P, "30", "co-redox", ["Glucose with zymase gives A. A, heated with NaOH (and I₂), gives B and CHI₃. The number of carbon atoms in B is:", "Glucose zymase se A deta hai. A ko NaOH (aur I₂) ke saath garam karne par B aur CHI₃. B mein carbon atom:"],
  ["0", "1", "2", "3"], 1,
  [["A is ethanol. The iodoform reaction takes one carbon away as CHI₃, leaving sodium methanoate, HCOONa.", "A ethanol hai. Iodoform reaction ek carbon CHI₃ mein le jati hai, bachta hai sodium methanoate HCOONa."]],
  [["Zymase ferments glucose to ethanol.", "Zymase glucose ko ethanol mein ferment karta hai.", row("CH₃ CH₂ OH"), "A: C₂H₅OH"],
   ["I₂/NaOH splits it into CHI₃ and a salt.", "I₂/NaOH use CHI₃ aur salt mein todta hai.", apart("CHI₃ HCOONa", 2.2), "B has 1 C"]],
  ["The printed scheme shows only NaOH and heat; iodine must also be present to form CHI₃.", "Chhape scheme mein sirf NaOH aur garmi hai; CHI₃ banne ke liye iodine bhi chahiye."]);
}
