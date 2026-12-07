// ISC Class 12 Chemistry 2022 Semester 2: organic questions. Loaded after pyq-options.js.

pyq("2022s2", "1(iii)", 1, "co-redox",
  ["Benzaldehyde undergoes ______ substitution at ______ position.", "Benzaldehyde ______ substitution ______ position par karta hai."],
  [["Electrophilic; meta.", "Electrophilic; meta."],
   ["The CHO group pulls electrons out of the ring, mostly from the ortho and para positions, so the electrophile goes meta.", "CHO group ring se electron kheenchta hai, zyaadatar ortho aur para se, isliye electrophile meta par jata hai."]],
  [["The CHO group is electron withdrawing.", "CHO group electron kheenchne wala hai.", arom("CHO"), "–R, –I"],
   ["Ortho and para positions become poorer in electrons.", "Ortho aur para par electron kam ho jate hain.", arom("CHO", "δ+", "δ+"), "o, p: δ+"],
   ["So the electrophile attacks the meta position.", "Isliye electrophile meta par hamla karta hai.", arom("CHO", "", "", "NO₂"), "m-nitrobenzaldehyde"]]);

pyq("2022s2", "2(ii)", 1, "co-aldol",
  ["Benzaldehyde heated with alcoholic potassium cyanide gives:<br>(a) C₆H₅CH(OH)CN (b) C₆H₅CH(OH)COC₆H₅ (c) C₆H₅CH(OH)COOH (d) C₆H₅CH(OH)CH(OH)C₆H₅",
   "Benzaldehyde ko alcoholic potassium cyanide ke saath garam karne par milta hai:<br>(a) C₆H₅CH(OH)CN (b) C₆H₅CH(OH)COC₆H₅ (c) C₆H₅CH(OH)COOH (d) C₆H₅CH(OH)CH(OH)C₆H₅"],
  [["(b) Benzoin, C₆H₅CH(OH)COC₆H₅.", "(b) Benzoin, C₆H₅CH(OH)COC₆H₅."],
   ["2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)", "2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)"]],
  [["Two molecules of benzaldehyde are needed.", "Benzaldehyde ke do molecule chahiye.", apart("C₆H₅CHO C₆H₅CHO"), "2C₆H₅CHO"],
   ["Cyanide helps them join carbon to carbon, and then leaves.", "Cyanide unhe carbon se carbon jodne mein madad karta hai, phir nikal jata hai.", row("C₆H₅ CHOH CO C₆H₅"), "benzoin"]]);

pyq("2022s2", "2(iii)", 1, "am-tests",
  ["Ethylamine reacts with nitrous acid to form:<br>(a) Methyl alcohol (b) Ethyl alcohol (c) Ethane (d) Ethyl nitrite",
   "Ethylamine nitrous acid se banata hai:<br>(a) Methyl alcohol (b) Ethyl alcohol (c) Ethane (d) Ethyl nitrite"],
  [["(b) Ethyl alcohol.", "(b) Ethyl alcohol."], ["C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O", "C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O"]],
  [["A primary aliphatic amine gives a very unstable diazonium ion.", "Primary aliphatic amine bahut unstable diazonium ion deta hai.", row("CH₃ CH₂ N₂⁺"), "C₂H₅N₂⁺"],
   ["Nitrogen leaves at once and water adds.", "Nitrogen turant nikalti hai aur paani judta hai.", row("CH₃ CH₂ OH"), "C₂H₅OH + N₂↑"]]);

pyq("2022s2", "4", 2, "co-aldol",
  ["Write equations to illustrate: (a) aldol condensation (b) HVZ reaction.", "Equation likho: (a) aldol condensation (b) HVZ reaction."],
  [["(a) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO + H₂O", "(a) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO + H₂O"],
   ["(b) RCH₂COOH —(1) Br₂/red P (2) H₂O→ RCH(Br)COOH + HBr", "(b) RCH₂COOH —(1) Br₂/red P (2) H₂O→ RCH(Br)COOH + HBr"]],
  [["(a) Dilute alkali removes an α hydrogen from ethanal.", "(a) Dilute alkali ethanal se α hydrogen nikalta hai.", row("CH₂⁻ CH O", "-="), "enolate"],
   ["It attacks a second ethanal and forms a β-hydroxy aldehyde.", "Woh doosre ethanal par hamla karke β-hydroxy aldehyde banata hai.", row("CH₃ CHOH CH₂ CHO"), "aldol"],
   ["Heating removes water.", "Garam karne par paani nikalta hai.", row("CH₃ CH CH CHO", "-=-"), "but-2-enal"],
   ["(b) HVZ puts a halogen on the α carbon of a carboxylic acid.", "(b) HVZ carboxylic acid ke α carbon par halogen lagata hai.", row("R CHBr CO OH"), "α-bromo acid"]]);

