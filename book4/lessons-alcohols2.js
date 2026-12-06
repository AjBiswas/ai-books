// Unit 7 lessons other than preparation of alcohols.
// ask = [question, options, index of the right option, explanation]
const pred = (b, ...q) => ({ ...b, q });

{ // pehchaan
  const base = (a, b, c, extra = "") => mol(`c:C@1.5,1.4 o:OH@2.8,1.4 a:${a}@0.2,1.4 b:${b}@1.5,0.2 d:${c}@1.5,2.6 ${extra}`, "c-o c-a c-b c-d");
  const one = base("CH₃", "H", "H"), two = base("CH₃", "CH₃", "H"), three = base("CH₃", "CH₃", "CH₃");
  LESSONS.classify = { title: "1°, 2°, 3° alcohol kaise pehchaanein", beats: [
    beat("Alcohol mein OH group ek sp³ carbon par hota hai. Sirf us carbon ko dekho.", "अल्कोहल में ओ-एच ग्रुप एक एसपी थ्री कार्बन पर होता है। सिर्फ़ उस कार्बन को देखो।", one, "C–OH wala carbon"),
    beat("Is carbon se ek aur carbon juda hai. Yeh primary, yaani 1° alcohol: ethanol.", "इस कार्बन से एक और कार्बन जुड़ा है। ये प्राइमरी अल्कोहल है: एथेनॉल।", one, "1°: CH₃CH₂OH"),
    beat("Ab do carbon jude hain. Secondary, 2°: propan-2-ol.", "अब दो कार्बन जुड़े हैं। सेकेंडरी: प्रोपेन टू ऑल।", two, "2°: (CH₃)₂CHOH"),
    pred(beat("Ab teen carbon jude hain. Batao yeh kya hai?", "अब तीन कार्बन जुड़े हैं। बताओ ये क्या है?", three, "(CH₃)₃COH"), "Is alcohol ki degree kya hai?", ["1°", "2°", "3°"], 2, "OH wale carbon se teen carbon jude hain."),
    beat("Tertiary, 3°: 2-methylpropan-2-ol. Naam mein OH wale carbon ko sabse chhota number dete hain.", "टर्शियरी: टू मिथाइल प्रोपेन टू ऑल। नाम में ओ-एच वाले कार्बन को सबसे छोटा नंबर देते हैं।", three, "3°: 2-methylpropan-2-ol")
  ] };
  const ph = mol("r:ring@1,1.4 o:OH@2.5,1.4"), phb = mol("r:ring@1,1.4 o:OH@2.5,1.4", "r-o");
  const et = mol("a:C₂H₅@0.5,1.4 o:O@2,1.4 b:C₂H₅@3.5,1.4", "a-o o-b");
  LESSONS.families = { title: "Alcohol, phenol aur ether mein fark", beats: [
    beat("OH agar seedha benzene ring par ho, to woh alcohol nahi, phenol hai.", "ओ-एच अगर सीधा बेंज़ीन रिंग पर हो, तो वो अल्कोहल नहीं, फ़ीनॉल है।", phb, "C₆H₅OH = phenol"),
    beat("Phenol ka C–O bond methanol se chhota hai, 136 pm. Oxygen ke electron ring mein phailte hain, to bond thoda double jaisa hai.", "फ़ीनॉल का सी-ओ बॉन्ड मेथेनॉल से छोटा है। ऑक्सीजन के इलेक्ट्रॉन रिंग में फैलते हैं, तो बॉन्ड थोड़ा डबल जैसा है।", phb, "C–O: 136 pm (partial double bond)", [["o", "r-o"]]),
    beat("Ether mein oxygen ke dono taraf carbon hain. Koi O–H nahi.", "ईथर में ऑक्सीजन के दोनों तरफ़ कार्बन हैं। कोई ओ-एच नहीं।", et, "R–O–R′"),
    beat("Dono group same ho to symmetrical ether, alag ho to unsymmetrical. IUPAC naam: ethoxyethane.", "दोनों ग्रुप एक जैसे हों तो सिमेट्रिकल ईथर, अलग हों तो अनसिमेट्रिकल। आई यू पैक नाम: एथॉक्सी एथेन।", et, "C₂H₅OC₂H₅ = ethoxyethane")
  ] };
}

