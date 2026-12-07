// JEE Main 2022, 29 June Shift 2: organic questions.
{
const P = "j22-29jun2", s = t => [t, t];

mcqQ(P, "13", "b-effects", ["Which carbocation is the most stable?", "Sabse stable carbocation kaunsa hai?"],
  ["CH₂=C(OCH₃)–CH₂⁺", "CH₂=C(OCH₃)–CH=CH–CH₂⁺", "CH₃O–CH=CH–CH₂⁺", "CH₃O–CH=CH–CH=CH–CH₂⁺"], 3,
  [["The charge can travel through both double bonds to oxygen, which shares its lone pair.", "Charge dono double bond se hokar oxygen tak pahunchta hai, jo apna lone pair deti hai."],
   ["In (a) and (b) the OCH₃ sits where the charge never arrives.", "(a) aur (b) mein OCH₃ aisi jagah hai jahan charge pahunchta hi nahi."]],
  [["The positive charge is next to a double bond.", "Positive charge double bond ke bagal mein.", row("CH₃O CH CH CH CH CH₂⁺", "-=-="), "conjugated"],
   ["The π bonds shift one after the other towards the charge.", "π bond ek ke baad ek charge ki taraf khisakte hain.", row("CH₃O CH⁺ CH CH CH CH₂", "--=-="), "charge next to O"],
   ["Oxygen's lone pair finishes the job: every atom has an octet.", "Oxygen ka lone pair kaam poora karta hai: har atom ka octet.", row("CH₃O⁺ CH CH CH CH CH₂", "=-=-="), "most forms, most stable"]]);

mcqQ(P, "14", "hc-benzene", ["Benzene reacts with CH₃CH₂CH₂Cl and anhydrous AlCl₃. The stable carbocation formed is:", "Benzene, CH₃CH₂CH₂Cl aur anhydrous AlCl₃. Banne wala stable carbocation:"],
  ["CH₃CH₂CH₂⁺", "CH₃CH₂⁺", "CH₃CH⁺CH₃", "C₆H₅CH⁺CH₂CH₃"], 2,
  [s("The 1° propyl cation shifts a hydride to give the 2° isopropyl cation")],
  [["AlCl₃ pulls Cl away, giving a 1° propyl cation.", "AlCl₃ Cl kheench leta hai: 1° propyl cation.", row("CH₃ CH₂ CH₂⁺"), "1°"],
   ["A hydrogen shifts with its electron pair.", "Ek H apne electron pair ke saath khisakta hai.", row("CH₃ CH⁺ CH₃"), "2°: stable"],
   ["The ring attacks it, giving isopropylbenzene.", "Ring us par hamla karti hai: isopropylbenzene.", arom("CHMe₂"), "cumene"]]);

mcqQ(P, "15", "rx-basics", ["Isomers A and B, C₈H₉Br (M = 184), give benzoic acid and p-bromobenzoic acid respectively with KMnO₄. A is optically active and gives a pale yellow precipitate with warm alcoholic AgNO₃. A and B are:", "Isomer A aur B, C₈H₉Br (M = 184), KMnO₄ se kramashah benzoic acid aur p-bromobenzoic acid dete hain. A optically active hai aur garam alcoholic AgNO₃ se halka peela precipitate deta hai. A aur B:"],
  ["C₆H₅CHBrCH₃ and 2-methylbenzyl bromide", "2-Methylbenzyl bromide and 4-bromobenzyl bromide", "C₆H₅CHBrCH₃ and 1-bromo-4-ethylbenzene", "1-Bromo-4-ethylbenzene and C₆H₅CHBrCH₃"], 2,
  [["A has Br on the chiral side chain carbon. B has Br fixed on the ring, para to the ethyl group.", "A mein Br side chain ke chiral carbon par hai. B mein Br ring par, ethyl ke para."]],
  [["A gives benzoic acid, so its Br is in the side chain. It is chiral and gives AgBr.", "A benzoic acid deta hai, to Br side chain mein. Chiral hai aur AgBr deta hai.", arom("CHBrCH₃"), "A"],
   ["B keeps Br after oxidation, so Br is on the ring at para.", "B oxidation ke baad bhi Br rakhta hai, to Br ring par para.", arom("C₂H₅", "", "Br"), "B"],
   ["Oxidation turns any side chain with a benzylic H into COOH.", "Benzylic H wali har side chain oxidise hokar COOH banti hai.", arom("COOH", "", "Br"), "p-bromobenzoic acid"]]);

mcqQ(P, "16", "am-basicity", ["In the Friedel–Crafts alkylation of aniline one gets:", "Aniline ki Friedel–Crafts alkylation mein milta hai:"],
  ["Ortho and para alkylated products", "A secondary amine after acid treatment", "An amide", "A positively charged nitrogen on the benzene ring"], 3,
  [["Aniline is a Lewis base: its lone pair binds AlCl₃, and nitrogen becomes positive. The ring is then deactivated.", "Aniline Lewis base hai: lone pair AlCl₃ se judta hai aur nitrogen positive ho jata hai. Ring deactivate ho jati hai."]],
  [["AlCl₃ is meant to make the electrophile.", "AlCl₃ electrophile banane ke liye hota hai.", apart("AlCl₃ RCl"), "Lewis acid"],
   ["But the nitrogen of aniline grabs it first.", "Par aniline ka nitrogen use pehle pakad leta hai.", arom("N⁺H₂AlCl₃⁻"), "salt forms"],
   ["No alkylation follows.", "Alkylation nahi hoti.", arom("N⁺H₂AlCl₃⁻"), "ring deactivated"]]);

mcqQ(P, "17", "x-polymers", ["Assertion: Dacron is a polyester. Reason: Dacron is made from ethylene glycol and terephthalic acid.", "Assertion: Dacron polyester hai. Reason: Dacron ethylene glycol aur terephthalic acid se banta hai."],
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"], 0,
  [s("A diol and a dicarboxylic acid join by ester links, which is why Dacron is a polyester")],
  [["Ethylene glycol has two OH groups; terephthalic acid has two COOH groups.", "Ethylene glycol mein do OH; terephthalic acid mein do COOH.", apart("HOCH₂CH₂OH HOOC–Ar–COOH", 3), "two monomers"],
   ["Each OH and COOH make an ester link and water leaves.", "Har OH aur COOH ester link banate hain, paani nikalta hai.", row("O CH₂CH₂ O CO Ar CO", "", 1.4, "a", 0, 1.4), "polyester"]],
  null, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);

mcqQ(P, "18", "bio-protein", ["Which structure of a protein is not affected by heating?", "Protein ka kaunsa structure garam karne se nahi badalta?"],
  ["Secondary", "Tertiary", "Primary", "Quaternary"], 2,
  [s("Heating breaks H-bonds and other weak forces, not the peptide bonds of the primary structure")],
  [["The folded shape is held by weak forces.", "Muda hua aakar kamzor force se tika hai.", apart("fold H-bonds", 2), "2°, 3°, 4°"],
   ["Heat breaks them: denaturation.", "Garmi unhe todti hai: denaturation.", apart("unfolded"), "shape lost"],
   ["The amino acid sequence, held by peptide bonds, stays.", "Peptide bond se juda amino acid kram bana rehta hai.", row("AA AA AA AA"), "primary stays"]]);

mcqQ(P, "19", "x-everyday", ["A mixture of chloroxylenol and terpineol is an example of:", "Chloroxylenol aur terpineol ka mixture kiska udaharan hai?"],
  ["Antiseptic", "Pesticide", "Disinfectant", "Narcotic analgesic"], 0,
  [s("This mixture is Dettol, an antiseptic")],
  [["Chloroxylenol is a substituted phenol.", "Chloroxylenol substituted phenol hai.", arom("OH", "CH₃", "Cl", "CH₃"), "chloroxylenol"],
   ["With terpineol it makes Dettol, used on skin and wounds.", "Terpineol ke saath Dettol banta hai, jo skin aur ghaav par lagta hai.", apart("Dettol"), "antiseptic"]]);

mcqQ(P, "28", "pehchaan", ["The number of chiral alcohols with molecular formula C₄H₁₀O (counting by constitution) is:", "C₄H₁₀O formula wale chiral alcohol (structure ke hisaab se) kitne hain?"],
  ["0", "1", "2", "3"], 1,
  [["Only butan-2-ol has a carbon with four different groups. It exists as a pair of mirror images.", "Sirf butan-2-ol mein chaar alag group wala carbon hai. Uske do mirror image roop hote hain."]],
  [["Four alcohols: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol and 2-methylpropan-2-ol.", "Chaar alcohol: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol.", apart("1° 2° 1° 3°"), "4 isomers"],
   ["In butan-2-ol, C2 has H, OH, CH₃ and C₂H₅.", "Butan-2-ol mein C2 par H, OH, CH₃, C₂H₅.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:OH@1.3,0 d:C₂H₅@2.8,1.4", "c-a c-x c-d"), "chiral: 1"]]);

