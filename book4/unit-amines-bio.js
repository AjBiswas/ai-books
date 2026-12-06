// Class 12, Unit 9: Amines, and Unit 10: Biomolecules
{
const U = "Class 12, Unit 9", R = "read-amines.html";
const lab = (compounds, reagents) => ({ chapter: "amines", full: "ch-amines.html", compounds, reagents });
const n3 = (a, b, c) => mol(`n:N@2,1.4 a:${a}@0.5,2 b:${b}@2,3 c:${c}@3.5,2 l:••@2,0.2`, "n-a n-b n-c");

addLesson("amstr", "Amine: ammonia ke H badlo", [
  ["Nitrogen par teen bond aur ek lone pair: pyramid shape.", "नाइट्रोजन पर तीन बॉन्ड और एक लोन पेयर: पिरामिड।", n3("H", "H", "H"), "NH₃"],
  ["Ek H ki jagah ethyl: 1° amine.", "एक हाइड्रोजन की जगह एथाइल: प्राइमरी।", n3("C₂H₅", "H", "H"), "ethanamine (1°)"],
  ["Do jagah: 2°. Teeno: 3°.", "दो जगह: सेकेंडरी।", n3("C₂H₅", "C₂H₅", "H"), "N-ethylethanamine (2°)"],
  ["Yahan degree nitrogen par jude carbon se ginte hain.", "यहाँ डिग्री नाइट्रोजन से गिनते हैं।", n3("C₂H₅", "C₂H₅", "C₂H₅"), "3°", null, ["(CH₃)₃CNH₂ kaunsa amine?", ["1°", "3°"], 0, "N par ek hi carbon."]]
]);
addLesson("amprep", "Amine banane ke chhe raaste", [
  ["Nitrobenzene ko Fe aur HCl se reduce karo: aniline.", "नाइट्रोबेंज़ीन से एनिलीन।", arom("NH₂"), "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O"],
  ["Alkyl halide aur ammonia: 1°, 2°, 3° ka mixture. Ammonia bahut zyada lo to 1°.", "अमोनोलिसिस से मिक्सचर।", row("C₂H₅ NH₂"), "ammonolysis"],
  ["Nitrile ya amide ko LiAlH₄ se reduce karo.", "नाइट्राइल या एमाइड को रिड्यूस करो।", row("CH₃ CH₂ NH₂"), "CH₃CN → CH₃CH₂NH₂ (ek carbon zyada)"],
  ["Gabriel phthalimide se sirf shuddh 1° aliphatic amine.", "गेब्रियल से सिर्फ़ प्राइमरी एमीन।", row("R NH₂"), "Gabriel", null, ["Aniline Gabriel se banega?", ["Haan", "Nahi"], 1, "Aryl halide substitution nahi deta."]],
  ["Hoffmann: amide, Br₂ aur NaOH. Carbonyl carbon nikal jata hai, ek carbon kam.", "हॉफ़मान से एक कार्बन कम।", apart("RCONH₂ RNH₂", 2.8), "RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O", [["p0", "p1"]]]
]);
addLesson("basic", "Basicity: kaun H⁺ jaldi lega", [
  ["Amine ka lone pair H⁺ pakadta hai.", "एमीन का लोन पेयर एच प्लस पकड़ता है।", mol("a:C₂H₅@0.4,1.4 n:N@1.8,1.4 h:H⁺@3.4,1.4", "a-n"), "base", [["n", "h"]]],
  ["Alkyl group electron dhakelta hai, to aliphatic amine ammonia se strong.", "एल्काइल से एमीन अमोनिया से स्ट्रॉन्ग।", mol("a:C₂H₅@0.4,1.4 n:N⁺@1.8,1.4 h:H@3.4,1.4", "a-n n-h"), "+I effect", [["a", "n"]]],
  ["Paani mein solvation aur bheed bhi aate hain, isliye order seedha nahi.", "पानी में क्रम सीधा नहीं होता।", apart("2° 3° 1° NH₃", 1.6), "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃"],
  ["Aniline mein lone pair ring mein ghoomne chala jata hai, to base kamzor.", "एनिलीन में लोन पेयर रिंग में चला जाता है।", arom("NH₂"), "pKb 9.38", [["g1", "r-g1"]], ["Sabse strong base?", ["Aniline", "NH₃", "Ethanamine"], 2, "+I, aur lone pair free."]],
  ["Methyl wale mein order: dimethylamine, methylamine, trimethylamine, ammonia.", "मिथाइल वालों का क्रम अलग है।", apart("2° 1° 3° NH₃", 1.6), "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃"]
]);
addLesson("amtests", "1°, 2°, 3° ko alag pehchaanna", [
  ["Carbylamine: chloroform aur alcoholic KOH, garam. Sirf 1° amine se bahut buri gandh.", "कार्बिलएमीन: सिर्फ़ प्राइमरी से बुरी गंध।", row("C₂H₅ N C", "-#"), "isocyanide"],
  ["Hinsberg: 1° ka product alkali mein ghulta hai.", "हिन्सबर्ग: प्राइमरी का प्रोडक्ट घुलता है।", apart("1° soluble", 2.4), "N–H acidic"],
  ["2° ka product nahi ghulta, 3° react hi nahi karta.", "सेकेंडरी का नहीं घुलता।", apart("2° insoluble", 2.4), "N–H nahi", null, ["Hinsberg se react na karne wala?", ["1°", "2°", "3°"], 2, "N par H nahi."]],
  ["Nitrous acid: 1° aliphatic se N₂ ke bubbles aur alcohol.", "नाइट्रस एसिड से नाइट्रोजन।", apart("C₂H₅OH N₂", 2.8), "C₂H₅NH₂ + HNO₂"],
  ["Aniline bromine water se turant safed tribromoaniline deta hai.", "एनिलीन से सफ़ेद प्रेसिपिटेट।", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline"]
]);
addLesson("diazo", "Diazonium salt: ek compound, aath raaste", [
  ["Aniline, NaNO₂ aur HCl, barf mein: 273 se 278 kelvin.", "एनिलीन से बर्फ़ में डायज़ोनियम सॉल्ट।", arom("N₂⁺"), "C₆H₅N₂⁺Cl⁻"],
  ["N₂ bahut achha leaving group. Cu(I) se Cl, Br, CN lagao: Sandmeyer.", "सैंडमायर: क्लोरीन, ब्रोमीन, साइनाइड।", mol("r:ring@1,1.5 g:Cl@2.5,1.5 n:N₂@4,0.4", "r-g"), "Cu₂Cl₂ / HCl"],
  ["KI se iodine, HBF₄ aur garmi se fluorine.", "के आई से आयोडीन।", arom("I"), "Ar–I | Ar–F"],
  ["Garam paani se phenol, H₃PO₂ se benzene.", "गर्म पानी से फ़ीनॉल।", arom("OH"), "Ar–OH | Ar–H", null, ["Diazonium se benzene ke liye?", ["H₃PO₂", "KI", "H₂O"], 0, "Reduction."]],
  ["Phenol ke saath coupling: N=N bacha rehta hai aur orange dye banta hai.", "कपलिंग से ऑरेंज डाई।", mol("r:ring@0.5,1.5 n:N@1.8,1.5 m:N@2.9,1.5 s:ring@4.2,1.5 o:OH@5.7,1.5", "r-n n=m m-s s-o"), "p-hydroxyazobenzene"]
]);

addTopic("am-basics", U, R, "Amine: structure aur banana", ["Machhli ki gandh kis tarah ke compound se aati hai?", "Chhote amines se."], ["amstr", "amprep"],
  [["Amine ka shape?", ["Planar", "Pyramidal", "Linear"], 1, "sp³ + lone pair.", "amstr", 0],
   ["Hoffmann se propanamine?", ["Propanamide", "Butanamide"], 1, "Ek carbon kam.", "amprep", 4],
   ["Pure 1° amine ka method?", ["Ammonolysis", "Gabriel"], 1, "Mixture nahi.", "amprep", 3],
   ["CH₃CN reduction?", ["Methanamine", "Ethanamine"], 1, "Dono carbon rehte.", "amprep", 2]],
  [["Structure", "pyramidal, lone pair"], ["Banana", "nitro reduction, ammonolysis, nitrile, amide, Gabriel, Hoffmann"], ["B.p.", "1° > 2° > 3°"], ["Naam", "alkanamine; N-substituent"]]);
addTopic("am-basicity", U, R, "Basicity", ["Aniline mein bhi NH₂ hai, phir woh ammonia se kamzor base kyun?", "Lone pair ring ke saath resonance mein busy hai."], ["basic"],
  [["Sabse kamzor?", ["Aniline", "Methanamine", "NH₃"], 0, "Delocalised.", "basic", 3],
   ["Ethyl series paani mein sabse strong?", ["1°", "2°", "3°"], 1, "+I aur solvation ka santulan.", "basic", 2],
   ["pKb chhota matlab?", ["Strong base", "Kamzor base"], 0, "Kb bada.", "basic", 3],
   ["Aniline par –NO₂ se basicity?", ["Badhegi", "Ghategi"], 1, "Electron kheenchta.", "basic", 3]],
  [["Gas phase", "3° > 2° > 1° > NH₃"], ["Ethyl (aq)", "2° > 3° > 1° > NH₃"], ["Methyl (aq)", "2° > 1° > 3° > NH₃"], ["Aniline", "pKb 9.38"], ["Substituent", "+I/+R badhate; −I/−R ghatate"]],
  lab(["et1", "et2", "et3", "ani"], ["hcl", "acoh", "h2o", "naoh"]));
addTopic("am-tests", U, R, "Reactions aur tests", ["Teen amine ki bottle, label nahi. Kaise pehchaanein?", "Hinsberg aur carbylamine test se."], ["amtests"],
  [["Carbylamine test?", ["1°", "2°", "3°"], 0, "Do N–H chahiye.", "amtests", 0],
   ["Alkali mein ghulne wala sulphonamide?", ["1° ka", "2° ka"], 0, "Acidic N–H.", "amtests", 1],
   ["N₂ gas dene wala?", ["C₂H₅NH₂", "(C₂H₅)₂NH"], 0, "1° aliphatic.", "amtests", 3],
   ["Aniline + Br₂ water?", ["Mono", "Tribromo"], 1, "Bahut activating.", "amtests", 4]],
  [["Carbylamine", "sirf 1°"], ["Hinsberg", "1° soluble, 2° insoluble, 3° nahi"], ["HNO₂", "1° aliphatic N₂; aromatic diazonium"], ["Acylation", "1°, 2°"], ["Aniline ring", "Br₂ tribromo; FC nahi"]],
  lab(["et1", "et2", "et3", "ani"], ["carbyl", "hins", "hno2", "accl", "mei", "br2"]));
addTopic("am-diazo", U, R, "Diazonium salts", ["Kapde ke chamakdar orange rang kaise bante hain?", "Azo coupling se."], ["diazo"],
  [["Diazotisation temperature?", ["273–278 K", "373 K"], 0, "Warna phenol.", "diazo", 0],
   ["Cu₂Br₂/HBr?", ["Sandmeyer", "Gattermann-Koch"], 0, "Bromobenzene.", "diazo", 1],
   ["Fluorobenzene?", ["KF", "HBF₄, heat"], 1, "Fluoroborate.", "diazo", 2],
   ["Coupling mein N₂?", ["Nikalta hai", "Bacha rehta"], 1, "Azo dye.", "diazo", 4]],
  [["Banana", "ArNH₂ + NaNO₂ + 2HCl, 273–278 K"], ["Sandmeyer", "Cl, Br, CN"], ["KI / HBF₄", "I / F"], ["H₂O / H₃PO₂", "OH / H"], ["Coupling", "phenol orange, aniline peela"]],
  lab(["diaz"], ["cucl", "cubr", "cucn", "ki", "hbf4", "h2o", "h3po2", "phoh", "aniline"]));
}

{
const U = "Class 12, Unit 10", R = "read-biomolecules.html";
const lab = (compounds, reagents) => ({ chapter: "biomolecules", full: "ch-biomolecules.html", compounds, reagents });
const chain = (a, b) => mol(`a:${a}@0,1.4 b:(CHOH)₄@2,1.4 c:${b}@4,1.4`, "a-b b-c");

addLesson("glucose", "Glucose ka structure kaise pata chala", [
  ["Formula C₆H₁₂O₆. HI ke saath lamba garam karne par n-hexane: chhe carbon seedhi line mein.", "एच आई से नॉर्मल हेक्सेन: छह कार्बन सीधी लाइन में।", row("C C C C C C"), "n-hexane"],
  ["Hydroxylamine se oxime, HCN se cyanohydrin: carbonyl group hai.", "कार्बोनिल ग्रुप है।", chain("CHO", "CH₂OH"), "C=O hai"],
  ["Bromine water se gluconic acid: carbonyl aldehyde hai.", "ब्रोमीन वॉटर से ग्लूकोनिक एसिड।", chain("COOH", "CH₂OH"), "gluconic acid"],
  ["Nitric acid se dono sire acid: saccharic acid. Yaani ek 1° alcohol group bhi hai.", "नाइट्रिक एसिड से सैकेरिक एसिड।", chain("COOH", "COOH"), "saccharic acid"],
  ["Acetic anhydride se pentaacetate: paanch OH group.", "पाँच ओ एच ग्रुप।", chain("CHO", "CH₂OH"), "pentaacetate", null, ["Glucose NaHSO₃ se addition deta hai?", ["Haan", "Nahi"], 1, "CHO ring mein band hai."]],
  ["Kyunki C-5 ka OH, CHO par jud kar ring bana leta hai. α aur β do roop: anomers.", "सी फ़ाइव का ओ एच रिंग बनाता है। अल्फ़ा और बीटा।", mol("a:C1@3.4,1.5 o:O@2.4,0.3 b:C5@1,0.3 c:C4@0,1.5 d:C3@1,2.8 e:C2@2.4,2.8", "a-o o-b b-c c-d d-e e-a"), "pyranose ring"]
]);
addLesson("sugars", "Do sugar kaise judte hain", [
  ["Do monosaccharide ek paani chhod kar oxygen se judte hain: glycosidic linkage.", "ग्लाइकोसिडिक लिंकेज।", row("Glc O Glc", "", 1.4, "a", 0, 1.8), "C1–O–C4: maltose"],
  ["Sucrose mein dono ke reducing group judne mein lag gaye: non-reducing.", "सुक्रोज़ नॉन रिड्यूसिंग है।", row("Glc O Fru", "", 1.4, "a", 0, 1.8), "C1–C2: sucrose"],
  ["Hydrolysis ke baad rotation dextro se laevo: invert sugar.", "इन्वर्ट शुगर।", apart("Glc Fru", 2.8), "+52.5° aur −92.4°", null, ["Reducing sugar nahi?", ["Maltose", "Lactose", "Sucrose"], 2, "Free CHO nahi ban sakta."]],
  ["Starch alpha glucose se, cellulose beta glucose se. Insaan cellulose nahi pacha sakta.", "स्टार्च अल्फ़ा से, सेलुलोज़ बीटा से।", row("Glc Glc Glc Glc"), "amylose: α, C1–C4"],
  ["Amylopectin aur glycogen mein C1–C6 se shaakha nikalti hai.", "शाखाएँ सी वन सी सिक्स से।", mol("a:Glc@0,1 b:Glc@1.4,1 c:Glc@2.8,1 d:Glc@4.2,1 e:Glc@2,2.4 f:Glc@3.4,2.4", "a-b b-c c-d b-e e-f"), "branch: C1–C6"]
]);
addLesson("protein", "Amino acid se protein tak", [
  ["Amino acid paani mein zwitter ion: ek sire par plus, doosre par minus.", "ज़्विटर आयन।", row("H₃N⁺ CH₂ COO⁻"), "amphoteric"],
  ["Ek ka COOH aur doosre ka NH₂ paani chhod kar peptide bond banate hain.", "पेप्टाइड बॉन्ड बनता है।", row("NH₂ CH₂ CO NH CH₂ COOH"), "–CO–NH–"],
  ["Amino acids ka kram primary structure hai.", "प्राइमरी स्ट्रक्चर क्रम है।", row("Gly Ala Val Ser Gly"), "primary"],
  ["Hydrogen bonds se helix ya sheet: secondary.", "हेलिक्स या शीट: सेकेंडरी।", mol("a:aa@0,1 b:aa@1,2.2 c:aa@2,1 d:aa@3,2.2 e:aa@4,1", "a-b b-c c-d d-e"), "α-helix, β-sheet"],
  ["Garmi ya pH se folding khul jati hai: denaturation. Kram bacha rehta hai.", "डीनेचुरेशन: क्रम बचा रहता है।", row("aa aa aa aa aa"), "ubla anda", null, ["Denaturation mein kya bachta?", ["Primary", "Secondary", "Tertiary"], 0, "Covalent peptide bonds nahi tootte."]],
  ["Enzyme bhi protein hain, jo activation energy ghatate hain aur bahut specific hote hain.", "एंज़ाइम एक्टिवेशन एनर्जी घटाते हैं।", apart("E S ES P", 1.6), "E + S → ES → E + P", [["p0", "p1"]]]
]);
addLesson("vitamins", "Vitamins: kami se kya hota hai", [
  ["A, D, E, K fat mein ghulte hain aur body mein jama hote hain.", "ए डी ई के फैट में घुलते हैं।", apart("A D E K", 1.6), "fat soluble"],
  ["B group aur C paani mein ghulte hain, roz chahiye.", "बी और सी पानी में घुलते हैं।", apart("B₁ B₂ B₆ B₁₂ C", 1.4), "water soluble", null, ["Jo B vitamin jama hota hai?", ["B₁", "B₆", "B₁₂"], 2, "Exception."]],
  ["A ki kami se raat ko na dikhna, C se scurvy, D se rickets.", "विटामिन की कमी से बीमारी।", apart("A C D", 2), "night blindness | scurvy | rickets"],
  ["B₁ se beri-beri, B₁₂ se pernicious anaemia, K se khoon der se jamta.", "और बीमारियाँ।", apart("B₁ B₁₂ K", 2), "beri-beri | anaemia | clotting"]
]);
addLesson("dna", "DNA, RNA aur hormones", [
  ["Nucleotide mein teen hisse: base, sugar, phosphate.", "न्यूक्लियोटाइड के तीन हिस्से।", row("Base Sugar Phosphate", "", 1.4, "a", 0, 1.8), "nucleoside = base + sugar"],
  ["DNA ke do strand: A ke saamne T do hydrogen bond se, G ke saamne C teen se.", "ए के सामने टी, जी के सामने सी।", mol("a:A@0,0.5 t:T@0,2.3 g:G@2,0.5 c:C@2,2.3", "a=t g#c"), "A=T, G≡C", null, ["RNA mein T ki jagah?", ["Uracil", "Adenine"], 0, "U."]],
  ["RNA single strand: messenger, ribosomal, transfer.", "आर एन ए तीन तरह के।", row("A U G C"), "mRNA, rRNA, tRNA"],
  ["Hormones khoon se sandesh le jate hain. Insulin sugar ghatata hai, glucagon badhata hai.", "इंसुलिन शुगर घटाता है।", apart("insulin glucagon", 2.8), "blood glucose"],
  ["Thyroxine mein iodine hai. Kami se goitre.", "थायरॉक्सिन में आयोडीन है।", apart("thyroxine I₂", 2.8), "iodised salt"]
]);

addTopic("bio-carbs", U, R, "Carbohydrates", ["Roti zyada chabane par meethi kyun lagti hai?", "Laar ka enzyme starch ko chhoti sugar mein todta hai."], ["glucose", "sugars"],
  [["Br₂ water glucose ko?", ["Gluconic acid", "Saccharic acid"], 0, "Sirf CHO.", "glucose", 2],
   ["α aur β glucose?", ["Anomers", "Metamers"], 0, "C1 par fark.", "glucose", 5],
   ["Sucrose ke units?", ["Glc + Glc", "Glc + Fru", "Glc + Gal"], 1, "C1–C2.", "sugars", 1],
   ["Cellulose ki unit?", ["α-glucose", "β-glucose"], 1, "β.", "sugars", 3]],
  [["Mono", "glucose, fructose, ribose"], ["Di", "sucrose (non-reducing), maltose, lactose"], ["Poly", "starch, cellulose, glycogen"], ["Glucose saboot", "HI, NH₂OH, Br₂ water, Ac₂O, HNO₃"], ["Ring", "glucose pyranose, fructose furanose"]],
  lab(["glu", "fru", "suc", "mal", "starch"], ["tollens", "br2", "hno3", "acid", "iodine", "zymase"]));
addTopic("bio-protein", U, R, "Proteins aur enzymes", ["Ubla anda wapas kachcha kyun nahi hota?", "Protein denature ho chuka hai."], ["protein"],
  [["Peptide bond?", ["–CO–O–", "–CO–NH–", "–O–"], 1, "Amide.", "protein", 1],
   ["Secondary structure ka bond?", ["Hydrogen", "Ionic", "Metallic"], 0, "H-bond.", "protein", 3],
   ["Optically inactive amino acid?", ["Alanine", "Glycine"], 1, "R = H.", "protein", 0],
   ["Enzyme kya ghatata hai?", ["ΔH", "Activation energy"], 1, "Catalyst.", "protein", 5]],
  [["Amino acid", "zwitter ion; essential vs non-essential"], ["Shape", "fibrous (keratin), globular (insulin)"], ["Levels", "1° sequence, 2° helix/sheet, 3° folding, 4° subunits"], ["Denaturation", "1° bachta"], ["Enzyme", "specific biocatalyst"]],
  lab(["gly", "alb"], ["acid", "naoh", "water", "boil", "hno2", "gly"]));
addTopic("bio-vitdna", U, R, "Vitamins, nucleic acids, hormones", ["Purane naavikon ke masoodon se khoon kyun aata tha?", "Vitamin C ki kami: scurvy."], ["vitamins", "dna"],
  [["Fat soluble?", ["Vitamin C", "Vitamin K", "B₁"], 1, "A, D, E, K.", "vitamins", 0],
   ["Scurvy kiski kami?", ["A", "C", "D"], 1, "Ascorbic acid.", "vitamins", 2],
   ["DNA mein nahi?", ["Uracil", "Thymine"], 0, "RNA mein.", "dna", 1],
   ["Sugar ghatane wala hormone?", ["Insulin", "Glucagon"], 0, "Insulin.", "dna", 3]],
  [["Vitamins", "ADEK fat; B, C water"], ["Kami", "A night blindness, C scurvy, D rickets, K clotting"], ["DNA", "deoxyribose, ATGC, double helix"], ["RNA", "ribose, AUGC, single"], ["Hormones", "steroid, peptide, amino acid derivative"]]);
}
