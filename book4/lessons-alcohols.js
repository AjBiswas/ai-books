// NCERT Class 12, section 7.4.1: preparation of alcohols, taught beat by beat.
const LESSONS = {};
const beat = (t, hi, m, b, a) => ({ t, hi, m, b, a });

{ // 1. acid catalysed hydration
  const start = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H⁺@2.4,2.2 w:H₂O@4,1", "m-p p=q");
  const cation = mol("m:CH₃@0,1 p:C⁺H@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:H₂O@1.2,2.4", "m-p p-q q-h");
  const oxonium = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:O⁺@1.2,2.4 a:H@0.1,2.4 c:H@2.3,3", "m-p p-q q-h p-w w-a w-c");
  const alcohol = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:O@1.2,2.4 a:H@0.1,2.4 c:H⁺@3.6,3", "m-p p-q q-h p-w w-a");
  LESSONS.hydration = { title: "Alkene + paani (acid catalyst): alcohol kaise banta hai", beats: [
    beat("Yeh propene hai. Dekho, do carbon ke beech double bond hai: ek σ aur ek π.", "ये प्रोपीन है। देखो, दो कार्बन के बीच डबल बॉन्ड है: एक सिग्मा और एक पाई।", start, "CH₃CH=CH₂ + H₂O"),
    beat("Akela paani is double bond par attack nahi kar pata. Isliye thoda acid daalte hain, jo H⁺ deta hai.", "अकेला पानी इस डबल बॉन्ड पर अटैक नहीं कर पाता। इसलिए थोड़ा एसिड डालते हैं, जो एच प्लस देता है।", start, "H₂SO₄ se H⁺ milta hai"),
    beat("Step 1. π bond ke electron dheele hote hain. Woh H⁺ ko pakadne jate hain. Orange teer dekho.", "स्टेप एक। पाई बॉन्ड के इलेक्ट्रॉन ढीले होते हैं। वो एच प्लस को पकड़ने जाते हैं। ऑरेंज तीर देखो।", start, "π electrons → H⁺", [["p-q", "h"]]),
    beat("H kinare wale CH₂ par juda, to beech wale carbon par plus charge aa gaya. Yeh 2° carbocation hai.", "एच किनारे वाले कार्बन पर जुड़ा, तो बीच वाले कार्बन पर प्लस चार्ज आ गया। ये सेकेंडरी कार्बोकैटायन है।", cation, "CH₃–C⁺H–CH₃"),
    beat("Ulta kyun nahi? Kyunki tab 1° carbocation banta, jo kam stable hai. Yahi Markovnikov rule ki asli wajah hai.", "उल्टा क्यों नहीं? क्योंकि तब प्राइमरी कार्बोकैटायन बनता, जो कम स्टेबल है। यही मार्कोनीकॉफ रूल की असली वजह है।", cation, "2° carbocation > 1° carbocation"),
    beat("Step 2. Ab paani aata hai. Oxygen ka lone pair plus wale carbon par jata hai.", "स्टेप दो। अब पानी आता है। ऑक्सीजन का लोन पेयर प्लस वाले कार्बन पर जाता है।", cation, "H₂O attack karta hai", [["w", "p"]]),
    beat("Paani jud gaya, par ab oxygen par plus charge hai, kyunki uske paas teen bond hain.", "पानी जुड़ गया, पर अब ऑक्सीजन पर प्लस चार्ज है, क्योंकि उसके पास तीन बॉन्ड हैं।", oxonium, "protonated alcohol"),
    beat("Step 3. Ek O–H bond ke electron oxygen rakh leta hai, aur H⁺ nikal jata hai.", "स्टेप तीन। एक ओ-एच बॉन्ड के इलेक्ट्रॉन ऑक्सीजन रख लेता है, और एच प्लस निकल जाता है।", oxonium, "– H⁺", [["w-c", "w"]]),
    beat("Ban gaya propan-2-ol. H⁺ wapas mil gaya, isliye acid sirf catalyst hai.", "बन गया प्रोपेन टू ऑल। एच प्लस वापस मिल गया, इसलिए एसिड सिर्फ कैटेलिस्ट है।", alcohol, "CH₃CH(OH)CH₃  (propan-2-ol)")
  ] };
}