{ // commercial
  const glc = mol("g:C₆H₁₂O₆@1.8,1.4"), prod = mol("a:C₂H₅OH@0.6,1 b:C₂H₅OH@3,1 c:CO₂@0.9,2.4 d:CO₂@2.7,2.4");
  const co = mol("c:CO@1,1.4 h:2H₂@3,1.4"), meoh = mol("g:CH₃OH@1.8,1.4");
  LESSONS.industry = { title: "Methanol aur ethanol factory mein", beats: [
    beat("Methanol ko pehle lakdi se banate the, isliye naam wood spirit.", "मेथेनॉल को पहले लकड़ी से बनाते थे, इसलिए नाम वुड स्पिरिट।", co, "wood spirit"),
    beat("Aaj carbon monoxide aur hydrogen se, ZnO–Cr₂O₃ catalyst, zyada temperature aur pressure par.", "आज कार्बन मोनोऑक्साइड और हाइड्रोजन से, कैटेलिस्ट, ज़्यादा तापमान और दबाव पर।", meoh, "CO + 2H₂ → CH₃OH"),
    beat("Methanol zehrila hai. Thoda bhi piya to andhapan ho sakta hai.", "मेथेनॉल ज़हरीला है। थोड़ा भी पिया तो अंधापन हो सकता है।", meoh, "Khatra: methanol"),
    beat("Ethanol sugar se banta hai. Yeast ka zymase enzyme glucose ko todta hai.", "एथेनॉल शुगर से बनता है। यीस्ट का ज़ाइमेज़ एंज़ाइम ग्लूकोज़ को तोड़ता है।", glc, "yeast, bina hawa"),
    beat("Do ethanol aur do carbon dioxide milte hain. 14 percent se zyada alcohol hone par enzyme ruk jata hai.", "दो एथेनॉल और दो कार्बन डाइऑक्साइड मिलते हैं। चौदह प्रतिशत से ज़्यादा होने पर एंज़ाइम रुक जाता है।", prod, "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂")
  ] };
}

