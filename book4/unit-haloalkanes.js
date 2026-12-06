// Class 12, Unit 6: Haloalkanes and Haloarenes
{
const U = "Class 12, Unit 6", R = "read-haloalkanes.html";
const lab = (compounds, reagents) => ({ chapter: "haloalkanes", full: "ch-haloalkanes.html", compounds, reagents });

addLesson("cxbond", "C–X bond aur halide ke type", [
  ["Halogen carbon se zyada electronegative: carbon δ+, halogen δ−.", "हैलोजन ज़्यादा इलेक्ट्रोनेगेटिव है: कार्बन डेल्टा प्लस।", row("CH₃δ+ Clδ−", "", 1.4, "a", 0, 2), "polar C–X", [["a0-a1", "a1"]]],
  ["F se I tak atom bada, bond lamba aur kamzor.", "एफ़ से आई तक बॉन्ड लंबा और कमज़ोर।", apart("C–F C–Cl C–Br C–I", 1.6), "139 | 178 | 193 | 214 pm", null, ["Sabse kamzor bond?", ["C–F", "C–Cl", "C–I"], 2, "Sabse lamba."]],
  ["Halogen kis carbon par hai, uske hisaab se naam: alkyl, allylic, benzylic, vinylic, aryl.", "हैलोजन किस कार्बन पर है, उसके हिसाब से नाम।", row("CH₂ CH CH₂ Br", "=--"), "allyl bromide = 3-bromopropene"],
  ["Ek carbon par do halogen: geminal. Padosi carbons par: vicinal.", "एक कार्बन पर दो हैलोजन: जेमिनल। पड़ोसी पर: विसिनल।", row("Br CH₂ CH₂ Br"), "vic-dibromide"]
]);
addLesson("rxprep", "Haloalkane aur haloarene banana", [
  ["Alcohol ka OH hata kar halogen lagao. SOCl₂ sabse achha: SO₂ aur HCl gas ud jati hain.", "थायोनिल क्लोराइड सबसे अच्छा: दोनों साइड प्रोडक्ट गैस हैं।", row("C₂H₅ Cl"), "C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl"],
  ["Finkelstein: chloride ya bromide plus NaI in acetone se iodide.", "फ़िन्केलस्टाइन: एन ए आई से आयोडाइड।", row("C₂H₅ I"), "R–Br + NaI → R–I + NaBr↓", null, ["NaBr ka precipitate kyun madad karta hai?", ["Rang ke liye", "Equilibrium aage", "Garmi"], 1, "Le Chatelier."]],
  ["Swarts: AgF se fluoride.", "स्वार्ट्स: सिल्वर फ्लोराइड से फ्लोराइड।", row("C₂H₅ F"), "R–Br + AgF → R–F + AgBr"],
  ["Haloarene: benzene + Cl₂ aur FeCl₃, ya diazonium salt se Sandmeyer.", "हैलोएरीन: बेंज़ीन से या डायज़ोनियम सॉल्ट से।", arom("Cl"), "C₆H₆ + Cl₂ / FeCl₃ → C₆H₅Cl"]
]);
const s0 = mol("n:OH⁻@0,1.5 c:C@2,1.5 a:H@2,0.1 b:H@1.6,2.8 d:H@2.8,2.7 x:Br@3.6,1.5", "c-a c-b c-d c-x");
const s1 = mol("n:OH@0.8,1.5 c:C@2,1.5 a:H@2,0.1 b:H@2.4,2.8 d:H@1.2,2.7 x:Br⁻@4,1.5", "n-c c-a c-b c-d");
addLesson("sn2", "SN2: peeche se attack, chhatri ulti", [
  ["OH⁻, Br ke theek peeche se aata hai.", "ओ एच माइनस, ब्रोमीन के ठीक पीछे से आता है।", s0, "CH₃Br + OH⁻", [["n", "c"], ["c-x", "x"]]],
  ["Ek hi step: naya bond bana, purana toota. Teeno H palat gaye, jaise tez hawa mein chhatri.", "एक ही स्टेप। तीनों हाइड्रोजन पलट गए, जैसे हवा में छतरी।", s1, "inversion of configuration"],
  ["Rate dono par depend karta hai.", "रेट दोनों पर निर्भर करता है।", s1, "rate = k[RX][OH⁻]"],
  ["Ab socho carbon par teen bade group ho.", "अब सोचो कार्बन पर तीन बड़े ग्रुप हों।", s1, "bheed = steric hindrance", null, ["SN2 sabse tez?", ["CH₃Br", "(CH₃)₂CHBr", "(CH₃)₃CBr"], 0, "Sabse kam bheed."]]
]);
const n0 = mol("c:C@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:Br@3.5,1.5", "c-a c-b c-d c-x");
const n1 = mol("c:C⁺@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:Br⁻@4,0.5 w:H₂O@3.6,2.5", "c-a c-b c-d");
addLesson("sn1", "SN1: pehle tootna, phir judna", [
  ["3° bromide mein C–Br khud dheere tootta hai. Yeh dheema step rate tay karta hai.", "टर्शियरी ब्रोमाइड में सी-बी आर खुद धीरे टूटता है।", n0, "slow step", [["c-x", "x"]]],
  ["Flat carbocation bana. Nucleophile upar ya neeche, dono taraf se aa sakta hai.", "फ्लैट कार्बोकैटायन बना। दोनों तरफ़ से हमला हो सकता है।", n1, "planar sp² C⁺", [["w", "c"]]],
  ["Isliye chiral halide se racemic mixture. Rate = k[RX].", "इसलिए रेसेमिक मिक्सचर।", mol("c:C@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:OH@3.5,1.5", "c-a c-b c-d c-x"), "racemisation"],
  ["Jitna stable carbocation, utni tez SN1: 3°, allylic aur benzylic aage.", "जितना स्टेबल कार्बोकैटायन, उतना तेज़।", n1, "3° > 2° > 1° > CH₃", null, ["SN1 ke liye achha solvent?", ["Polar protic", "Non-polar"], 0, "Ions ko solvate karta hai."]]
]);
addLesson("elimin", "Elimination: Saytzeff rule", [
  ["2-Bromobutane aur alcoholic KOH. Base do jagah se H le sakta hai.", "टू ब्रोमो ब्यूटेन और अल्कोहलिक के ओ एच।", mol("a:CH₃@0,1 b:CH₂@1.2,1 c:CH@2.4,1 d:CH₃@3.6,1 x:Br@2.4,2.4", "a-b b-c c-d c-x"), "2-bromobutane", null, ["Mukhya alkene?", ["But-1-ene", "But-2-ene"], 1, "Zyada substituted double bond."]],
  ["Beech wale CH₂ se H gaya: but-2-ene, mukhya product.", "बीच वाले से हाइड्रोजन गया: ब्यूट टू ईन।", row("CH₃ CH CH CH₃", "-=-"), "Saytzeff: major"],
  ["Kinare se gaya to but-1-ene, kam banta hai.", "किनारे से गया तो ब्यूट वन ईन, कम बनता है।", row("CH₃ CH₂ CH CH₂", "--="), "minor"],
  ["Yaad rakho: aqueous KOH substitution, alcoholic KOH elimination.", "याद रखो: एक्वस से सब्स्टीट्यूशन, अल्कोहलिक से एलिमिनेशन।", apart("aq.KOH alc.KOH", 2.6), "ROH | alkene"]
]);
addLesson("metals", "Grignard aur Wurtz", [
  ["Mg dry ether mein C–Br ke beech ghus jata hai.", "मैग्नीशियम सी-बी आर के बीच घुस जाता है।", row("C₂H₅ Mg Br"), "RMgX (Grignard)"],
  ["Paani mile to turant alkane. Isliye sab sookha.", "पानी मिले तो तुरंत एल्केन।", apart("C₂H₆ Mg(OH)Br", 2.8), "RMgX + H₂O → RH", null, ["Grignard ke liye solvent?", ["Paani", "Ethanol", "Dry ether"], 2, "Acidic H nahi."]],
  ["Wurtz: sodium se do alkyl group jud jate hain.", "वुर्ट्ज़: दो एल्काइल जुड़ते हैं।", row("C₂H₅ C₂H₅"), "2RX + 2Na → R–R"]
]);
addLesson("arylx", "Chlorobenzene ziddi kyun hai", [
  ["Cl ka lone pair ring mein jata hai. C–Cl mein double bond jaisa character.", "क्लोरीन का लोन पेयर रिंग में जाता है।", arom("Cl"), "resonance", [["g1", "r-g1"]]],
  ["sp² carbon, chhota mazboot bond, aur phenyl cation unstable. Nucleophile ka raasta band.", "एस पी टू कार्बन, मज़बूत बॉन्ड।", arom("Cl"), "169 pm vs 177 pm", null, ["Ortho/para par NO₂ lagao to?", ["Substitution aasan", "Aur mushkil"], 0, "Carbanion stable hota hai."]],
  ["NaOH se phenol ke liye 623 K aur 300 atm.", "फ़ीनॉल के लिए बहुत ज़्यादा तापमान और दबाव।", arom("OH"), "623 K, 300 atm"],
  ["Electrophile aaye to ortho/para par jata hai, par dheere.", "इलेक्ट्रोफ़ाइल ऑर्थो पैरा पर, पर धीरे।", arom("Cl", "E", "E"), "o/p, deactivating"],
  ["Sodium se do ring jud sakti hain (Fittig), ya ring aur alkyl (Wurtz-Fittig).", "सोडियम से दो रिंग जुड़ सकती हैं।", mol("r:ring@1,1.5 s:ring@2.8,1.5", "r-s"), "Fittig: biphenyl"]
]);
addLesson("polyx", "Polyhalogen compounds: kaam aur nuksaan", [
  ["Chloroform hawa aur light mein zehrili phosgene banata hai. Isliye gehri bhari bottle.", "क्लोरोफ़ॉर्म से ज़हरीली फ़ॉस्जीन बनती है।", apart("CHCl₃ COCl₂", 2.4), "2CHCl₃ + O₂ → 2COCl₂ + 2HCl", [["p0", "p1"]]],
  ["Iodoform pehle antiseptic tha, asar free iodine ka tha.", "आयोडोफ़ॉर्म पहले एंटीसेप्टिक था।", apart("CHI₃ I₂", 2.4), "iodoform"],
  ["CCl₄ aur freon ozone layer ko todte hain.", "कार्बन टेट्राक्लोराइड और फ्रेऑन ओज़ोन तोड़ते हैं।", apart("CCl₂F₂ O₃", 2.4), "Freon-12", null, ["Freon-12 ka formula?", ["CHCl₃", "CCl₂F₂", "CF₄"], 1, "Dichlorodifluoromethane."]],
  ["DDT zordaar keetnashak, par fat mein jama hota hai aur machhli ke liye zehrila.", "डी डी टी फैट में जमा होता है।", apart("DDT", 2), "persistent"]
]);

addTopic("rx-basics", U, R, "Naam, C–X bond, banana", ["Anaesthetic, malaria ki dawa aur thyroid hormone mein kya common hai?", "Teeno mein halogen hai."], ["cxbond", "rxprep"],
  [["Sabse zyada b.p.?", ["C₂H₅Cl", "C₂H₅Br", "C₂H₅I"], 2, "Bada halogen, zyada van der Waals.", "cxbond", 1],
   ["Pure alkyl chloride ke liye?", ["SOCl₂", "PCl₃", "HCl"], 0, "Gas side products.", "rxprep", 0],
   ["Finkelstein mein banta hai?", ["R–F", "R–I", "R–CN"], 1, "NaI.", "rxprep", 1],
   ["CH₂=CHCl?", ["Allylic", "Vinylic", "Benzylic"], 1, "sp² carbon par.", "cxbond", 2]],
  [["Bond", "C–F sabse mazboot, C–I sabse kamzor"], ["Banana", "alcohol (HX, PX₃, SOCl₂), alkene, Finkelstein, Swarts, Sandmeyer"], ["B.p.", "RI > RBr > RCl > RF; branching ghatata"], ["Solubility", "paani mein bahut kam"]]);
addTopic("rx-sn", U, R, "SN1, SN2 aur stereochemistry", ["Ek hi reaction do bilkul alag raaston se kaise ho sakti hai?", "Substrate ki bheed aur carbocation ki stability raasta tay karti hai."], ["sn2", "sn1"],
  [["SN2 ka stereochemistry?", ["Retention", "Inversion", "Racemisation"], 1, "Peeche se attack.", "sn2", 1],
   ["SN1 sabse tez?", ["CH₃Br", "C₂H₅Br", "(CH₃)₃CBr"], 2, "3° carbocation.", "sn1", 3],
   ["SN1 ka rate kis par?", ["[RX]", "[Nu]", "Dono"], 0, "Pehla step.", "sn1", 2],
   ["Leaving group sabse achha?", ["Cl⁻", "Br⁻", "I⁻"], 2, "Kamzor bond.", "sn2", 0]],
  [["SN2", "1 step; CH₃ > 1° > 2° > 3°; inversion"], ["SN1", "2 step; 3° > 2° > 1°; racemisation; polar protic"], ["Leaving", "I > Br > Cl >> F"], ["Chiral", "enantiomers, racemic mixture"]],
  lab(["mebr", "etbr", "secbr", "tbubr"], ["koh", "nai", "kcn", "agcn", "agno3"]));
addTopic("rx-elim", U, R, "Elimination aur metals", ["KOH wahi hai, par paani mein alag product aur alcohol mein alag. Kyun?", "Alcohol mein alkoxide strong base hai, woh H kheenchta hai."], ["elimin", "metals"],
  [["2-Bromopentane + alc. KOH major?", ["Pent-1-ene", "Pent-2-ene"], 1, "Saytzeff.", "elimin", 1],
   ["Alkene ke liye?", ["aq. KOH", "alc. KOH"], 1, "Elimination.", "elimin", 3],
   ["RMgX + H₂O?", ["ROH", "RH", "R–R"], 1, "Acid-base.", "metals", 1],
   ["Wurtz se butane ke liye?", ["CH₃Br", "C₂H₅Br"], 1, "Do ethyl.", "metals", 2]],
  [["aq. KOH", "substitution"], ["alc. KOH", "elimination, Saytzeff"], ["Mg / dry ether", "Grignard"], ["Na / dry ether", "Wurtz"], ["Ambident", "KCN → nitrile, AgCN → isocyanide"]],
  lab(["etbr", "ipbr", "secbr", "tbubr"], ["koh", "koha", "naome", "mg", "na"]));
addTopic("rx-aryl", U, R, "Haloarenes", ["Ethyl chloride aaram se OH⁻ se react karta hai, chlorobenzene nahi. Kyun?", "Resonance se C–Cl bond mazboot ho jata hai."], ["arylx"],
  [["Kam reactivity ki wajah?", ["Resonance", "Zyada mass", "Rang"], 0, "Partial double bond.", "arylx", 0],
   ["Chlorobenzene → phenol?", ["Room temp NaOH", "623 K, 300 atm"], 1, "Drastic.", "arylx", 2],
   ["Cl ka directing effect?", ["Meta", "Ortho/para"], 1, "+R.", "arylx", 3],
   ["2C₆H₅Cl + 2Na?", ["Biphenyl", "Toluene", "Benzene"], 0, "Fittig.", "arylx", 4]],
  [["Nucleophilic", "mushkil: resonance, sp², phenyl cation, repulsion"], ["o/p NO₂", "reactivity badhata"], ["EAS", "o/p, deactivating"], ["Metals", "Fittig, Wurtz-Fittig"]],
  lab(["phcl"], ["koh", "kcn", "mg", "na", "mecl_na", "hno3", "cl2", "mecl"]));
addTopic("rx-poly", U, R, "Polyhalogen compounds", ["Fridge ki gas ozone layer ka dushman kaise bani?", "Freon stratosphere mein radical chain shuru karte hain."], ["polyx"],
  [["CHCl₃ ko gehri bottle mein kyun?", ["Phosgene se bachne", "Rang ke liye"], 0, "Light aur hawa.", "polyx", 0],
   ["Ozone todne wala?", ["Freon", "Iodoform"], 0, "CFC.", "polyx", 2],
   ["DDT ki dikkat?", ["Jaldi toot jata", "Fat mein jama"], 1, "Persistent.", "polyx", 3],
   ["Iodoform ka antiseptic asar kisse?", ["CHI₃", "Free I₂"], 1, "Iodine nikalta hai.", "polyx", 1]],
  [["CH₂Cl₂", "solvent, paint remover"], ["CHCl₃", "solvent; phosgene khatra"], ["CHI₃", "purana antiseptic"], ["CCl₄", "ozone, cancer"], ["Freon", "refrigerant, ozone"], ["DDT", "insecticide, persistent"]]);
}