{ // 2. hydroboration-oxidation
  const start = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:BH₂@2.4,0.3 h:H@1.2,0.3", "m-p p=q b-h");
  const borane = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:BH₂@2.4,0.8 h:H@1.2,0.8", "m-p p-q q-b p-h");
  const tri = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:B@2.4,0.8 h:H@1.2,0.8 r:C₃H₇@3.8,0.2 s:C₃H₇@3.8,1.6", "m-p p-q q-b p-h b-r b-s");
  const done = mol("m:CH₃@0,2 p:CH₂@1.2,2 q:CH₂@2.4,2 b:OH@3.6,2 s:B(OH)₃@3.6,0.4", "m-p p-q q-b");
  LESSONS.hydroboration = { title: "Hydroboration–oxidation: paani ulti taraf se", beats: [
    beat("Wahi propene. Par ab hume OH kinare wale carbon par chahiye. Acid wala tareeka yeh nahi kar sakta.", "वही प्रोपीन। पर अब हमें ओ-एच किनारे वाले कार्बन पर चाहिए। एसिड वाला तरीका ये नहीं कर सकता।", start, "CH₃CH=CH₂ + (BH₃)₂"),
    beat("Diborane aata hai. Boron ke paas sirf chhe electron hain, isliye woh electron ka bhookha hai.", "डाइबोरेन आता है। बोरॉन के पास सिर्फ छह इलेक्ट्रॉन हैं, इसलिए वो इलेक्ट्रॉन का भूखा है।", start, "BH₃ = electrophile"),
    beat("Ek saath do kaam: π electron boron par jate hain, aur B–H ke electron doosre carbon par.", "एक साथ दो काम: पाई इलेक्ट्रॉन बोरॉन पर जाते हैं, और बी-एच के इलेक्ट्रॉन दूसरे कार्बन पर।", start, "ek hi step, ek hi taraf se", [["p-q", "b"], ["b-h", "p"]]),
    beat("Boron zyada H wale kinare carbon par jata hai. Wahan bheed kam hai.", "बोरॉन ज़्यादा एच वाले किनारे के कार्बन पर जाता है। वहाँ भीड़ कम है।", borane, "CH₃CH₂CH₂–BH₂"),
    beat("BH₂ ke bache do H bhi do aur propene se judte hain. Ban gaya tripropylborane.", "बी-एच-टू के बचे दो एच भी दो और प्रोपीन से जुड़ते हैं। बन गया ट्राइप्रोपाइल बोरेन।", tri, "3 CH₃CH=CH₂ → (CH₃CH₂CH₂)₃B"),
    beat("Ab hydrogen peroxide aur NaOH. Har boron wali jagah par OH aa jata hai.", "अब हाइड्रोजन परॉक्साइड और सोडियम हाइड्रॉक्साइड। हर बोरॉन वाली जगह पर ओ-एच आ जाता है।", done, "(C₃H₇)₃B + 3H₂O₂ → 3C₃H₇OH + B(OH)₃  (NaOH)"),
    beat("Mila propan-1-ol. Dikhne mein anti-Markovnikov, aur yield bahut achhi. Yeh H. C. Brown ki khoj hai.", "मिला प्रोपेन वन ऑल। देखने में एंटी मार्कोनीकॉफ, और यील्ड बहुत अच्छी। ये एच सी ब्राउन की खोज है।", done, "acid hydration: propan-2-ol | hydroboration: propan-1-ol")
  ] };
}

{ // 3. reduction of aldehyde and ketone
  const al = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:H@2.6,1 n:H⁻@1.4,2.6 x:H⁺@3.8,0", "a-c c=o c-b");
  const anion = mol("a:CH₃@0,1 c:C@1.4,1 o:O⁻@1.4,0 b:H@2.6,1 n:H@1.4,2.6 x:H⁺@3.8,0", "a-c c-o c-b c-n");
  const ol = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:H@2.6,1 n:H@1.4,2.6 x:H@2.8,0", "a-c c-o c-b c-n o-x");
  const ket = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:CH₃@2.6,1 n:H⁻@1.4,2.6 x:H⁺@3.8,0", "a-c c=o c-b");
  const ketOl = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:CH₃@2.6,1 n:H@1.4,2.6 x:H@2.8,0", "a-c c-o c-b c-n o-x");
  LESSONS.reduction = { title: "Aldehyde aur ketone ka reduction", beats: [
    beat("Yeh ethanal hai. C=O mein oxygen electron apni taraf kheenchta hai, isliye carbon par halka plus charge hai.", "ये एथेनल है। सी डबल बॉन्ड ओ में ऑक्सीजन इलेक्ट्रॉन अपनी तरफ खींचता है, इसलिए कार्बन पर हल्का प्लस चार्ज है।", al, "CH₃CHO,  Cδ+ = Oδ−"),
    beat("NaBH₄ ya LiAlH₄ hydride dete hain, yaani H⁻: do electron wala hydrogen.", "सोडियम बोरोहाइड्राइड या लिथियम एल्युमिनियम हाइड्राइड, हाइड्राइड देते हैं, यानी एच माइनस: दो इलेक्ट्रॉन वाला हाइड्रोजन।", al, "H⁻ = nucleophile"),
    beat("H⁻ carbon par attack karta hai, aur π electron oxygen par chale jate hain.", "एच माइनस कार्बन पर अटैक करता है, और पाई इलेक्ट्रॉन ऑक्सीजन पर चले जाते हैं।", al, "nucleophilic addition", [["n", "c"], ["c-o", "o"]]),
    beat("Oxygen par ab minus charge hai. Carbon flat se tetrahedral ho gaya.", "ऑक्सीजन पर अब माइनस चार्ज है। कार्बन फ्लैट से टेट्राहेड्रल हो गया।", anion, "alkoxide ion"),
    beat("Paani ya acid se H⁺ milta hai. Oxygen use pakad leta hai.", "पानी या एसिड से एच प्लस मिलता है। ऑक्सीजन उसे पकड़ लेता है।", anion, "H₃O⁺", [["o", "x"]]),
    beat("Ban gaya ethanol. Yaad rakho: aldehyde se hamesha 1° alcohol.", "बन गया एथेनॉल। याद रखो: एल्डिहाइड से हमेशा प्राइमरी अल्कोहल।", ol, "CH₃CHO + 2[H] → CH₃CH₂OH"),
    beat("Ab ketone lo, propanone. Carbon par do CH₃ hain. H⁻ aise hi attack karega.", "अब कीटोन लो, प्रोपेनोन। कार्बन पर दो मिथाइल हैं। एच माइनस ऐसे ही अटैक करेगा।", ket, "CH₃COCH₃", [["n", "c"], ["c-o", "o"]]),
    beat("Mila propan-2-ol. Ketone se hamesha 2° alcohol. H₂ gas ke saath Ni, Pt ya Pd bhi yahi karte hain.", "मिला प्रोपेन टू ऑल। कीटोन से हमेशा सेकेंडरी अल्कोहल। हाइड्रोजन गैस के साथ निकल, प्लैटिनम या पैलेडियम भी यही करते हैं।", ketOl, "CH₃COCH₃ + H₂ → CH₃CH(OH)CH₃  (Ni/Pt/Pd)")
  ] };
}

