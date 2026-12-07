// Named reactions: one page, each with its equation and a step animation.
// named(id, name, topic, equation, [what it is for en, hi], [[step en, hi, molecule, board, arrows?]...], search words for "asked in")
const NAMED = [];
function named(id, name, topic, eq, use, steps, words) {
  const key = "nr-" + id;
  NAMED.push({ key, name, topic, eq, use, words: words || [name] });
  LESSONS[key] = { title: name, beats: steps.map(([en, hi, m, b, a]) => ({ t: tr(en, hi), m, b, a })) };
}

named("wurtz", "Wurtz reaction", "hc-alkanes", "2R–X + 2Na → R–R + 2NaX (dry ether)",
  ["Makes a longer alkane by joining two alkyl groups.", "Do alkyl group jod kar lamba alkane banata hai."],
  [["Two molecules of an alkyl halide meet sodium in dry ether.", "Alkyl halide ke do molecule dry ether mein sodium se milte hain.", apart("CH₃Br Na Na BrCH₃"), "dry ether"],
   ["Sodium gives electrons and takes the halogen away.", "Sodium electron deta hai aur halogen le jata hai.", apart("CH₃⁻ Na⁺ CH₃Br"), "NaBr forms", [["p0", "p2"]]],
   ["The two carbon groups join: ethane. Use one halide only, or you get a mixture.", "Dono carbon group jud jate hain: ethane. Ek hi halide lo, warna mixture banta hai.", row("CH₃ CH₃"), "R–R"]], ["Wurtz reaction", "Wurtz"]);
named("wurtzfittig", "Wurtz–Fittig reaction", "rx-aryl", "Ar–X + R–X + 2Na → Ar–R + 2NaX",
  ["Puts an alkyl chain on a benzene ring.", "Benzene ring par alkyl chain lagata hai."],
  [["One aryl halide and one alkyl halide with sodium.", "Ek aryl halide aur ek alkyl halide, sodium ke saath.", apart("PhBr Na CH₃Br"), "dry ether"],
   ["Sodium removes both halogens.", "Sodium dono halogen hata deta hai.", apart("NaBr NaBr"), "2NaBr"],
   ["The ring and the alkyl group join.", "Ring aur alkyl group jud jate hain.", arom("CH₃"), "toluene"]], ["Wurtz–Fittig", "Wurtz-Fittig"]);
named("fittig", "Fittig reaction", "rx-aryl", "2Ar–X + 2Na → Ar–Ar + 2NaX",
  ["Joins two benzene rings.", "Do benzene ring jodta hai."],
  [["Two molecules of bromobenzene with sodium.", "Bromobenzene ke do molecule, sodium ke saath.", apart("PhBr Na Na PhBr"), "dry ether"],
   ["Both bromines leave as NaBr.", "Dono bromine NaBr ban kar nikalte hain.", apart("Ph• •Ph"), "– 2NaBr"],
   ["The rings join: biphenyl.", "Rings jud jati hain: biphenyl.", mol("a:ring@0,1.4 b:ring@2,1.4", "a-b"), "C₆H₅–C₆H₅"]], ["Fittig reaction", "biphenyl", "diphenyl"]);
named("fcalkyl", "Friedel–Crafts alkylation", "hc-benzene", "C₆H₆ + R–Cl → C₆H₅–R + HCl (anhyd. AlCl₃)",
  ["Adds an alkyl group to benzene.", "Benzene par alkyl group jodta hai."],
  [["AlCl₃ pulls Cl away from the alkyl chloride.", "AlCl₃ alkyl chloride se Cl kheench leta hai.", apart("CH₃Cl AlCl₃"), "CH₃⁺ AlCl₄⁻"],
   ["The ring attacks the carbocation.", "Ring carbocation par hamla karti hai.", apart("C₆H₆ CH₃⁺"), "electrophile", [["p0", "p1"]]],
   ["H⁺ leaves and the ring is aromatic again.", "H⁺ nikalta hai aur ring phir aromatic.", arom("CH₃"), "toluene + HCl"]], ["Friedel–Crafts", "Friedel-Crafts"]);
