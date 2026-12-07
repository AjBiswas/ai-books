// JEE Main 2023, 8 April Shift 1: organic questions.
{
const P = "j23-08apr1", s = t => [t, t];

mcqQ(P, "2", "bio-protein", ["Which amino acids contain sulphur: (a) isoleucine (b) cysteine (c) lysine (d) methionine (e) glutamic acid?", "Sulphur wale amino acid kaunse hain: (a) isoleucine (b) cysteine (c) lysine (d) methionine (e) glutamic acid?"],
  ["b, c, e", "a, d", "a, b, c", "b, d"], 3,
  [s("Cysteine has –CH₂SH and methionine has –CH₂CH₂SCH₃")],
  [["Cysteine: the side chain ends in SH.", "Cysteine: side chain ke ant mein SH.", row("CH₂ SH"), "cysteine"],
   ["Methionine: sulphur sits between two carbon groups.", "Methionine: sulphur do carbon group ke beech.", row("CH₂CH₂ S CH₃", "", 1.4, "a", 0, 1.6), "methionine"]]);

mcqQ(P, "9", "banana", ["A benzene ring carries, ortho to each other, –CH₂CH₂COOH and –CH₂COOC₂H₅. It is treated with LiBH₄/EtOH, then H₃O⁺. The major product has:", "Benzene ring par ortho mein –CH₂CH₂COOH aur –CH₂COOC₂H₅ hain. LiBH₄/EtOH, phir H₃O⁺. Major product mein:"],
  ["–CH₂CH₂CH₂OH and –CH₂COOC₂H₅", "–CH₂CH₂COOH and –CH₂COOH", "–CH₂CH₂CH₂OH and –CH₂CH₂OH", "–CH₂CH₂COOH and –CH₂CH₂OH"], 3,
  [["LiBH₄ reduces an ester but not a carboxylic acid.", "LiBH₄ ester ko reduce karta hai, carboxylic acid ko nahi."]],
  [["Two groups: an acid and an ester.", "Do group: ek acid, ek ester.", arom("C₂H₄COOH", "CH₂COOEt"), "start"],
   ["The base-like hydride only turns the acid into its salt.", "Hydride acid ko bas uske salt mein badalta hai.", arom("C₂H₄COO⁻", "CH₂COOEt"), "salt: protected"],
   ["The ester is reduced to CH₂OH; acid work-up gives back COOH.", "Ester CH₂OH ban jata hai; acid se COOH wapas.", arom("C₂H₄COOH", "C₂H₄OH"), "product"]]);

mcqQ(P, "12", "pehchaan", ["Assertion: Butan-1-ol boils higher than ethoxyethane. Reason: Extensive hydrogen bonding leads to stronger association of molecules.", "Assertion: Butan-1-ol ka boiling point ethoxyethane se zyada hai. Reason: Zyada hydrogen bonding se molecule mazbooti se jud-te hain."],
  ["Both true, Reason does not explain", "Both true, Reason explains Assertion", "Assertion false, Reason true", "Assertion true, Reason false"], 1,
  [s("Both are C₄H₁₀O, but only the alcohol has O–H and can hydrogen bond to its own molecules")],
  [["The alcohol has H on oxygen.", "Alcohol mein oxygen par H hai.", row("C₄H₉ O H"), "H-bond donor"],
   ["Many molecules link together.", "Kai molecule aapas mein jud-te hain.", apart("O–H···O–H···O", 3), "association"],
   ["The ether has no O–H, so it boils much lower.", "Ether mein O–H nahi, isliye jaldi ubalta hai.", row("C₂H₅ O C₂H₅"), "391 K vs 308 K"]],
  null, ["Dono sahi, Reason wajah nahi", "Dono sahi, Reason sahi wajah", "Assertion galat, Reason sahi", "Assertion sahi, Reason galat"]);

mcqQ(P, "13", "am-tests", ["Match reagent with compound detected: (A) alkaline CuSO₄ with sodium citrate (B) neutral FeCl₃ (C) alkaline chloroform (D) KI and NaOCl; (I) 1-phenylethanol (II) isopropylamine (III) phenylacetaldehyde (IV) 3-ethylphenol.", "Reagent aur pehchana jane wala compound milao: (A) alkaline CuSO₄ + sodium citrate (B) neutral FeCl₃ (C) alkaline chloroform (D) KI aur NaOCl; (I) 1-phenylethanol (II) isopropylamine (III) phenylacetaldehyde (IV) 3-ethylphenol."],
  ["A-III, B-IV, C-II, D-I", "A-II, B-IV, C-III, D-I", "A-IV, B-I, C-II, D-III", "A-III, B-IV, C-I, D-II"], 0,
  [s("Benedict: aliphatic aldehyde; neutral FeCl₃: phenol; carbylamine: 1° amine; iodoform: CH₃CH(OH)–")],
  [["Copper citrate is Benedict's solution: it shows the aldehyde.", "Copper citrate Benedict solution hai: aldehyde pakadta hai.", arom("CH₂CHO"), "A-III"],
   ["FeCl₃ shows the phenol; chloroform and alkali the primary amine.", "FeCl₃ phenol; chloroform aur alkali 1° amine.", apart("phenol 1°-amine", 2.4), "B-IV, C-II"],
   ["KI with NaOCl does the iodoform test.", "KI aur NaOCl se iodoform test.", arom("CH(OH)CH₃"), "D-I"]]);

mcqQ(P, "14", "am-diazo", ["Benzenediazonium chloride is treated with (A) aniline (B) HBF₄, heat (C) Cu, HCl (D) CuCN/KCN. Match with (I) fluorobenzene (II) benzonitrile (III) p-aminoazobenzene (IV) chlorobenzene.", "Benzenediazonium chloride par (A) aniline (B) HBF₄, heat (C) Cu, HCl (D) CuCN/KCN. Milao (I) fluorobenzene (II) benzonitrile (III) p-aminoazobenzene (IV) chlorobenzene."],
  ["A-I, B-III, C-IV, D-II", "A-III, B-I, C-II, D-IV", "A-III, B-I, C-IV, D-II", "A-IV, B-III, C-II, D-I"], 2,
  [s("Coupling; Balz–Schiemann; Gattermann; Sandmeyer")],
  [["With aniline the diazonium ion couples and keeps both nitrogens.", "Aniline ke saath coupling, dono nitrogen rehte hain.", arom("N=NPh", "", "NH₂"), "A-III"],
   ["HBF₄ and heat put F on the ring; Cu/HCl puts Cl.", "HBF₄ aur garmi F lagate hain; Cu/HCl Cl.", apart("PhF PhCl", 1.8), "B-I, C-IV"],
   ["CuCN puts the cyanide group.", "CuCN cyanide group lagata hai.", arom("CN"), "D-II"]]);

mcqQ(P, "15", "x-everyday", ["Match: (A) saccharin (B) aspartame (C) alitame (D) sucralose with (I) high potency sweetener (II) first artificial sweetener (III) stable at cooking temperature (IV) unstable at cooking temperature.", "Milao: (A) saccharin (B) aspartame (C) alitame (D) sucralose, (I) bahut tez mithas wala (II) pehla artificial sweetener (III) pakane ke temperature par stable (IV) unstable."],
  ["A-II, B-III, C-IV, D-I", "A-II, B-IV, C-I, D-III", "A-IV, B-III, C-I, D-II", "A-II, B-IV, C-III, D-I"], 1,
  [s("Saccharin: first; aspartame: breaks down on cooking; alitame: high potency; sucralose: stable on cooking")],
  [["Saccharin was the first artificial sweetener.", "Saccharin pehla artificial sweetener tha.", apart("saccharin"), "A-II"],
   ["Aspartame breaks on heating; alitame is far sweeter.", "Aspartame garmi se toot-ta hai; alitame bahut zyada meetha.", apart("aspartame alitame", 2.4), "B-IV, C-I"],
   ["Sucralose survives cooking.", "Sucralose pakane par tika rehta hai.", apart("sucralose"), "D-III"]]);

mcqQ(P, "20", "rx-sn", ["Pick the more reactive halogen in SN1 in each: (A) C₆H₅CHBr-a–CHBr-bCH₃ (B) I-aCH₂CH=CHCH₂CH₂I-b (C) a bicyclic compound with Br-a at the bridgehead and Br-b on a tertiary carbon carrying CH₃ (D) (CH₃)₂CBr-aCH₂CH₂Br-b.", "SN1 mein har ek ka zyada reactive halogen chuno: (A) C₆H₅CHBr-a–CHBr-bCH₃ (B) I-aCH₂CH=CHCH₂CH₂I-b (C) bicyclic compound jisme Br-a bridgehead par aur Br-b CH₃ wale 3° carbon par (D) (CH₃)₂CBr-aCH₂CH₂Br-b."],
  ["A: Br-a; B: I-a; C: Br-b; D: Br-a", "A: Br-b; B: I-a; C: Br-a; D: Br-a", "A: Br-b; B: I-b; C: Br-b; D: Br-b", "A: Br-a; B: I-a; C: Br-a; D: Br-a"], 0,
  [s("SN1 follows carbocation stability: benzylic, allylic, ordinary tertiary; a bridgehead cation cannot become flat")],
  [["A: losing Br-a gives a benzylic cation.", "A: Br-a jane par benzylic cation.", arom("CH⁺R"), "Br-a"],
   ["B: losing I-a gives an allylic cation.", "B: I-a jane par allylic cation.", row("CH₂⁺ CH CH R", "-="), "I-a"],
   ["C: a bridgehead cannot be planar. D: the tertiary Br leaves.", "C: bridgehead flat nahi ho sakta. D: 3° Br nikalta hai.", mol("c:C⁺@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:R@2.6,1.4", "c-a c-b c-d"), "Br-b, Br-a"]],
  null, ["A: Br-a; B: I-a; C: Br-b; D: Br-a", "A: Br-b; B: I-a; C: Br-a; D: Br-a", "A: Br-b; B: I-b; C: Br-b; D: Br-b", "A: Br-a; B: I-a; C: Br-a; D: Br-a"]);

mcqQ(P, "21", "hc-alkenes", ["A hydrocarbon X uses one mole of O₃ per mole and gives one mole each of ethanal and propanone. The molar mass of X in g mol⁻¹ is:", "Hydrocarbon X prati mole ek mole O₃ leta hai aur ek-ek mole ethanal aur propanone deta hai. X ka molar mass (g mol⁻¹):"],
  ["56", "68", "70", "72"], 2,
  [s("X is 2-methylbut-2-ene, C₅H₁₀, molar mass 70")],
  [["Take the two carbonyl compounds.", "Dono carbonyl compound lo.", apart("CH₃CHO CH₃COCH₃", 2.6), "ozonolysis products"],
   ["Remove the oxygens and join the carbons.", "Oxygen hatao aur carbon jodo.", row("CH₃CH CMe₂", "=", 1.4, "a", 0, 1.8), "2-methylbut-2-ene"],
   ["C₅H₁₀ weighs 60 + 10.", "C₅H₁₀ = 60 + 10.", apart("C₅H₁₀"), "70"]]);

mcqQ(P, "27", "b-quant", ["0.5 g of an organic compound with 60% carbon burns completely. The mass of CO₂ formed is ____ × 10⁻¹ g.", "60% carbon wala 0.5 g compound poora jalta hai. Banne wala CO₂ ____ × 10⁻¹ g."],
  ["6", "9", "11", "18"], 2,
  [s("Carbon = 0.30 g = 0.025 mol; CO₂ = 0.025 × 44 = 1.1 g = 11 × 10⁻¹ g")],
  [["Mass of carbon in the sample.", "Sample mein carbon ka mass.", apart("C"), "0.30 g"],
   ["Each mole of C gives one mole of CO₂.", "Har mole C se ek mole CO₂.", apart("C CO₂"), "0.025 mol"],
   ["Multiply by 44.", "44 se guna karo.", apart("CO₂"), "1.1 g"]]);
}
