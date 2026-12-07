// JEE Main 2023, 24 January Shift 1: organic questions.
// Q3 (stability of drawn resonance structures) is left out.
{
const P = "j23-24jan1", s = t => [t, t];

mcqQ(P, "1", "ether", ["A is formed from 3-(hydroxymethyl)phenol with HBr and heat; B from 3-methoxyphenol with HBr and heat. A and B are:", "A, 3-(hydroxymethyl)phenol se HBr aur garmi par banta hai; B, 3-methoxyphenol se. A aur B:"],
  ["A = 3-(bromomethyl)phenol; B = 3-bromoanisole", "A = 3-(bromomethyl)phenol; B = benzene-1,3-diol", "A = (3-bromophenyl)methanol; B = 1,3-dibromobenzene", "A = 3-(bromomethyl)phenol; B = 3-bromophenol"], 1,
  [["The benzylic OH is replaced by Br. The OH on the ring is not. An aryl methyl ether is cut between O and CH₃.", "Benzylic OH ki jagah Br aata hai. Ring wala OH nahi badalta. Aryl methyl ether O aur CH₃ ke beech se kat-ta hai."]],
  [["The CH₂OH carbon gives a stable benzylic cation, so Br⁻ replaces it.", "CH₂OH carbon stable benzylic cation deta hai, isliye Br⁻ uski jagah aata hai.", arom("OH", "", "", "CH₂Br"), "A"],
   ["The ring C–O bond is too strong to break, so in the ether Br⁻ attacks CH₃.", "Ring ka C–O bond bahut mazboot, isliye ether mein Br⁻ CH₃ par hamla karta hai.", arom("OH", "", "", "OCH₃"), "CH₃Br leaves"],
   ["What remains is a second OH.", "Bachta hai doosra OH.", arom("OH", "", "", "OH"), "B: resorcinol"]]);

mcqQ(P, "4", "banana", ["4-Chloroacetophenone with (i) NaCN/HOAc gives P; EtOH/H⁺ gives Q; excess MeMgBr then H₃O⁺ gives R. R is:", "4-Chloroacetophenone (i) NaCN/HOAc se P; EtOH/H⁺ se Q; excess MeMgBr phir H₃O⁺ se R. R hai:"],
  ["2-(4-Cyanophenyl)-3,3-dimethylbutan-2-ol", "2-(4-Chlorophenyl)-3-methylbutane-2,3-diol", "2-(4-Chlorophenyl)propan-2-ol", "2-(4-Cyanophenyl)-3-methylbutan-2-ol"], 1,
  [["P is the cyanohydrin, Q the hydroxy ester. Two methyl groups add to the ester carbon, giving a diol.", "P cyanohydrin, Q hydroxy ester. Ester carbon par do methyl judte hain: diol."]],
  [["HCN adds to the ketone.", "HCN ketone par judta hai.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:CN@3,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "P"],
   ["Acid and ethanol turn CN into an ester.", "Acid aur ethanol CN ko ester banate hain.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:COOEt@3.2,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "Q"],
   ["Two MeMgBr add to the ester carbon. The ring C–Cl is untouched.", "Do MeMgBr ester carbon par judte hain. Ring ka C–Cl waisa hi.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:CMe₂OH@3.4,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "R: diol"]],
  ["The paper writes 2MeMgBr. One more equivalent is used up by the free OH group, so in practice an excess is needed.", "Paper 2MeMgBr likhta hai. Khula OH ek aur equivalent kha jata hai, isliye asal mein excess chahiye."]);

mcqQ(P, "10", "co", ["2-Cyclobutylpropene reacts with HBr. The major product A is:", "2-Cyclobutylpropene HBr se react karta hai. Major product A:"],
  ["2-Bromo-1,1-dimethylcyclopentane", "1-Bromo-1-methylcyclohexane", "1-Bromo-1,2-dimethylcyclopentane", "1-Bromo-2-methylcyclohexane"], 2,
  [["H⁺ gives a 3° cation beside the four-membered ring. The ring expands to relieve strain, then a hydride shifts to make a 3° cation again.", "H⁺ se chaar wali ring ke bagal 3° cation. Strain kam karne ko ring phailti hai, phir hydride shift se dobara 3° cation."]],
  [["H⁺ adds to the CH₂ end.", "H⁺ CH₂ sire par judta hai.", mol("r1:·@0,1.4 r2:·@-0.7,0.7 r3:·@-1.4,1.4 r4:·@-0.7,2.1 c:C⁺@1.2,1.4 a:CH₃@1.2,0.1 b:CH₃@2.5,1.4", "r1-r2 r2-r3 r3-r4 r4-r1 r1-c c-a c-b"), "3° cation"],
   ["A ring bond moves to the cation: five-membered ring, 2° cation.", "Ring ka bond cation par jata hai: paanch wali ring, 2° cation.", mol("a:CMe₂@1,1.4 b:C⁺H@2.8,1.4", "a-b"), "ring expansion"],
   ["A hydride shift places the charge on the carbon with a methyl; Br⁻ joins there.", "Hydride shift charge ko methyl wale carbon par le jata hai; Br⁻ wahin judta hai.", mol("a:CMeBr@1,1.4 b:CHMe@2.8,1.4", "a-b"), "1-bromo-1,2-dimethylcyclopentane"]]);

mcqQ(P, "12", "x-everyday", ["Statement I: Noradrenaline is a neurotransmitter. Statement II: A low level of noradrenaline is not the cause of depression.", "Statement I: Noradrenaline ek neurotransmitter hai. Statement II: Noradrenaline ka kam level depression ki wajah nahi hai."],
  ["Only Statement I is correct", "Both statements are correct", "Both statements are incorrect", "Only Statement II is correct"], 0,
  [s("NCERT: when the level of noradrenaline is low, the person suffers from depression")],
  [["Noradrenaline carries signals that affect mood.", "Noradrenaline mood par asar wale signal le jata hai.", apart("nerve nerve", 2), "neurotransmitter"],
   ["Too little of it means weak signals and a low mood.", "Kam ho to signal kamzor aur mood gira hua.", apart("low NA", 2), "depression"]],
  null, ["Sirf Statement I sahi", "Dono statement sahi", "Dono statement galat", "Sirf Statement II sahi"]);

mcqQ(P, "14", "co-aldol", ["X with (i) HCHO, KOH (ii) alc. KCN (iii) H₃O⁺ gives a lactone with an OH on the carbon next to C=O and two methyl groups on the next carbon. X is:", "X, (i) HCHO, KOH (ii) alc. KCN (iii) H₃O⁺ se aisa lactone deta hai jisme C=O ke bagal wale carbon par OH aur uske agle carbon par do methyl. X hai:"],
  ["HOCH₂C(CH₃)₂CHO", "HOCH₂CH₂CH₂CH₂CHO", "CH₃CH₂CH₂CHO", "(CH₃)₂CHCHO"], 3,
  [["Crossed aldol with formaldehyde, then cyanohydrin, then hydrolysis and ring closing.", "Formaldehyde se crossed aldol, phir cyanohydrin, phir hydrolysis aur ring band."]],
  [["The α-H of 2-methylpropanal lets it add to formaldehyde.", "2-Methylpropanal ka α-H use formaldehyde par judne deta hai.", row("HOCH₂ CMe₂ CHO", "", 1.4, "a", 0, 1.6), "aldol"],
   ["KCN adds to the CHO group.", "KCN CHO par judta hai.", row("HOCH₂ CMe₂ CH(OH) CN", "", 1.4, "a", 0, 1.7), "cyanohydrin"],
   ["CN becomes COOH, which closes a five-membered ring with the CH₂OH.", "CN COOH banta hai, jo CH₂OH ke saath paanch wali ring band karta hai.", STRUCT_LATER("pantolactone"), "pantolactone"]]);

mcqQ(P, "16", "rx-poly", ["Which statement about freons is true?", "Freon ke baare mein kaunsa kathan sahi hai?"],
  ["They are radicals of chlorine and chlorine monoxide", "They are chemicals that cause skin cancer", "They are chlorofluorocarbon compounds", "All radicals are called freons"], 2,
  [s("Freons are chlorofluorocarbons of methane and ethane")],
  [["CCl₂F₂ is Freon-12.", "CCl₂F₂ Freon-12 hai.", mol("c:C@1.3,1.4 a:Cl@0,1.4 b:Cl@1.3,0 d:F@2.6,1.4 e:F@1.3,2.8", "c-a c-b c-d c-e"), "CFC"],
   ["In the stratosphere UV breaks them and the Cl atoms harm ozone. The radicals are products, not the freon.", "Stratosphere mein UV unhe todta hai aur Cl atom ozone ko nuksaan karte hain. Radical product hain, freon nahi.", apart("Cl• O₃"), "ozone loss"]]);

mcqQ(P, "19", "rx-sn", ["Assertion: Hydrolysis of an alkyl chloride is slow, but NaI makes it faster. Reason: I⁻ is a good nucleophile as well as a good leaving group.", "Assertion: Alkyl chloride ka hydrolysis dheema hai, par NaI use tez karta hai. Reason: I⁻ achha nucleophile bhi hai aur achha leaving group bhi."],
  ["Assertion false, Reason true", "Assertion true, Reason false", "Both true, Reason does not explain", "Both true, Reason explains Assertion"], 3,
  [["I⁻ replaces Cl quickly, and then OH⁻ replaces I quickly. Both qualities in the Reason are what make it a catalyst.", "I⁻ jaldi Cl ki jagah leta hai, phir OH⁻ jaldi I ki jagah. Reason ke dono gun hi use catalyst banate hain."]],
  [["As a good nucleophile, I⁻ attacks the alkyl chloride.", "Achha nucleophile hone se I⁻ alkyl chloride par hamla karta hai.", apart("I⁻ R Cl", 1.5), "R–I forms", [["p0", "p1"]]],
   ["As a good leaving group, it is easily pushed out by OH⁻.", "Achha leaving group hone se OH⁻ use aasani se nikal deta hai.", apart("OH⁻ R I", 1.5), "R–OH", [["p0", "p1"]]],
   ["I⁻ comes out unchanged and goes round again.", "I⁻ waisa hi wapas aata hai aur phir chakkar lagata hai.", apart("I⁻"), "catalyst"]],
  ["The printed key marks (c), although its own explanation uses exactly the points in the Reason.", "Chhapi key (c) batati hai, jabki uska apna explanation Reason ki hi baatein istemal karta hai."],
  ["Assertion galat, Reason sahi", "Assertion sahi, Reason galat", "Dono sahi, Reason wajah nahi", "Dono sahi, Reason sahi wajah"]);

mcqQ(P, "26", "b-quant", ["The percentage of nitrogen in uracil, C₄H₄N₂O₂, is:", "Uracil, C₄H₄N₂O₂, mein nitrogen ka pratishat:"],
  ["12.5", "20", "25", "28"], 2,
  [s("M = 48 + 4 + 28 + 32 = 112; N = 28/112 × 100 = 25%")],
  [["Count the atoms in the ring and its groups.", "Ring aur group ke atom gino.", apart("C₄H₄N₂O₂", 2), "M = 112"],
   ["Two nitrogen atoms weigh 28.", "Do nitrogen atom ka bhaar 28.", apart("N N"), "28 / 112 = 25%"]]);

mcqQ(P, "28", "rx-aryl", ["A benzene ring carries –CH=CHCl, –Cl and –CHCl–C(CH₃)₂Cl. With AgNO₃, how many moles of AgCl form per mole?", "Benzene ring par –CH=CHCl, –Cl aur –CHCl–C(CH₃)₂Cl hain. AgNO₃ se prati mole kitne mole AgCl banenge?"],
  ["1", "2", "3", "4"], 1,
  [["Only the benzylic Cl and the tertiary Cl ionise. The vinylic and aryl C–Cl bonds do not break.", "Sirf benzylic aur 3° Cl ion banate hain. Vinylic aur aryl C–Cl bond nahi toot-te."]],
  [["Cl on a double bond carbon or on the ring has partial double bond character.", "Double bond carbon ya ring wale Cl mein kuch double bond gun hai.", arom("Cl"), "no AgCl"],
   ["Cl on the benzylic carbon leaves as Cl⁻.", "Benzylic carbon ka Cl, Cl⁻ ban kar nikalta hai.", arom("CH⁺R"), "AgCl 1"],
   ["Cl on the tertiary carbon also leaves.", "3° carbon ka Cl bhi nikalta hai.", apart("C⁺Me₂"), "AgCl 2"]]);
}