named("fcacyl", "Friedel–Crafts acylation", "hc-benzene", "C₆H₆ + RCOCl → C₆H₅COR + HCl (anhyd. AlCl₃)",
  ["Makes aromatic ketones. No rearrangement.", "Aromatic ketone banata hai. Rearrangement nahi hota."],
  [["AlCl₃ makes an acylium ion from the acid chloride.", "AlCl₃ acid chloride se acylium ion banata hai.", apart("CH₃COCl AlCl₃", 2.2), "CH₃CO⁺"],
   ["The ring attacks it.", "Ring us par hamla karti hai.", apart("C₆H₆ CH₃CO⁺", 2), "electrophile", [["p0", "p1"]]],
   ["A ketone forms and the ring keeps its aromatic character.", "Ketone banta hai aur ring aromatic rehti hai.", arom("COCH₃"), "acetophenone"]], ["acylation", "acetophenone"]);
named("finkelstein", "Finkelstein reaction", "rx-basics", "R–Cl + NaI → R–I + NaCl↓ (dry acetone)",
  ["Swaps Cl or Br for I.", "Cl ya Br ki jagah I lagata hai."],
  [["I⁻ attacks the carbon from behind.", "I⁻ peeche se carbon par hamla karta hai.", apart("I⁻ CH₃CH₂ Cl", 1.8), "SN2", [["p0", "p1"]]],
   ["NaCl does not dissolve in acetone and falls out.", "NaCl acetone mein nahi ghulta aur neeche baith jata hai.", apart("NaCl↓"), "precipitate"],
   ["Because it is removed, the reaction keeps going forward.", "Hat jane ki wajah se reaction aage badhti rehti hai.", row("CH₃ CH₂ I"), "R–I"]], ["Finkelstein"]);
named("swarts", "Swarts reaction", "rx-basics", "R–Br + AgF → R–F + AgBr",
  ["Makes alkyl fluorides.", "Alkyl fluoride banata hai."],
  [["Direct fluorination is too violent, so a metal fluoride is used.", "Seedha fluorination bahut tez hai, isliye metal fluoride lete hain.", apart("CH₃Br AgF", 1.8), "AgF, Hg₂F₂, CoF₂ or SbF₃"],
   ["Fluoride replaces bromide.", "Fluoride bromide ki jagah leta hai.", apart("F⁻ CH₃ Br"), "exchange", [["p0", "p1"]]],
   ["AgBr separates and R–F remains.", "AgBr alag hota hai aur R–F bachta hai.", row("CH₃ F"), "CH₃F + AgBr"]], ["Swarts"]);
named("sandmeyer", "Sandmeyer reaction", "am-diazo", "ArN₂⁺Cl⁻ → ArCl / ArBr / ArCN (CuCl, CuBr or CuCN) + N₂",
  ["Puts Cl, Br or CN on a ring through a diazonium salt.", "Diazonium salt se ring par Cl, Br ya CN lagata hai."],
  [["Make the diazonium salt from aniline in the cold.", "Thande mein aniline se diazonium salt banao.", arom("N₂⁺Cl⁻"), "NaNO₂ + HCl, 273–278 K"],
   ["Add the copper(I) salt.", "Copper(I) salt milao.", apart("ArN₂⁺ CuCl", 2), "Cu(I)"],
   ["N₂ leaves and the new group takes its place.", "N₂ nikalti hai aur naya group uski jagah.", arom("Cl"), "C₆H₅Cl + N₂↑"]], ["Sandmeyer"]);
named("gattermann", "Gattermann reaction", "am-diazo", "ArN₂⁺Cl⁻ → ArCl (Cu powder, HCl) + N₂",
  ["Like Sandmeyer, but with copper powder.", "Sandmeyer jaisa, par copper powder se."],
  [["Start with a cold diazonium salt.", "Thande diazonium salt se shuru.", arom("N₂⁺Cl⁻"), "diazonium"],
   ["Warm with copper powder and the halogen acid.", "Copper powder aur halogen acid ke saath halka garam karo.", apart("Cu HCl"), "Cu / HCl"],
   ["Cl replaces N₂. The yield is lower than Sandmeyer's.", "N₂ ki jagah Cl. Yield Sandmeyer se kam.", arom("Cl"), "ArCl"]], ["Gattermann reaction", "Gattermann"]);
