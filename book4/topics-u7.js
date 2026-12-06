// Unit 7 topics. quiz = [question, options, right index, explanation, lesson to replay, line number (from 0)]
const U7 = { ncert: "Class 12, Unit 7", read: "read-alcohols.html" };
const TOPICS = {
  pehchaan: { ...U7, title: "Alcohol, Phenol, Ether: pehchaan",
    hook: ["Sanitizer, aspirin banane wala phenol, aur purana anaesthetic ether. Teeno mein oxygen hai, phir fark kya?", "Fark yeh hai ki oxygen kisse juda hai: sp³ carbon aur H (alcohol), ring aur H (phenol), ya dono taraf carbon (ether)."],
    lessons: ["families", "classify"],
    quiz: [
      ["(CH₃)₂CHCH₂OH kaunsa alcohol hai?", ["1°", "2°", "3°"], 0, "OH wale carbon (CH₂) se sirf ek carbon juda hai.", "classify", 1],
      ["C₆H₅CH₂OH kya hai?", ["Phenol", "Alcohol", "Ether"], 1, "OH ring par seedha nahi, CH₂ par hai: benzyl alcohol.", "families", 0],
      ["Sabse chhota C–O bond kisme?", ["Methanol", "Phenol", "Methoxymethane"], 1, "Resonance se partial double bond.", "families", 1],
      ["CH₃OCH₂CH₂CH₃ ka IUPAC naam?", ["1-Methoxypropane", "Propoxymethane", "Methyl propanol"], 0, "Bada group parent, chhota alkoxy.", "families", 3]],
    card: [["Alcohol", "–OH sp³ carbon par. 1°/2°/3° us carbon se jude carbons se"], ["Phenol", "–OH seedha ring par; C–O 136 pm"], ["Ether", "R–O–R′; symmetrical ya unsymmetrical"], ["Naam", "-ol suffix; ether mein alkoxy prefix"]] },

  banana: { ...U7, title: "Alcohol banana",
    hook: ["Ek hi alkene, propene, se do alag alcohol kaise banayein: propan-1-ol aur propan-2-ol?", "Acid + paani se propan-2-ol (Markovnikov). Hydroboration–oxidation se propan-1-ol."],
    lessons: ["hydration", "hydroboration", "reduction", "acidred", "grignard", "industry"],
    lab: { chapter: "carbonyl", full: "ch-carbonyl.html", compounds: ["hcho", "etal", "prone", "meacid"], reagents: ["nabh4", "lah", "h2", "grig"] },
    quiz: [
      ["Propene + (BH₃)₂, phir H₂O₂/NaOH se?", ["Propan-1-ol", "Propan-2-ol", "Propane"], 0, "Boron kinare wale carbon par jata hai, wahin OH aata hai.", "hydroboration", 3],
      ["2-Methylpropan-2-ol banane ke liye CH₃MgBr kisse milayein?", ["HCHO", "CH₃CHO", "CH₃COCH₃"], 2, "Ketone se 3° alcohol.", "grignard", 11],
      ["Kaunsa reagent –COOH ko reduce nahi karta?", ["LiAlH₄", "NaBH₄", "B₂H₆"], 1, "NaBH₄ mild hai.", "acidred", 1],
      ["Acid catalysed hydration ka intermediate?", ["Carbanion", "Carbocation", "Free radical"], 1, "π bond H⁺ leta hai, carbocation banta hai.", "hydration", 3],
      ["Butan-2-ol kis carbonyl ke reduction se milega?", ["Butanal", "Butanone", "Propanone"], 1, "2° alcohol ketone se.", "reduction", 7]],
    card: [["Alkene + H₂O/H⁺", "Markovnikov alcohol, carbocation se"], ["(BH₃)₂ phir H₂O₂/OH⁻", "Anti-Markovnikov alcohol"], ["Aldehyde / ketone + [H]", "1° / 2° (NaBH₄, LiAlH₄, H₂/Ni)"], ["Acid / ester", "1° (LiAlH₄; industry mein ester + H₂)"], ["RMgX", "HCHO → 1°, RCHO → 2°, R₂CO → 3°"], ["Industry", "CO + 2H₂ → CH₃OH; glucose → ethanol (zymase)"]] },

  acidity: { ...U7, title: "Acidity, H-bonding aur O–H wali reactions",
    hook: ["Phenol NaOH mein ghul jata hai, ethanol ke saath NaOH kuch nahi karta. Dono mein –OH hai, phir kyun?", "Phenoxide ion ka charge ring mein phail jata hai, isliye woh stable hai aur phenol zyada acidic."],
    lessons: ["sodium", "alkylacid", "phenolacid", "hbond", "ester"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["etoh", "ipa", "tbu", "phenol"], reagents: ["na", "naoh", "nahco3", "acoh", "ac2o"] },
    quiz: [
      ["Sabse zyada acidic?", ["Ethanol", "Phenol", "p-Nitrophenol"], 2, "NO₂ charge ko aur phailata hai.", "phenolacid", 4],
      ["Sabse kam acidic?", ["1° alcohol", "2° alcohol", "3° alcohol"], 2, "Teen +I group alkoxide ko unstable karte hain.", "alkylacid", 2],
      ["Ethanol ka b.p. methoxymethane se zyada kyun?", ["Zyada mass", "Hydrogen bonding", "Zyada branching"], 1, "Dono ka mass same hai; sirf ethanol mein O–H.", "hbond", 2],
      ["Na ke saath alcohol mein kaunsa bond tootta hai?", ["O–H", "C–O", "C–C"], 0, "Alkoxide aur H₂.", "sodium", 2],
      ["Esterification mein paani hataane se?", ["Ester ghatta hai", "Ester badhta hai", "Koi asar nahi"], 1, "Equilibrium aage khisakta hai.", "ester", 3]],
    card: [["Acidity", "p-nitrophenol > phenol > p-cresol > H₂O > 1° > 2° > 3°"], ["pKa", "p-nitrophenol 7.1, phenol 10.0, ethanol 15.9"], ["Na", "Alkoxide + H₂"], ["NaOH", "Phenol haan, alcohol nahi"], ["Ester", "Acid/anhydride (H⁺), acid chloride (pyridine)"], ["B.p.", "H-bonding se alcohol > ether, alkane"]] },

  co: { ...U7, title: "C–O todna, dehydration, oxidation",
    hook: ["Teen bottle mein 1°, 2° aur 3° alcohol hain, label gayab. Pehchaanoge kaise?", "Lucas test: 3° turant dhundhla, 2° kuch minute mein, 1° room temperature par nahi."],
    lessons: ["lucas", "dehydration", "oxidation", "copper"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["etoh", "ipa", "tbu"], reagents: ["lucas", "s413", "s443", "pcc", "kmno4", "cu", "socl2"] },
    quiz: [
      ["Ethanol se sirf ethanal chahiye. Reagent?", ["KMnO₄/H⁺", "PCC", "LiAlH₄"], 1, "PCC aldehyde par rukta hai.", "oxidation", 2],
      ["(CH₃)₃COH, Cu, 573 K se?", ["Ketone", "2-Methylpropene", "Aldehyde"], 1, "α H nahi, dehydration.", "copper", 3],
      ["Dehydration sabse aasan?", ["1°", "2°", "3°"], 2, "Sabse stable carbocation.", "dehydration", 5],
      ["Lucas test mein turbidity kiski?", ["Alkyl chloride", "Alkene", "ZnCl₂"], 0, "R–Cl paani mein nahi ghulta.", "lucas", 4],
      ["Ethanol + conc. H₂SO₄, 413 K se?", ["Ethene", "Ethoxyethane", "Ethyl hydrogensulphate"], 1, "SN2 se ether.", "dehydration", 5]],
    card: [["Lucas", "3° turant, 2° ~5 min, 1° nahi"], ["443 K", "Alkene (carbocation)"], ["413 K", "Ether (SN2)"], ["PCC", "1° → aldehyde"], ["KMnO₄/H⁺", "1° → acid, 2° → ketone"], ["Cu 573 K", "1° → aldehyde, 2° → ketone, 3° → alkene"], ["SOCl₂", "Sabse saaf R–Cl (SO₂, HCl gas)"]] },

  phenol: { ...U7, title: "Phenol: banana aur reactions",
    hook: ["Benzene par bromine lagane ko FeBr₃ chahiye, par phenol par bromine water bina catalyst teen Br laga deta hai. Kyun?", "OH ka lone pair ring ko electron se bhar deta hai, isliye ring bahut reactive hai."],
    lessons: ["phenolprep", "phenolring", "named"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["phenol"], reagents: ["br2", "br2cs2", "hno3d", "hno3c", "kolbe", "rt", "zn", "dichro", "fecl3"] },
    quiz: [
      ["Phenol + Br₂ water se?", ["o-Bromophenol", "2,4,6-Tribromophenol", "Bromobenzene"], 1, "Safed precipitate.", "phenolring", 3],
      ["Reimer-Tiemann ka electrophile?", [":CCl₂", "CO₂", "NO₂⁺"], 0, "Dichlorocarbene.", "named", 4],
      ["Kolbe reaction ka product?", ["Salicylaldehyde", "Salicylic acid", "Picric acid"], 1, "CO₂ judta hai, –COOH.", "named", 2],
      ["Cumene process mein phenol ke saath?", ["Acetone", "Acetaldehyde", "Ethanol"], 0, "Dono bechne layak.", "phenolprep", 4],
      ["Kaunsa isomer steam volatile?", ["o-Nitrophenol", "p-Nitrophenol"], 0, "Intramolecular H-bond.", "phenolring", 4]],
    card: [["Banana", "C₆H₅Cl/NaOH; sulphonic acid; diazonium; cumene"], ["Br₂ water", "Tribromophenol, safed ppt"], ["Br₂/CS₂", "Monobromo"], ["HNO₃", "dil: o+p; conc: picric acid"], ["Kolbe", "Salicylic acid"], ["Reimer-Tiemann", "Salicylaldehyde, :CCl₂"], ["Zn dust", "Benzene"], ["Chromic acid", "Benzoquinone"]] },

  ether: { ...U7, title: "Ethers",
    hook: ["tert-Butyl methyl ether banana hai. CH₃ONa + tert-butyl bromide lo to ether banta hi nahi. Kyun?", "3° halide par SN2 nahi hota; alkoxide base ban kar alkene bana deta hai. Ulta jodo: (CH₃)₃CONa + CH₃Br."],
    lessons: ["williamson", "cleave"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["ether", "anisole"], reagents: ["na", "hi", "hbr", "hno3c", "br2cs2", "mecl", "accl_al", "o2"] },
    quiz: [
      ["Anisole + HI se?", ["C₆H₅I + CH₃OH", "C₆H₅OH + CH₃I", "C₆H₆ + CH₃I"], 1, "Aryl–O bond nahi tootta.", "cleave", 4],
      ["Williamson ke liye halide kaisa ho?", ["1°", "2°", "3°"], 0, "SN2 ke liye khula carbon.", "williamson", 5],
      ["Ether Na se react kyun nahi karta?", ["O–H nahi hai", "Na reactive nahi", "Ether solid hai"], 0, "Dene layak acidic H nahi.", "cleave", 0],
      ["(CH₃)₃C–O–CH₃ + HI se iodide kaunsa?", ["CH₃I", "(CH₃)₃CI"], 1, "SN1: stable 3° carbocation.", "cleave", 5]],
    card: [["Banana", "Alcohol dehydration (413 K, 1°); Williamson (SN2)"], ["Trap", "3° halide + alkoxide → alkene"], ["HI/HBr", "HI > HBr > HCl; chhote group par X (SN2)"], ["3° group", "3° halide (SN1)"], ["Aryl ether", "Phenol + alkyl halide"], ["Ring", "–OR o/p director"]] }
};