{ // 4. reduction of acids and esters
  const acid = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:OH@2.7,1", "a-c c=o c-b");
  const product = mol("a:CH₃@0,1 c:CH₂@1.4,1 b:OH@2.7,1 w:H₂O@1.4,0", "a-c c-b");
  const ester = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:O@2.6,1 e:C₂H₅@3.8,1", "a-c c=o c-b b-e");
  const two = mol("a:CH₃@0,1 c:CH₂@1.2,1 o:OH@2.3,1 b:HO@3.4,2 e:C₂H₅@4.6,2", "a-c c-o b-e");
  LESSONS.acidred = { title: "Acid aur ester se alcohol", beats: [
    beat("Ethanoic acid mein carbon par do oxygen hain. Yeh bahut oxidised hai, isliye reduce karna mushkil.", "एथेनोइक एसिड में कार्बन पर दो ऑक्सीजन हैं। ये बहुत ऑक्सिडाइज़्ड है, इसलिए रिड्यूस करना मुश्किल।", acid, "CH₃COOH"),
    beat("Sirf strong reducing agent kaam karta hai: LiAlH₄. NaBH₄ yahan fail hai.", "सिर्फ स्ट्रॉन्ग रिड्यूसिंग एजेंट काम करता है: लिथियम एल्युमिनियम हाइड्राइड। सोडियम बोरोहाइड्राइड यहाँ फेल है।", acid, "(i) LiAlH₄  (ii) H₂O"),
    beat("C=O wala oxygen hat jata hai, carbon par do H aa jate hain. Mila ethanol, 1° alcohol, bahut achhi yield.", "कार्बन पर से एक ऑक्सीजन हट जाता है, और दो एच आ जाते हैं। मिला एथेनॉल, प्राइमरी अल्कोहल, बहुत अच्छी यील्ड।", product, "CH₃COOH + 4[H] → CH₃CH₂OH + H₂O"),
    beat("Par LiAlH₄ mehenga hai. Factory mein pehle acid ka ester banate hain.", "पर लिथियम एल्युमिनियम हाइड्राइड महँगा है। फैक्ट्री में पहले एसिड का एस्टर बनाते हैं।", ester, "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
    beat("Phir catalyst par H₂ gas se ester ko todte hain. Do alcohol milte hain.", "फिर कैटेलिस्ट पर हाइड्रोजन गैस से एस्टर को तोड़ते हैं। दो अल्कोहल मिलते हैं।", two, "CH₃COOC₂H₅ + 2H₂ → 2C₂H₅OH")
  ] };
}

{ // 5. Grignard reagent
  const g = (left, right, hi = "") => mol(`g:CH₃@0,2.4 mg:MgBr@0,1.2 c:C@2,2 o:O@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H⁺@4,0.6`, "g-mg c=o c-l c-r");
  const adduct = (left, right) => mol(`g:CH₃@0.8,2 mg:MgBr⁺@0,0.6 c:C@2,2 o:O⁻@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H⁺@4,0.6`, "g-c c-o c-l c-r");
  const ol = (left, right) => mol(`g:CH₃@0.8,2 mg:Mg(OH)Br@0,0.4 c:C@2,2 o:O@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H@3.4,0.6`, "g-c c-o c-l c-r o-x");
  LESSONS.grignard = { title: "Grignard reagent se alcohol", beats: [
    beat("Pehle ek symbol samjho. Bond mein do electron hote hain. Carbon, Mg se zyada electronegative hai, to electron carbon ki taraf khisakte hain.", "पहले एक सिंबल समझो। बॉन्ड में दो इलेक्ट्रॉन होते हैं। कार्बन, मैग्नीशियम से ज़्यादा इलेक्ट्रोनेगेटिव है, तो इलेक्ट्रॉन कार्बन की तरफ खिसकते हैं।", g("H", "H"), "C (2.5) vs Mg (1.3)", [["g-mg", "g"]]),
    beat("Isliye carbon par thoda negative charge, jise δ− (delta minus) likhte hain, aur Mg par thoda positive, δ+. Poora charge nahi, bas thoda.", "इसलिए कार्बन पर थोड़ा नेगेटिव चार्ज, जिसे डेल्टा माइनस लिखते हैं, और मैग्नीशियम पर थोड़ा पॉज़िटिव, डेल्टा प्लस। पूरा चार्ज नहीं, बस थोड़ा।", g("H", "H"), "δ− = thoda negative,  δ+ = thoda positive"),
    beat("Yeh Grignard reagent hai, CH₃MgBr. Carbon, Mg se zyada electronegative hai, isliye carbon par minus jaisa charge hai.", "ये ग्रीन्यार रिएजेंट है। कार्बन, मैग्नीशियम से ज़्यादा इलेक्ट्रोनेगेटिव है, इसलिए कार्बन पर माइनस जैसा चार्ज है।", g("H", "H"), "CH₃δ−–Mgδ+Br  (dry ether)"),
    beat("Saamne methanal hai, HCHO. Uska carbon δ+ hai. Minus aur plus mil jayenge.", "सामने मेथेनल है। उसका कार्बन डेल्टा प्लस है। माइनस और प्लस मिल जाएँगे।", g("H", "H"), "HCHO"),
    beat("CH₃ ke electron carbonyl carbon par jate hain, aur π electron oxygen par.", "मिथाइल के इलेक्ट्रॉन कार्बोनिल कार्बन पर जाते हैं, और पाई इलेक्ट्रॉन ऑक्सीजन पर।", g("H", "H"), "step (i): addition", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Naya C–C bond ban gaya. Yahi Grignard ki taakat hai: carbon chain badhti hai.", "नया कार्बन कार्बन बॉन्ड बन गया। यही ग्रीन्यार की ताकत है: कार्बन चेन बढ़ती है।", adduct("H", "H"), "adduct: CH₃CH₂O⁻ MgBr⁺"),
    beat("Ab hi paani daalo. Pehle daalte to Grignard methane ban kar bekaar ho jata.", "अब ही पानी डालो। पहले डालते तो ग्रीन्यार मीथेन बन कर बेकार हो जाता।", adduct("H", "H"), "step (ii): H₂O", [["o", "x"]]),
    beat("Methanal se mila ethanol: 1° alcohol.", "मेथेनल से मिला एथेनॉल: प्राइमरी अल्कोहल।", ol("H", "H"), "HCHO → CH₃CH₂OH  (1°)"),
    beat("Ab methanal ki jagah ethanal lo. Carbon par ek CH₃ pehle se hai.", "अब मेथेनल की जगह एथेनल लो। कार्बन पर एक मिथाइल पहले से है।", g("CH₃", "H"), "CH₃CHO", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Paani ke baad mila propan-2-ol: 2° alcohol.", "पानी के बाद मिला प्रोपेन टू ऑल: सेकेंडरी अल्कोहल।", ol("CH₃", "H"), "CH₃CHO → (CH₃)₂CHOH  (2°)"),
    beat("Aur ketone, propanone, lo. Carbon par do CH₃ pehle se hain.", "और कीटोन, प्रोपेनोन, लो। कार्बन पर दो मिथाइल पहले से हैं।", g("CH₃", "CH₃"), "CH₃COCH₃", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Mila 2-methylpropan-2-ol: 3° alcohol. Trick yaad rakho: methanal se 1°, aldehyde se 2°, ketone se 3°.", "मिला टू मिथाइल प्रोपेन टू ऑल: टर्शियरी अल्कोहल। ट्रिक याद रखो: मेथेनल से प्राइमरी, एल्डिहाइड से सेकेंडरी, कीटोन से टर्शियरी।", ol("CH₃", "CH₃"), "HCHO → 1°  |  RCHO → 2°  |  R₂CO → 3°")
  ] };
}