named("schiemann", "Balz–Schiemann reaction", "am-diazo", "ArN₂⁺Cl⁻ + HBF₄ → ArN₂⁺BF₄⁻ → ArF + N₂ + BF₃",
  ["Puts fluorine on a benzene ring.", "Benzene ring par fluorine lagata hai."],
  [["Add fluoroboric acid to the diazonium salt.", "Diazonium salt mein fluoroboric acid milao.", arom("N₂⁺"), "HBF₄"],
   ["The solid diazonium fluoroborate separates.", "Thos diazonium fluoroborate alag hota hai.", apart("ArN₂⁺ BF₄⁻", 2), "precipitate"],
   ["Heating drives off N₂ and BF₃.", "Garam karne par N₂ aur BF₃ nikalte hain.", arom("F"), "ArF"]], ["HBF₄", "Balz"]);
named("hunsdiecker", "Hunsdiecker reaction", "co-acidrxn", "RCOOAg + Br₂ → R–Br + CO₂ + AgBr (CCl₄)",
  ["Makes a bromide with one carbon less than the acid.", "Acid se ek carbon kam wala bromide banata hai."],
  [["Silver salt of an acid is refluxed with bromine.", "Acid ka silver salt bromine ke saath reflux karte hain.", apart("CH₃COOAg Br₂", 2.2), "CCl₄"],
   ["CO₂ breaks away, through radicals.", "Radical ke raaste CO₂ toot kar nikalta hai.", apart("CH₃• CO₂↑"), "decarboxylation"],
   ["The remaining group takes Br.", "Bacha group Br le leta hai.", row("CH₃ Br"), "one carbon less"]], ["Hunsdiecker", "Silver acetate"]);
named("kolbeelectro", "Kolbe electrolysis", "hc-alkanes", "2RCOONa + 2H₂O → R–R + 2CO₂ + H₂ + 2NaOH (electrolysis)",
  ["Makes an alkane from the salt of an acid.", "Acid ke salt se alkane banata hai."],
  [["Electrolyse the sodium salt solution.", "Sodium salt ke ghol ka electrolysis karo.", apart("CH₃COO⁻ Na⁺", 2), "electricity"],
   ["At the anode each ion loses an electron and then CO₂.", "Anode par har ion ek electron aur phir CO₂ chhodta hai.", apart("CH₃• CH₃• CO₂"), "anode"],
   ["Two radicals join. H₂ forms at the cathode.", "Do radical jud-te hain. Cathode par H₂.", row("CH₃ CH₃"), "ethane"]], ["Kolbe's electrolysis", "Kolbe electrolysis"]);
named("decarbox", "Soda lime decarboxylation", "hc-alkanes", "RCOONa + NaOH (CaO, heat) → R–H + Na₂CO₃",
  ["Removes one carbon from an acid.", "Acid se ek carbon hatata hai."],
  [["Heat the sodium salt with soda lime.", "Sodium salt ko soda lime ke saath garam karo.", apart("CH₃COONa NaOH", 2.4), "CaO, heat"],
   ["The COONa group leaves as carbonate.", "COONa group carbonate ban kar nikalta hai.", apart("CH₃⁻ Na₂CO₃", 2), "carbonate leaves"],
   ["H takes its place: methane.", "Uski jagah H: methane.", apart("CH₄"), "one carbon less"]], ["soda lime", "sodalime"]);
named("kolbeschmitt", "Kolbe reaction", "phenol", "C₆H₅ONa + CO₂ → (heat, pressure), then H⁺ → salicylic acid",
  ["Puts COOH next to the OH of phenol.", "Phenol ke OH ke bagal COOH lagata hai."],
  [["Phenol is first turned into phenoxide, which is very reactive.", "Phenol ko pehle phenoxide banate hain, jo bahut reactive hai.", arom("O⁻Na⁺"), "NaOH"],
   ["Even the weak electrophile CO₂ is attacked at ortho.", "Kamzor electrophile CO₂ par bhi ortho se hamla hota hai.", arom("O⁻", "COO⁻"), "CO₂, 400 K, pressure"],
   ["Acid gives salicylic acid.", "Acid se salicylic acid.", arom("OH", "COOH"), "H⁺"]], ["Kolbe reaction", "salicylic"]);
