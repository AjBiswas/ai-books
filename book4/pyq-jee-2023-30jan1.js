// JEE Main 2023, 30 January Shift 1: organic questions.
// Left out: Q5 (a proton label is misprinted) and Q14 (the reason statement can be argued either way).
{
const P = "j23-30jan1", s = t => [t, t];

mcqQ(P, "2", "x-everyday", ["Which one of these is an antacid?", "Inmein se antacid kaun hai?"],
  ["Terfenadine", "Meprobamate", "Brompheniramine", "Ranitidine"], 3,
  [s("Ranitidine: antacid; terfenadine and brompheniramine: antihistamines; meprobamate: tranquiliser")],
  [["Ranitidine stops histamine from reaching the acid making cells of the stomach.", "Ranitidine histamine ko pet ke acid banane wale cell tak pahunchne se rokta hai.", apart("Ranitidine H⁺", 2.2), "less acid"],
   ["The other antihistamines act on allergy, and meprobamate acts on the mind.", "Baaki antihistamine allergy par aur meprobamate man par asar karte hain.", apart("allergy stress", 2), "not antacids"]]);

mcqQ(P, "6", "co-redox", ["Which compound gives a positive Fehling test, and a sodium fusion extract that gives a blood red colour (not Prussian blue)?", "Kaunsa compound Fehling test deta hai, aur uska sodium extract blood red rang deta hai (Prussian blue nahi)?"],
  ["Oxazole-2-carbaldehyde", "Imidazole-2-carbaldehyde", "Thiazole-2-carbaldehyde", "3-(Thiazol-2-yl)propanal"], 3,
  [["Blood red means thiocyanate, so the compound has both N and S. Fehling needs an aliphatic aldehyde: the CHO on the side chain.", "Blood red matlab thiocyanate, yaani N aur S dono. Fehling ko aliphatic aldehyde chahiye: side chain wala CHO."]],
  [["N and S together give NaSCN on fusion with sodium.", "N aur S saath mein sodium fusion par NaSCN dete hain.", apart("Na C N S"), "NaSCN"],
   ["SCN⁻ with Fe³⁺ gives a blood red colour.", "SCN⁻, Fe³⁺ ke saath blood red.", apart("SCN⁻ Fe³⁺"), "blood red"],
   ["An aldehyde joined straight to an aromatic ring does not reduce Fehling; one on a CH₂CH₂ chain does.", "Aromatic ring se seedha juda aldehyde Fehling reduce nahi karta; CH₂CH₂ chain wala karta hai.", mol("s:S@-0.95,0.7 c2:C@0,0 n3:N@0.95,0.7 c4:CH@0.6,1.8 c5:CH@-0.6,1.8 a:CH₂@1.4,-0.8 b:CH₂@2.7,-0.5 k:CHO@3.9,-1.1", "s-c2 c2=n3 n3-c4 c4=c5 c5-s c2-a a-b b-k"), "Fehling ✓"]],
  ["The paper names sodium nitroprusside for the blood red colour. The blood red colour of thiocyanate is the Fe³⁺ test; nitroprusside gives violet with sulphide.", "Paper blood red ke liye sodium nitroprusside likhta hai. Thiocyanate ka blood red Fe³⁺ test hai; nitroprusside sulphide ke saath violet deta hai."]);

mcqQ(P, "7", "hc-alkenes", ["2-Methylpropene gives A with cold H₂SO₄ and B with H₂SO₄ at 80 °C. A and B are:", "2-Methylpropene thande H₂SO₄ se A aur 80 °C par H₂SO₄ se B deta hai. A aur B:"],
  ["A = 2,4,4-trimethylpent-2-ene; B = tert-butyl hydrogen sulphate", "A = tert-butyl hydrogen sulphate; B = 2,4,4-trimethylpent-2-ene", "A = tert-butyl hydrogen sulphate; B = 2,5-dimethylhexane", "A = 5-methylhex-2-ene; B = tert-butyl hydrogen sulphate"], 1,
  [["Cold acid adds across the double bond. Hot acid makes the cation attack a second alkene molecule: dimerisation.", "Thanda acid double bond par judta hai. Garam acid mein cation doosre alkene par hamla karta hai: dimerisation."]],
  [["H⁺ adds to give the 3° cation.", "H⁺ judne se 3° cation.", mol("c:C⁺@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "(CH₃)₃C⁺"],
   ["Cold: HSO₄⁻ joins the cation. This is A.", "Thanda: HSO₄⁻ cation se judta hai. Yahi A.", apart("(CH₃)₃C OSO₃H", 2.2), "A"],
   ["At 80 °C the cation attacks another molecule of alkene, then loses H⁺. This is B.", "80 °C par cation doosre alkene par hamla karta hai, phir H⁺ chhodta hai. Yahi B.", row("Me₂C CH CMe₃", "=", 1.4, "a", 0, 1.7), "B: diisobutylene"]]);

mcqQ(P, "11", "x-polymers", ["Caprolactam heated at high temperature with water gives:", "Caprolactam ko paani ke saath high temperature par garam karne se banta hai:"],
  ["Nylon-6,6", "Nylon-6", "Teflon", "Dacron"], 1,
  [s("Caprolactam, a six carbon cyclic amide, opens and polymerises to nylon-6")],
  [["Water opens the ring of caprolactam to an amino acid.", "Paani caprolactam ki ring khol kar amino acid banata hai.", row("H₂N (CH₂)₅ COOH", "", 1.4, "a", 0, 1.7), "6 carbons"],
   ["These units join end to end: nylon-6.", "Yeh unit sire se sire judte hain: nylon-6.", row("NH (CH₂)₅ CO", "", 1.4, "a", 0, 1.7), "nylon-6"]]);

mcqQ(P, "12", "am-basics", ["Benzyl isocyanide can be made by: (A) C₆H₅CH₂Br + AgCN (B) C₆H₅CH₂NH₂ + CHCl₃/KOH (C) C₆H₅CH₂NHCH₃ + CHCl₃/KOH (D) C₆H₅CH₂OTs + KCN.", "Benzyl isocyanide kisse banega: (A) C₆H₅CH₂Br + AgCN (B) C₆H₅CH₂NH₂ + CHCl₃/KOH (C) C₆H₅CH₂NHCH₃ + CHCl₃/KOH (D) C₆H₅CH₂OTs + KCN."],
  ["A and D", "Only B", "B and C", "A and B"], 3,
  [["AgCN gives isocyanide; a 1° amine gives the carbylamine reaction. A 2° amine does not, and KCN gives the cyanide.", "AgCN isocyanide deta hai; 1° amine carbylamine reaction deta hai. 2° amine nahi deta, aur KCN cyanide banata hai."]],
  [["AgCN is covalent, so carbon is bonded to Ag and the nitrogen lone pair attacks.", "AgCN covalent hai, carbon Ag se bandha hai, isliye nitrogen ka lone pair hamla karta hai.", arom("CH₂NC"), "A ✓"],
   ["A primary amine with chloroform and KOH gives the isocyanide.", "1° amine, chloroform aur KOH se isocyanide.", arom("CH₂NC"), "B ✓"],
   ["C is a 2° amine, and D with KCN gives benzyl cyanide.", "C 2° amine hai, aur D se KCN ke saath benzyl cyanide.", arom("CH₂CN"), "C, D ✗"]]);

mcqQ(P, "19", "rx-aryl", ["Match: (A) C₆H₅Cl + CH₃Cl + Na (B) 2C₆H₅Cl + 2Na (C) C₆H₅N₂⁺Cl⁻ with Cu₂Cl₂ (D) C₂H₅Cl + NaI with (I) Fittig (II) Wurtz–Fittig (III) Finkelstein (IV) Sandmeyer.", "Milao: (A) C₆H₅Cl + CH₃Cl + Na (B) 2C₆H₅Cl + 2Na (C) C₆H₅N₂⁺Cl⁻, Cu₂Cl₂ (D) C₂H₅Cl + NaI, (I) Fittig (II) Wurtz–Fittig (III) Finkelstein (IV) Sandmeyer."],
  ["A-II, B-I, C-IV, D-III", "A-IV, B-II, C-III, D-I", "A-III, B-II, C-IV, D-I", "A-II, B-I, C-III, D-IV"], 0,
  [s("Aryl + alkyl halide: Wurtz–Fittig; two aryl halides: Fittig; diazonium + Cu₂Cl₂: Sandmeyer; halogen exchange with NaI: Finkelstein")],
  [["One aryl and one alkyl halide with sodium: Wurtz–Fittig.", "Ek aryl aur ek alkyl halide, sodium ke saath: Wurtz–Fittig.", arom("CH₃"), "A-II"],
   ["Two aryl halides join: Fittig.", "Do aryl halide judte hain: Fittig.", apart("Ph Ph"), "B-I"],
   ["Diazonium with copper(I) chloride: Sandmeyer. Cl swapped for I: Finkelstein.", "Diazonium aur copper(I) chloride: Sandmeyer. Cl ki jagah I: Finkelstein.", apart("PhCl C₂H₅I", 2), "C-IV, D-III"]]);

mcqQ(P, "26", "phenol", ["A trisubstituted compound A, C₁₀H₁₂O₂, gives a violet colour with neutral FeCl₃. With NaOH and CH₃Br it gives C₁₁H₁₄O₂; with HI it gives CH₃I; with hot conc. NaOH it gives an isomer B. A also decolorises alkaline KMnO₄. The number of π bonds in A is:", "Trisubstituted compound A, C₁₀H₁₂O₂, neutral FeCl₃ se violet rang deta hai. NaOH aur CH₃Br se C₁₁H₁₄O₂; HI se CH₃I; garam conc. NaOH se isomer B. A alkaline KMnO₄ ko berang karta hai. A mein π bond:"],
  ["2", "3", "4", "5"], 2,
  [["A is eugenol: a phenol (OH), a methoxy group and an allyl side chain. Three π bonds in the ring and one in the side chain.", "A eugenol hai: phenol OH, ek methoxy group aur allyl side chain. Ring mein teen π bond aur side chain mein ek."]],
  [["FeCl₃ shows a phenol; HI giving CH₃I shows an OCH₃ group.", "FeCl₃ se phenol; HI se CH₃I matlab OCH₃ group.", arom("OH", "OCH₃", "R"), "OH + OCH₃"],
   ["KMnO₄ shows a C=C in the third group, an allyl chain. Hot alkali moves it into conjugation (isoeugenol).", "KMnO₄ se teesre group mein C=C, allyl chain. Garam alkali use conjugation mein khiska deta hai (isoeugenol).", arom("OH", "OCH₃", "C₃H₅"), "eugenol"],
   ["Count: three in the ring and one outside.", "Ginti: ring mein teen, bahar ek.", arom("OH", "OCH₃", "C₃H₅"), "4 π bonds"]]);
}
