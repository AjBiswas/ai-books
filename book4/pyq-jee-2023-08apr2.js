// JEE Main 2023, 8 April Shift 2: organic questions.
{
const P = "j23-08apr2", s = t => [t, t];

mcqQ(P, "1", "x-everyday", ["Which are true about antagonists? (A) They bind to the receptor site (B) They are taken inside the cell to act (C) They inhibit the natural communication of the body (D) They mimic the natural messenger.", "Antagonist ke baare mein kya sahi hai? (A) receptor site se jud-te hain (B) kaam karne ke liye cell ke andar jate hain (C) body ka natural sandesh rokte hain (D) natural messenger ki nakal karte hain."],
  ["A and B", "A and C", "A, C and D", "B only"], 1,
  [s("An antagonist binds to the receptor and blocks the message; a drug that mimics the messenger is an agonist")],
  [["A receptor sits in the cell membrane and waits for a messenger.", "Receptor cell membrane mein messenger ka intezaar karta hai.", apart("messenger receptor", 2.6), "signal"],
   ["An antagonist takes the seat but sends no signal.", "Antagonist seat le leta hai par signal nahi bhejta.", apart("antagonist receptor", 2.6), "A, C: blocked"]],
  null, ["A aur B", "A aur C", "A, C aur D", "sirf B"]);

mcqQ(P, "4", "rx-poly", ["Which reaction is NOT part of the breakdown of ozone in the stratosphere?", "Stratosphere mein ozone tootne ka hissa kaunsi reaction NAHI hai?"],
  ["CF₂Cl₂ → Cl• + •CF₂Cl (UV light)", "Cl• + O₃ → ClO• + O₂", "2ClO• → ClO₂ + Cl•", "ClO• + O → Cl• + O₂"], 2,
  [s("The chain is: photolysis of the CFC, then Cl• + O₃, then ClO• + O")],
  [["UV light frees a chlorine atom.", "UV light chlorine atom azad karti hai.", apart("CF₂Cl₂ Cl•", 2), "start"],
   ["Cl• destroys ozone and ClO• forms.", "Cl• ozone todta hai, ClO• banta hai.", apart("Cl• O₃"), "step 1"],
   ["ClO• reacts with an O atom and Cl• returns. Two ClO• making ClO₂ is not a step of this chain.", "ClO• O atom se milkar Cl• lautata hai. Do ClO• se ClO₂ is chain ka step nahi.", apart("ClO• O"), "step 2"]]);

mcqQ(P, "5", "b-naming", ["The IUPAC name of CH₃COCH₂CH₂CH(CH₃)COOH is:", "CH₃COCH₂CH₂CH(CH₃)COOH ka IUPAC naam:"],
  ["2-Methyl-5-oxohexanoic acid", "2-Formyl-5-methylhexan-6-oic acid", "5-Formyl-2-methylhexanoic acid", "5-Methyl-2-oxohexan-6-oic acid"], 0,
  [s("COOH is the main group: carbon 1; the methyl is on C2 and the ketone C=O on C5")],
  [["COOH outranks the ketone, so its carbon is C-1.", "COOH ketone se upar hai, isliye uska carbon C-1.", row("C6 C5 C4 C3 C2 COOH"), "6 carbons: hexanoic"],
   ["A methyl branch sits on C-2.", "C-2 par methyl branch.", row("C3 C2(Me) COOH"), "2-methyl"],
   ["The ketone oxygen is on C-5, written as oxo.", "C-5 par ketone oxygen, 'oxo' likhte hain.", row("CH₃ CO CH₂"), "5-oxo"]]);

mcqQ(P, "8", "co-acidrxn", ["Pent-4-enoic acid is treated with Br₂ in NaHCO₃. The major product is:", "Pent-4-enoic acid par NaHCO₃ mein Br₂. Major product:"],
  ["6-Bromohexanoic acid", "4-Bromopentanoic acid", "The five-membered lactone with a –CH₂Br group", "4,5-Dibromopentanoic acid"], 2,
  [["Bromolactonisation: the carboxylate oxygen opens the bromonium ion from inside the molecule.", "Bromolactonisation: carboxylate oxygen usi molecule ke andar se bromonium ion kholti hai."]],
  [["NaHCO₃ turns the acid into carboxylate.", "NaHCO₃ acid ko carboxylate banata hai.", row("CH₂ CH CH₂ CH₂ COO⁻", "="), "carboxylate"],
   ["Br₂ gives a bromonium ion on the double bond.", "Br₂ double bond par bromonium ion banata hai.", apart("Br⁺ COO⁻"), "bromonium"],
   ["Oxygen attacks C4, closing a five-membered ring; Br stays on the CH₂.", "Oxygen C4 par hamla karke paanch wali ring banati hai; Br CH₂ par rehta hai.", apart("lactone CH₂Br", 2.4), "γ-lactone"]]);

mcqQ(P, "10", "bio-protein", ["Match: (A) glutamic acid (B) glutamine (C) tyrosine (D) tryptophan with one letter codes (I) Q (II) W (III) E (IV) Y.", "Milao: (A) glutamic acid (B) glutamine (C) tyrosine (D) tryptophan, one letter code (I) Q (II) W (III) E (IV) Y."],
  ["A-III, B-I, C-IV, D-II", "A-IV, B-III, C-I, D-II", "A-II, B-I, C-IV, D-III", "A-III, B-IV, C-I, D-II"], 0,
  [s("Glu = E, Gln = Q, Tyr = Y, Trp = W")],
  [["Glutamic acid is E, its amide glutamine is Q.", "Glutamic acid E, uska amide glutamine Q.", apart("E Q"), "A-III, B-I"],
   ["Tyrosine is Y and tryptophan is W.", "Tyrosine Y aur tryptophan W.", apart("Y W"), "C-IV, D-II"]]);

mcqQ(P, "13", "co-acids", ["Arrange in decreasing acidity: (A) CH₃COOH (B) F₃CCOOH (C) ClCH₂COOH (D) FCH₂COOH (E) BrCH₂COOH.", "Ghatti acidity ka order: (A) CH₃COOH (B) F₃CCOOH (C) ClCH₂COOH (D) FCH₂COOH (E) BrCH₂COOH."],
  ["D > B > A > E > C", "B > D > C > E > A", "E > D > B > A > C", "B > C > D > E > A"], 1,
  [s("More and stronger electron withdrawing atoms give a stronger acid: CF₃ > F > Cl > Br > H")],
  [["Three fluorines pull the most.", "Teen fluorine sabse zyada kheenchte hain.", row("F₃C COOH"), "B first"],
   ["Then one halogen: F, Cl, Br.", "Phir ek halogen: F, Cl, Br.", row("F CH₂ COOH"), "D > C > E"],
   ["Plain ethanoic acid is the weakest.", "Saada ethanoic acid sabse kamzor.", row("CH₃ COOH"), "A last"]]);

mcqQ(P, "18", "rx-aryl", ["Order of reactivity towards aqueous NaOH: (A) chlorobenzene (B) 1-chloro-2-nitrobenzene (C) 1-chloro-2-methoxybenzene (D) 2,4,6-trinitrochlorobenzene.", "Aqueous NaOH se reactivity: (A) chlorobenzene (B) 1-chloro-2-nitrobenzene (C) 1-chloro-2-methoxybenzene (D) 2,4,6-trinitrochlorobenzene."],
  ["D > B > A > C", "A > B > D > C", "C > A > D > B", "D > C > B > A"], 0,
  [s("Nitro groups stabilise the intermediate anion; the electron donating OCH₃ destabilises it")],
  [["Three nitro groups take the negative charge best.", "Teen nitro group negative charge sabse achha sambhalte hain.", arom("Cl", "NO₂", "NO₂", "NO₂"), "D"],
   ["One nitro group comes next, then plain chlorobenzene.", "Phir ek nitro wala, phir saada chlorobenzene.", arom("Cl", "NO₂"), "B > A"],
   ["OCH₃ gives electrons to an already rich ring: slowest.", "OCH₃ pehle se ameer ring ko aur electron deta hai: sabse dheema.", arom("Cl", "OCH₃"), "C"]]);

mcqQ(P, "19", "phenol", ["Compound X with phthalic anhydride and conc. H₂SO₄ gives Y, an acid–base indicator. X and Y are:", "Compound X, phthalic anhydride aur conc. H₂SO₄ se Y deta hai jo acid-base indicator hai. X aur Y:"],
  ["Anisole, methyl orange", "Toluidine, phenolphthalein", "Carbolic acid, phenolphthalein", "Salicylaldehyde, phenolphthalein"], 2,
  [s("Carbolic acid is phenol; two phenols condense with phthalic anhydride to phenolphthalein")],
  [["Phthalic anhydride is activated by acid.", "Acid phthalic anhydride ko activate karta hai.", apart("anhydride H⁺", 2.2), "electrophile"],
   ["Two phenol molecules attack, each through its para carbon.", "Do phenol molecule apne para carbon se hamla karte hain.", arom("OH", "", "C"), "2 × phenol"],
   ["Phenolphthalein is colourless in acid and pink in base.", "Phenolphthalein acid mein berang, base mein gulabi.", apart("pink"), "indicator"]]);

mcqQ(P, "20", "am-diazo", ["4-Nitrotoluene is treated with (i) Br₂ (ii) H₂/Pd (iii) NaNO₂, HCl, 0 °C (iv) H₃PO₂. The product is:", "4-Nitrotoluene par (i) Br₂ (ii) H₂/Pd (iii) NaNO₂, HCl, 0 °C (iv) H₃PO₂. Product:"],
  ["3-Bromo-4-methylphenol", "3-Bromotoluene", "2-Bromo-4-methylphenol", "2-Bromotoluene"], 3,
  [["Br goes ortho to CH₃ (meta to NO₂). The nitro group is then reduced, diazotised and replaced by H.", "Br, CH₃ ke ortho (NO₂ ke meta) jata hai. Phir nitro reduce, diazotise aur H se badal diya jata hai."]],
  [["Both groups send Br to the same carbon.", "Dono group Br ko usi carbon par bhejte hain.", arom("CH₃", "Br", "NO₂"), "2-bromo-4-nitrotoluene"],
   ["Reduce, then make the diazonium salt.", "Reduce karo, phir diazonium salt.", arom("CH₃", "Br", "N₂⁺"), "diazonium"],
   ["H₃PO₂ replaces N₂⁺ by H.", "H₃PO₂ N₂⁺ ki jagah H lagata hai.", arom("CH₃", "Br"), "2-bromotoluene"]]);
}