named("reimer", "Reimer–Tiemann reaction", "phenol", "C₆H₅OH + CHCl₃ + 3NaOH → (340 K), then H⁺ → salicylaldehyde",
  ["Puts CHO next to the OH of phenol.", "Phenol ke OH ke bagal CHO lagata hai."],
  [["Base makes dichlorocarbene from chloroform.", "Base chloroform se dichlorocarbene banata hai.", apart("CHCl₃ OH⁻"), ":CCl₂"],
   ["The phenoxide ring attacks the carbene at ortho.", "Phenoxide ring ortho se carbene par hamla karti hai.", arom("O⁻", "CHCl₂"), "ortho attack"],
   ["Alkali hydrolyses CHCl₂ to CHO; acid frees the OH.", "Alkali CHCl₂ ko CHO banata hai; acid OH azad karta hai.", arom("OH", "CHO"), "salicylaldehyde"]], ["Reimer", "salicylaldehyde"]);
named("williamson", "Williamson synthesis", "ether", "R–O⁻Na⁺ + R'–X → R–O–R' + NaX",
  ["Best way to make ethers, including mixed ones.", "Ether banane ka sabse achha tareeka, mixed ether bhi."],
  [["Make an alkoxide from an alcohol and sodium.", "Alcohol aur sodium se alkoxide banao.", row("C₂H₅ O⁻"), "alkoxide"],
   ["It attacks a primary halide from behind.", "Woh 1° halide par peeche se hamla karta hai.", apart("C₂H₅O⁻ CH₃ Br", 1.8), "SN2", [["p0", "p1"]]],
   ["The ether forms. A tertiary halide would give an alkene instead.", "Ether banta hai. 3° halide se uski jagah alkene banta.", row("C₂H₅ O CH₃"), "ether"]], ["Williamson"]);
named("ester", "Fischer esterification", "co-acidrxn", "RCOOH + R'OH ⇌ RCOOR' + H₂O (conc. H₂SO₄)",
  ["Makes esters, the sweet smelling compounds.", "Ester banata hai, meethi khushbu wale compound."],
  [["Acid protonates the C=O oxygen.", "Acid C=O ki oxygen ko protonate karta hai.", apart("RCOOH H⁺"), "activation"],
   ["The alcohol attacks the carbon.", "Alcohol carbon par hamla karta hai.", apart("R'OH C(OH)₂⁺", 2), "addition", [["p0", "p1"]]],
   ["Water leaves and the ester remains. The reaction is reversible.", "Paani nikalta hai, ester bachta hai. Reaction ulti bhi chalti hai.", row("R CO OR'"), "ester + H₂O"]], ["esterification", "Esterification"]);
named("rosenmund", "Rosenmund reduction", "co-basics", "RCOCl + H₂ → RCHO + HCl (Pd/BaSO₄)",
  ["Turns an acid chloride into an aldehyde.", "Acid chloride ko aldehyde banata hai."],
  [["Hydrogen is passed over palladium on barium sulphate.", "Barium sulphate par palladium ke upar hydrogen chalate hain.", apart("RCOCl H₂"), "Pd/BaSO₄"],
   ["The catalyst is partly poisoned so it is not too active.", "Catalyst ko thoda poison karte hain taaki zyada tez na ho.", apart("Pd poison", 1.8), "sulphur or quinoline"],
   ["The reduction stops at the aldehyde.", "Reduction aldehyde par ruk jata hai.", row("R CHO"), "RCHO"]], ["Rosenmund", "Pd/BaSO₄"]);
named("stephen", "Stephen reaction", "co-basics", "RCN + SnCl₂/HCl → RCH=NH, then H₃O⁺ → RCHO",
  ["Turns a nitrile into an aldehyde.", "Nitrile ko aldehyde banata hai."],
  [["SnCl₂ and HCl give the nitrile two hydrogens.", "SnCl₂ aur HCl nitrile ko do hydrogen dete hain.", row("R C N", "-#"), "SnCl₂ / HCl"],
   ["An imine salt forms.", "Imine salt banta hai.", row("R CH NH", "-="), "imine"],
   ["Water turns it into the aldehyde.", "Paani use aldehyde banata hai.", row("R CH O", "-="), "H₃O⁺"]], ["Stephen"]);