mcqQ(P, "29", "banana", ["Cyclohexanol is treated with (i) K₂Cr₂O₇ (ii) C₆H₅MgBr (iii) H₂O (iv) H⁺, heat. The number of sp² carbons in the major product is:", "Cyclohexanol par (i) K₂Cr₂O₇ (ii) C₆H₅MgBr (iii) H₂O (iv) H⁺, heat. Major product mein sp² carbon:"],
  ["6", "7", "8", "12"], 2,
  [s("The product is 1-phenylcyclohexene: 6 ring carbons of benzene + 2 of the alkene = 8")],
  [["Oxidation gives cyclohexanone.", "Oxidation se cyclohexanone.", mol("a1:·@0,-1 a2:·@0.87,-0.5 a3:·@0.87,0.5 a4:·@0,1 a5:·@-0.87,0.5 a6:·@-0.87,-0.5 o:O@0,-2.1", "a1-a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-a1 a1=o"), "cyclohexanone"],
   ["The Grignard reagent adds a phenyl group: a 3° alcohol.", "Grignard reagent phenyl jodta hai: 3° alcohol.", apart("1-phenylcyclohexanol", 3), "3° alcohol"],
   ["Acid and heat remove water; the double bond is next to the benzene ring.", "Acid aur garmi paani nikalte hain; double bond benzene ring ke bagal mein.", apart("Ph–C=CH", 2.4), "6 + 2 = 8 sp²"]]);

mcqQ(P, "30", "co-aldol", ["Cyclohexanone is treated with OH⁻ and heated. The number of π electrons in the major product is:", "Cyclohexanone ko OH⁻ ke saath garam karte hain. Major product mein π electron:"],
  ["2", "4", "6", "8"], 1,
  [s("Aldol condensation gives 2-cyclohexylidenecyclohexanone: one C=C and one C=O, 4 π electrons")],
  [["One molecule loses an α-H and becomes the enolate.", "Ek molecule α-H khokar enolate banta hai.", apart("enolate ketone", 2.2), "attack", [["p0", "p1"]]],
   ["The aldol then loses water.", "Phir aldol paani chhodta hai.", apart("–H₂O"), "condensation"],
   ["The product has C=C joined to C=O.", "Product mein C=C, C=O se juda.", row("C C C O", "=-="), "2 π bonds = 4 π e⁻"]]);
}
