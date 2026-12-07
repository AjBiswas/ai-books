// Things the previous year papers ask that the seven unit chapters did not teach.
// Two extra topics (polymers, everyday chemistry) and extra points and examples for existing topics.
// Needs tr(), LESSONS, TOPICS, DEEP, deep(), row(), apart(), arom(). Loaded after the deep files.
{
const lesson = (key, en, hi, lines) => { LESSONS[key] = { title: tr(en, hi), beats: lines.map(([e, h, m, b]) => ({ t: tr(e, h), m, b })) }; };
// quiz row = [qEn, qHi, optionsEn, optionsHi, right, whyEn, whyHi, lesson, line]
const topic = (id, title, hook, lessons, quiz, card) => {
  TOPICS[id] = { ncert: "Exam extras", title: tr(...title), hook: [tr(hook[0], hook[1]), tr(hook[2], hook[3])], lessons,
    quiz: quiz.map(([qe, qh, oe, oh, right, we, wh, l, n]) => [tr(qe, qh), tr(oe, oh), right, tr(we, wh), l, n]),
    card: card.map(([ke, kh, ve, vh]) => [tr(ke, kh), tr(ve, vh)]) };
};
const same = o => [o, o];

// ================================================================ polymers
lesson("poly-add", "Addition polymers", "Addition polymer", [
  ["A polymer is a very long molecule made of one small unit repeated. Start with ethene.", "Polymer bahut lamba molecule hai jisme ek chhoti unit dohrati hai. Ethene se shuru karo.", row("CH₂ CH₂", "="), "monomer: ethene"],
  ["The double bonds open and the units join end to end. Nothing is lost: addition polymerisation.", "Double bond khulte hain aur unit sire se judte hain. Kuch nahi nikalta: addition polymerisation.", row("CH₂ CH₂ CH₂ CH₂"), "polythene"],
  ["Change the groups on ethene and you get new materials. CF₂=CF₂ gives PTFE (Teflon).", "Ethene ke group badlo to naya padarth. CF₂=CF₂ se PTFE (Teflon).", row("CF₂ CF₂", "="), "PTFE"],
  ["Acrylonitrile gives polyacrylonitrile (acrilan, orlon), used as synthetic wool.", "Acrylonitrile se polyacrylonitrile (acrilan, orlon): synthetic wool.", row("CH₂ CH CN", "=-"), "acrilan"],
  ["Chloroprene gives neoprene, a rubber that resists oil: used for gaskets and hoses.", "Chloroprene se neoprene, tel-rodhi rubber: gasket aur hose.", row("CH₂ CCl CH CH₂", "=-="), "neoprene"]]);
lesson("poly-cond", "Condensation polymers", "Condensation polymer", [
  ["Here each monomer has two reactive ends, and a small molecule such as water leaves at every joint.", "Yahan har monomer ke do reactive sire hain, aur har jod par paani jaisa chhota molecule nikalta hai.", apart("diacid diamine"), "– H₂O each time"],
  ["Hexamethylenediamine and adipic acid give nylon-6,6, joined by amide links.", "Hexamethylenediamine aur adipic acid se nylon-6,6, amide link.", row("NH (CH₂)₆ NH CO (CH₂)₄ CO"), "nylon-6,6"],
  ["Caprolactam alone gives nylon-6.", "Akela caprolactam nylon-6 deta hai.", row("NH (CH₂)₅ CO"), "nylon-6"],
  ["Ethylene glycol with terephthalic acid gives terylene, a polyester. With phthalic acid it gives glyptal, used in paints.", "Ethylene glycol aur terephthalic acid se terylene (polyester). Phthalic acid se glyptal, paint mein.", row("O CH₂CH₂ O CO C₆H₄ CO"), "terylene / glyptal"],
  ["Phenol and formaldehyde give bakelite, a hard cross-linked solid.", "Phenol aur formaldehyde se bakelite: sakht, cross-linked.", arom("OH", "CH₂", "CH₂"), "bakelite"],
  ["PHBV, from two hydroxy acids, can be broken down by microbes: it is biodegradable.", "Do hydroxy acid se bana PHBV keetanu tod sakte hain: biodegradable.", apart("PHBV microbes"), "biodegradable"]]);
topic("x-polymers", ["Polymers", "Polymers"],
  ["A non-stick pan, a nylon rope and a car gasket are all very long molecules. What makes them so different?", "Non-stick tava, nylon rassi aur gaadi ka gasket, teeno bahut lambe molecule hain. Phir itne alag kyun?",
   "The small unit that repeats (the monomer) and how the units are joined.", "Dohraane wali chhoti unit (monomer) aur unke judne ka tareeka."],
  ["poly-add", "poly-cond"],
  [["The monomers of nylon-6,6 are:", "Nylon-6,6 ke monomer:", ["Hexamethylenediamine and adipic acid", "Caprolactam only", "Ethylene glycol and terephthalic acid"], ["Hexamethylenediamine aur adipic acid", "Sirf caprolactam", "Ethylene glycol aur terephthalic acid"], 0, "Six carbons in the diamine, six in the diacid.", "Diamine mein chhe carbon, diacid mein chhe.", "poly-cond", 1],
   ["Which is an addition polymer?", "Addition polymer kaun?", ...same(["Terylene", "PTFE", "Bakelite"]), 1, "PTFE forms from CF₂=CF₂ without losing anything.", "PTFE CF₂=CF₂ se bina kuch khoye banta hai.", "poly-add", 2],
   ["Which polymer is biodegradable?", "Biodegradable polymer kaun?", ...same(["PVC", "PHBV", "Polythene"]), 1, "Microbes can break its ester links.", "Keetanu iske ester link tod sakte hain.", "poly-cond", 5]],
  [["Addition", "Addition", "polythene, PTFE, PVC, acrilan, neoprene, natural rubber", "polythene, PTFE, PVC, acrilan, neoprene, natural rubber"],
   ["Condensation", "Condensation", "nylon-6, nylon-6,6, terylene, glyptal, bakelite, melamine", "nylon-6, nylon-6,6, terylene, glyptal, bakelite, melamine"],
   ["Rubbers", "Rubber", "Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile", "Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile"],
   ["Biodegradable", "Biodegradable", "PHBV, nylon-2–nylon-6", "PHBV, nylon-2–nylon-6"]]);
deep("x-polymers", [], [
  ["Not part of the current rationalised NCERT. Older ISC and JEE papers in this book ask it, so check your own syllabus.", "Yeh ab rationalised NCERT mein nahi hai. Is kitab ke purane ISC aur JEE papers mein poocha gaya hai, isliye apna syllabus check karo."],
  ["Low density polythene is made under high pressure with a peroxide: branched chains, flexible, used for pipes and bags. High density polythene uses a Ziegler–Natta catalyst: straight chains, tough.", "LDP high pressure aur peroxide se: branched chain, lachila, pipe aur thaili. HDP Ziegler–Natta catalyst se: seedhi chain, mazboot."],
  ["Natural rubber is cis-polyisoprene. Heating it with sulphur (vulcanisation) cross-links the chains and makes it strong and elastic.", "Natural rubber cis-polyisoprene hai. Sulphur ke saath garam karna (vulcanisation) chain jodta hai aur mazboot banata hai."],
  ["Thermoplastics soften on heating (polythene, PVC). Thermosetting polymers set once and stay hard (bakelite, melamine).", "Thermoplastic garam karne par naram (polythene, PVC). Thermosetting ek baar jam kar sakht (bakelite, melamine)."]],
  [["Name the monomers of Buna-S.", "Buna-S ke monomer batao.", "Bu stands for butadiene.|S stands for styrene.|Buta-1,3-diene and styrene.", "Bu matlab butadiene.|S matlab styrene.|Buta-1,3-diene aur styrene."],
   ["Is nylon-6 made from one monomer or two?", "Nylon-6 ek monomer se banta hai ya do se?", "The number 6 appears once.|It comes from caprolactam, a six carbon ring amide.|One monomer.", "Number 6 ek hi baar hai.|Yeh chhe carbon wale ring amide caprolactam se.|Ek monomer."]]);

// ================================================================ chemistry in everyday life
lesson("life-drugs", "Medicines by what they do", "Dawa, kaam ke hisaab se", [
  ["An analgesic reduces pain; aspirin is one. Morphine is a narcotic analgesic. An antipyretic lowers fever; paracetamol is one.", "Analgesic dard ghatata hai, jaise aspirin. Morphine narcotic analgesic hai. Antipyretic bukhaar ghatata hai, jaise paracetamol.", apart("aspirin paracetamol"), "pain / fever"],
  ["An antacid works against stomach acid: ranitidine and cimetidine stop its release.", "Antacid pet ke acid ke khilaaf: ranitidine aur cimetidine uska nikalna rokte hain.", apart("ranitidine"), "antacid"],
  ["A tranquilizer calms anxiety and stress, for example equanil.", "Tranquilizer chinta aur tanaav shaant karta hai, jaise equanil.", apart("equanil"), "tranquilizer"]]);
lesson("life-anti", "Antiseptic, disinfectant, antibiotic", "Antiseptic, disinfectant, antibiotic", [
  ["An antiseptic is put on living tissue: furacin, soframycin, or 0.2% phenol.", "Antiseptic jeevit tissue par: furacin, soframycin, ya 0.2% phenol.", apart("skin furacin"), "living"],
  ["A disinfectant is used on objects and water: 1% phenol, chlorine, or very dilute sulphur dioxide.", "Disinfectant cheezon aur paani par: 1% phenol, chlorine, ya bahut halka sulphur dioxide.", apart("floor SO₂"), "non-living"],
  ["A narrow spectrum antibiotic acts on few kinds of bacteria: penicillin G.", "Narrow spectrum antibiotic kam tarah ke bacteria par: penicillin G.", apart("PenicillinG"), "narrow"],
  ["A broad spectrum antibiotic acts on many: ampicillin, amoxycillin, chloramphenicol.", "Broad spectrum bahut tarah par: ampicillin, amoxycillin, chloramphenicol.", apart("Chloramphenicol"), "broad"]]);
lesson("life-food", "Food additives and cleaning agents", "Khaane ke additive aur saabun", [
  ["Artificial sweeteners taste sweet with very few calories: saccharin, aspartame, sucralose, alitame. Aspartame breaks down on cooking.", "Artificial sweetener kam calorie mein meetha: saccharin, aspartame, sucralose, alitame. Aspartame pakane par toot jata hai.", apart("saccharin aspartame"), "sweeteners"],
  ["A preservative stops spoiling by microbes: sodium benzoate. An antioxidant such as BHT or BHA is attacked by oxygen before the fat is.", "Preservative keetanu se kharabi rokta hai: sodium benzoate. BHT ya BHA jaisa antioxidant fat se pehle oxygen se react karta hai.", apart("BHA O₂"), "preserve"],
  ["Soap is the sodium or potassium salt of a long chain fatty acid. In hard water it forms an insoluble scum.", "Saabun lambe fatty acid ka sodium ya potassium salt hai. Hard water mein na ghulne wala jhaag-kachra banata hai.", row("C₁₇H₃₅ COO⁻Na⁺"), "soap"],
  ["Synthetic detergents such as sodium lauryl sulphate work even in hard water.", "Sodium lauryl sulphate jaise detergent hard water mein bhi kaam karte hain.", row("C₁₂H₂₅ OSO₃⁻Na⁺"), "anionic detergent"]]);
topic("x-everyday", ["Chemistry in everyday life", "Roz ki zindagi mein chemistry"],
  ["Phenol cleans a wound and also scrubs a floor. How can one compound be both?", "Phenol ghaav bhi saaf karta hai aur farsh bhi. Ek compound dono kaise?",
   "Its concentration decides: about 0.2% on skin, about 1% on objects.", "Concentration tay karti hai: twacha par lagbhag 0.2%, cheezon par lagbhag 1%."],
  ["life-drugs", "life-anti", "life-food"],
  [["Which is a broad spectrum antibiotic?", "Broad spectrum antibiotic kaun?", ...same(["Penicillin G", "Chloramphenicol", "Aspirin"]), 1, "It acts on a wide range of bacteria.", "Yeh bahut tarah ke bacteria par asar karta hai.", "life-anti", 3],
   ["Which sweetener is not suitable for cooking?", "Pakane ke liye kaunsa sweetener theek nahi?", ...same(["Aspartame", "Sucralose", "Saccharin"]), 0, "It decomposes at cooking temperature.", "Yeh pakane ke temperature par toot jata hai.", "life-food", 0],
   ["Why is BHA added to butter?", "Butter mein BHA kyun daalte hain?", ["As a sweetener", "As an antioxidant", "As a colour"], ["Meetha karne ke liye", "Antioxidant ke roop mein", "Rang ke liye"], 1, "It takes up oxygen before the fat does.", "Yeh fat se pehle oxygen le leta hai.", "life-food", 1]],
  [["Pain, fever", "Dard, bukhaar", "analgesic: aspirin; antipyretic: paracetamol", "analgesic: aspirin; antipyretic: paracetamol"],
   ["Antimicrobials", "Antimicrobial", "antiseptic: living tissue; disinfectant: objects", "antiseptic: jeevit tissue; disinfectant: cheezein"],
   ["Antibiotics", "Antibiotic", "narrow: penicillin G; broad: chloramphenicol", "narrow: penicillin G; broad: chloramphenicol"],
   ["Food", "Khaana", "sweetener, preservative (sodium benzoate), antioxidant (BHT, BHA)", "sweetener, preservative (sodium benzoate), antioxidant (BHT, BHA)"]]);
deep("x-everyday", [], [
  ["Not part of the current rationalised NCERT. Older ISC and JEE papers in this book ask it, so check your own syllabus.", "Yeh ab rationalised NCERT mein nahi hai. Is kitab ke purane ISC aur JEE papers mein poocha gaya hai, isliye apna syllabus check karo."],
  ["Bactericidal drugs kill bacteria (penicillin, ofloxacin). Bacteriostatic drugs stop their growth (erythromycin, tetracycline, chloramphenicol).", "Bactericidal dawa bacteria maarti hai (penicillin, ofloxacin). Bacteriostatic unki badhat rokti hai (erythromycin, tetracycline, chloramphenicol)."],
  ["Dettol is a mixture of chloroxylenol and terpineol. Iodine in alcohol (tincture of iodine) is also an antiseptic.", "Dettol chloroxylenol aur terpineol ka mixture hai. Alcohol mein iodine (tincture of iodine) bhi antiseptic hai."],
  ["Detergents are anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide) or non-ionic.", "Detergent anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide) ya non-ionic hote hain."]],
  [["Why does soap work badly in hard water?", "Hard water mein saabun theek kaam kyun nahi karta?", "Hard water has Ca²⁺ and Mg²⁺ ions.|They form insoluble salts with the soap anion.|The soap is lost as scum.", "Hard water mein Ca²⁺ aur Mg²⁺ hote hain.|Woh saabun ke anion se na ghulne wale salt banate hain.|Saabun kachre mein chala jata hai."]]);

// ================================================================ additions to existing topics
const more = (id, points, examples = []) => { DEEP[id].points.push(...points); DEEP[id].examples.push(...examples); };

more("hc-alkanes",
  [["Butane about C2–C3: anti (methyls 180°) is most stable, then gauche (60°, about 4 kJ/mol higher), then the eclipsed forms. Methyl eclipsing methyl is the highest.", "Butane ka C2–C3: anti (methyl 180°) sabse stable, phir gauche (60°, lagbhag 4 kJ/mol upar), phir eclipsed. Methyl-methyl eclipsed sabse upar."]],
  [["Which is more stable, gauche or anti butane, and why?", "Gauche ya anti butane, zyada stable kaun aur kyun?", "Look at the angle between the two methyl groups.|Gauche: 60°, they crowd each other.|Anti: 180°, farthest apart, so anti is more stable.", "Dono methyl ke beech angle dekho.|Gauche: 60°, takraav.|Anti: 180°, sabse door, isliye anti stable."]]);
more("co-aldol",
  [["Benzoin condensation: two aromatic aldehyde molecules join with alcoholic KCN, 2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅.", "Benzoin condensation: alcoholic KCN se do aromatic aldehyde judte hain, 2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅."]]);
more("co-addition",
  [["Methanal with ammonia gives urotropine, 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O, used as a urinary antiseptic.", "Methanal aur ammonia se urotropine, 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O, urinary antiseptic."],
   ["An acetal survives bases but is broken by aqueous acid. That is why it is used to protect a C=O group.", "Acetal base mein bacha rehta hai par aqueous acid use todta hai. Isliye C=O ko bachane mein use hota hai."]]);
more("co-acidrxn",
  [["Hunsdiecker reaction: RCOOAg + Br₂ (in CCl₄) → RBr + CO₂ + AgBr. The product has one carbon less.", "Hunsdiecker reaction: RCOOAg + Br₂ (CCl₄ mein) → RBr + CO₂ + AgBr. Product mein ek carbon kam."]],
  [["Which bromide forms from silver propanoate and bromine?", "Silver propanoate aur bromine se kaunsa bromide?", "Propanoate has three carbons.|CO₂ takes one away.|Bromoethane, C₂H₅Br.", "Propanoate mein teen carbon.|CO₂ ek le jati hai.|Bromoethane, C₂H₅Br."]]);
more("phenol",
  [["Chlorobenzene to phenol with NaOH at 623 K and 300 atm, then acid, is called Dow's process.", "623 K aur 300 atm par NaOH, phir acid se chlorobenzene → phenol ko Dow process kehte hain."]]);
more("b-purify",
  [["In thin layer chromatography, Rf = distance moved by the compound ÷ distance moved by the solvent, both measured from the baseline. It is never more than 1.", "TLC mein Rf = compound ki doori ÷ solvent ki doori, dono baseline se. Yeh 1 se zyada nahi hota."]],
  [["From the baseline a spot moves 3.0 cm and the solvent 5.0 cm. Find Rf.", "Baseline se spot 3.0 cm aur solvent 5.0 cm chala. Rf nikalo.", "Rf = spot distance ÷ solvent distance.|3.0 ÷ 5.0|Rf = 0.6", "Rf = spot ki doori ÷ solvent ki doori.|3.0 ÷ 5.0|Rf = 0.6"]]);
more("b-isomer",
  [["Tautomers are isomers that change into each other by the shift of an H atom and a double bond: keto and enol, amide and imidic acid.", "Tautomer woh isomer hain jo H atom aur double bond ke khisakne se ek doosre mein badalte hain: keto-enol, amide-imidic acid."]]);
more("bio-vitdna",
  [["DNA has adenine, guanine, cytosine and thymine; RNA has uracil in place of thymine. A and G are purines; C, T and U are pyrimidines.", "DNA mein adenine, guanine, cytosine, thymine; RNA mein thymine ki jagah uracil. A, G purine; C, T, U pyrimidine."]],
  [["One strand of DNA reads A T G C. What does the other strand read?", "DNA ki ek strand A T G C hai. Doosri kya?", "A pairs with T (two hydrogen bonds).|G pairs with C (three).|T A C G", "A, T se judta hai (do hydrogen bond).|G, C se (teen).|T A C G"]]);
more("bio-vitdna",
  [["Deficiency list: A night blindness; B₁ beriberi; B₂ cracked lips; B₆ convulsions; B₁₂ pernicious anaemia; C scurvy; D rickets; E fragile red blood cells; K slow blood clotting.", "Kami ki list: A raat mein na dikhna; B₁ beriberi; B₂ hont phatna; B₆ convulsions; B₁₂ pernicious anaemia; C scurvy; D rickets; E kamzor RBC; K khoon der se jamna."]]);
more("bio-carbs",
  [["Haworth drawing of a D sugar: OH on the anomeric carbon down is α, up is β. A six membered ring is a pyranose, a five membered ring a furanose.", "D sugar ka Haworth: anomeric carbon ka OH neeche to α, upar to β. Chhe wali ring pyranose, paanch wali furanose."],
   ["Links: sucrose C1 of α-glucose to C2 of β-fructose; maltose α-1,4 between two glucose; lactose β-1,4 from galactose to glucose.", "Link: sucrose mein α-glucose C1 se β-fructose C2; maltose mein do glucose α-1,4; lactose mein galactose se glucose β-1,4."]],
  [["A glucose ring is drawn with the C1 OH pointing up. Is it α or β?", "Glucose ring mein C1 ka OH upar hai. α hai ya β?", "C1 is the anomeric carbon.|Up means β for a D sugar.|β-D-glucopyranose.", "C1 anomeric carbon hai.|D sugar mein upar matlab β.|β-D-glucopyranose."]]);
more("co-addition",
  [["Semicarbazide gives a semicarbazone: R₂C=O + H₂NNHCONH₂ → R₂C=NNHCONH₂ + H₂O. Only the NH₂ far from C=O attacks.", "Semicarbazide se semicarbazone: R₂C=O + H₂NNHCONH₂ → R₂C=NNHCONH₂ + H₂O. C=O se door wala NH₂ hi hamla karta hai."]]);
more("rx-sn",
  [["Silver oxide: moist Ag₂O turns an alkyl halide into an alcohol; dry Ag₂O turns it into an ether (2RX + Ag₂O → ROR + 2AgX).", "Silver oxide: geela Ag₂O alkyl halide ko alcohol banata hai; sookha Ag₂O ether (2RX + Ag₂O → ROR + 2AgX)."]]);
}