named("etard", "Etard reaction", "co-basics", "C₆H₅CH₃ + CrO₂Cl₂, then H₃O⁺ → C₆H₅CHO",
  ["Oxidises a methyl on benzene only up to CHO.", "Benzene ke methyl ko sirf CHO tak oxidise karta hai."],
  [["Toluene is treated with chromyl chloride in CS₂.", "Toluene par CS₂ mein chromyl chloride.", arom("CH₃"), "CrO₂Cl₂"],
   ["A chromium complex forms and protects the carbon from more oxidation.", "Chromium complex banta hai jo carbon ko aage oxidation se bachata hai.", arom("CH(OCr)₂"), "complex"],
   ["Water releases benzaldehyde.", "Paani benzaldehyde chhodta hai.", arom("CHO"), "benzaldehyde"]], ["Etard", "CrO₂Cl₂"]);
named("gattkoch", "Gattermann–Koch reaction", "co-basics", "C₆H₆ + CO + HCl → C₆H₅CHO (anhyd. AlCl₃/CuCl)",
  ["Puts CHO directly on benzene.", "Benzene par seedha CHO lagata hai."],
  [["CO and HCl with AlCl₃ behave like formyl chloride.", "CO aur HCl, AlCl₃ ke saath formyl chloride jaisa kaam karte hain.", apart("CO HCl"), "AlCl₃, CuCl"],
   ["The ring attacks the HCO⁺ part.", "Ring HCO⁺ wale hisse par hamla karti hai.", apart("C₆H₆ HCO⁺", 2), "electrophile", [["p0", "p1"]]],
   ["Benzaldehyde forms.", "Benzaldehyde banta hai.", arom("CHO"), "C₆H₅CHO"]], ["Gattermann–Koch", "Gattermann-Koch"]);
named("clemmensen", "Clemmensen reduction", "co-redox", "C=O → CH₂ (Zn–Hg, conc. HCl)",
  ["Removes the oxygen of an aldehyde or ketone, in acid.", "Aldehyde ya ketone ki oxygen hatata hai, acid mein."],
  [["Start with a ketone.", "Ketone se shuru.", row("CH₃ CO CH₃"), "propanone"],
   ["Zinc amalgam gives electrons and the acid gives H⁺.", "Zinc amalgam electron aur acid H⁺ deta hai.", apart("Zn-Hg HCl", 2), "acidic"],
   ["The C=O becomes CH₂.", "C=O, CH₂ ban jata hai.", row("CH₃ CH₂ CH₃"), "propane"]], ["Clemmensen"]);
named("wolff", "Wolff–Kishner reduction", "co-redox", "C=O + NH₂NH₂ → C=N–NH₂ → CH₂ + N₂ (KOH, glycol, heat)",
  ["Removes the oxygen of an aldehyde or ketone, in base.", "Aldehyde ya ketone ki oxygen hatata hai, base mein."],
  [["Hydrazine reacts with the C=O to give a hydrazone.", "Hydrazine C=O se hydrazone banata hai.", row("R₂C N NH₂", "=-"), "– H₂O"],
   ["Hot KOH in glycol removes protons.", "Glycol mein garam KOH proton hatata hai.", apart("KOH glycol", 2), "heat"],
   ["N₂ flies off and CH₂ is left.", "N₂ udti hai aur CH₂ bachta hai.", row("R CH₂ R"), "+ N₂↑"]], ["Wolff"]);
named("aldol", "Aldol condensation", "co-aldol", "2CH₃CHO → (dil. NaOH) CH₃CH(OH)CH₂CHO → (heat) CH₃CH=CHCHO",
  ["Makes a new C–C bond between two carbonyl compounds with α-H.", "α-H wale do carbonyl compound ke beech naya C–C bond banata hai."],
  [["Base removes an α-H and gives an enolate.", "Base α-H nikal kar enolate banata hai.", apart("⁻CH₂CHO H₂O", 2), "enolate"],
   ["The enolate attacks the C=O of a second molecule.", "Enolate doosre molecule ke C=O par hamla karta hai.", apart("⁻CH₂CHO CH₃CHO", 2.4), "C–C bond", [["p0", "p1"]]],
   ["The aldol forms; heating removes water.", "Aldol banta hai; garam karne par paani nikalta hai.", row("CH₃ CH CH CHO", "-=-"), "but-2-enal"]], ["aldol", "Aldol"]);