pyq("2022s2", "4 OR", 2, "co-acidrxn",
  ["Convert, giving equations: (a) acetone to iodoform (b) acetic acid to methane.", "Equation ke saath badlo: (a) acetone se iodoform (b) acetic acid se methane."],
  [["(a) CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O", "(a) CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O"],
   ["(b) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃", "(b) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃"]],
  [["(a) Three iodine atoms replace the hydrogens of one methyl group.", "(a) Ek methyl ke teeno hydrogen iodine se badalte hain.", row("CH₃ CO CI₃"), "CH₃COCI₃"],
   ["Alkali breaks off CI₃ as iodoform.", "Alkali CI₃ ko iodoform bana kar tod deta hai.", apart("CH₃COONa CHI₃"), "CHI₃↓ yellow"],
   ["(b) The acid is turned into its sodium salt.", "(b) Acid ko sodium salt banao.", row("CH₃ CO ONa"), "CH₃COONa"],
   ["Soda lime removes the carboxylate carbon.", "Soda lime carboxylate wala carbon nikal deta hai.", apart("CH₄ Na₂CO₃"), "CH₄ + Na₂CO₃"]]);

pyq("2022s2", "5", 2, "bio-protein",
  ["What is a peptide bond? Illustrate its formation with an example.", "Peptide bond kya hai? Ek example se uska banna dikhao."],
  [["The amide linkage –CO–NH– formed between the COOH of one amino acid and the NH₂ of another, with loss of water.", "Ek amino acid ke COOH aur doosre ke NH₂ ke beech paani nikal kar bana amide linkage –CO–NH–."],
   ["H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CONHCH(CH₃)COOH + H₂O (glycylalanine)", "H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CONHCH(CH₃)COOH + H₂O (glycylalanine)"]],
  [["Glycine offers its COOH, alanine its NH₂.", "Glycine apna COOH deta hai, alanine apna NH₂.", apart("Gly–COOH H₂N–Ala"), "glycine + alanine"],
   ["Water is removed and the two join.", "Paani nikalta hai aur dono jud jate hain.", row("H₂NCH₂ CO NH CHCH₃ COOH"), "–CO–NH– peptide bond"]]);

pyq("2022s2", "6", 2, "am-tests",
  ["CH₃NH₂ + CHCl₃ + 3KOH(alc.) —heat→ ______ + 3KCl + 3H₂O. (a) Complete the reaction. (b) Name it.", "CH₃NH₂ + CHCl₃ + 3KOH(alc.) —heat→ ______ + 3KCl + 3H₂O. (a) Reaction poora karo. (b) Naam batao."],
  [["(a) CH₃NC, methyl isocyanide", "(a) CH₃NC, methyl isocyanide"], ["(b) Carbylamine reaction (a test for primary amines)", "(b) Carbylamine reaction (primary amine ka test)"]],
  [["Chloroform and alkali give dichlorocarbene, which the amine attacks.", "Chloroform aur alkali se dichlorocarbene banta hai, jis par amine hamla karta hai.", apart("CH₃NH₂ CCl₂"), ":CCl₂", [["p0", "p1"]]],
   ["Two HCl are removed.", "Do HCl nikalte hain.", row("CH₃ N C", "-#"), "CH₃NC"]]);

pyq("2022s2", "7", 2, "x-everyday",
  ["(i) Name a compound that can be used as an antiseptic as well as a disinfectant. (ii) What are artificial sweetening agents? Give one example.", "(i) Ek compound jo antiseptic bhi ho aur disinfectant bhi. (ii) Artificial sweetening agent kya hain? Ek example do."],
  [["(i) Phenol: about 0.2% solution is antiseptic, about 1% is disinfectant.", "(i) Phenol: lagbhag 0.2% solution antiseptic, lagbhag 1% disinfectant."],
   ["(ii) Substances that sweeten food without being sugar, adding few or no calories, e.g. saccharin, aspartame.", "(ii) Cheeni na hote hue khaana meetha karne wale padarth, bahut kam ya zero calorie, jaise saccharin, aspartame."]],
  [["(i) The strength of the solution decides the use of phenol.", "(i) Solution ki taakat phenol ka use tay karti hai.", arom("OH"), "0.2%: antiseptic, 1%: disinfectant"],
   ["(ii) Saccharin and aspartame taste far sweeter than sucrose.", "(ii) Saccharin aur aspartame sucrose se kahin zyada meethe hain.", apart("Saccharin Aspartame"), "artificial sweeteners"]]);

pyq("2022s2", "9", 3, "am-tests",
  ["Give a balanced equation for: (i) aniline and bromine water (ii) ethylamine and ethyl bromide.", "Balanced equation do: (i) aniline aur bromine water (ii) ethylamine aur ethyl bromide."],
  [["(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr", "(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr"],
   ["(ii) C₂H₅NH₂ + C₂H₅Br → (C₂H₅)₂NH + HBr (with more halide, (C₂H₅)₃N and the quaternary salt also form)", "(ii) C₂H₅NH₂ + C₂H₅Br → (C₂H₅)₂NH + HBr (zyada halide se (C₂H₅)₃N aur quaternary salt bhi bante hain)"]],
  [["(i) The strongly activated ring takes three bromine atoms.", "(i) Bahut activated ring teen bromine leti hai.", arom("NH₂", "Br", "Br", "Br"), "white ppt"],
   ["(ii) The nitrogen lone pair attacks the carbon of ethyl bromide.", "(ii) Nitrogen ka lone pair ethyl bromide ke carbon par hamla karta hai.", apart("C₂H₅NH₂ C₂H₅ Br"), "alkylation", [["p0", "p1"]]],
   ["A secondary amine forms.", "Secondary amine banta hai.", row("C₂H₅ NH C₂H₅"), "(C₂H₅)₂NH"]]);

