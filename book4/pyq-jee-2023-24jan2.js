// JEE Main 2023, 24 January Shift 2: organic questions.
// Q7 (reductions shown only as small drawings) is left out.
{
const P = "j23-24jan2", s = t => [t, t];

mcqQ(P, "5", "co-aldol", ["Which loses a proton most readily in base: (a) pentane-2,4-dione (b) dimethyl malonate (c) methyl acetoacetate?", "Base mein sabse aasani se proton kaun dega: (a) pentane-2,4-dione (b) dimethyl malonate (c) methyl acetoacetate?"],
  ["c only", "a only", "Both a and c", "b only"], 1,
  [["The CH₂ between two ketone groups is the most acidic. An ester C=O pulls less, because its OCH₃ also feeds electrons into it.", "Do ketone ke beech ka CH₂ sabse acidic hai. Ester ka C=O kam kheenchta hai, kyunki OCH₃ bhi use electron deta hai."]],
  [["After H⁺ leaves, both C=O groups share the negative charge.", "H⁺ jane ke baad dono C=O negative charge baant-te hain.", row("CH₃ CO CH⁻ CO CH₃"), "enolate"],
   ["In an ester, oxygen of OCH₃ competes for the same C=O.", "Ester mein OCH₃ ki oxygen usi C=O ke liye muqabla karti hai.", row("CH₃O CO CH⁻ CO OCH₃"), "less stabilised"],
   ["pKa about 9, 11 and 13: the diketone wins.", "pKa lagbhag 9, 11, 13: diketone aage.", apart("a>c>b"), "a"]],
  null, ["sirf c", "sirf a", "a aur c dono", "sirf b"]);

mcqQ(P, "12", "x-everyday", ["Match: (A) antifertility drug (B) tranquiliser (C) antihistamine (D) antibiotic with (I) norethindrone (II) meprobamate (III) seldane (IV) ampicillin.", "Milao: (A) antifertility drug (B) tranquiliser (C) antihistamine (D) antibiotic, (I) norethindrone (II) meprobamate (III) seldane (IV) ampicillin."],
  ["A-I, B-III, C-II, D-IV", "A-IV, B-III, C-II, D-I", "A-I, B-II, C-III, D-IV", "A-II, B-I, C-III, D-IV"], 2,
  [s("Norethindrone: antifertility; meprobamate: tranquiliser; seldane: antihistamine; ampicillin: antibiotic")],
  [["Norethindrone is used in birth control pills; meprobamate calms.", "Norethindrone garbh-nirodhak goli mein; meprobamate shaant karta hai.", apart("norethindrone meprobamate", 3), "A-I, B-II"],
   ["Seldane works against allergy; ampicillin against bacteria.", "Seldane allergy ke khilaaf; ampicillin bacteria ke.", apart("seldane ampicillin", 2.6), "C-III, D-IV"]]);

mcqQ(P, "13", "banana", ["2-Methylbut-1-ene gives A with (BH₃/THF, then H₂O₂/OH⁻) and B with (Hg(OAc)₂/H₂O, then NaBH₄). A and B are:", "2-Methylbut-1-ene (BH₃/THF, phir H₂O₂/OH⁻) se A aur (Hg(OAc)₂/H₂O, phir NaBH₄) se B deta hai. A aur B:"],
  ["A = 2-methylbutan-1-ol, B = 2-methylbutan-1-ol", "A = 2-methylbutan-1-ol, B = 2-methylbutan-2-ol", "A = 2-methylbutan-2-ol, B = 2-methylbutan-2-ol", "A = 2-methylbutan-2-ol, B = 2-methylbutan-1-ol"], 1,
  [s("Hydroboration–oxidation: anti-Markovnikov; oxymercuration–demercuration: Markovnikov, no rearrangement")],
  [["Start with the alkene.", "Alkene se shuru.", mol("c:C@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₂@3,1.4", "c-m c-e c=d"), "2-methylbut-1-ene"],
   ["Boron goes to the free end, so OH ends up there.", "Boron khule sire par jata hai, isliye OH wahin.", mol("c:CH@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₂OH@3.2,1.4", "c-m c-e c-d"), "A: 1° alcohol"],
   ["Mercury route puts OH on the more substituted carbon.", "Mercury wale raaste mein OH zyada substituted carbon par.", mol("c:C@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₃@3,1.4 o:OH@1.5,2.8", "c-m c-e c-d c-o"), "B: 3° alcohol"]]);

mcqQ(P, "14", "hc-benzene", ["Assertion: Benzene is more stable than the hypothetical cyclohexatriene. Reason: The delocalised π cloud is attracted more strongly by the carbon nuclei.", "Assertion: Benzene kalpit cyclohexatriene se zyada stable hai. Reason: Delocalised π cloud ko carbon nuclei zyada zor se kheenchte hain."],
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion false, Reason true", "Assertion true, Reason false"], 0,
  [["NCERT gives this reason: the delocalised electrons are attracted by more nuclei than electrons of an isolated double bond.", "NCERT yahi wajah deta hai: delocalised electron ko alag double bond ke electron se zyada nuclei kheenchte hain."]],
  [["In cyclohexatriene each π pair would stay between two carbons.", "Cyclohexatriene mein har π pair do carbon ke beech rehta.", apart("C=C C=C C=C"), "localised"],
   ["In benzene the six electrons spread over all six carbons.", "Benzene mein chhe electron chheon carbon par phaile hain.", apart("ring"), "delocalised"],
   ["More attraction means lower energy.", "Zyada akarshan matlab kam energy.", apart("ring"), "about 150 kJ/mol more stable"]],
  null, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion galat, Reason sahi", "Assertion sahi, Reason galat"]);

mcqQ(P, "16", "am-basics", ["Statement I: Pure aniline and other arylamines are usually colourless. Statement II: Arylamines get coloured on storage due to atmospheric reduction.", "Statement I: Shuddh aniline aur doosre arylamine aam taur par berang hote hain. Statement II: Rakhe rehne par atmospheric reduction se rang aata hai."],
  ["Both statements are incorrect", "Only Statement II is correct", "Only Statement I is correct", "Both statements are correct"], 2,
  [s("The colour comes from atmospheric oxidation, not reduction")],
  [["Freshly distilled aniline is a colourless liquid.", "Taaza distil kiya aniline berang liquid hai.", arom("NH₂"), "colourless"],
   ["Oxygen of the air oxidises it slowly to dark products.", "Hawa ki oxygen use dheere-dheere gehre rang ke product mein oxidise karti hai.", apart("O₂ aniline", 2), "oxidation"]],
  null, ["Dono statement galat", "Sirf Statement II sahi", "Sirf Statement I sahi", "Dono statement sahi"]);

mcqQ(P, "20", "am-diazo", ["Benzenediazonium acetate carrying a para –SO₃H group is added to 1-naphthylamine. The colour of the product is:", "Para –SO₃H wale benzenediazonium acetate ko 1-naphthylamine mein milate hain. Product ka rang:"],
  ["White", "Red", "Blue", "Yellow"], 1,
  [s("Coupling gives a red azo dye, the basis of the Griess test for nitrite")],
  [["The diazonium ion is a weak electrophile.", "Diazonium ion kamzor electrophile hai.", arom("N₂⁺", "", "SO₃H"), "from sulphanilic acid"],
   ["It couples with the active ring of naphthylamine.", "Yeh naphthylamine ki active ring se jud-ta hai.", apart("ArN₂⁺ naphthyl", 2.4), "coupling", [["p0", "p1"]]],
   ["The long conjugated system absorbs light: red.", "Lamba conjugated system light sokhta hai: laal.", apart("Ar–N=N–Ar'", 3), "red azo dye"]]);

mcqQ(P, "28", "b-isomer", ["The maximum number of isomeric monochloro derivatives (including stereoisomers) of 2,2,5,5-tetramethylhexane is:", "2,2,5,5-Tetramethylhexane ke monochloro derivative (stereoisomer samet) zyada se zyada kitne?"],
  ["2", "3", "4", "6"], 1,
  [["There are two kinds of H. Chlorine on a methyl gives one compound; on a CH₂ it makes a chiral carbon, so two mirror images.", "Do tarah ke H hain. Methyl par chlorine se ek compound; CH₂ par chiral carbon banta hai, yaani do mirror image."]],
  [["The molecule is symmetrical: six equal methyls and two equal CH₂.", "Molecule symmetrical hai: chhe ek jaise methyl aur do ek jaise CH₂.", row("Me₃C CH₂ CH₂ CMe₃", "", 1.4, "a", 0, 1.6), "2 kinds of H"],
   ["Cl on a methyl group: one isomer.", "Methyl par Cl: ek isomer.", row("CH₂ClCMe₂ CH₂ CH₂ CMe₃", "", 1.4, "a", 0, 2), "1"],
   ["Cl on a CH₂: R and S forms.", "CH₂ par Cl: R aur S.", row("Me₃C CHCl CH₂ CMe₃", "", 1.4, "a", 0, 1.6), "+2 = 3"]],
  ["Counted by structure alone the answer would be 2. The paper includes stereoisomers.", "Sirf structure gine to jawab 2 hota. Paper stereoisomer bhi ginta hai."]);

mcqQ(P, "29", "bio-protein", ["The number of tripeptides possible from a mixture of valine and proline is:", "Valine aur proline ke mixture se kitne tripeptide ban sakte hain?"],
  ["4", "6", "8", "9"], 2,
  [s("Each of the three places can be Val or Pro: 2³ = 8")],
  [["A tripeptide has three places in a fixed direction.", "Tripeptide mein teen jagah, ek tay disha mein.", row("AA AA AA"), "N → C"],
   ["Each place has two choices.", "Har jagah do option.", apart("2 × 2 × 2"), "8"],
   ["For example Val–Val–Pro and Pro–Val–Val are different.", "Jaise Val–Val–Pro aur Pro–Val–Val alag hain.", row("Val Val Pro"), "total 8"]]);
}