named("claisenschmidt", "Claisen–Schmidt (cross aldol)", "co-aldol", "C₆H₅CHO + CH₃COCH₃ → C₆H₅CH=CHCOCH₃ (OH⁻)",
  ["Cross aldol where one partner has no α-H.", "Cross aldol jisme ek saathi ke paas α-H nahi."],
  [["Only propanone can give an enolate.", "Sirf propanone enolate de sakta hai.", apart("⁻CH₂COCH₃", 2), "enolate"],
   ["It attacks benzaldehyde.", "Woh benzaldehyde par hamla karta hai.", apart("⁻CH₂COCH₃ PhCHO", 2.4), "addition", [["p0", "p1"]]],
   ["Water leaves; the double bond joins ring and C=O.", "Paani nikalta hai; double bond ring aur C=O ko jodta hai.", arom("CH=CHCOCH₃"), "benzalacetone"]], ["Claisen", "cross aldol", "Cross aldol"]);
named("cannizzaro", "Cannizzaro reaction", "co-aldol", "2HCHO + conc. NaOH → CH₃OH + HCOONa",
  ["Aldehydes without α-H oxidise and reduce each other.", "Bina α-H wale aldehyde ek doosre ko oxidise aur reduce karte hain."],
  [["OH⁻ adds to one aldehyde.", "OH⁻ ek aldehyde par judta hai.", apart("OH⁻ HCHO"), "addition", [["p0", "p1"]]],
   ["That molecule hands a hydride to a second one.", "Woh molecule doosre ko hydride de deta hai.", apart("H⁻ HCHO"), "hydride transfer", [["p0", "p1"]]],
   ["One becomes the acid salt, the other the alcohol.", "Ek acid ka salt, doosra alcohol.", apart("HCOONa CH₃OH", 2), "one up, one down"]], ["Cannizzaro"]);
named("benzoin", "Benzoin condensation", "co-addition", "2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅ (alc. KCN)",
  ["Joins two aromatic aldehydes.", "Do aromatic aldehyde jodta hai."],
  [["CN⁻ adds to one benzaldehyde.", "CN⁻ ek benzaldehyde par judta hai.", apart("CN⁻ PhCHO", 2), "alc. KCN", [["p0", "p1"]]],
   ["That carbon now becomes a nucleophile and attacks the second.", "Ab woh carbon nucleophile ban kar doosre par hamla karta hai.", apart("PhC⁻ PhCHO", 2), "C–C bond", [["p0", "p1"]]],
   ["CN⁻ leaves again: benzoin.", "CN⁻ wapas nikalta hai: benzoin.", row("Ph CH(OH) CO Ph"), "C₁₄H₁₂O₂"]], ["Benzoin condensation", "benzoin"]);
named("haloform", "Haloform (iodoform) reaction", "co-redox", "CH₃COR + 3I₂ + 4NaOH → CHI₃↓ + RCOONa + 3NaI + 3H₂O",
  ["Finds methyl ketones and CH₃CH(OH)– alcohols.", "Methyl ketone aur CH₃CH(OH)– alcohol pakadta hai."],
  [["The three H of the methyl group are replaced by I.", "Methyl ke teeno H ki jagah I aata hai.", row("CI₃ CO R"), "3I₂"],
   ["OH⁻ breaks the bond to CI₃.", "OH⁻ CI₃ wala bond todta hai.", apart("OH⁻ CI₃COR", 2), "cleavage", [["p0", "p1"]]],
   ["Yellow CHI₃ appears.", "Peela CHI₃ dikhta hai.", apart("CHI₃↓ RCOONa", 2), "yellow precipitate"]], ["iodoform", "haloform"]);
named("hvz", "Hell–Volhard–Zelinsky reaction", "co-acidrxn", "RCH₂COOH + Br₂ (red P), then H₂O → RCHBrCOOH",
  ["Puts a halogen on the α carbon of an acid.", "Acid ke α carbon par halogen lagata hai."],
  [["Red phosphorus turns some acid into acid bromide.", "Red phosphorus thode acid ko acid bromide banata hai.", row("R CH₂ COBr"), "PBr₃"],
   ["The acid bromide enolises and takes Br at the α carbon.", "Acid bromide enol banta hai aur α carbon par Br leta hai.", row("R CHBr COBr"), "α-bromination"],
   ["Water gives back the acid.", "Paani se acid wapas.", row("R CHBr COOH"), "α-bromo acid"]], ["HVZ", "Volhard"]);
