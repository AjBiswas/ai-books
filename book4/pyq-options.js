// Options for the previous year questions that have none in the paper, so every question can be answered by a click.
// The first entry is the correct one; the page changes the order. Each wrong option is wrong on a clear fact.
// An entry is one string (same in both languages) or [English, Hinglish].
const PYQ_OPTIONS = {
  // ---------- 2025 ----------
  "pyq-2025-1Aiii": ["ethane; Wolff–Kishner", "ethanol; Wolff–Kishner", "ethane; Clemmensen", "ethene; Rosenmund"],
  "pyq-2025-3": [
    "A = benzoic acid, B = benzoyl chloride, C = benzamide, D = aniline",
    "A = benzoic acid, B = benzoyl chloride, C = benzamide, D = benzylamine",
    "A = benzoic acid, B = chlorobenzene, C = aniline, D = phenol",
    "A = salicylaldehyde, B = benzoyl chloride, C = benzonitrile, D = aniline"],
  "pyq-2025-5": [
    "A = (CH₃)₃CBr, B = CH₃CH₂CH₂CH₂Br",
    "A = CH₃CH₂CH₂CH₂Br, B = (CH₃)₃CBr",
    "A = (CH₃)₂CHCH₂Br, B = (CH₃)₃CBr",
    "A = CH₃CH₂CH₂CH₂Br, B = (CH₃)₂CHCH₂Br"],
  "pyq-2025-6": [
    "(i) CH₃CH₂CH₂NH₂  (ii) 2,4,6-tribromoaniline",
    "(i) CH₃CH₂NH₂  (ii) 2,4,6-tribromoaniline",
    "(i) CH₃CH₂CH₂NH₂  (ii) m-bromoaniline",
    "(i) CH₃CH₂CHO  (ii) bromobenzene"],
  "pyq-2025-8": [
    "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH  (ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH",
    "(i) CF₃CH₂OH < CCl₃CH₂OH < CH₃CH₂OH  (ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH",
    "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH  (ii) CH₃CH₂OH < CH₃CH₂Cl < HOCH₂CH₂OH",
    "(i) CCl₃CH₂OH < CH₃CH₂OH < CF₃CH₂OH  (ii) HOCH₂CH₂OH < CH₃CH₂OH < CH₃CH₂Cl"],
  "pyq-2025-9i": [
    "A = CH₃COCl, B = CH₃CHO, C = CH₃COOH, D = CH₃COCH₃",
    "A = CH₃COCl, B = CH₃CH₂OH, C = CH₃CHO, D = CH₄",
    "A = CH₃COCl, B = CH₃CHO, C = CH₃COOH, D = CH₃CHO",
    "A = ClCH₂COOH, B = CH₃COOH, C = CH₃CHO, D = CH₃COCH₃"],
  "pyq-2025-9iiOR": [
    "(a) oxidise to acid, make Na salt, heat with soda lime  (b) SOCl₂, then H₂ with Pd/BaSO₄",
    "(a) reduce with Zn/Hg and HCl  (b) SOCl₂, then H₂ with Pd/BaSO₄",
    "(a) oxidise to acid, make Na salt, heat with soda lime  (b) LiAlH₄",
    "(a) heat with Fehling solution  (b) NaBH₄"],
  "pyq-2025-11": [
    "(i) Tollens' reagent  (ii) NaHCO₃ solution",
    "(i) neutral FeCl₃  (ii) Tollens' reagent",
    "(i) Lucas reagent  (ii) Tollens' reagent",
    "(i) NaHCO₃ solution  (ii) Fehling solution"],
  "pyq-2025-12": [
    "(i) C₂H₅CN, C₃H₇NH₂, C₃H₇OH  (ii) C₂H₅NH₂, C₂H₅NC, C₂H₅NHCH₃",
    "(i) C₂H₅NC, C₂H₅NHCH₃, C₂H₅OH  (ii) C₂H₅NH₂, C₂H₅NC, C₂H₅NHCH₃",
    "(i) C₂H₅CN, C₃H₇NH₂, C₃H₇OH  (ii) C₃H₇NH₂, C₃H₇NC, C₃H₇NHCH₃",
    "(i) C₂H₅CN, C₂H₅COOH, C₂H₅CHO  (ii) C₂H₅COOH, C₂H₅NC, C₂H₅NH₂"],
  "pyq-2025-14": [
    "(i) C₂H₅Cl + NaI (acetone)  (ii) C₂H₅ONa + CH₃I  (iii) phenol + CHCl₃ + NaOH",
    "(i) 2C₂H₅Cl + 2Na  (ii) C₂H₅ONa + CH₃I  (iii) phenol + CHCl₃ + NaOH",
    "(i) C₂H₅Cl + NaI (acetone)  (ii) 2C₂H₅OH with conc. H₂SO₄  (iii) phenol + CO₂ + NaOH",
    "(i) C₂H₅Br + AgF  (ii) C₂H₅Cl + KCN  (iii) aniline + CHCl₃ + KOH"],
  "pyq-2025-17": [
    "zwitter ion, glycine; vitamin C; glycosidic linkage",
    "zwitter ion, alanine; vitamin C; glycosidic linkage",
    "zwitter ion, glycine; vitamin K; peptide linkage",
    "enantiomer, glycine; vitamin A; glycosidic linkage"],
  "pyq-2025-19": [
    "picric acid by H₂SO₄ then HNO₃; A = butan-2-ol, B = butan-2-one, C = butane",
    "picric acid by H₂SO₄ then HNO₃; A = 2-methylpropan-2-ol, B = propanone, C = propane",
    "picric acid by H₂SO₄ then HNO₃; A = butan-1-ol, B = butanal, C = butane",
    "picric acid by Br₂ water; A = butan-2-ol, B = butan-2-one, C = butan-2-ol"],
  // ---------- 2024 ----------
  "pyq-2024-1Aiii": ["phosgene; ethyl carbonate", "chlorine; ethyl chloride", "phosgene; diethyl ether", "carbon monoxide; ethyl carbonate"],
  "pyq-2024-1Aiv": ["diethyl ether; ethene", "ethene; diethyl ether", "ethyl hydrogen sulphate; ethanal", "ethanal; ethene"],
  "pyq-2024-2": [
    "(i) neutral FeCl₃  (ii) CH₃MgBr, then H₃O⁺",
    "(i) Na metal  (ii) NaBH₄",
    "(i) neutral FeCl₃  (ii) HCHO with conc. NaOH",
    "(i) Tollens' reagent  (ii) CH₃MgBr, then H₃O⁺"],
  "pyq-2024-4": [
    "(i) C₂H₅ONa (Williamson)  (ii) CHCl₃ + NaOH, then H⁺",
    "(i) Na in dry ether  (ii) CHCl₃ + NaOH, then H⁺",
    "(i) C₂H₅ONa (Williamson)  (ii) CO₂ + NaOH, then H⁺",
    "(i) aqueous KOH  (ii) Zn dust"],
  "pyq-2024-6": [
    "(i) bromobenzene, then Na in dry ether  (ii) heat with Ag powder",
    "(i) CH₃Cl with AlCl₃  (ii) heat with Ag powder",
    "(i) bromobenzene, then Na in dry ether  (ii) aqueous KOH",
    "(i) heat with soda lime  (ii) Zn dust and water to give ethane"],
  "pyq-2024-8i": [
    ["(a) the ether has no O–H  (b) I⁻ attacks the smaller methyl carbon (SN2)", "(a) ether mein O–H nahi  (b) I⁻ chhote methyl carbon par hamla karta hai (SN2)"],
    ["(a) the ether has no O–H  (b) ethyl iodide is unstable", "(a) ether mein O–H nahi  (b) ethyl iodide unstable hai"],
    ["(a) the ether is a stronger acid  (b) I⁻ attacks the smaller methyl carbon (SN2)", "(a) ether zyada strong acid hai  (b) I⁻ chhote methyl carbon par hamla karta hai (SN2)"],
    ["(a) sodium does not dissolve in ether  (b) methyl forms a very stable carbocation", "(a) sodium ether mein nahi ghulta  (b) methyl bahut stable carbocation banata hai"]],
  "pyq-2024-8iiOR": [
    "A = butan-2-ol, B = butanone, C = 2-methylbutan-2-ol",
    "A = butan-1-ol, B = butanal, C = pentan-2-ol",
    "A = butan-2-ol, B = butanone, C = pentan-2-one",
    "A = 2-methylpropan-1-ol, B = 2-methylpropanal, C = 3-methylbutan-2-ol"],
  "pyq-2024-10": [
    ["(i) resonance and bulk of the ring  (ii) to stop further oxidation to acid", "(i) ring ka resonance aur size  (ii) aage acid mein oxidation rokne ke liye"],
    ["(i) benzaldehyde has more α hydrogens  (ii) to stop further oxidation to acid", "(i) benzaldehyde mein zyada α hydrogen  (ii) aage acid mein oxidation rokne ke liye"],
    ["(i) resonance and bulk of the ring  (ii) ethanal would turn back into ethanol by itself", "(i) ring ka resonance aur size  (ii) ethanal apne aap wapas ethanol ban jata"],
    ["(i) the ring pulls no electrons and gives none  (ii) ethanal is explosive", "(i) ring na electron leti hai na deti hai  (ii) ethanal visphotak hai"]],
  "pyq-2024-13": [
    ["(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline ties up AlCl₃", "(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline AlCl₃ ko baandh leta hai"],
    ["(a) diazonium salt + CuCl  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline ties up AlCl₃", "(a) diazonium salt + CuCl  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline AlCl₃ ko baandh leta hai"],
    ["(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃Cl  (ii) aniline has no benzene ring", "(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃Cl  (ii) aniline mein benzene ring nahi"],
    ["(a) phenol + CHCl₃  (b) C₂H₅NH₂ + HNO₂  (ii) aniline is an acid", "(a) phenol + CHCl₃  (b) C₂H₅NH₂ + HNO₂  (ii) aniline acid hai"]],
  "pyq-2024-14": [
    ["vitamin D; milk curdles (denaturation); glucose + fructose, which are reducing", "vitamin D; doodh phat jata hai (denaturation); glucose + fructose, jo reducing hain"],
    ["vitamin A; milk curdles (denaturation); glucose + fructose, which are reducing", "vitamin A; doodh phat jata hai (denaturation); glucose + fructose, jo reducing hain"],
    ["vitamin D; milk turns clear (mutarotation); glucose + fructose, which are reducing", "vitamin D; doodh saaf ho jata hai (mutarotation); glucose + fructose, jo reducing hain"],
    ["vitamin C; milk curdles (denaturation); glucose + galactose", "vitamin C; doodh phat jata hai (denaturation); glucose + galactose"]],
  "pyq-2024-16": [
    "ethanal; ethanal oxime; silver mirror",
    "ethanol; ethyl hydroxylamine; no change",
    "ethanal; ethanal hydrazone; red precipitate of Cu₂O",
    "epoxyethane; ethanal oxime; silver mirror"],
  "pyq-2024-17i": [
    "(a) C₂H₅Cl, C₂H₅CN, C₂H₅CONH₂  (b) benzene, toluene, benzoic acid",
    "(a) C₂H₅Cl, C₂H₅CN, C₂H₅NH₂  (b) benzene, toluene, benzoic acid",
    "(a) C₂H₅Cl, C₂H₅NC, C₂H₅CONH₂  (b) benzene, chlorobenzene, phenol",
    "(a) C₂H₄, C₂H₅CN, CH₃CONH₂  (b) cyclohexanol, toluene, benzaldehyde"],
  "pyq-2024-17iiOR": [
    "(a) iodoform test  (b) Tollens' reagent  (c) Lucas reagent",
    "(a) Na metal  (b) Tollens' reagent  (c) Lucas reagent",
    "(a) iodoform test  (b) Na₂CO₃ solution  (c) Lucas reagent",
    "(a) Lucas reagent  (b) litmus paper  (c) iodoform test with 2-methylpropan-2-ol positive"],
  "pyq-2024-19": [
    "A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = benzaldehyde, B = phenol, C = sodium benzoate; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = acetophenone, B = benzyl alcohol, C = sodium phenoxide; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate; (a) chlorobenzene, phenol (b) propanal, oxime"],
  // ---------- 2023 ----------
  "pyq-2023-1Ai": ["aldehyde; carboxylic acid", "ketone; carboxylic acid", "carboxylic acid; aldehyde", "ether; aldehyde"],
  "pyq-2023-1Aiv": ["propane; Clemmensen", "propan-2-ol; Clemmensen", "propane; Rosenmund", "propene; Wolff–Kishner"],
  "pyq-2023-1C": [
    "phenol: azo dye; insulin: globular protein",
    "phenol: globular protein; insulin: azo dye",
    "phenol: hexadentate ligand; insulin: globular protein",
    "phenol: azo dye; insulin: hexane + heptane"],
  "pyq-2023-4": [
    "(i) C₂H₅OH  (ii) C₆H₅NH₂",
    "(i) C₂H₄  (ii) C₆H₅NH₂",
    "(i) C₂H₅OH  (ii) C₆H₅CN",
    "(i) C₂H₅OC₂H₅  (ii) C₆H₆"],
  "pyq-2023-5": [
    ["(i) the large ring of arylamine resists water  (ii) N is less electronegative than O", "(i) arylamine ka bada ring paani se door rehta hai  (ii) N, O se kam electronegative hai"],
    ["(i) arylamine has no nitrogen lone pair at all  (ii) N is less electronegative than O", "(i) arylamine mein nitrogen ka lone pair hota hi nahi  (ii) N, O se kam electronegative hai"],
    ["(i) the large ring of arylamine resists water  (ii) N is more electronegative than O", "(i) arylamine ka bada ring paani se door rehta hai  (ii) N, O se zyada electronegative hai"],
    ["(i) alkylamines are ionic solids  (ii) methyl alcohol has no lone pair", "(i) alkylamine ionic solid hain  (ii) methyl alcohol mein lone pair nahi"]],
  "pyq-2023-8i": [
    "(a) HCHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + C₂H₅Br",
    "(a) CH₃CHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + C₂H₅Br",
    "(a) HCHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + CH₃Br",
    "(a) CH₃COCH₃ + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + H₂O"],
  "pyq-2023-8iiOR": [
    "A = ethanol, B = diethyl ether, C = propanenitrile, D = propanoic acid",
    "A = methoxymethane, B = diethyl ether, C = propanenitrile, D = propanoic acid",
    "A = ethanol, B = ethene, C = ethanenitrile, D = ethanoic acid",
    "A = ethanol, B = diethyl ether, C = ethyl isocyanide, D = ethanoic acid"],
  "pyq-2023-10": [
    "A = benzoic acid, B = benzoyl chloride, C = benzaldehyde, D = benzoin",
    "A = benzoic acid, B = benzoyl chloride, C = benzyl alcohol, D = benzoin",
    "A = phthalic acid, B = chlorobenzene, C = benzene, D = biphenyl",
    "A = benzoic acid, B = benzoyl chloride, C = benzaldehyde, D = benzyl benzoate"],
  "pyq-2023-13": [
    "(i) diazonium salt + CuCl/HCl  (ii) 2RX + 2Na (dry ether)  (iii) RBr + NaI (acetone)",
    "(i) diazonium salt + Cu powder with NaOH  (ii) ArX + RX + 2Na  (iii) RBr + AgF",
    "(i) diazonium salt + H₂O  (ii) 2RX + 2Na (dry ether)  (iii) RBr + NaI (acetone)",
    "(i) diazonium salt + CuCl/HCl  (ii) RX + Mg (dry ether)  (iii) RBr + KCN"],
  "pyq-2023-14": [
    ["maltose / sucrose; protein loses its folded shape; vitamin C / vitamin A", "maltose / sucrose; protein apna mudha aakaar kho deta hai; vitamin C / vitamin A"],
    ["sucrose / maltose; protein loses its folded shape; vitamin C / vitamin A", "sucrose / maltose; protein apna mudha aakaar kho deta hai; vitamin C / vitamin A"],
    ["maltose / sucrose; every peptide bond breaks; vitamin C / vitamin A", "maltose / sucrose; har peptide bond toot jata hai; vitamin C / vitamin A"],
    ["maltose / sucrose; protein loses its folded shape; vitamin K / vitamin B₁", "maltose / sucrose; protein apna mudha aakaar kho deta hai; vitamin K / vitamin B₁"]],
  "pyq-2023-16": [
    ["resonance in phenoxide; ethanol gives a CH₃CO compound; ethers form explosive peroxides", "phenoxide mein resonance; ethanol CH₃CO compound deta hai; ether visphotak peroxide banate hain"],
    ["resonance in alkoxide; ethanol gives a CH₃CO compound; ethers form explosive peroxides", "alkoxide mein resonance; ethanol CH₃CO compound deta hai; ether visphotak peroxide banate hain"],
    ["resonance in phenoxide; methanol is not an alcohol; ethers form explosive peroxides", "phenoxide mein resonance; methanol alcohol nahi hai; ether visphotak peroxide banate hain"],
    ["resonance in phenoxide; ethanol gives a CH₃CO compound; ethers turn into water", "phenoxide mein resonance; ethanol CH₃CO compound deta hai; ether paani ban jate hain"]],
  "pyq-2023-17i": [
    "(a) CH₃CONH₂, CH₃NH₂, CH₃NC  (b) CH₃CN, C₂H₅NH₂, C₂H₅OH",
    "(a) CH₃CONH₂, C₂H₅NH₂, C₂H₅NC  (b) CH₃CN, C₂H₅NH₂, C₂H₅OH",
    "(a) CH₃CONH₂, CH₃NH₂, CH₃CN  (b) CH₃NC, (CH₃)₂NH, CH₃OH",
    "(a) CH₃COONH₄, CH₄, CHCl₃  (b) CH₃CN, CH₃COOH, CH₃CHO"],
  "pyq-2023-17iiOR": [
    "(a) AgCN  (b) NaNO₂ + HCl, 273–278 K  (c) warm with water",
    "(a) KCN  (b) NaNO₂ + HCl, 273–278 K  (c) warm with water",
    "(a) AgCN  (b) NaNO₃ + H₂SO₄  (c) warm with water",
    "(a) AgCN  (b) NaNO₂ + HCl, 273–278 K  (c) H₃PO₂"],
  "pyq-2023-19": [
    "HVZ gives 2-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is (CH₂)₆N₄",
    "HVZ gives 3-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is (CH₂)₆N₄",
    "HVZ gives 2-bromopropanoic acid; aldol gives ethanol and ethanoic acid; urotropine is (CH₂)₆N₄",
    "HVZ gives 2-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is CH₂=NH"]
};
