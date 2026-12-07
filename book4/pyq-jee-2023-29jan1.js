// JEE Main 2023, 29 January Shift 1: organic questions.
{
const P = "j23-29jan1", s = t => [t, t];

mcqQ(P, "6", "phenol", ["Increasing order of pKa for: (A) 2,4-dinitrophenol (B) 4-nitrophenol (C) 2,4,5-trimethylphenol (D) phenol (E) 3-chlorophenol.", "pKa ka badhta order: (A) 2,4-dinitrophenol (B) 4-nitrophenol (C) 2,4,5-trimethylphenol (D) phenol (E) 3-chlorophenol."],
  ["A < B < E < D < C", "C < D < E < B < A", "A < E < B < D < C", "C < E < D < B < A"], 0,
  [["Higher acidity means smaller pKa. Electron withdrawing groups raise acidity; methyl groups lower it.", "Zyada acidity matlab chhota pKa. Electron kheenchne wale group acidity badhate hain; methyl ghatate hain."]],
  [["Two nitro groups stabilise phenoxide the most.", "Do nitro group phenoxide ko sabse zyada stable karte hain.", arom("OH", "NO₂", "NO₂"), "A: smallest pKa"],
   ["One para nitro group is next, then meta chlorine.", "Phir para nitro, phir meta chlorine.", arom("OH", "", "NO₂"), "B, then E"],
   ["Methyl groups push electrons: trimethylphenol is the weakest.", "Methyl electron dhakelte hain: trimethylphenol sabse kamzor.", arom("OH", "CH₃", "CH₃", "CH₃"), "C: largest pKa"]]);

mcqQ(P, "8", "x-everyday", ["Match: (A) narrow spectrum antibiotic (B) antiseptic (C) disinfectant (D) broad spectrum antibiotic with (I) furacin (II) sulphur dioxide (III) penicillin G (IV) chloramphenicol.", "Milao: (A) narrow spectrum antibiotic (B) antiseptic (C) disinfectant (D) broad spectrum antibiotic, (I) furacin (II) sulphur dioxide (III) penicillin G (IV) chloramphenicol."],
  ["A-II, B-I, C-IV, D-III", "A-I, B-II, C-IV, D-III", "A-II, B-I, C-III, D-IV", "A-III, B-I, C-II, D-IV"], 3,
  [s("Penicillin G: narrow spectrum; furacin: antiseptic; SO₂ (in very low concentration): disinfectant; chloramphenicol: broad spectrum")],
  [["Penicillin G acts on few kinds of bacteria; chloramphenicol on many.", "Penicillin G kam tarah ke bacteria par; chloramphenicol bahut par.", apart("PenG CAP"), "penicillin G / chloramphenicol"],
   ["Furacin is applied on wounds; SO₂ treats water and objects.", "Furacin ghaav par; SO₂ paani aur cheezon par.", apart("furacin SO₂"), "antiseptic / disinfectant"]]);

mcqQ(P, "11", "bio-protein", ["The number of cyclic tripeptides that can be formed from 2 amino acids A and B is:", "Do amino acid A aur B se kitne cyclic tripeptide ban sakte hain?"],
  ["5", "2", "4", "3"], 2,
  [["In a ring, rotations of a sequence are the same molecule. The possibilities are AAA, BBB, AAB and ABB.", "Ring mein sequence ghumane se wahi molecule. Possibilities: AAA, BBB, AAB, ABB."]],
  [["With one kind only: AAA or BBB.", "Sirf ek tarah se: AAA ya BBB.", apart("AAA BBB"), "2"],
   ["With both: AAB or ABB. ABA is only a rotation of AAB.", "Dono ke saath: AAB ya ABB. ABA bas AAB ka ghumaav hai.", apart("AAB ABB"), "total 4"]],
  ["If the question meant that both amino acids must be used in each peptide, the count would be 2. The paper takes it to mean 4.", "Agar har peptide mein dono amino acid zaroori maane jayein to 2 hota. Paper 4 maanta hai."]);

mcqQ(P, "14", "rx-basics", ["Which orders are correct? (A) b.p.: C₂H₅Cl < C₃H₇Cl < C₄H₉Cl (B) density: C₂H₅Br < C₂H₅Cl < C₂H₅I (C) b.p.: CH₃CH₂Br < CH₃CHBr₂ < CH₃CBr₃ (D) density: CH₃CH₂CHBrI < CH₃CH₂CH₂Br < CH₃CH₂CHBrCl (E) b.p.: n-butyl chloride > isobutyl chloride > tert-butyl chloride.", "Kaunse order sahi hain? (A) b.p.: C₂H₅Cl < C₃H₇Cl < C₄H₉Cl (B) density: C₂H₅Br < C₂H₅Cl < C₂H₅I (C) b.p.: CH₃CH₂Br < CH₃CHBr₂ < CH₃CBr₃ (D) density: CH₃CH₂CHBrI < CH₃CH₂CH₂Br < CH₃CH₂CHBrCl (E) b.p.: n-butyl > isobutyl > tert-butyl chloride."],
  ["B, C and D only", "A, C and D only", "A, B and E only", "A, C and E only"], 3,
  [["Boiling point rises with molar mass and falls with branching. Density rises with heavier halogen: Cl < Br < I.", "Boiling point molar mass se badhta hai, branching se ghatta hai. Density bhaari halogen se badhti hai: Cl < Br < I."]],
  [["A and C: more mass, higher boiling point. True.", "A aur C: zyada mass, zyada boiling point. Sahi.", row("CH₃ CBr₃"), "A, C ✓"],
   ["E: branching makes the molecule compact, so less surface contact. True.", "E: branching se molecule gathila, kam sampark. Sahi.", row("(CH₃)₃C Cl"), "E ✓"],
   ["B and D put a lighter compound above a heavier one. False.", "B aur D halke compound ko bhaari se upar rakhte hain. Galat.", apart("B D"), "✗"]]);

mcqQ(P, "18", "am-basics", ["Match reactions with reagents: (A) Hofmann degradation (B) Clemmensen reduction (C) Cannizzaro reaction (D) Reimer–Tiemann; (I) conc. KOH (II) CHCl₃, NaOH/H₃O⁺ (III) Br₂, NaOH (IV) Zn–Hg/HCl.", "Reaction aur reagent milao: (A) Hofmann degradation (B) Clemmensen (C) Cannizzaro (D) Reimer–Tiemann; (I) conc. KOH (II) CHCl₃, NaOH/H₃O⁺ (III) Br₂, NaOH (IV) Zn–Hg/HCl."],
  ["A-III, B-IV, C-I, D-II", "A-II, B-I, C-III, D-IV", "A-III, B-IV, C-II, D-I", "A-II, B-IV, C-I, D-III"], 0,
  [s("Hofmann: Br₂/NaOH; Clemmensen: Zn–Hg/HCl; Cannizzaro: conc. KOH; Reimer–Tiemann: CHCl₃/NaOH then acid")],
  [["Hofmann makes an amine with one carbon less.", "Hofmann ek carbon kam wala amine banata hai.", row("R NH₂"), "Br₂/NaOH"],
   ["Clemmensen turns C=O into CH₂.", "Clemmensen C=O ko CH₂ banata hai.", row("R CH₂ R"), "Zn–Hg/HCl"],
   ["Cannizzaro and Reimer–Tiemann both use alkali.", "Cannizzaro aur Reimer–Tiemann dono alkali lete hain.", arom("OH", "CHO"), "KOH / CHCl₃"]]);

mcqQ(P, "19", "am-basics", ["C₆H₅CO(CH₂)₃CONH₂ is treated with (1) Zn/Hg, HCl (2) LiAlH₄ (3) H₃O⁺. The major product P is:", "C₆H₅CO(CH₂)₃CONH₂ par (1) Zn/Hg, HCl (2) LiAlH₄ (3) H₃O⁺. Major product P:"],
  ["C₆H₅CH(OH)(CH₂)₃CH₂OH", "C₆H₅CH(OH)(CH₂)₃CH₂NH₂", "C₆H₅CH(OH)(CH₂)₃CH(OH)NH₂", "C₆H₅(CH₂)₅NH₂"], 3,
  [["Clemmensen reduction removes the ketone oxygen; LiAlH₄ then reduces the amide to an amine.", "Clemmensen ketone ki oxygen hatata hai; phir LiAlH₄ amide ko amine banata hai."]],
  [["Start: a ketone at one end, an amide at the other.", "Shuru: ek sire par ketone, doosre par amide.", row("C₆H₅ CO (CH₂)₃ CO NH₂"), "keto amide"],
   ["Zn/Hg turns the ketone into CH₂.", "Zn/Hg ketone ko CH₂ banata hai.", row("C₆H₅ CH₂ (CH₂)₃ CO NH₂"), "C=O → CH₂"],
   ["LiAlH₄ turns CONH₂ into CH₂NH₂.", "LiAlH₄ CONH₂ ko CH₂NH₂ banata hai.", row("C₆H₅ CH₂ (CH₂)₃ CH₂ NH₂"), "C₆H₅(CH₂)₅NH₂"]]);

mcqQ(P, "20", "b-qual", ["Which compound gives a positive Lassaigne test for both nitrogen and halogen?", "Kaunsa compound nitrogen aur halogen dono ke liye Lassaigne test deta hai?"],
  ["NH₂OH·HCl", "CH₃NH₂·HCl", "NH₄Cl", "N₂H₄·HCl"], 1,
  [["Nitrogen is detected as NaCN, so the compound must contain carbon along with nitrogen.", "Nitrogen NaCN ban kar pakdi jati hai, isliye compound mein nitrogen ke saath carbon zaroori."]],
  [["Fusion with sodium must make CN⁻.", "Sodium ke saath fusion se CN⁻ banna chahiye.", apart("Na C N"), "NaCN"],
   ["Only methylamine hydrochloride has carbon, nitrogen and chlorine.", "Sirf methylamine hydrochloride mein carbon, nitrogen aur chlorine.", row("CH₃ NH₃⁺Cl⁻"), "CH₃NH₂·HCl"]]);

mcqQ(P, "25", "hc-alkenes", ["17 mg of a hydrocarbon C₁₀H₁₆ takes up 8.40 mL of H₂ (0 °C, 760 mm). The number of double bonds in it is:", "17 mg hydrocarbon C₁₀H₁₆, 8.40 mL H₂ (0 °C, 760 mm) leta hai. Double bond kitne?"],
  ["1", "2", "3", "4"], 2,
  [s("n(C₁₀H₁₆) = 17/136 = 0.125 mmol; n(H₂) = 8.40/22.4 = 0.375 mmol; ratio 3 : 1"), ["The paper also gives ozonolysis products consistent with three C=C bonds.", "Paper ke ozonolysis products bhi teen C=C se milte hain."]],
  [["Find the moles of the hydrocarbon.", "Hydrocarbon ke mole nikaalo.", apart("C₁₀H₁₆"), "0.125 mmol"],
   ["Find the moles of hydrogen.", "Hydrogen ke mole.", apart("H₂"), "0.375 mmol"],
   ["Three molecules of H₂ per molecule: three double bonds.", "Har molecule par teen H₂: teen double bond.", row("C C", "="), "3"]]);

mcqQ(P, "28", "b-purify", ["On a 6 cm TLC plate the baseline is 0.5 cm above the bottom, the solvent front is 0.5 cm below the top, and compound A is 3.5 cm above the bottom. The retardation factor of A is ____ × 10⁻¹.", "6 cm TLC plate par baseline neeche se 0.5 cm upar, solvent front upar se 0.5 cm neeche, aur compound A neeche se 3.5 cm. A ka retardation factor ____ × 10⁻¹."],
  ["5", "6", "7", "8"], 1,
  [s("Rf = (3.5 − 0.5) / (6 − 0.5 − 0.5) = 3.0 / 5.0 = 0.6 = 6 × 10⁻¹")],
  [["Measure both distances from the baseline, not from the bottom of the plate.", "Dono doori baseline se naapo, plate ke neeche se nahi.", apart("baseline"), "start line"],
   ["Compound moved 3.0 cm, solvent 5.0 cm.", "Compound 3.0 cm chala, solvent 5.0 cm.", apart("3.0 5.0"), "Rf = 0.6"]]);
}