named("hofmann", "Hofmann bromamide reaction", "am-basics", "RCONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O",
  ["Makes a primary amine with one carbon less.", "Ek carbon kam wala 1° amine banata hai."],
  [["Bromine and base put Br on nitrogen.", "Bromine aur base nitrogen par Br lagate hain.", row("R CO NHBr"), "N-bromoamide"],
   ["The alkyl group moves from carbon to nitrogen: isocyanate.", "Alkyl group carbon se nitrogen par khisakta hai: isocyanate.", row("R N C O", "-=="), "migration"],
   ["Alkali removes the carbon as carbonate.", "Alkali carbon ko carbonate bana kar hatata hai.", row("R NH₂"), "amine"]], ["Hofmann bromamide", "Hofmann", "Br₂/KOH"]);
named("gabriel", "Gabriel phthalimide synthesis", "am-basics", "phthalimide → (KOH) → (R–X) → (hydrolysis) R–NH₂",
  ["Makes pure primary amines.", "Shuddh 1° amine banata hai."],
  [["KOH removes the H on nitrogen of phthalimide.", "KOH phthalimide ke nitrogen ka H hatata hai.", apart("N⁻ K⁺"), "potassium phthalimide"],
   ["The nitrogen attacks an alkyl halide once.", "Nitrogen alkyl halide par ek hi baar hamla karta hai.", apart("N⁻ R X"), "SN2", [["p0", "p1"]]],
   ["Hydrolysis releases only the primary amine.", "Hydrolysis se sirf 1° amine nikalta hai.", row("R NH₂"), "no 2° or 3°"]], ["Gabriel"]);
named("carbylamine", "Carbylamine reaction", "am-tests", "R–NH₂ + CHCl₃ + 3KOH → R–NC + 3KCl + 3H₂O",
  ["Test for primary amines: a very bad smell.", "1° amine ka test: bahut buri badboo."],
  [["Base makes dichlorocarbene.", "Base dichlorocarbene banata hai.", apart("CHCl₃ KOH"), ":CCl₂"],
   ["The amine nitrogen attacks it.", "Amine ka nitrogen us par hamla karta hai.", apart("RNH₂ CCl₂"), "addition", [["p0", "p1"]]],
   ["Two HCl are removed: isocyanide.", "Do HCl nikalte hain: isocyanide.", row("R N C", "-#"), "R–NC"]], ["carbylamine", "isocyanide"]);
named("coupling", "Azo coupling", "am-diazo", "ArN₂⁺ + C₆H₅OH (OH⁻) → Ar–N=N–C₆H₄OH",
  ["Makes coloured azo dyes.", "Rangeen azo dye banata hai."],
  [["The diazonium ion is a weak electrophile.", "Diazonium ion kamzor electrophile hai.", arom("N₂⁺"), "273–278 K"],
   ["It attacks the para position of an activated ring.", "Woh active ring ki para position par hamla karta hai.", arom("O⁻", "", "N=NAr"), "para coupling"],
   ["The long conjugated product is coloured.", "Lamba conjugated product rangeen hota hai.", arom("OH", "", "N=NPh"), "orange dye"]], ["coupling", "azo"]);
