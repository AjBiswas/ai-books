// Class 11, Unit 8: Organic Chemistry: Basic Principles and Techniques
{
const U = "Class 11, Unit 8", R = "read-basics.html";
const ch4 = mol("c:C@2,1.5 a:H@2,0.2 b:H@0.7,1.8 d:H@2.9,2.6 e:H@3.3,1", "c-a c-b c-d c-e");
const ethene = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:H@0.5,0.6 b:H@0.5,2.4 e:H@3.9,0.6 f:H@3.9,2.4", "c=d c-a c-b d-e d-f");
const ethyne = row("H C C H", "-#-", 1.5);

addLesson("hybrid", "sp³, sp², sp: shape kaise banti hai", [
  ["Carbon char bond banata hai. Methane mein char H char konon mein jate hain: tetrahedral shape, 109.5 degree.", "कार्बन चार बॉन्ड बनाता है। मीथेन में चार हाइड्रोजन चार कोनों में जाते हैं: टेट्राहेड्रल आकार।", ch4, "sp³, tetrahedral, 109.5°"],
  ["Ethene mein har carbon sirf teen atom se juda hai. Teeno ek plane mein, 120 degree.", "एथीन में हर कार्बन सिर्फ़ तीन एटम से जुड़ा है। तीनों एक प्लेन में।", ethene, "sp², planar, 120°"],
  ["Ethyne mein har carbon do atom se juda hai. Seedhi line, 180 degree.", "एथाइन में हर कार्बन दो एटम से जुड़ा है। सीधी लाइन।", ethyne, "sp, linear, 180°"],
  ["Sawaal: in mein se kiska C–H hydrogen sabse aasani se H⁺ banega?", "सवाल: किसका हाइड्रोजन सबसे आसानी से निकलेगा?", ethyne, "s-character: 25%, 33%, 50%", null, ["Sabse acidic H kiska?", ["Methane", "Ethene", "Ethyne"], 2, "sp carbon mein 50% s-character, woh sabse electronegative."]],
  ["Zyada s-character matlab electron nucleus ke paas: bond chhota, mazboot, aur carbon zyada electronegative.", "ज़्यादा एस कैरेक्टर मतलब इलेक्ट्रॉन न्यूक्लियस के पास: बॉन्ड छोटा और मज़बूत।", ethyne, "sp > sp² > sp³ (electronegativity)"]
]);
addLesson("draw", "Ek molecule, teen tarah likhna", [
  ["Complete formula mein har bond dikhta hai. Yeh ethanol hai.", "कम्प्लीट फ़ॉर्मूला में हर बॉन्ड दिखता है। ये एथेनॉल है।", mol("c:C@1,1.5 d:C@2.3,1.5 o:O@3.6,1.5 h:H@4.7,1.5 a:H@0,1.5 b:H@1,0.2 e:H@1,2.8 f:H@2.3,0.2 g:H@2.3,2.8", "c-d d-o o-h c-a c-b c-e d-f d-g"), "complete structure"],
  ["Condensed formula mein H ko carbon ke saath chipka dete hain.", "कन्डेन्स्ड फ़ॉर्मूला में हाइड्रोजन को कार्बन के साथ लिखते हैं।", row("CH₃ CH₂ OH"), "CH₃CH₂OH"],
  ["Bond-line mein C aur uske H likhte hi nahi. Har kona aur sira ek carbon hai.", "बॉन्ड लाइन में कार्बन और उसके हाइड्रोजन लिखते ही नहीं। हर कोना एक कार्बन है।", mol("a:•@1,2 b:•@2.2,1.2 o:OH@3.4,2", "a-b b-o"), "zig-zag line + OH"]
]);

const mp = mol("a:CH₃@0,1.2 b:CH@1.2,1.2 c:CH₂@2.4,1.2 d:CH₂@3.6,1.2 e:CH₃@4.8,1.2 m:CH₃@1.2,2.6", "a-b b-c c-d d-e b-m");
addLesson("iupac", "IUPAC naam, chaar kadam mein", [
  ["Pehla kadam: sabse lambi carbon chain dhoondo. Yahan paanch carbon: pentane.", "पहला कदम: सबसे लंबी कार्बन चेन ढूँढो। यहाँ पाँच कार्बन: पेन्टेन।", mp, "chain = 5 C → pentane"],
  ["Doosra kadam: us sire se number do jahan se branch ko chhota number mile.", "दूसरा कदम: उस सिरे से नंबर दो जहाँ से ब्रांच को छोटा नंबर मिले।", mp, "left se: branch C-2 | right se: C-4", null, ["Naam kya hoga?", ["4-Methylpentane", "2-Methylpentane", "Isohexane"], 1, "Lowest locant: 2."]],
  ["Teesra: branch ka naam aur number aage lagao.", "तीसरा: ब्रांच का नाम और नंबर आगे लगाओ।", mp, "2-methylpentane"],
  ["Chautha: functional group ho to wahi suffix banta hai, aur numbering use chhota number deti hai.", "चौथा: फ़ंक्शनल ग्रुप हो तो वही सफ़िक्स बनता है।", mol("a:CH₃@0,1.2 b:CO@1.2,1.2 c:CH₂@2.4,1.2 d:CH₂@3.6,1.2 e:CH₂@4.8,1.2 f:OH@6,1.2", "a-b b-c c-d d-e e-f"), "HOCH₂CH₂CH₂COCH₃ = 5-hydroxypentan-2-one"],
  ["Priority yaad rakho: acid sabse upar, phir ester, amide, nitrile, aldehyde, ketone, alcohol, amine.", "प्रायोरिटी याद रखो: एसिड सबसे ऊपर।", apart("COOH CHO CO OH NH₂"), "–COOH > –COOR > –CONH₂ > –CN > –CHO > C=O > –OH > –NH₂"]
]);

const cis = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 e:CH₃@4,0.4 f:H@4,2.6", "c=d c-a c-b d-e d-f");
const trans = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 f:H@4,0.4 e:CH₃@4,2.6", "c=d c-a c-b d-e d-f");
addLesson("structiso", "Structural isomerism ke chaar roop", [
  ["Butan-1-ol, formula C₄H₁₀O.", "ब्यूटेन वन ऑल।", row("CH₃ CH₂ CH₂ CH₂ OH"), "butan-1-ol"],
  ["OH ki jagah badlo: position isomer.", "ओ-एच की जगह बदलो: पोज़ीशन आइसोमर।", mol("a0:CH₃@0,1.4 a1:CH₂@1.2,1.4 a2:CH@2.4,1.4 a3:CH₃@3.6,1.4 a4:OH@2.4,2.7", "a0-a1 a1-a2 a2-a3 a2-a4"), "butan-2-ol (position)"],
  ["Carbon chain ki shaakha badlo: chain isomer.", "कार्बन चेन की शाखा बदलो: चेन आइसोमर।", mol("a0:CH₃@0,1.4 a2:CH@1.2,1.4 a1:CH₃@1.2,2.7 a3:CH₂@2.4,1.4 a4:OH@3.6,1.4", "a0-a2 a2-a1 a2-a3 a3-a4"), "2-methylpropan-1-ol (chain)"],
  ["Oxygen ko chain ke beech daalo: ether. Alag functional group, to functional isomer.", "ऑक्सीजन को चेन के बीच डालो: ईथर।", row("CH₃ CH₂ O CH₂ CH₃"), "ethoxyethane (functional)"],
  ["Oxygen ke dono taraf alkyl badlo: methoxypropane. Yeh metamerism hai.", "ऑक्सीजन के दोनों तरफ़ एल्काइल बदलो: मेटामेरिज़्म।", row("CH₃ O CH₂ CH₂ CH₃"), "metamers"]
]);
addLesson("stereo", "Cis, trans aur chirality", [
  ["But-2-ene. Double bond ghoom nahi sakta. Dono CH₃ ek taraf: cis.", "ब्यूट टू ईन। डबल बॉन्ड घूम नहीं सकता। दोनों मिथाइल एक तरफ़: सिस।", cis, "cis-but-2-ene, μ = 0.33 D"],
  ["Ulti taraf: trans. Dipole aapas mein cancel, μ lagbhag zero.", "उल्टी तरफ़: ट्रांस। डाइपोल आपस में कैंसल।", trans, "trans-but-2-ene, μ ≈ 0"],
  ["Ab ek carbon par chaar alag group lagao. Yeh chiral carbon hai.", "अब एक कार्बन पर चार अलग ग्रुप लगाओ। ये काइरल कार्बन है।", mol("c:C@2,1.5 a:CH₃@2,0.2 b:C₂H₅@0.6,1.8 d:OH@3.4,1.2 e:H@2.6,2.8", "c-a c-b c-d c-e"), "chiral: butan-2-ol"],
  ["Iski mirror image upar rakhne par mel nahi khati, jaise aapke do haath. Dono enantiomer hain.", "इसकी मिरर इमेज ऊपर रखने पर मेल नहीं खाती। दोनों एनैन्शियोमर हैं।", mol("c:C@2,1.5 a:CH₃@2,0.2 b:C₂H₅@3.4,1.8 d:OH@0.6,1.2 e:H@1.4,2.8", "c-a c-b c-d c-e"), "mirror image"]
]);

addLesson("fission", "Bond do tarah se tootta hai", [
  ["Bond mein do electron hain.", "बॉन्ड में दो इलेक्ट्रॉन हैं।", row("CH₃ Br"), "CH₃–Br"],
  ["Heterolysis: dono electron Br le jata hai.", "हेटेरोलिसिस: दोनों इलेक्ट्रॉन ब्रोमीन ले जाता है।", row("CH₃ Br"), "heterolysis", [["a0-a1", "a1"]]],
  ["Carbocation aur bromide ion bane.", "कार्बोकैटायन और ब्रोमाइड आयन बने।", apart("CH₃⁺ Br⁻", 2.4), "CH₃⁺ + Br⁻"],
  ["Homolysis mein har atom ek electron leta hai: free radical.", "होमोलिसिस में हर एटम एक इलेक्ट्रॉन लेता है: फ्री रेडिकल।", apart("CH₃• Br•", 2.4), "CH₃• + Br•", null, ["Aadha (fishhook) teer kya dikhata hai?", ["Ek electron", "Do electron", "Proton"], 0, "Single electron movement."]]
]);
addLesson("nuel", "Nucleophile aur electrophile", [
  ["Nucleophile ke paas dene ke liye electron pair hai: OH⁻, CN⁻, NH₃, H₂O.", "न्यूक्लियोफ़ाइल के पास देने के लिए इलेक्ट्रॉन पेयर है।", apart("OH⁻ CN⁻ NH₃ H₂O"), "nucleophile = electron pair deta hai"],
  ["Electrophile electron ka bhookha hai: carbocation, NO₂⁺, BF₃, AlCl₃.", "इलेक्ट्रोफ़ाइल इलेक्ट्रॉन का भूखा है।", apart("CH₃⁺ NO₂⁺ BF₃ AlCl₃"), "electrophile = electron pair leta hai"],
  ["Teer hamesha electron wale se electron ke bhookhe ki taraf jata hai.", "तीर हमेशा इलेक्ट्रॉन वाले से भूखे की तरफ़ जाता है।", apart("OH⁻ CH₃⁺", 2.6), "Nu → E⁺", [["p0", "p1"]]],
  ["Ab BF₃ socho: boron ke paas sirf chhe electron.", "अब बी एफ़ थ्री सोचो।", apart("BF₃", 2), "BF₃", null, ["BF₃ kya hai?", ["Nucleophile", "Electrophile"], 1, "Incomplete octet, electron leta hai."]]
]);

addLesson("effects", "Inductive, resonance, hyperconjugation", [
  ["Cl electron kheenchta hai. Yeh khinchav σ bonds se aage jata hai: −I effect.", "क्लोरीन इलेक्ट्रॉन खींचता है। ये खिंचाव सिग्मा बॉन्ड से आगे जाता है।", row("CH₃ CH₂ CH₂ Cl"), "−I effect", [["a2", "a3"]]],
  ["Door jaate hi asar tezi se ghatta hai: δ+, phir δδ+, phir lagbhag zero.", "दूर जाते ही असर घटता है।", row("CH₃δδδ+ CH₂δδ+ CH₂δ+ Clδ−", "", 1.4, "a", 0, 1.5), "teen bond ke baad ≈ 0"],
  ["Resonance mein π electron ya lone pair ek se zyada jagah phail jate hain. Carboxylate ke dono O barabar.", "रेज़ोनेंस में इलेक्ट्रॉन एक से ज़्यादा जगह फैलते हैं।", mol("r:CH₃@0,1.4 c:C@1.4,1.4 a:O@2.6,0.3 b:O⁻@2.6,2.5", "r-c c=a c-b"), "resonance", [["b", "c-b"], ["c-a", "a"]]],
  ["Hyperconjugation: paas ke C–H bond ke electron khali p-orbital mein jhukte hain.", "हाइपरकॉन्जुगेशन: पास के सी-एच बॉन्ड के इलेक्ट्रॉन खाली ऑर्बिटल में झुकते हैं।", mol("h:H@0,0.2 a:CH₂@0.8,1.5 b:CH₂⁺@2.4,1.5", "h-a a-b"), "no-bond resonance", [["h-a", "b"]]],
  ["Jitne zyada α C–H, utni stability.", "जितने ज़्यादा अल्फ़ा सी-एच, उतनी स्टेबिलिटी।", apart("(CH₃)₃C⁺ (CH₃)₂CH⁺ C₂H₅⁺ CH₃⁺", 2), "9 > 6 > 3 > 0", null, ["Sabse stable carbocation?", ["Methyl", "Ethyl", "tert-Butyl"], 2, "9 hyperconjugative C–H aur teen +I group."]]
]);
addLesson("rxntypes", "Reaction ke chaar type", [
  ["Substitution: ek group gaya, doosra aaya.", "सब्स्टीट्यूशन: एक ग्रुप गया, दूसरा आया।", row("C₂H₅ OH"), "C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻"],
  ["Addition: do molecule ek ban gaye.", "एडिशन: दो मॉलिक्यूल एक बन गए।", row("Br CH₂ CH₂ Br"), "CH₂=CH₂ + Br₂ → BrCH₂CH₂Br"],
  ["Elimination: chhota molecule nikla, double bond bana.", "एलिमिनेशन: छोटा मॉलिक्यूल निकला, डबल बॉन्ड बना।", row("CH₂ CH₂", "="), "C₂H₅Br → CH₂=CH₂ + HBr"],
  ["Rearrangement: atom apni jagah badalte hain, taaki zyada stable carbocation bane.", "रीअरेंजमेंट: एटम अपनी जगह बदलते हैं।", apart("1°C⁺ 2°C⁺", 2.6), "1° → 2° (H shift)", [["p0", "p1"]]]
]);

addLesson("purify", "Kaunsa method kab", [
  ["Camphor jaisa solid garam karne par seedha bhaap banta hai: sublimation.", "कपूर गर्म करने पर सीधा भाप बनता है: सब्लिमेशन।", apart("solid → vapour", 2), "sublimation"],
  ["Crystallisation: garam solvent mein ghulao, thanda karo, shuddh crystal nikle, gandagi solution mein rahi.", "क्रिस्टलाइज़ेशन: गर्म में घोलो, ठंडा करो।", apart("crystals impurity", 2.4), "solubility ka fark"],
  ["Distillation: boiling point door ho to simple, paas-paas ho to fractional.", "डिस्टिलेशन: उबाल बिंदु दूर हों तो सिंपल, पास हों तो फ्रैक्शनल।", apart("CHCl₃ aniline", 2.4), "334 K vs 457 K: simple"],
  ["Aniline steam ke saath udta hai aur paani mein nahi ghulta.", "एनिलीन भाप के साथ उड़ता है।", apart("aniline steam", 2.4), "steam distillation", null, ["Zyada garmi se tootne wale liquid ke liye?", ["Simple", "Reduced pressure", "Sublimation"], 1, "Pressure ghatao to kam temperature par ubalega."]],
  ["Chromatography mein components alag speed se chalte hain. Rf = substance ki doori bata solvent ki doori.", "क्रोमैटोग्राफी में हिस्से अलग स्पीड से चलते हैं।", apart("spot1 spot2 solvent", 2), "Rf = x / y"]
]);
addLesson("lassaigne", "Lassaigne test: kaunsa element chhupa hai", [
  ["Compound ko sodium ke saath fuse karte hain, taaki element ion ban jayein.", "कंपाउंड को सोडियम के साथ फ्यूज़ करते हैं।", apart("NaCN Na₂S NaX", 1.8), "sodium fusion extract"],
  ["Nitrogen: FeSO₄ aur acid ke baad Prussian blue rang.", "नाइट्रोजन: प्रशियन ब्लू रंग।", apart("CN⁻ Fe²⁺ blue", 1.8), "Fe₄[Fe(CN)₆]₃"],
  ["Sulphur: lead acetate se kaala PbS.", "सल्फ़र: काला लेड सल्फ़ाइड।", apart("S²⁻ Pb²⁺ PbS", 1.8), "kaala precipitate"],
  ["Halogen: pehle HNO₃, phir AgNO₃. Cl safed, Br halka peela, I peela.", "हैलोजन: पहले नाइट्रिक एसिड, फिर सिल्वर नाइट्रेट।", apart("AgCl AgBr AgI", 1.8), "safed | halka peela | peela", null, ["HNO₃ pehle kyun?", ["Rang ke liye", "CN⁻ aur S²⁻ hatane ke liye", "Garmi ke liye"], 1, "Yeh ions AgNO₃ test bigaad dete hain."]],
  ["N aur S dono ho to blood red rang, Prussian blue nahi.", "नाइट्रोजन और सल्फ़र दोनों हों तो खून जैसा लाल रंग।", apart("SCN⁻ Fe³⁺ red", 1.8), "[Fe(SCN)]²⁺"]
]);
addLesson("quant", "Kitna percent: combustion se Carius tak", [
  ["Compound ko jalao. Paani CaCl₂ pakadta hai, CO₂ KOH.", "कंपाउंड को जलाओ। पानी और कार्बन डाइऑक्साइड को अलग पकड़ो।", apart("CO₂ H₂O", 2.4), "%C = 12·m(CO₂)·100 / (44·m)"],
  ["Nitrogen ke liye Dumas: N₂ gas ka volume naapte hain.", "नाइट्रोजन के लिए ड्यूमा विधि: गैस का आयतन।", apart("N₂", 2), "%N = 28·V·100 / (22400·m)"],
  ["Kjeldahl: N ko NH₃ banakar acid mein sokhte hain. Nitro, azo, pyridine par kaam nahi karta.", "जेल्डाल: नाइट्रोजन को अमोनिया बनाकर एसिड में सोखते हैं।", apart("NH₃ H₂SO₄", 2.4), "%N = 1.4·M·2(V − V₁/2) / m", null, ["Kjeldahl kis par fail?", ["Aniline", "Nitrobenzene", "Urea"], 1, "Nitro group ka N ammonium sulphate nahi banta."]],
  ["Halogen: Carius tube mein AgX banao aur tolo.", "हैलोजन: कैरियस ट्यूब में सिल्वर हेलाइड बनाकर तोलो।", apart("AgX BaSO₄", 2.4), "%X = at.mass·m(AgX)·100 / (M(AgX)·m)"]
]);

addTopic("b-structure", U, R, "Carbon, shape aur structure likhna",
  ["Carbon se hi lakhon compound kyun bante hain?", "Catenation (carbon carbon se judta hai) aur char bond."], ["hybrid", "draw"],
  [["CH₂=C=CH₂ ke beech wale carbon ka hybridisation?", ["sp", "sp²", "sp³"], 0, "Do double bond, do hi partner.", "hybrid", 2],
   ["Sabse chhota C–H bond?", ["Ethane", "Ethene", "Ethyne"], 2, "Zyada s-character.", "hybrid", 4],
   ["Bond-line mein har kona kya hai?", ["H", "Carbon", "Oxygen"], 1, "Likha nahi, par carbon hai.", "draw", 2],
   ["Methane ka bond angle?", ["90°", "109.5°", "120°"], 1, "Tetrahedral.", "hybrid", 0]],
  [["sp³", "tetrahedral, 109.5°"], ["sp²", "planar, 120°"], ["sp", "linear, 180°"], ["Electronegativity", "sp > sp² > sp³"], ["Likhne ke tareeke", "complete, condensed, bond-line"], ["Classification", "acyclic, alicyclic, aromatic, heterocyclic; homologous series mein –CH₂ ka fark"]]);
addTopic("b-naming", U, R, "IUPAC nomenclature", ["Duniya mein crore compounds hain. Har ek ka alag naam kaise banta hai?", "IUPAC ke rules se: naam padh kar structure ban jata hai."], ["iupac"],
  [["CH₃CH(CH₃)CH₂CH₃?", ["2-Methylbutane", "3-Methylbutane", "Pentane"], 0, "Chhota number.", "iupac", 1],
   ["CH₃CH(OH)CH₂CHO ka naam?", ["3-Hydroxybutanal", "2-Hydroxybutanal", "4-Oxobutan-2-ol"], 0, "CHO ki priority zyada, woh C-1.", "iupac", 4],
   ["Sabse zyada priority?", ["–OH", "–CHO", "–COOH"], 2, "Acid sabse upar.", "iupac", 4],
   ["Parent chain kaise chunte hain?", ["Sabse lambi", "Sabse chhoti", "Seedhi dikhne wali"], 0, "Lambi chain, functional group ke saath.", "iupac", 0]],
  [["Chain", "meth, eth, prop, but, pent, hex, hept, oct, non, dec"], ["Number", "lowest locant"], ["Order", "alphabetical; di/tri nahi gine"], ["Priority", "COOH > SO₃H > COOR > COCl > CONH₂ > CN > CHO > C=O > OH > NH₂"], ["Hamesha prefix", "halo, nitro, alkoxy, alkyl"]]);
addTopic("b-isomer", U, R, "Isomerism", ["Ek hi formula C₂H₆O: ek peene wali sharab, doosra gas. Kaise?", "Ethanol aur methoxymethane: atoms ke judne ka kram alag."], ["structiso", "stereo"],
  [["Propanal aur propanone?", ["Chain", "Functional group", "Position"], 1, "Aldehyde vs ketone.", "structiso", 3],
   ["Kaunsa cis-trans dikhayega?", ["Propene", "But-1-ene", "But-2-ene"], 2, "Dono carbon par alag-alag group.", "stereo", 0],
   ["Chiral compound?", ["Propan-2-ol", "Butan-2-ol", "Ethanol"], 1, "Char alag group.", "stereo", 2],
   ["Methoxypropane aur ethoxyethane?", ["Metamers", "Chain isomers", "Enantiomers"], 0, "O ke dono taraf alkyl alag.", "structiso", 4]],
  [["Structural", "chain, position, functional, metamerism"], ["Geometrical", "C=C ya ring; dono carbon par do alag group"], ["Optical", "chiral carbon; enantiomers; racemic mixture"]]);
addTopic("b-intermediates", U, R, "Bond tootna, intermediates, reagents", ["Reaction mein asal mein hota kya hai?", "Purane bond tootte hain, beech mein intermediate banta hai, naye bond bante hain."], ["fission", "nuel"],
  [["Light se Cl₂ ka tootna?", ["Homolysis", "Heterolysis"], 0, "Radical bante hain.", "fission", 3],
   ["Carbocation ka hybridisation?", ["sp³", "sp²", "sp"], 1, "Trigonal planar.", "fission", 2],
   ["Electrophile?", ["NH₃", "CN⁻", "AlCl₃"], 2, "Electron pair leta hai.", "nuel", 1],
   ["Nucleophile?", ["H₂O", "NO₂⁺", "BF₃"], 0, "Lone pair deta hai.", "nuel", 0]],
  [["Heterolysis", "carbocation (sp²) / carbanion"], ["Homolysis", "free radical"], ["Stability", "3° > 2° > 1° (C⁺ aur radical)"], ["Nucleophile", "electron pair deta"], ["Electrophile", "electron pair leta"]]);
addTopic("b-effects", U, R, "Electronic effects aur reaction types", ["Trichloroacetic acid, acetic acid se itna zyada strong kyun?", "Teen Cl electron kheench kar anion ko stable karte hain."], ["effects", "rxntypes"],
  [["−I group?", ["–CH₃", "–NO₂", "–C₂H₅"], 1, "Electron kheenchta hai.", "effects", 0],
   ["Temporary effect?", ["Inductive", "Resonance", "Electromeric"], 2, "Reagent aane par hi.", "effects", 2],
   ["Alkene + Br₂ kis type ka?", ["Substitution", "Addition", "Elimination"], 1, "Do molecule ek.", "rxntypes", 1],
   ["(CH₃)₃C⁺ ke hyperconjugative H?", ["3", "6", "9"], 2, "Teen CH₃.", "effects", 4]],
  [["Inductive", "σ se, permanent, doori se ghatta"], ["Resonance", "+R: OH, OR, NH₂, X; −R: NO₂, CHO, COOH, CN"], ["Hyperconjugation", "α C–H"], ["Electromeric", "temporary, π electron pair"], ["Types", "substitution, addition, elimination, rearrangement"]]);
addTopic("b-purify", U, R, "Purification ke methods", ["Chai se caffeine aur phoolon se rang alag kaise karte hain?", "Extraction aur chromatography se."], ["purify"],
  [["Chloroform aur aniline?", ["Distillation", "Sublimation", "Crystallisation"], 0, "B.p. mein bada fark.", "purify", 2],
   ["Spent lye se glycerol?", ["Steam", "Reduced pressure", "Simple"], 1, "Oonchi b.p., toot jata.", "purify", 3],
   ["Rf ki unit?", ["cm", "Koi unit nahi", "g"], 1, "Do dooriyon ka ratio.", "purify", 4],
   ["Camphor aur namak?", ["Sublimation", "Distillation"], 0, "Camphor sublime hota hai.", "purify", 0]],
  [["Sublimation", "solid → vapour"], ["Crystallisation", "solubility ka fark"], ["Fractional", "paas b.p. (crude oil)"], ["Reduced pressure", "glycerol"], ["Steam", "aniline"], ["Chromatography", "adsorption (column, TLC), partition (paper)"]]);
addTopic("b-qual", U, R, "Qualitative analysis", ["Anjaan powder mein nitrogen hai ya nahi, kaise pata karein?", "Lassaigne test: sodium fusion, phir Prussian blue."], ["lassaigne"],
  [["Prussian blue kiska test?", ["S", "N", "Cl"], 1, "Nitrogen.", "lassaigne", 1],
   ["Peela, NH₄OH mein na ghulne wala AgX?", ["AgCl", "AgBr", "AgI"], 2, "Iodine.", "lassaigne", 3],
   ["Blood red rang?", ["N aur S dono", "Sirf N", "P"], 0, "Thiocyanate.", "lassaigne", 4],
   ["Na ke saath fusion kyun?", ["Covalent ko ionic banane", "Sukhane", "Jalane"], 0, "Ion banega tabhi test.", "lassaigne", 0]],
  [["C, H", "CuO: CO₂ (chuna paani), H₂O (CuSO₄ neela)"], ["N", "Prussian blue"], ["S", "PbS kaala; nitroprusside violet"], ["N+S", "blood red"], ["X", "AgNO₃: safed / halka peela / peela"], ["P", "ammonium molybdate peela"]]);
addTopic("b-quant", U, R, "Quantitative analysis", ["Dawai mein kitna percent nitrogen hai, kaise naapein?", "Dumas ya Kjeldahl method."], ["quant"],
  [["CO₂ kisme sokhte hain?", ["CaCl₂", "KOH", "CuSO₄"], 1, "Conc. KOH.", "quant", 0],
   ["Dumas mein kya naapte hain?", ["N₂ ka volume", "NH₃ ka mass", "AgX"], 0, "N₂ gas.", "quant", 1],
   ["Pyridine ka N kis method se nahi?", ["Dumas", "Kjeldahl"], 1, "Ring N.", "quant", 2],
   ["Halogen ka method?", ["Carius", "Kjeldahl"], 0, "AgX tolte hain.", "quant", 3]],
  [["%C", "12·m(CO₂)·100/(44m)"], ["%H", "2·m(H₂O)·100/(18m)"], ["%N Dumas", "28·V·100/(22400m)"], ["%N Kjeldahl", "1.4·M·2(V−V₁/2)/m"], ["%S", "32·m(BaSO₄)·100/(233m)"], ["%O", "100 − baaki"]]);
}