pyq("2022s2", "10", 3, "co-redox",
  ["Give one chemical test to distinguish: (i) formaldehyde and acetaldehyde (ii) benzaldehyde and acetic acid.", "Ek chemical test se pehchano: (i) formaldehyde aur acetaldehyde (ii) benzaldehyde aur acetic acid."],
  [["(i) Iodoform test: acetaldehyde gives yellow CHI₃, formaldehyde does not.", "(i) Iodoform test: acetaldehyde peela CHI₃ deta hai, formaldehyde nahi."],
   ["(ii) NaHCO₃: acetic acid gives effervescence of CO₂, benzaldehyde does not.", "(ii) NaHCO₃: acetic acid se CO₂ ke bulbule, benzaldehyde se nahi."]],
  [["(i) Acetaldehyde has the CH₃CO group.", "(i) Acetaldehyde mein CH₃CO group hai.", row("CH₃ CH O", "-="), "CHI₃↓"],
   ["Formaldehyde has no methyl group.", "Formaldehyde mein methyl nahi.", row("H CH O", "-="), "no CHI₃"],
   ["(ii) Only the acid releases CO₂.", "(ii) Sirf acid CO₂ nikalta hai.", row("CH₃ CO OH"), "CO₂↑"],
   ["The aldehyde shows no bubbles.", "Aldehyde se bulbule nahi.", arom("CHO"), "no reaction"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2022s2-1iii": ["electrophilic; meta", "nucleophilic; meta", "electrophilic; ortho and para", "nucleophilic; ortho and para"],
  "pyq-2022s2-4": [
    "(a) 2CH₃CHO with dil. NaOH  (b) acid + Br₂ with red P, then water",
    "(a) 2HCHO with conc. NaOH  (b) acid + Br₂ with red P, then water",
    "(a) 2CH₃CHO with dil. NaOH  (b) acid + SOCl₂",
    "(a) C₆H₅CHO with alc. KCN  (b) sodium salt of acid heated with soda lime"],
  "pyq-2022s2-4OR": [
    "(a) I₂ with NaOH  (b) NaOH, then heat with soda lime",
    "(a) I₂ with NaOH  (b) LiAlH₄",
    "(a) KI solution alone  (b) NaOH, then heat with soda lime",
    "(a) HI with red P  (b) conc. H₂SO₄, heat"],
  "pyq-2022s2-5": [
    ["–CO–NH– formed between two amino acids with loss of water", "do amino acid ke beech paani nikal kar bana –CO–NH–"],
    ["–C–O–C– formed between two sugars with loss of water", "do sugar ke beech paani nikal kar bana –C–O–C–"],
    ["–CO–NH– formed between two amino acids with loss of CO₂", "do amino acid ke beech CO₂ nikal kar bana –CO–NH–"],
    ["a hydrogen bond between two peptide chains", "do peptide chain ke beech hydrogen bond"]],
  "pyq-2022s2-6": ["CH₃NC; carbylamine reaction", "CH₃CN; carbylamine reaction", "CH₃NC; Reimer–Tiemann reaction", "CH₃Cl; Hofmann reaction"],
  "pyq-2022s2-7": [
    ["phenol; sweeteners without sugar, such as saccharin", "phenol; cheeni ke bina meetha karne wale, jaise saccharin"],
    ["ethanol; sweeteners without sugar, such as saccharin", "ethanol; cheeni ke bina meetha karne wale, jaise saccharin"],
    ["phenol; natural sugars such as sucrose", "phenol; natural sugar jaise sucrose"],
    ["aspirin; food preservatives such as sodium benzoate", "aspirin; food preservative jaise sodium benzoate"]],
  "pyq-2022s2-9": [
    "(i) 2,4,6-tribromoaniline  (ii) (C₂H₅)₂NH",
    "(i) m-bromoaniline  (ii) (C₂H₅)₂NH",
    "(i) 2,4,6-tribromoaniline  (ii) C₂H₅CONHC₂H₅",
    "(i) bromobenzene  (ii) C₄H₁₀"],
  "pyq-2022s2-10": [
    "(i) iodoform test  (ii) NaHCO₃ solution",
    "(i) Tollens' reagent  (ii) NaHCO₃ solution",
    "(i) iodoform test  (ii) 2,4-DNP only on acetic acid",
    "(i) NaHCO₃ solution  (ii) iodoform test"]
});
