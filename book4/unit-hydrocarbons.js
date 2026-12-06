// Class 11, Unit 9: Hydrocarbons
{
const U = "Class 11, Unit 9", R = "read-hydrocarbons.html";
const lab = (compounds, reagents) => ({ chapter: "hydrocarbons", full: "ch-hydrocarbons.html", compounds, reagents });

addLesson("alkprep", "Alkane banane ke raaste", [
  ["Alkene par H₂ jodo, Ni, Pt ya Pd par: alkane.", "एल्कीन पर हाइड्रोजन जोड़ो: एल्केन।", row("CH₂ CH₂", "="), "CH₂=CH₂ + H₂ → CH₃CH₃"],
  ["Wurtz: do methyl bromide aur sodium, dry ether mein. Dono methyl jud jate hain.", "वुर्ट्ज़: दो मिथाइल ब्रोमाइड और सोडियम। दोनों मिथाइल जुड़ जाते हैं।", row("CH₃ CH₃"), "2CH₃Br + 2Na → C₂H₆ + 2NaBr"],
  ["Sodium ethanoate ko sodalime ke saath garam karo. CO₂ nikal jata hai, ek carbon kam.", "सोडियम एथेनोएट को सोडालाइम के साथ गर्म करो। एक कार्बन कम।", apart("CH₄ Na₂CO₃", 2.4), "CH₃COONa + NaOH → CH₄ + Na₂CO₃", null, ["Propane chahiye to kaunsa salt?", ["Sodium propanoate", "Sodium butanoate", "Sodium ethanoate"], 1, "Decarboxylation mein ek carbon ghatta hai."]],
  ["Kolbe electrolysis: anode par do alkyl radical banke jud jate hain.", "कोल्बे इलेक्ट्रोलिसिस: एनोड पर दो रेडिकल जुड़ते हैं।", apart("CH₃• CH₃•", 2.4), "2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ + H₂ + 2NaOH"]
]);
const newman = (off) => {
  const at = (deg, r) => `${(2 + r * Math.sin(deg * Math.PI / 180)).toFixed(2)},${(1.6 - r * Math.cos(deg * Math.PI / 180)).toFixed(2)}`;
  return mol(`c:C@2,1.6 a:H@${at(0, 1.3)} b:H@${at(120, 1.3)} d:H@${at(240, 1.3)} e:H@${at(off, 1.9)} f:H@${at(off + 120, 1.9)} g:H@${at(off + 240, 1.9)}`, "c-a c-b c-d c-e c-f c-g");
};
addLesson("conform", "Ethane ghoomta hai: staggered aur eclipsed", [
  ["Ethane ko C–C bond ke saamne se dekho (Newman projection). Aage ke teen H aur peeche ke teen H.", "एथेन को सी-सी बॉन्ड के सामने से देखो। आगे के तीन हाइड्रोजन और पीछे के तीन।", newman(60), "Newman: staggered"],
  ["Staggered mein H ek doosre se sabse door. Repulsion kam, sabse stable.", "स्टैगर्ड में हाइड्रोजन सबसे दूर। सबसे स्टेबल।", newman(60), "torsional strain: minimum"],
  ["Ab peeche wale carbon ko ghumao. H paas aate ja rahe hain.", "अब पीछे वाले कार्बन को घुमाओ।", newman(30), "skew"],
  ["Lagbhag ek ke peeche ek: eclipsed. Repulsion zyada.", "लगभग एक के पीछे एक: इक्लिप्स्ड।", newman(12), "eclipsed: maximum strain", null, ["Kaunsa zyada stable?", ["Eclipsed", "Staggered"], 1, "H door, repulsion kam."]],
  ["Fark sirf 12.5 kJ per mole hai, isliye yeh aasani se ghoomta rehta hai aur alag nahi kiye ja sakte.", "फ़र्क सिर्फ़ साढ़े बारह किलोजूल है, इसलिए ये आसानी से घूमता रहता है।", newman(60), "ΔE = 12.5 kJ/mol"]
]);
addLesson("radical", "Alkane + Cl₂: chain reaction", [
  ["Light Cl–Cl bond ko todti hai. Har Cl ek electron leta hai. Initiation.", "लाइट सी एल सी एल बॉन्ड तोड़ती है। इनिशिएशन।", row("Cl Cl"), "Cl₂ → 2Cl•  (hν)", [["a0-a1", "a0"], ["a0-a1", "a1"]]],
  ["Cl• methane se H chheen leta hai.", "क्लोरीन रेडिकल मीथेन से हाइड्रोजन छीनता है।", apart("Cl• CH₄", 2.4), "Cl• + CH₄ → HCl + CH₃•", [["p0", "p1"]]],
  ["CH₃• ab Cl₂ se Cl leta hai, aur naya Cl• banta hai. Propagation: chain chalti rehti hai.", "मिथाइल रेडिकल क्लोरीन लेता है, और नया रेडिकल बनता है। प्रोपेगेशन।", apart("CH₃• Cl₂", 2.4), "CH₃• + Cl₂ → CH₃Cl + Cl•"],
  ["Do radical aapas mein mil jayein to chain khatam. Termination.", "दो रेडिकल मिल जाएँ तो चेन ख़त्म।", apart("CH₃• CH₃•", 2.4), "CH₃• + CH₃• → C₂H₆", null, ["Methane chlorination mein ethane kyun milta hai?", ["Impurity", "Do CH₃• judte hain", "Cl₂ se"], 1, "Termination step."]],
  ["Zyada Cl₂ ho to CH₂Cl₂, CHCl₃ aur CCl₄ bhi bante hain.", "ज़्यादा क्लोरीन हो तो और प्रोडक्ट भी बनते हैं।", apart("CH₂Cl₂ CHCl₃ CCl₄", 1.8), "H hatne ki aasani 3° > 2° > 1°"]
]);

addLesson("alkeneprep", "Alkene banana: cis chahiye ya trans", [
  ["Alkyne ke triple bond se shuru karo.", "एल्काइन के ट्रिपल बॉन्ड से शुरू करो।", row("CH₃ C C CH₃", "-#-"), "but-2-yne"],
  ["Lindlar catalyst: dono H ek hi taraf se judte hain, cis alkene.", "लिंडलर कैटेलिस्ट: सिस एल्कीन।", mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 e:CH₃@4,0.4 f:H@4,2.6", "c=d c-a c-b d-e d-f"), "H₂ / Lindlar → cis"],
  ["Sodium aur liquid NH₃: H ulti taraf se, trans alkene.", "सोडियम और लिक्विड अमोनिया: ट्रांस एल्कीन।", mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 f:H@4,0.4 e:CH₃@4,2.6", "c=d c-a c-b d-e d-f"), "Na / liq. NH₃ → trans", null, ["Trans alkene ke liye reagent?", ["Lindlar", "Na/liq. NH₃", "H₂/Ni"], 1, "Ulti taraf se hydrogen."]],
  ["Alkyl halide + alcoholic KOH, ya alcohol + conc. H₂SO₄, ya vicinal dihalide + Zn se bhi alkene.", "एल्काइल हेलाइड, अल्कोहल या डाइहेलाइड से भी एल्कीन।", row("CH₂ CH₂", "="), "BrCH₂CH₂Br + Zn → CH₂=CH₂ + ZnBr₂"]
]);
const pr = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 x:Br•@3.8,2", "m-p p=q");
addLesson("markov", "Markovnikov aur peroxide effect", [
  ["Propene + HBr. H⁺ pehle judta hai, taaki 2° carbocation bane.", "प्रोपीन और एच बी आर। पहले एच प्लस जुड़ता है।", mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 x:H⁺@2.4,2.4", "m-p p=q"), "Markovnikov", [["p-q", "x"]]],
  ["Phir Br⁻ beech wale carbon par: 2-bromopropane.", "फिर ब्रोमीन बीच वाले कार्बन पर।", mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₃@2.4,1 x:Br@1.2,2.4", "m-p p-q p-x"), "2-bromopropane"],
  ["Ab peroxide milao. Raasta badal jata hai: pehle Br radical judta hai.", "अब परॉक्साइड मिलाओ। पहले ब्रोमीन रेडिकल जुड़ता है।", pr, "peroxide: radical mechanism", null, ["Br• kahan judega?", ["Beech wale C par", "Kinare CH₂ par"], 1, "Tab zyada stable 2° radical bachta hai."]],
  ["Br kinare par: 1-bromopropane. Anti-Markovnikov.", "ब्रोमीन किनारे पर: एंटी मार्कोनीकॉफ।", mol("m:CH₃@0,1 p:CH₂@1.2,1 q:CH₂@2.4,1 x:Br@3.8,1", "m-p p-q q-x"), "1-bromopropane (sirf HBr, HCl/HI nahi)"]
]);
const ene = row("CH₃ CH CH CH₃", "-=-");
addLesson("alkeneox", "Alkene ka oxidation: Baeyer aur ozonolysis", [
  ["But-2-ene lo.", "ब्यूट टू ईन लो।", ene, "CH₃CH=CHCH₃"],
  ["Thanda dilute KMnO₄: dono carbon par OH, aur purple rang gayab.", "ठंडा डाइल्यूट परमैंगनेट: दोनों कार्बन पर ओ-एच।", mol("a:CH₃@0,1 b:CH@1.2,1 c:CH@2.4,1 d:CH₃@3.6,1 e:OH@1.2,2.4 f:OH@2.4,2.4", "a-b b-c c-d b-e c-f"), "Baeyer test → diol"],
  ["Garam acidic KMnO₄ double bond ko poora kaat deta hai: do ethanoic acid.", "गर्म एसिडिक परमैंगनेट डबल बॉन्ड को काट देता है।", apart("CH₃COOH CH₃COOH", 2.6), "→ 2CH₃COOH"],
  ["Ozone, phir Zn aur paani: double bond katkar do aldehyde.", "ओज़ोन, फिर ज़िंक और पानी: दो एल्डिहाइड।", apart("CH₃CHO CH₃CHO", 2.6), "→ 2CH₃CHO", null, ["Ozonolysis se sirf HCHO aur CH₃CHO mile to alkene?", ["Ethene", "Propene", "But-2-ene"], 1, "Dono tukde jodo: CH₃CH=CH₂."]]
]);

addLesson("alkyneacid", "Alkyne ka acidic hydrogen", [
  ["Ethyne ke carbon sp hain: 50 percent s-character.", "एथाइन के कार्बन एस पी हैं।", row("H C C H", "-#-"), "sp carbon"],
  ["Carbon electron ko kas kar pakadta hai, to H⁺ nikal sakta hai.", "कार्बन इलेक्ट्रॉन को कसकर पकड़ता है, तो एच प्लस निकल सकता है।", row("H C C H", "-#-"), "acidic ≡C–H", [["a0-a1", "a1"]]],
  ["Sodium se sodium acetylide aur H₂.", "सोडियम से सोडियम एसीटिलाइड और हाइड्रोजन।", row("Na C C H", "-#-"), "HC≡CH + Na → HC≡CNa + ½H₂"],
  ["But-2-yne mein triple bond wale carbon par H hi nahi.", "ब्यूट टू आइन में ट्रिपल बॉन्ड वाले कार्बन पर हाइड्रोजन ही नहीं।", row("CH₃ C C CH₃", "-#-"), "but-2-yne", null, ["But-2-yne Na se H₂ dega?", ["Haan", "Nahi"], 1, "≡C–H nahi hai."]]
]);
addLesson("alkyneadd", "Alkyne mein do baar addition", [
  ["Ethyne mein do π bond hain, to do baar addition ho sakta hai.", "एथाइन में दो पाई बॉन्ड हैं।", row("CH CH", "#"), "HC≡CH"],
  ["HBr ek baar: vinyl bromide.", "एच बी आर एक बार: विनाइल ब्रोमाइड।", mol("a:CH₂@1,1.4 b:CH@2.4,1.4 x:Br@3.8,1.4", "a=b b-x"), "CH₂=CHBr"],
  ["Doosri baar bhi Br usi carbon par: gem-dibromide.", "दूसरी बार भी ब्रोमीन उसी कार्बन पर।", mol("a:CH₃@1,1.4 b:CH@2.4,1.4 x:Br@3.8,1.4 y:Br@2.4,2.8", "a-b b-x b-y"), "CH₃CHBr₂"],
  ["HgSO₄ aur dilute H₂SO₄ se paani: pehle enol, jo turant ethanal ban jata hai.", "पानी जोड़ने पर पहले ईनॉल, जो तुरंत एथेनल बन जाता है।", mol("a:CH₃@1,1.4 b:CHO@2.6,1.4", "a-b"), "enol ⇌ CH₃CHO", null, ["Propyne ka hydration product?", ["Propanal", "Propanone"], 1, "Markovnikov: OH beech wale carbon par."]],
  ["Red hot iron tube mein teen ethyne jud kar benzene banate hain.", "लाल गर्म लोहे की नली में तीन एथाइन से बेंज़ीन।", mol("r:ring@2,1.5"), "3C₂H₂ → C₆H₆  (873 K)"]
]);

addLesson("aromatic", "Benzene itna stable kyun", [
  ["Benzene ko pehle alternate double bond wala maana gaya.", "बेंज़ीन को पहले अल्टरनेट डबल बॉन्ड वाला माना गया।", mol("a:CH@2,0.2 b:CH@3.3,0.9 c:CH@3.3,2.3 d:CH@2,3 e:CH@0.7,2.3 f:CH@0.7,0.9", "a=b b-c c=d d-e e=f f-a"), "Kekulé A"],
  ["Electron khisak kar doosri jagah bhi ho sakte hain.", "इलेक्ट्रॉन खिसककर दूसरी जगह भी हो सकते हैं।", mol("a:CH@2,0.2 b:CH@3.3,0.9 c:CH@3.3,2.3 d:CH@2,3 e:CH@0.7,2.3 f:CH@0.7,0.9", "a-b b=c c-d d=e e-f f=a"), "Kekulé B"],
  ["Sach yeh hai ki chhe electron poori ring mein ghoomte hain. Saare bond barabar, 139 pm.", "सच ये है कि छह इलेक्ट्रॉन पूरी रिंग में घूमते हैं।", mol("r:ring@2,1.6"), "resonance hybrid, 139 pm"],
  ["Aromatic ke liye: planar ring, poori delocalisation, aur 4n+2 π electron.", "एरोमैटिक के लिए: प्लेनर रिंग और चार एन प्लस दो पाई इलेक्ट्रॉन।", mol("r:ring@2,1.6"), "Hückel: 4n+2", null, ["Cyclobutadiene (4 π) aromatic hai?", ["Haan", "Nahi"], 1, "4n+2 mein 4 nahi aata."]]
]);
addLesson("eas", "Benzene substitution karta hai, addition nahi", [
  ["Nitrating mixture se NO₂⁺ banta hai.", "नाइट्रेटिंग मिक्सचर से नाइट्रोनियम आयन बनता है।", mol("r:ring@1,1.5 h:H@2.4,1.5 e:NO₂⁺@3.9,0.4", "r-h"), "HNO₃ + H₂SO₄ → NO₂⁺"],
  ["Ring ke π electron electrophile ko pakadte hain.", "रिंग के इलेक्ट्रॉन इलेक्ट्रोफ़ाइल को पकड़ते हैं।", mol("r:ring@1,1.5 h:H@2.4,1.5 e:NO₂⁺@3.9,0.4", "r-h"), "step: attack", [["r", "e"]]],
  ["Arenium ion: thodi der aromaticity gayi.", "एरीनियम आयन: थोड़ी देर एरोमैटिसिटी गई।", mol("r:ring@1,1.5 h:H@2.4,2.4 e:NO₂@2.4,0.5 p:+@3.9,1.5", "r-h r-e"), "sigma complex"],
  ["H⁺ nikalta hai aur aromaticity wapas. Isliye substitution.", "एच प्लस निकलता है और एरोमैटिसिटी वापस।", mol("r:ring@1,1.5 e:NO₂@2.4,1.5 h:H⁺@3.9,2.4", "r-e"), "nitrobenzene"],
  ["Isi raaste se halogenation, sulphonation aur Friedel-Crafts.", "इसी रास्ते से बाकी रिएक्शन।", arom("E"), "Cl⁺ | SO₃ | R⁺ | RCO⁺"]
]);
addLesson("directive", "Doosra group kahan lagega", [
  ["Ring par pehle se OH ho. Uska lone pair ring ko electron deta hai.", "रिंग पर पहले से ओ-एच हो। वो रिंग को इलेक्ट्रॉन देता है।", arom("OH"), "+R", [["g1", "r-g1"]]],
  ["Ortho aur para jagah electron se bhari. Naya group wahin.", "ऑर्थो और पैरा जगह भरी। नया ग्रुप वहीं।", arom("OH", "E", "E"), "o/p directing, activating"],
  ["NO₂ electron kheenchta hai, khaaskar ortho aur para se.", "एन ओ टू इलेक्ट्रॉन खींचता है।", arom("NO₂"), "−R, −I"],
  ["Isliye naya group meta par jata hai, aur reaction dheemi.", "इसलिए नया ग्रुप मेटा पर जाता है।", mol("r:ring@1.8,1.5 g1:NO₂@3.3,1.5 m:E@0.7,0.3", "r-g1 r-m"), "meta directing, deactivating"],
  ["Halogen ajeeb hai: deactivating, phir bhi ortho/para.", "हैलोजन अजीब है।", arom("Cl", "E", "E"), "−I > +R", null, ["–CHO kis tarah direct karta hai?", ["Ortho/para", "Meta"], 1, "Electron kheenchne wala group."]]
]);

addTopic("hc-alkanes", U, R, "Alkanes", ["LPG ka gas itna aaram se rakha kaise rehta hai, par aag se turant jalta hai?", "Alkane ke σ bond mazboot aur non-polar hain; sirf radical ya aag jaisi condition unhe todti hai."], ["alkprep", "conform", "radical"],
  [["Wurtz se ethane ke liye?", ["CH₃Br", "C₂H₅Br", "CH₄"], 0, "Do methyl judte hain.", "alkprep", 1],
   ["Sabse stable conformation?", ["Eclipsed", "Staggered", "Skew"], 1, "Torsional strain kam.", "conform", 1],
   ["Radical chlorination ka pehla step?", ["Propagation", "Initiation", "Termination"], 1, "Cl₂ ka homolysis.", "radical", 0],
   ["Sabse zyada boiling point?", ["Pentane", "2,2-Dimethylpropane", "2-Methylbutane"], 0, "Branching kam, contact zyada.", "alkprep", 0]],
  [["General", "CₙH₂ₙ₊₂, sp³"], ["Banana", "hydrogenation, Wurtz, decarboxylation, Kolbe"], ["Halogenation", "free radical; F > Cl > Br > I"], ["Conformation", "staggered stable, ΔE 12.5 kJ/mol"], ["Aur", "combustion, isomerisation, aromatisation, pyrolysis"]],
  lab(["ch4", "c2h6", "isob"], ["cl2uv", "br2uv", "br2", "kmno4", "o2"]));
addTopic("hc-alkenes", U, R, "Alkenes", ["Kela pakane wali gas kaunsi hai, aur uska double bond kya-kya kar sakta hai?", "Ethene. π bond electrophile ko pakadta hai."], ["alkeneprep", "markov", "alkeneox"],
  [["Propene + HBr + peroxide?", ["1-Bromopropane", "2-Bromopropane"], 0, "Radical raasta.", "markov", 3],
   ["Cis alkene ka reagent?", ["Na/NH₃", "Lindlar", "LiAlH₄"], 1, "Syn addition.", "alkeneprep", 1],
   ["Br₂/CCl₄ ka rang udna kya batata hai?", ["Unsaturation", "Acidity", "Aromaticity"], 0, "Addition.", "alkeneox", 0],
   ["Ozonolysis se 2 mol CH₃CHO?", ["But-1-ene", "But-2-ene", "Propene"], 1, "Symmetrical.", "alkeneox", 3]],
  [["General", "CₙH₂ₙ"], ["Banana", "alkyne, R–X (alc. KOH), vic-dihalide (Zn), alcohol (H⁺)"], ["Markovnikov", "HX; peroxide se HBr ulta"], ["Oxidation", "Baeyer → diol; hot KMnO₄ → acid/ketone; O₃ → carbonyl"], ["Polymer", "polythene, polypropene"]],
  lab(["c2h4", "prop", "but2"], ["br2", "hbr", "perox", "h2", "water", "baeyer", "o3"]));
addTopic("hc-alkynes", U, R, "Alkynes", ["Welding wali neeli aag kis gas se banti hai?", "Ethyne (acetylene), oxygen ke saath."], ["alkyneacid", "alkyneadd"],
  [["Kaunsa Na se react karega?", ["But-2-yne", "But-1-yne", "Butene"], 1, "Terminal alkyne.", "alkyneacid", 3],
   ["Ethyne + 2HBr?", ["1,2-Dibromoethane", "1,1-Dibromoethane"], 1, "Gem.", "alkyneadd", 2],
   ["Ethyne hydration?", ["Ethanol", "Ethanal", "Ethanoic acid"], 1, "Enol → aldehyde.", "alkyneadd", 3],
   ["Ethyne se benzene?", ["Red hot Fe tube", "Ni/H₂", "O₃"], 0, "Cyclic polymerisation.", "alkyneadd", 4]],
  [["General", "CₙH₂ₙ₋₂, sp, linear"], ["Banana", "CaC₂ + H₂O; vic-dihalide"], ["Acidity", "HC≡CH > CH₂=CH₂ > CH₃CH₃"], ["Addition", "do baar, Markovnikov"], ["Hydration", "HgSO₄, 333 K"]],
  lab(["c2h2", "propy"], ["br2", "hbr", "hg", "na", "nanh2", "agno3", "poly"]));
addTopic("hc-benzene", U, R, "Benzene aur aromaticity", ["Teen double bond wala benzene bromine water ka rang kyun nahi udata?", "Electron delocalised hain; addition se woh stability chali jati."], ["aromatic", "eas", "directive"],
  [["Aromatic?", ["Cyclobutadiene", "Benzene", "Cyclohexane"], 1, "6 π, planar.", "aromatic", 3],
   ["Nitration ka electrophile?", ["NO₂⁺", "NO₃⁻", "HNO₃"], 0, "Nitronium.", "eas", 0],
   ["Meta director?", ["–OH", "–CH₃", "–NO₂"], 2, "Electron kheenchta hai.", "directive", 3],
   ["Cl ring par: effect?", ["Activating, meta", "Deactivating, o/p"], 1, "−I deactivate, +R direct.", "directive", 4]],
  [["Structure", "6 π delocalised, 139 pm"], ["Hückel", "planar, (4n+2) π"], ["Banana", "ethyne; sodium benzoate + sodalime; phenol + Zn"], ["EAS", "NO₂⁺, Cl⁺, SO₃, R⁺, RCO⁺"], ["Addition", "H₂/Ni → cyclohexane; Cl₂/UV → BHC"], ["Dhyan", "polynuclear hydrocarbons carcinogenic"]],
  lab(["c6h6"], ["clfe", "cl2uv", "hno3", "h2so4", "mecl", "accl", "br2", "o2"]));
}