{ // acidity
  const et = mol("r:C₂H₅@0.3,1.4 o:O@1.7,1.4 h:H@2.9,1.4 n:Na@4,0.4", "r-o o-h");
  const ox = mol("r:C₂H₅@0.3,1.4 o:O⁻@1.7,1.4 h:H@2.9,2.6 n:Na⁺@3,1.4", "r-o");
  LESSONS.sodium = { title: "Alcohol + sodium: acid jaisa behaviour", beats: [
    beat("Ethanol mein O–H bond polar hai. Oxygen electron apne paas rakhta hai.", "एथेनॉल में ओ-एच बॉन्ड पोलर है। ऑक्सीजन इलेक्ट्रॉन अपने पास रखता है।", et, "C₂H₅–Oδ−–Hδ+"),
    pred(beat("Sodium ka tukda daalte hain. Kya hoga?", "सोडियम का टुकड़ा डालते हैं। क्या होगा?", et, "C₂H₅OH + Na"), "Kaunsa bond tootega?", ["C–O", "O–H", "C–C"], 1, "Na active metal hai, woh acidic H ko hatata hai."),
    beat("O–H bond ke electron oxygen par rah jate hain. H alag hota hai.", "ओ-एच बॉन्ड के इलेक्ट्रॉन ऑक्सीजन पर रह जाते हैं। एच अलग होता है।", et, "O–H tootta hai", [["o-h", "o"]]),
    beat("Sodium ethoxide bana, aur do H mil kar H₂ gas ke bubbles.", "सोडियम एथॉक्साइड बना, और दो एच मिलकर हाइड्रोजन गैस के बुलबुले।", ox, "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂")
  ] };
  const p = mol("a:CH₃@0.3,1.4 o:O⁻@1.8,1.4", "a-o");
  const t = mol("a:CH₃@0.3,1.4 c:C@1.8,1.4 b:CH₃@1.8,0.2 d:CH₃@1.8,2.6 o:O⁻@3.2,1.4", "a-c c-b c-d c-o");
  LESSONS.alkylacid = { title: "1°, 2°, 3° mein kaun zyada acidic", beats: [
    beat("Acid utna strong jitna uska anion stable. Yahan anion alkoxide hai, O⁻.", "एसिड उतना स्ट्रॉन्ग जितना उसका एनायन स्टेबल। यहाँ एनायन एल्कॉक्साइड है।", p, "stable anion = strong acid"),
    beat("Alkyl group electron dhakelta hai (+I effect). Teer dekho: charge pehle se bhare oxygen par aur electron aa rahe hain.", "एल्काइल ग्रुप इलेक्ट्रॉन धकेलता है, प्लस आई इफ़ेक्ट। चार्ज से भरे ऑक्सीजन पर और इलेक्ट्रॉन आ रहे हैं।", p, "+I effect", [["a", "o"]]),
    beat("3° mein teen alkyl group dhakelte hain. O⁻ aur bhi unstable.", "टर्शियरी में तीन एल्काइल ग्रुप धकेलते हैं। ओ माइनस और भी अनस्टेबल।", t, "teen +I groups"),
    beat("Isliye acidity: 1° > 2° > 3°. Aur alcohol paani se bhi kamzor acid hai.", "इसलिए एसिडिटी: प्राइमरी, फिर सेकेंडरी, फिर टर्शियरी। और अल्कोहल पानी से भी कमज़ोर एसिड है।", t, "H₂O > 1° > 2° > 3°")
  ] };
  const ring = (o, extra = "", bonds = "") => mol(`r:ring@1.5,1.5 o:${o}@3,1.5 ${extra}`, "r-o " + bonds);
  const pho = ring("O⁻"), spread = ring("O", "q:−@0,1.5"), nitro = ring("O⁻", "n:NO₂@0,1.5", "r-n");
  LESSONS.phenolacid = { title: "Phenol, ethanol se das lakh guna zyada acidic kyun", beats: [
    beat("Phenol H⁺ chhodta hai to phenoxide ion banta hai.", "फ़ीनॉल एच प्लस छोड़ता है तो फ़ीनॉक्साइड आयन बनता है।", pho, "C₆H₅OH ⇌ C₆H₅O⁻ + H⁺"),
    beat("Oxygen ka negative charge ring ke andar ghoomne jata hai. Yahi resonance hai.", "ऑक्सीजन का नेगेटिव चार्ज रिंग के अंदर घूमने जाता है। यही रेज़ोनेंस है।", pho, "charge delocalise", [["o", "r-o"]]),
    beat("Charge phail gaya, to ion stable. Ethoxide mein charge sirf ek oxygen par atka rehta hai.", "चार्ज फैल गया, तो आयन स्टेबल। एथॉक्साइड में चार्ज सिर्फ़ ऑक्सीजन पर अटका रहता है।", spread, "pKa: phenol 10.0, ethanol 15.9"),
    pred(beat("Ab para jagah par NO₂ lagao. Socho acidity ka kya hoga.", "अब पैरा जगह पर एन ओ टू लगाओ। सोचो एसिडिटी का क्या होगा।", nitro, "p-nitrophenol"), "NO₂ lagane se acidity?", ["Badhegi", "Ghategi", "Same"], 0, "NO₂ electron kheench kar charge aur phailata hai."),
    beat("Badh gayi: pKa 10 se 7.1. Aur CH₃ jaisa electron dene wala group acidity ghatata hai.", "बढ़ गई। और मिथाइल जैसा इलेक्ट्रॉन देने वाला ग्रुप एसिडिटी घटाता है।", nitro, "pKa: p-nitrophenol 7.1 < phenol 10.0 < p-cresol 10.2")
  ] };
  const two = mol("a:C₂H₅@0,0.8 o:O@1.2,0.8 h:H@2.2,1.4 p:O@3.2,2 b:C₂H₅@4.4,2 k:H@3.2,3", "a-o o-h p-b p-k");
  const bonded = mol("a:C₂H₅@0,0.8 o:Oδ−@1.2,0.8 h:Hδ+@2.2,1.4 p:Oδ−@3.2,2 b:C₂H₅@4.4,2 k:Hδ+@3.2,3", "a-o o-h p-b p-k");
  LESSONS.hbond = { title: "Alcohol ka boiling point itna zyada kyun", beats: [
    beat("Do ethanol molecule paas aate hain.", "दो एथेनॉल मॉलिक्यूल पास आते हैं।", two, "do molecules"),
    beat("O–H mein H par δ+ hai. Woh padosi ke oxygen ke lone pair ki taraf khinchta hai. Yeh hydrogen bond hai.", "ओ-एच में एच पर डेल्टा प्लस है। वो पड़ोसी के ऑक्सीजन की तरफ़ खिंचता है। ये हाइड्रोजन बॉन्ड है।", bonded, "hydrogen bond", [["p", "h"]]),
    beat("Ubalne ke liye yeh bonds todne padte hain, isliye zyada garmi chahiye. Ether mein O–H nahi, isliye yeh jod nahi.", "उबालने के लिए ये बॉन्ड तोड़ने पड़ते हैं, इसलिए ज़्यादा गर्मी चाहिए। ईथर में ओ-एच नहीं, इसलिए ये जोड़ नहीं।", bonded, "b.p.: propane < methoxymethane < ethanol")
  ] };
  const ester = mol("a:CH₃@0,1.4 c:C@1.3,1.4 k:O@1.3,0.1 x:OH@2.6,0.8 o:O@2.4,2.2 h:H@2.4,3.3 e:C₂H₅@3.8,2.2", "a-c c=k c-x o-h o-e");
  const done = mol("a:CH₃@0,1.4 c:C@1.3,1.4 k:O@1.3,0.1 x:OH@3.4,0.4 o:O@2.4,2.2 h:H@4.4,0.4 e:C₂H₅@3.8,2.2", "a-c c=k c-o o-e x-h");
  LESSONS.ester = { title: "Esterification: meethi gandh wala ester", beats: [
    beat("Acid aur alcohol ko conc. H₂SO₄ ke saath garam karte hain.", "एसिड और अल्कोहल को कॉन्सन्ट्रेटेड सल्फ्यूरिक एसिड के साथ गर्म करते हैं।", ester, "CH₃COOH + C₂H₅OH"),
    beat("Alcohol ka oxygen acid ke carbon par attack karta hai.", "अल्कोहल का ऑक्सीजन एसिड के कार्बन पर अटैक करता है।", ester, "nucleophilic acyl substitution", [["o", "c"]]),
    beat("Acid ka OH aur alcohol ka H milkar paani bante hain. Bacha hua hai ester.", "एसिड का ओ-एच और अल्कोहल का एच मिलकर पानी बनते हैं। बचा हुआ है एस्टर।", done, "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
    beat("Reaction ulti bhi chalti hai, isliye paani hataate rehte hain taaki ester zyada bane.", "रिएक्शन उल्टी भी चलती है, इसलिए पानी हटाते रहते हैं ताकि एस्टर ज़्यादा बने।", done, "Le Chatelier: paani hatao")
  ] };
}

{ // C–O cleavage, dehydration, oxidation
  const mk = (c, x, bonds) => mol(`c:${c}@1.8,1.4 a:CH₃@0.5,1.4 b:CH₃@1.8,0.1 d:CH₃@1.8,2.7 ${x}`, "c-a c-b c-d " + bonds);
  const start = mk("C", "o:OH@3.1,1.4 x:H⁺@4.3,0.4 cl:Cl⁻@4.3,2.6", "c-o");
  const prot = mk("C", "o:OH₂⁺@3.1,1.4 cl:Cl⁻@4.3,2.6", "c-o");
  const cat = mk("C⁺", "o:H₂O@4.3,1 cl:Cl⁻@3.2,2.4", "");
  const rcl = mk("C", "o:H₂O@4.3,1 cl:Cl@3.1,1.4", "c-cl");
  LESSONS.lucas = { title: "Lucas test: 3° turant dhundhla kyun", beats: [
    beat("3° alcohol mein Lucas reagent daalte hain: conc. HCl aur ZnCl₂.", "टर्शियरी अल्कोहल में ल्यूकस रिएजेंट डालते हैं।", start, "(CH₃)₃COH + HCl / ZnCl₂"),
    beat("Pehle oxygen H⁺ pakadta hai. OH achha leaving group nahi, par paani hai.", "पहले ऑक्सीजन एच प्लस पकड़ता है। ओ-एच अच्छा लीविंग ग्रुप नहीं, पर पानी है।", start, "protonation", [["o", "x"]]),
    beat("Ab C–O bond tootta hai, paani nikal jata hai.", "अब सी-ओ बॉन्ड टूटता है, पानी निकल जाता है।", prot, "– H₂O", [["c-o", "o"]]),
    beat("3° carbocation bana, jo teen CH₃ ki wajah se stable hai, isliye jaldi banta hai.", "टर्शियरी कार्बोकैटायन बना, जो तीन मिथाइल की वजह से स्टेबल है, इसलिए जल्दी बनता है।", cat, "(CH₃)₃C⁺", [["cl", "c"]]),
    beat("Cl⁻ jud gaya. Alkyl chloride paani mein nahi ghulta, isliye turant dhundhlapan.", "सी एल माइनस जुड़ गया। एल्काइल क्लोराइड पानी में नहीं घुलता, इसलिए तुरंत धुंधलापन।", rcl, "(CH₃)₃CCl ↓ turbidity"),
    pred(beat("Ab ethanol, yaani 1° alcohol, socho.", "अब एथेनॉल, यानी प्राइमरी अल्कोहल, सोचो।", rcl, "1° alcohol + Lucas"), "Room temperature par 1° alcohol?", ["Turant turbidity", "5 minute mein", "Turbidity nahi"], 2, "1° carbocation unstable hai; heat chahiye."),
    beat("Isi fark se teeno pehchaante hain: 3° turant, 2° kuch minute mein, 1° room temperature par nahi.", "इसी फ़र्क से तीनों पहचानते हैं।", rcl, "3° turant | 2° ~5 min | 1° nahi")
  ] };
  const al = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@1.8,0.2 k:H@1.8,2.6 o:O@3.1,1.4 q:H@4.2,1.4 x:[O]@3.1,0.1", "a-b b-h b-k b-o o-q");
  const ald = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@3,0.1 k:H@1.8,2.6 o:O@3.1,1.4 q:H@5,0.1 x:O@4,0.1", "a-b b-k b=o h-x x-q");
  const acid = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@3,0.1 k:OH@1.8,2.6 o:O@3.1,1.4 q:H@5,0.1 x:O@4,0.1", "a-b b-k b=o h-x x-q");
  LESSONS.oxidation = { title: "Oxidation: aldehyde par rukein ya acid tak jayein", beats: [
    beat("Oxidation mein alcohol se do H nikalte hain: ek O wala, ek usi carbon wala (α H).", "ऑक्सीडेशन में अल्कोहल से दो एच निकलते हैं: एक ऑक्सीजन वाला, एक उसी कार्बन वाला अल्फ़ा एच।", al, "O–H aur α C–H"),
    beat("Dono bond toot-te hain, aur C aur O ke beech double bond ban jata hai: aldehyde.", "दोनों बॉन्ड टूटते हैं, और कार्बन ऑक्सीजन के बीच डबल बॉन्ड बन जाता है: एल्डिहाइड।", ald, "CH₃CH₂OH + [O] → CH₃CHO + H₂O"),
    beat("PCC halka oxidiser hai aur bina paani ke kaam karta hai. Woh yahin ruk jata hai.", "पी सी सी हल्का ऑक्सिडाइज़र है और बिना पानी के काम करता है। वो यहीं रुक जाता है।", ald, "PCC → aldehyde"),
    beat("Acidic KMnO₄ ya K₂Cr₂O₇ aldehyde ko aur oxidise karke acid bana dete hain.", "एसिडिक परमैंगनेट या डाइक्रोमेट एल्डिहाइड को और ऑक्सिडाइज़ करके एसिड बना देते हैं।", acid, "KMnO₄/H⁺ → CH₃COOH"),
    pred(beat("Ab 3° alcohol socho. Uske OH wale carbon par kitne H hain?", "अब टर्शियरी अल्कोहल सोचो। उसके ओ-एच वाले कार्बन पर कितने एच हैं?", acid, "(CH₃)₃COH"), "3° alcohol oxidise hoga (normal condition)?", ["Haan, ketone banega", "Nahi"], 1, "α H hai hi nahi, C=O banane ko C–C todna padega."),
    beat("Isliye 3° alcohol normal condition mein oxidise nahi hota. 2° alcohol ketone par rukta hai.", "इसलिए टर्शियरी अल्कोहल ऑक्सिडाइज़ नहीं होता। सेकेंडरी अल्कोहल कीटोन पर रुकता है।", acid, "1° → aldehyde → acid | 2° → ketone | 3° → ✗")
  ] };
  const cu1 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:H@2,2.7 o:O@3.3,1.4 q:H@4.4,1.4", "a-b b-m b-h b-o o-q");
  const cu2 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:H@3.6,2.7 o:O@3.3,1.4 q:H@4.4,2.7", "a-b b-m b=o h-q");
  const t1 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:CH₃@2,2.7 o:OH@3.4,1.4 q:H@0.5,2.7", "a-b b-m b-h b-o a-q");
  const t2 = mol("a:CH₂@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:CH₃@2,2.7 o:OH@4,0.4 q:H@4.9,0.4", "a=b b-m b-h o-q");
  LESSONS.copper = { title: "Garam copper, 573 K: JEE ka favourite", beats: [
    beat("2° alcohol ki bhaap ko 573 K par copper se guzaarte hain.", "सेकेंडरी अल्कोहल की भाप को गर्म कॉपर से गुज़ारते हैं।", cu1, "(CH₃)₂CHOH, Cu, 573 K"),
    beat("Do H nikal kar H₂ gas bante hain, aur ketone banta hai. Isko dehydrogenation kehte hain.", "दो एच निकलकर हाइड्रोजन गैस बनते हैं, और कीटोन बनता है।", cu2, "→ CH₃COCH₃ + H₂"),
    pred(beat("Ab 3° alcohol bhejo. OH wale carbon par H nahi hai.", "अब टर्शियरी अल्कोहल भेजो। ओ-एच वाले कार्बन पर एच नहीं है।", t1, "(CH₃)₃COH, Cu, 573 K"), "3° alcohol se kya banega?", ["Ketone", "Alkene", "Kuch nahi"], 1, "α H nahi, isliye dehydrogenation ki jagah dehydration."),
    beat("Padosi carbon ka H aur OH nikal kar paani bante hain: alkene milta hai.", "पड़ोसी कार्बन का एच और ओ-एच निकलकर पानी बनते हैं: एल्कीन मिलता है।", t2, "→ (CH₃)₂C=CH₂ + H₂O")
  ] };
  const e0 = mol("a:CH₃@0.3,1.4 b:CH₂@1.6,1.4 o:OH@3,1.4 h:H⁺@4.3,1.4", "a-b b-o");
  const e1 = mol("a:CH₃@0.3,1.4 b:CH₂@1.6,1.4 o:OH₂⁺@3,1.4", "a-b b-o");
  const e2 = mol("a:CH₂@0.3,1.4 k:H@0.3,0.1 b:CH₂⁺@1.6,1.4 o:H₂O@4,1.4", "a-b a-k");
  const e3 = mol("a:CH₂@0.3,1.4 k:H⁺@0.3,0.1 b:CH₂@1.6,1.4 o:H₂O@4,1.4", "a=b");
  const ether = mol("a:C₂H₅@0.8,1.4 b:O@2.2,1.4 o:C₂H₅@3.6,1.4", "a-b b-o");
  LESSONS.dehydration = { title: "Conc. H₂SO₄: 443 K par alkene, 413 K par ether", beats: [
    beat("Ethanol aur acid. Pehle oxygen H⁺ pakadta hai.", "एथेनॉल और एसिड। पहले ऑक्सीजन एच प्लस पकड़ता है।", e0, "step 1: protonation", [["o", "h"]]),
    beat("Phir paani nikalta hai. Yeh sabse dheema step hai.", "फिर पानी निकलता है। ये सबसे धीमा स्टेप है।", e1, "step 2: slow", [["b-o", "o"]]),
    beat("Padosi carbon se H⁺ nikalta hai, uske electron double bond banate hain.", "पड़ोसी कार्बन से एच प्लस निकलता है, उसके इलेक्ट्रॉन डबल बॉन्ड बनाते हैं।", e2, "step 3", [["a-k", "a-b"]]),
    beat("443 K par ethene gas. Acid wapas mil gaya.", "चार सौ तैंतालीस केल्विन पर एथीन गैस। एसिड वापस मिल गया।", e3, "443 K: CH₂=CH₂ + H₂O"),
    pred(beat("Temperature ghata kar 413 K karo aur alcohol zyada rakho.", "तापमान घटाकर चार सौ तेरह केल्विन करो और अल्कोहल ज़्यादा रखो।", e0, "413 K, excess alcohol"), "Ab mukhya product?", ["Ethene", "Ethoxyethane", "Ethanal"], 1, "Doosra alcohol molecule attack karta hai (SN2)."),
    beat("Do alcohol jud kar ether banate hain. Dehydration ki aasani: 3° sabse zyada, phir 2°, phir 1°.", "दो अल्कोहल जुड़कर ईथर बनाते हैं।", ether, "413 K: C₂H₅OC₂H₅  |  aasani 3° > 2° > 1°")
  ] };
}

{ // phenol
  const ph = (extra = "", bonds = "") => mol("r:ring@1.8,1.5 o:OH@3.3,1.5 " + extra, "r-o " + bonds);
  const cum = mol("r:ring@1,1.5 c:CH(CH₃)₂@2.8,1.5 x:O₂@4.2,0.3", "r-c");
  const hp = mol("r:ring@1,1.5 c:C(CH₃)₂@2.8,1.5 x:OOH@2.8,0.2", "r-c c-x");
  const out = mol("r:ring@0.8,1.5 x:OH@2.2,1.5 c:(CH₃)₂CO@3.9,1.5", "r-x");
  const clb = mol("r:ring@1.8,1.5 o:Cl@3.3,1.5", "r-o"), na = mol("r:ring@1.8,1.5 o:ONa@3.3,1.5", "r-o");
  LESSONS.phenolprep = { title: "Phenol banane ke raaste", beats: [
    beat("Chlorobenzene ka C–Cl bahut mazboot hai.", "क्लोरोबेंज़ीन का सी-सी एल बहुत मज़बूत है।", clb, "C₆H₅Cl"),
    beat("NaOH ke saath 623 K aur 320 atm lagta hai, tab sodium phenoxide banta hai. Phir acid se phenol.", "बहुत ज़्यादा तापमान और दबाव लगता है, तब सोडियम फ़ीनॉक्साइड बनता है। फिर एसिड से फ़ीनॉल।", na, "NaOH, 623 K, 320 atm, phir H⁺"),
    beat("Duniya ka zyada phenol cumene se banta hai. Hawa ka O₂ isko oxidise karta hai.", "दुनिया का ज़्यादा फ़ीनॉल क्यूमीन से बनता है। हवा का ऑक्सीजन इसे ऑक्सिडाइज़ करता है।", cum, "cumene + O₂"),
    beat("Cumene hydroperoxide bana.", "क्यूमीन हाइड्रोपरॉक्साइड बना।", hp, "cumene hydroperoxide"),
    beat("Dilute acid se phenol aur acetone, dono kaam ke.", "डाइल्यूट एसिड से फ़ीनॉल और एसीटोन, दोनों काम के।", out, "→ C₆H₅OH + CH₃COCH₃"),
    beat("Lab mein diazonium salt ko garam paani mein daal kar bhi phenol milta hai, aur benzenesulphonic acid se bhi.", "लैब में डायज़ोनियम सॉल्ट को गर्म पानी में डालकर भी फ़ीनॉल मिलता है।", ph(), "C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl")
  ] };
  const rich = ph(), tri = ph("a:Br@1.8,0 b:Br@1.8,3 p:Br@0.2,1.5", "r-a r-b r-p");
  const mono = ph("p:NO₂@0.2,1.5", "r-p"), picric = ph("a:NO₂@1.8,0 b:NO₂@1.8,3 p:NO₂@0.2,1.5", "r-a r-b r-p");
  LESSONS.phenolring = { title: "Phenol ki ring itni reactive kyun", beats: [
    beat("OH ke oxygen ka lone pair ring mein electron bhejta hai.", "ओ-एच के ऑक्सीजन का लोन पेयर रिंग में इलेक्ट्रॉन भेजता है।", rich, "+R effect", [["o", "r-o"]]),
    beat("Ortho aur para jagah electron se bhar jati hain. Electrophile wahin aata hai.", "ऑर्थो और पैरा जगह इलेक्ट्रॉन से भर जाती हैं। इलेक्ट्रोफ़ाइल वहीं आता है।", rich, "o/p directing, activating"),
    pred(beat("Ab bromine water daalo.", "अब ब्रोमीन वॉटर डालो।", rich, "phenol + Br₂/H₂O"), "Kitne Br lagenge?", ["Ek", "Do", "Teen"], 2, "Paani mein phenoxide banta hai jo bahut reactive hai."),
    beat("Teeno jagah Br: 2,4,6-tribromophenol, safed precipitate. CS₂ mein, thande par, sirf ek Br lagta.", "तीनों जगह ब्रोमीन: सफ़ेद प्रेसिपिटेट। सी एस टू में सिर्फ़ एक ब्रोमीन लगता।", tri, "safed ppt ↓"),
    beat("Dilute HNO₃ se ortho aur para nitrophenol. Ortho steam mein ud jata hai, kyunki uska H-bond apne andar hai.", "डाइल्यूट नाइट्रिक एसिड से ऑर्थो और पैरा नाइट्रोफ़ीनॉल। ऑर्थो भाप में उड़ जाता है।", mono, "o- + p-nitrophenol"),
    beat("Conc. HNO₃ se teen nitro group: picric acid.", "कॉन्सन्ट्रेटेड नाइट्रिक एसिड से तीन नाइट्रो ग्रुप: पिक्रिक एसिड।", picric, "2,4,6-trinitrophenol")
  ] };
  const pox = mol("r:ring@1.8,1.5 o:O⁻@3.3,1.5 e:CO₂@2.6,0", "r-o");
  const sal = mol("r:ring@1.8,1.5 o:OH@3.3,1.5 e:COOH@2.6,0", "r-o r-e");
  const carb = mol("r:ring@1.8,1.5 o:O⁻@3.3,1.5 e::CCl₂@2.6,0", "r-o");
  const ald = mol("r:ring@1.8,1.5 o:OH@3.3,1.5 e:CHO@2.6,0", "r-o r-e");
  LESSONS.named = { title: "Kolbe aur Reimer-Tiemann: dono ortho par", beats: [
    beat("Pehle NaOH se phenoxide banate hain. Woh phenol se bhi zyada reactive hai.", "पहले सोडियम हाइड्रॉक्साइड से फ़ीनॉक्साइड बनाते हैं।", pox, "C₆H₅O⁻"),
    beat("Isliye kamzor electrophile CO₂ bhi ring par attack kar leta hai.", "इसलिए कमज़ोर इलेक्ट्रोफ़ाइल कार्बन डाइऑक्साइड भी रिंग पर अटैक कर लेता है।", pox, "Kolbe", [["r", "e"]]),
    beat("Acid daalne par salicylic acid. Isi se aspirin banti hai.", "एसिड डालने पर सैलिसिलिक एसिड। इसी से एस्पिरिन बनती है।", sal, "salicylic acid"),
    pred(beat("Ab CO₂ ki jagah chloroform aur NaOH lo.", "अब क्लोरोफ़ॉर्म और सोडियम हाइड्रॉक्साइड लो।", carb, "CHCl₃ + NaOH"), "Attack karne wala electrophile?", ["Cl⁺", ":CCl₂", "CHO⁺"], 1, "Base CHCl₃ se HCl nikaal kar dichlorocarbene banata hai."),
    beat("Dichlorocarbene ortho par judta hai, hydrolysis ke baad CHO group.", "डाइक्लोरोकार्बीन ऑर्थो पर जुड़ता है, हाइड्रोलिसिस के बाद सी एच ओ ग्रुप।", ald, "Reimer-Tiemann → salicylaldehyde")
  ] };
}

{ // ethers
  const w0 = mol("a:C₂H₅@0,1.4 o:O⁻@1.2,1.4 c:CH₃@2.9,1.4 x:Br@4.2,1.4", "a-o c-x");
  const w1 = mol("a:C₂H₅@0,1.4 o:O@1.4,1.4 c:CH₃@2.7,1.4 x:Br⁻@4.5,1.4", "a-o o-c");
  const t0 = mol("o:CH₃O⁻@0,0.4 h:H@0.9,2 a:CH₂@1.8,2.6 c:C@3,1.6 m:CH₃@3,0.3 n:CH₃@4.4,1.6 x:Br@4.2,2.9", "h-a a-c c-m c-n c-x");
  const t1 = mol("o:CH₃OH@0,0.4 a:CH₂@1.8,2.6 c:C@3,1.6 m:CH₃@3,0.3 n:CH₃@4.4,1.6 x:Br⁻@4.8,3", "a=c c-m c-n");
  LESSONS.williamson = { title: "Williamson synthesis aur uska trap", beats: [
    beat("Alkoxide ion achha nucleophile hai. Saamne 1° alkyl halide.", "एल्कॉक्साइड आयन अच्छा न्यूक्लियोफ़ाइल है। सामने प्राइमरी एल्काइल हेलाइड।", w0, "C₂H₅ONa + CH₃Br"),
    beat("O⁻ carbon par peeche se attack karta hai, Br nikalta hai. Yeh SN2 hai.", "ओ माइनस कार्बन पर पीछे से अटैक करता है, ब्रोमीन निकलता है।", w0, "SN2", [["o", "c"], ["c-x", "x"]]),
    beat("Unsymmetrical ether ban gaya.", "अनसिमेट्रिकल ईथर बन गया।", w1, "C₂H₅–O–CH₃ + NaBr"),
    pred(beat("Ab ulta karo: CH₃ONa aur tert-butyl bromide.", "अब उल्टा करो।", t0, "CH₃ONa + (CH₃)₃CBr"), "Mukhya product?", ["Ether", "Alkene", "Alcohol"], 1, "3° carbon tak pahunchna mushkil; alkoxide base ban jata hai."),
    beat("Alkoxide beta H kheench leta hai, aur 2-methylpropene banta hai. Ether nahi.", "एल्कॉक्साइड बीटा एच खींच लेता है, और एल्कीन बनता है।", t0, "elimination", [["o", "h"], ["h-a", "a-c"], ["c-x", "x"]]),
    beat("Rule: Williamson mein halide hamesha 1° lo, bhaari group alkoxide mein rakho.", "नियम: हेलाइड हमेशा प्राइमरी लो।", t1, "1° halide + (koi bhi) alkoxide")
  ] };
  const an = mol("r:ring@0.5,1.4 o:O@1.9,1.4 c:CH₃@3.1,1.4 h:H⁺@1.9,0.1 i:I⁻@4.5,1.4", "r-o o-c");
  const anp = mol("r:ring@0.5,1.4 o:O⁺@1.9,1.4 c:CH₃@3.1,1.4 h:H@1.9,0.1 i:I⁻@4.5,1.4", "r-o o-c o-h");
  const end = mol("r:ring@0.5,1.4 o:O@1.9,1.4 c:CH₃@3.3,2.2 h:H@1.9,0.1 i:I@4.5,2.2", "r-o c-i o-h");
  LESSONS.cleave = { title: "Anisole + HI: kaunsa bond tootega", beats: [
    beat("Ether bahut kam reactive hai. Garam conc. HI chahiye.", "ईथर बहुत कम रिएक्टिव है। गर्म कॉन्सन्ट्रेटेड एच आई चाहिए।", an, "C₆H₅OCH₃ + HI"),
    beat("Pehle oxygen H⁺ pakadta hai.", "पहले ऑक्सीजन एच प्लस पकड़ता है।", an, "step 1", [["o", "h"]]),
    pred(beat("Ab I⁻ attack karega. Do raaste hain.", "अब आई माइनस अटैक करेगा।", anp, "oxonium ion"), "I⁻ kaunse carbon par jayega?", ["Ring wale", "CH₃ wale"], 1, "Ring–O bond mein double bond jaisa character hai; woh nahi tootta."),
    beat("I⁻ CH₃ par SN2 attack karta hai, O–CH₃ bond tootta hai.", "आई माइनस मिथाइल पर अटैक करता है, ओ-मिथाइल बॉन्ड टूटता है।", anp, "SN2", [["i", "c"], ["o-c", "o"]]),
    beat("Phenol aur iodomethane. Iodobenzene kabhi nahi banta.", "फ़ीनॉल और आयोडोमेथेन। आयोडोबेंज़ीन कभी नहीं बनता।", end, "C₆H₅OH + CH₃I"),
    beat("Agar ek group 3° ho, to 3° halide banta hai, kyunki raasta SN1 ban jata hai.", "अगर एक ग्रुप टर्शियरी हो, तो टर्शियरी हेलाइड बनता है।", end, "3° group → (CH₃)₃CI")
  ] };
}