named("saytzeff", "Saytzeff (Zaitsev) elimination", "rx-elim", "CH₃CHBrCH₂CH₃ + alc. KOH → CH₃CH=CHCH₃ (major)",
  ["Says which alkene is the main product of elimination.", "Batata hai elimination mein kaunsa alkene zyada banega."],
  [["There are β hydrogens on two sides.", "Do taraf β-H hain.", mol("a:CH₃@0,1.4 b:CHBr@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "2-bromobutane"],
   ["Alcoholic KOH removes H and Br from neighbouring carbons.", "Alcoholic KOH padosi carbon se H aur Br nikalta hai.", apart("OH⁻ H C", 1.4), "E2", [["p0", "p1"]]],
   ["The more substituted alkene wins.", "Zyada substituted alkene jeetta hai.", row("CH₃ CH CH CH₃", "-="), "but-2-ene"]], ["Saytzeff", "Zaitsev"]);
named("peroxide", "Peroxide (Kharasch) effect", "hc-alkenes", "CH₃CH=CH₂ + HBr (peroxide) → CH₃CH₂CH₂Br",
  ["HBr adds the opposite way when a peroxide is present.", "Peroxide ho to HBr ulti disha mein judta hai."],
  [["Peroxide makes radicals, which pull H from HBr.", "Peroxide radical banata hai jo HBr se H lete hain.", apart("RO• HBr"), "Br•"],
   ["Br• adds to the end carbon and leaves a 2° radical.", "Br• sire wale carbon par judta hai, 2° radical bachta hai.", row("CH₃ CH• CH₂Br"), "more stable radical"],
   ["The radical takes H and the chain continues.", "Radical H leta hai aur chain chalti rehti hai.", row("CH₃ CH₂ CH₂Br"), "anti-Markovnikov"]], ["peroxide", "Anti-Markovnikov", "anti-Markovnikov"]);
named("ozonolysis", "Ozonolysis", "hc-alkenes", "C=C + O₃, then Zn/H₂O → C=O + O=C",
  ["Cuts a double bond; shows where it was.", "Double bond kaat-ta hai; batata hai woh kahan tha."],
  [["Ozone adds to the double bond and gives an ozonide.", "Ozone double bond par judkar ozonide banata hai.", mol("a:C@0.4,2 b:C@2.2,2 x:O@0.8,0.7 y:O@1.8,0.7 z:O@1.3,3", "a-x x-y y-b a-z z-b"), "ozonide"],
   ["Zinc and water break the ozonide.", "Zinc aur paani ozonide todte hain.", apart("Zn H₂O"), "reductive work-up"],
   ["Two carbonyl compounds come out.", "Do carbonyl compound nikalte hain.", apart("C=O O=C", 1.8), "join them back to find the alkene"]], ["ozon"]);
named("hydroboration", "Hydroboration–oxidation", "banana", "CH₃CH=CH₂ → (BH₃, then H₂O₂/OH⁻) CH₃CH₂CH₂OH",
  ["Adds water the anti-Markovnikov way.", "Paani anti-Markovnikov tareeke se jodta hai."],
  [["Boron adds to the less crowded carbon, H to the other, together.", "Boron khule carbon par aur H doosre par, ek saath.", row("CH₃ CH₂ CH₂ BH₂"), "syn addition"],
   ["Alkaline H₂O₂ swaps B for O.", "Alkaline H₂O₂ B ki jagah O lagata hai.", apart("H₂O₂ OH⁻"), "oxidation"],
   ["The OH sits on the end carbon, with no rearrangement.", "OH sire wale carbon par, bina rearrangement.", row("CH₃ CH₂ CH₂ OH"), "propan-1-ol"]], ["BH₃", "Hydroboration", "hydroboration"]);
named("dow", "Dow process", "rx-aryl", "C₆H₅Cl + 2NaOH (623 K, 300 atm), then H⁺ → C₆H₅OH",
  ["Industrial route from chlorobenzene to phenol.", "Chlorobenzene se phenol ka industrial raasta."],
  [["The C–Cl bond on the ring is strong.", "Ring ka C–Cl bond mazboot hai.", arom("Cl"), "needs harsh conditions"],
   ["At 623 K and 300 atm NaOH gives sodium phenoxide.", "623 K aur 300 atm par NaOH sodium phenoxide deta hai.", arom("O⁻Na⁺"), "623 K, 300 atm"],
   ["Acid gives phenol.", "Acid se phenol.", arom("OH"), "phenol"]], ["Dow"]);
named("cumene", "Cumene process", "phenol", "C₆H₅CH(CH₃)₂ + O₂, then H⁺/H₂O → C₆H₅OH + CH₃COCH₃",
  ["Main industrial method for phenol.", "Phenol banane ka mukhya industrial tareeka."],
  [["Cumene is oxidised by air.", "Cumene hawa se oxidise hota hai.", arom("CH(CH₃)₂"), "O₂"],
   ["Cumene hydroperoxide forms.", "Cumene hydroperoxide banta hai.", arom("CMe₂OOH"), "hydroperoxide"],
   ["Dilute acid splits it into phenol and propanone.", "Dilute acid use phenol aur propanone mein todta hai.", arom("OH"), "+ CH₃COCH₃"]], ["cumene", "Cumene"]);
