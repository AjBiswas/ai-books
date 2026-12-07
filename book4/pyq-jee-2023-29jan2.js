// JEE Main 2023, 29 January Shift 2: organic questions.
// Q15 is left out: none of the printed structures matches the reaction.
{
const P = "j23-29jan2", s = t => [t, t];

mcqQ(P, "2", "x-everyday", ["A doctor prescribed the drug Equanil to a patient. The patient was likely to have symptoms of:", "Doctor ne patient ko Equanil di. Patient ko sambhavtah kis cheez ke lakshan the?"],
  ["Hyperacidity", "Anxiety and stress", "Depression and hypertension", "Stomach ulcers"], 2,
  [["Equanil is a tranquiliser. NCERT lists it for controlling depression and hypertension.", "Equanil tranquiliser hai. NCERT ise depression aur hypertension ke liye batata hai."]],
  [["Antacids and antihistamines treat acidity and ulcers.", "Acidity aur ulcer ka ilaj antacid aur antihistamine se.", apart("antacid"), "not Equanil"],
   ["Tranquilisers act on the nervous system. Equanil is one of them.", "Tranquiliser nervous system par asar karte hain. Equanil unme se ek.", apart("Equanil brain", 2), "tranquiliser"]],
  ["Option (b) is close, since tranquilisers also relieve anxiety and stress. The expected answer is the NCERT line about Equanil: depression and hypertension.", "Option (b) bhi paas hai, kyunki tranquiliser anxiety aur stress bhi ghatate hain. Ummeed wala jawab NCERT ki Equanil wali line hai: depression aur hypertension."]);

mcqQ(P, "3", "am-basics", ["Propanamide reacts with Br₂/KOH(aq) to give:", "Propanamide, Br₂/KOH(aq) se kya deta hai?"],
  ["Propylamine", "Ethyl nitrile", "Propanenitrile", "Ethylamine"], 3,
  [["Hofmann bromamide reaction: the amine has one carbon less than the amide.", "Hofmann bromamide reaction: amine mein amide se ek carbon kam."]],
  [["Propanamide has three carbons.", "Propanamide mein teen carbon.", row("CH₃ CH₂ CO NH₂"), "3 C"],
   ["The C=O carbon leaves as carbonate and NH₂ joins the ethyl group.", "C=O wala carbon carbonate ban kar nikalta hai aur NH₂ ethyl se judta hai.", row("CH₃ CH₂ NH₂"), "ethylamine"]]);

mcqQ(P, "4", "rx-elim", ["Which gives the maximum number of isomeric alkenes on dehydrohalogenation (no rearrangement)?", "Dehydrohalogenation (bina rearrangement) par sabse zyada isomeric alkene kisse banenge?"],
  ["2-Bromopropane", "2-Bromo-3,3-dimethylpentane", "1-Bromo-2-methylbutane", "2-Bromopentane"], 3,
  [["2-Bromopentane gives pent-1-ene, cis-pent-2-ene and trans-pent-2-ene: three.", "2-Bromopentane se pent-1-ene, cis-pent-2-ene aur trans-pent-2-ene: teen."],
   ["The others give only one alkene each.", "Baaki har ek se sirf ek alkene."]],
  [["2-Bromopentane has β hydrogens on both sides.", "2-Bromopentane mein dono taraf β-H.", mol("a:CH₃@0,1.4 b:CHBr@1.4,1.4 c:CH₂@2.8,1.4 d:C₂H₅@4.2,1.4", "a-b b-c c-d"), "two sides"],
   ["Towards C1: pent-1-ene.", "C1 ki taraf: pent-1-ene.", row("CH₂ CH CH₂ C₂H₅", "="), "1"],
   ["Towards C3: pent-2-ene, in cis and trans forms.", "C3 ki taraf: pent-2-ene, cis aur trans.", row("CH₃ CH CH C₂H₅", "-="), "cis + trans: total 3"]]);

mcqQ(P, "9", "bio-protein", ["A tetrapeptide, written from the free NH₂ end, has these side chains: –CH₂C₆H₅, –CH₂CH(CH₃)₂, –CH₂COOH, –CH₂C₆H₄OH. In one letter codes it is:", "Ek tetrapeptide ke side chain, free NH₂ sire se: –CH₂C₆H₅, –CH₂CH(CH₃)₂, –CH₂COOH, –CH₂C₆H₄OH. One letter code mein:"],
  ["PLDY", "FIQY", "YQLF", "FLDY"], 3,
  [["Phenylalanine = F, leucine = L, aspartic acid = D, tyrosine = Y.", "Phenylalanine = F, leucine = L, aspartic acid = D, tyrosine = Y."]],
  [["A peptide is read from the free NH₂ end to the free COOH end.", "Peptide free NH₂ sire se free COOH sire tak padhte hain.", row("H₂N AA AA AA AA"), "N → C"],
   ["CH₂Ph is phenylalanine (F), the branched chain is leucine (L).", "CH₂Ph phenylalanine (F), branched chain leucine (L).", row("F L"), "F, L"],
   ["CH₂COOH is aspartic acid (D), the phenol chain is tyrosine (Y).", "CH₂COOH aspartic acid (D), phenol wali chain tyrosine (Y).", row("F L D Y"), "FLDY"]],
  ["The printed answer key marks PLDY. P is proline, a ring amino acid, which this structure does not have.", "Chhapi answer key PLDY batati hai. P proline hai, ring wala amino acid, jo is structure mein nahi."]);

mcqQ(P, "10", "co", ["1-(1-Methylcyclopentyl)ethanol is heated with H₃O⁺. The major product is:", "1-(1-Methylcyclopentyl)ethanol ko H₃O⁺ ke saath garam karte hain. Major product:"],
  ["1-Methyl-1-vinylcyclopentane", "2,3-Dimethylcyclohexene", "1-Methyl-2-methylidenecyclohexane", "1,2-Dimethylcyclohexene"], 3,
  [["The 2° cation next to the ring expands it to a six-membered ring with a 3° cation; the most substituted alkene forms.", "Ring ke bagal ka 2° cation ring ko chhe member tak phailata hai aur 3° cation banata hai; sabse substituted alkene banta hai."]],
  [["Acid removes OH as water: a 2° cation next to the five-membered ring.", "Acid OH ko paani bana kar nikalta hai: paanch wali ring ke bagal 2° cation.", mol("q:·@0,0 b:·@-0.6,-0.85 c:·@-1.6,-0.5 d:·@-1.6,0.5 e:·@-0.6,0.85 m:CH₃@0.3,-1.3 k:CH⁺@1.2,0.3 n:CH₃@2.4,0", "q-b b-c c-d d-e e-q q-m q-k k-n"), "2° cation"],
   ["A ring bond shifts: the ring grows to six carbons and the charge sits on a 3° carbon.", "Ring ka ek bond khisakta hai: ring chhe carbon ki aur charge 3° carbon par.", mol("a:C⁺@1,1 b:·@2.4,1 c:·@3.1,2.1 d:·@2.4,3.2 e:·@1,3.2 f:·@0.3,2.1 m:CH₃@0.3,0 n:CH₃@3.1,0", "a-b b-c c-d d-e e-f f-a a-m b-n"), "ring expansion"],
   ["Losing H⁺ from the neighbour gives 1,2-dimethylcyclohexene.", "Padosi se H⁺ nikalne par 1,2-dimethylcyclohexene.", mol("a:·@1,1 b:·@2.4,1 c:·@3.1,2.1 d:·@2.4,3.2 e:·@1,3.2 f:·@0.3,2.1 m:CH₃@0.3,0 n:CH₃@3.1,0", "a=b b-c c-d d-e e-f f-a a-m b-n"), "tetrasubstituted alkene"]]);

mcqQ(P, "13", "x-polymers", ["Match: (A) elastomer (B) fibre (C) thermosetting polymer (D) thermoplastic with (I) urea-formaldehyde resin (II) polystyrene (III) polyester (IV) neoprene.", "Milao: (A) elastomer (B) fibre (C) thermosetting (D) thermoplastic, (I) urea-formaldehyde resin (II) polystyrene (III) polyester (IV) neoprene."],
  ["A-II, B-III, C-I, D-IV", "A-IV, B-III, C-I, D-II", "A-IV, B-I, C-III, D-II", "A-II, B-I, C-IV, D-III"], 1,
  [s("Neoprene: elastomer; polyester: fibre; urea-formaldehyde: thermosetting; polystyrene: thermoplastic")],
  [["Rubber-like neoprene stretches back; polyester pulls into strong threads.", "Rubber jaisa neoprene khinch kar wapas aata hai; polyester mazboot dhaage banata hai.", apart("neoprene polyester", 2.2), "A-IV, B-III"],
   ["Urea-formaldehyde sets hard for good; polystyrene softens on heating again.", "Urea-formaldehyde hamesha ke liye jam jata hai; polystyrene garmi se phir naram.", apart("UF-resin polystyrene", 2.2), "C-I, D-II"]]);

mcqQ(P, "16", "b-quant", ["Burning one mole of a hydrocarbon A needs 9.5 mol O₂ and gives 3 mol water. A is:", "Hydrocarbon A ke ek mole ko jalane mein 9.5 mol O₂ lagti hai aur 3 mol paani banta hai. A hai:"],
  ["C₉H₉", "C₈H₆", "C₉H₆", "C₆H₆"], 1,
  [s("y/2 = 3, so y = 6; x + y/4 = 9.5, so x = 8: C₈H₆")],
  [["All hydrogen ends up in water: 3 mol H₂O holds 6 mol H.", "Saara hydrogen paani mein: 3 mol H₂O mein 6 mol H.", apart("3H₂O"), "y = 6"],
   ["O₂ needed is x + y/4 = 9.5.", "O₂ = x + y/4 = 9.5.", apart("O₂"), "x = 9.5 − 1.5 = 8"],
   ["The formula is C₈H₆.", "Formula C₈H₆.", apart("C₈H₆"), "answer"]]);

mcqQ(P, "28", "b-quant", ["0.01 mol of an organic compound with 60% carbon burns to give 4.4 g CO₂. Its molar mass in g mol⁻¹ is:", "60% carbon wale compound ke 0.01 mol jalne par 4.4 g CO₂. Uska molar mass (g mol⁻¹):"],
  ["100", "120", "200", "440"], 2,
  [s("4.4 g CO₂ = 0.1 mol C, so 10 C per molecule = 120 g; 120 is 60% of M, so M = 200")],
  [["Find the moles of carbon in the CO₂.", "CO₂ se carbon ke mole.", apart("CO₂"), "4.4 / 44 = 0.1 mol"],
   ["Per mole of compound that is 10 mol C = 120 g.", "Compound ke ek mole par 10 mol C = 120 g.", apart("C₁₀"), "120 g"],
   ["120 g is 60% of the molar mass.", "120 g molar mass ka 60% hai.", apart("M"), "120 / 0.6 = 200"]]);
}
