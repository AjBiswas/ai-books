// JEE Main 2023, 25 January Shift 2: organic questions. Q30 is left out: one structure in it is drawn ambiguously.
{
const P = "j23-25jan2", s = t => [t, t];

mcqQ(P, "2", "co", ["1,2,3-Trimethylcyclohexan-1-ol is heated with conc. H₂SO₄. The major product is:", "1,2,3-Trimethylcyclohexan-1-ol ko conc. H₂SO₄ ke saath garam karte hain. Major product:"],
  ["1,5,5-Trimethylcyclohexene", "1,3-Dimethyl-2-methylidenecyclohexane", "1,3,3-Trimethylcyclohexene", "1,2,3-Trimethylcyclohexene"], 3,
  [["The tertiary carbocation loses H from C2, giving the most substituted (four groups) double bond: Saytzeff.", "Tertiary carbocation C2 se H chhodta hai, sabse zyada substituted (chaar group wala) double bond: Saytzeff."]],
  [["Acid protonates OH and water leaves: a 3° carbocation at C1.", "Acid OH par proton lagata hai, paani nikalta hai: C1 par 3° carbocation.", apart("C1⁺ H₂O"), "3° carbocation"],
   ["The H on C2 is removed.", "C2 ka H nikalta hai.", row("C1 C2"), "C1=C2"],
   ["The double bond carries four groups: most stable alkene.", "Double bond par chaar group: sabse stable alkene.", mol("a1:·@0,-1 a2:·@0.87,-0.5 a3:·@0.87,0.5 a4:·@0,1 a5:·@-0.87,0.5 a6:·@-0.87,-0.5 m1:CH₃@0,-2.1 m2:CH₃@1.9,-1.05 m3:CH₃@1.9,1.05", "a1=a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-a1 a1-m1 a2-m2 a3-m3"), "1,2,3-trimethylcyclohexene"]]);

mcqQ(P, "6", "x-polymers", ["Match polymers with uses: A Glyptal, B Neoprene, C Acrilan, D LDP; I flexible pipes, II synthetic wool, III paints and lacquers, IV gaskets.", "Polymer aur use milao: A Glyptal, B Neoprene, C Acrilan, D LDP; I flexible pipes, II synthetic wool, III paint aur lacquer, IV gaskets."],
  ["A-III, B-IV, C-I, D-II", "A-III, B-II, C-IV, D-I", "A-III, B-I, C-IV, D-II", "A-III, B-IV, C-II, D-I"], 3,
  [s("Glyptal: paints; neoprene: gaskets; acrilan (polyacrylonitrile): synthetic wool; low density polythene: flexible pipes")],
  [["Glyptal is a polyester used in coatings; neoprene is an oil resistant rubber.", "Glyptal coating wala polyester hai; neoprene tel-rodhi rubber.", apart("Glyptal Neoprene"), "III, IV"],
   ["Acrilan is made from acrylonitrile and feels like wool; LDP is soft and flexible.", "Acrilan acrylonitrile se banta hai aur oon jaisa; LDP naram aur lachila.", apart("Acrilan LDP"), "II, I"]]);

mcqQ(P, "9", "am-basicity", ["Match amines with pKb values: A aniline, B ethanamine, C N-ethylethanamine, D N,N-diethylethanamine; I 3.25, II 3.00, III 9.38, IV 3.29.", "Amine aur pKb milao: A aniline, B ethanamine, C N-ethylethanamine, D N,N-diethylethanamine; I 3.25, II 3.00, III 9.38, IV 3.29."],
  ["A-III, B-IV, C-II, D-I", "A-III, B-II, C-I, D-IV", "A-I, B-IV, C-II, D-III", "A-III, B-II, C-IV, D-I"], 0,
  [["Smaller pKb means stronger base. Aqueous order: 2° > 3° > 1° ≫ aniline.", "Chhota pKb matlab strong base. Paani mein order: 2° > 3° > 1° ≫ aniline."]],
  [["Aniline is by far the weakest, so it has the largest pKb.", "Aniline sabse kamzor, isliye sabse bada pKb.", arom("NH₂"), "9.38"],
   ["The secondary amine is strongest.", "Secondary amine sabse strong.", row("C₂H₅ NH C₂H₅"), "3.00"],
   ["Then tertiary (3.25), then primary (3.29).", "Phir tertiary (3.25), phir primary (3.29).", row("C₂H₅ NH₂"), "3.29"]]);

mcqQ(P, "10", "b-isomer", ["Match pairs with type of isomerism: A propanamine and N-methylethanamine, B hexan-2-one and hexan-3-one, C ethanamide and hydroxyethanimine, D o-nitrophenol and p-nitrophenol; I metamers, II positional, III functional, IV tautomers.", "Jodi aur isomerism milao: A propanamine aur N-methylethanamine, B hexan-2-one aur hexan-3-one, C ethanamide aur hydroxyethanimine, D o- aur p-nitrophenol; I metamer, II positional, III functional, IV tautomer."],
  ["A-II, B-III, C-I, D-IV", "A-III, B-I, C-IV, D-II", "A-III, B-IV, C-I, D-II", "A-IV, B-III, C-I, D-II"], 1,
  [s("Primary vs secondary amine: functional; alkyl groups on either side of C=O change: metamers; amide vs imidic acid: tautomers; ring position: positional")],
  [["A 1° and a 2° amine are functional isomers.", "1° aur 2° amine functional isomer hain.", row("CH₃ CH₂ CH₂ NH₂"), "A: III"],
   ["The two ketones split the carbon chain differently around C=O.", "Dono ketone C=O ke dono taraf carbon alag baantte hain.", row("CH₃ CO C₄H₉"), "B: I"],
   ["An H moves between O and N: tautomers.", "Ek H O aur N ke beech khisakta hai: tautomer.", row("CH₃ C NH", "-="), "C: IV"],
   ["Only the position of NO₂ differs.", "Sirf NO₂ ki jagah alag.", arom("OH", "NO₂"), "D: II"]]);

mcqQ(P, "13", "b-effects", ["Assertion: Butylated hydroxyanisole added to butter increases its shelf life. Reason: Butylated hydroxyanisole is more reactive towards oxygen than food.", "Assertion: Butter mein butylated hydroxyanisole daalne se shelf life badhti hai. Reason: BHA khaane se zyada tezi se oxygen se react karta hai."],
  ["A is correct, R is not", "A is not correct, R is", "Both correct, R explains A", "Both correct, R does not explain A"], 2,
  [["BHA is an antioxidant: it is used up by oxygen first, so the fat is protected.", "BHA antioxidant hai: oxygen pehle ise khatam karti hai, isliye fat bacha rehta hai."]],
  [["Oxygen turns fats rancid.", "Oxygen fat ko kharab karti hai.", apart("O₂ fat"), "rancidity", [["p0", "p1"]]],
   ["The antioxidant reacts with oxygen first.", "Antioxidant pehle oxygen se react karta hai.", apart("O₂ BHA"), "fat bach gaya / protected", [["p0", "p1"]]]],
  undefined, ["A sahi, R galat", "A galat, R sahi", "Dono sahi, R wajah hai", "Dono sahi, R wajah nahi"]);

mcqQ(P, "14", "b-isomer", ["The isomeric deuterated bromide of formula C₄H₈DBr with two chiral carbon atoms is:", "C₄H₈DBr formula ka kaunsa isomer do chiral carbon wala hai?"],
  ["2-Bromo-2-deuterobutane", "2-Bromo-1-deuterobutane", "2-Bromo-1-deutero-2-methylpropane", "2-Bromo-3-deuterobutane"], 3,
  [["In CH₃–CH(Br)–CH(D)–CH₃ both C2 and C3 carry four different groups.", "CH₃–CH(Br)–CH(D)–CH₃ mein C2 aur C3 dono par chaar alag group."]],
  [["C2 has Br, H, CH₃ and CHDCH₃.", "C2 par Br, H, CH₃ aur CHDCH₃.", row("CH₃ CHBr CHD CH₃"), "chiral C2"],
   ["C3 has D, H, CH₃ and CHBrCH₃: also chiral.", "C3 par D, H, CH₃ aur CHBrCH₃: yeh bhi chiral.", row("CH₃ CHBr CHD CH₃"), "chiral C3"]]);

mcqQ(P, "17", "co-addition", ["2,2-Dimethylpropanal reacts with 2-hydroxy-2-methylpropanoic acid in acid. The major product ‘A’ is:", "2,2-Dimethylpropanal acid mein 2-hydroxy-2-methylpropanoic acid se react karta hai. Major product ‘A’:"],
  ["2-tert-Butyl-5,5-dimethyl-1,3-dioxolan-4-ol", "A cyclic hemiacetal ether that keeps a free COOH group", "An open chain hydroxy ester", "2-tert-Butyl-5,5-dimethyl-1,3-dioxolan-4-one"], 3,
  [["The hydroxy acid uses both its OH and its COOH oxygen on the aldehyde carbon: a five membered cyclic acetal that is also a lactone.", "Hydroxy acid apne OH aur COOH dono ki oxygen se aldehyde carbon par judta hai: paanch wali cyclic acetal jo lactone bhi hai."]],
  [["The alcohol OH adds to the aldehyde first.", "Pehle alcohol OH aldehyde par judta hai.", apart("RCHO HO–C"), "aldehyde + hydroxy acid, H⁺", [["p1", "p0"]]],
   ["Then the acid oxygen closes the ring and water leaves.", "Phir acid ki oxygen ring band karti hai aur paani nikalta hai.", mol("c:CH@1,1.5 o:O@2,0.5 k:C=O@3.2,1 m:CMe₂@3.2,2.4 p:O@1.8,2.9 t:tBu@0,0.6", "c-o o-k k-m m-p p-c c-t"), "dioxolan-4-one"]]);

mcqQ(P, "23", "b-quant", ["A hydrocarbon A has 85.8% carbon and molar mass 84 g mol⁻¹. The number of hydrogen atoms per molecule is:", "Hydrocarbon A mein 85.8% carbon, molar mass 84 g mol⁻¹. Ek molecule mein hydrogen atom:"],
  ["6", "8", "10", "12"], 3,
  [s("Carbon = 0.858 × 84 = 72 g, so 6 C; hydrogen = 84 − 72 = 12, so C₆H₁₂")],
  [["Mass of carbon in one mole.", "Ek mole mein carbon ka mass.", apart("C₆"), "72 g"],
   ["The remaining 12 g is hydrogen.", "Baaki 12 g hydrogen.", apart("C₆H₁₂"), "12 H"]]);
}
