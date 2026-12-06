// Step-by-step mechanism animations. NCERT Class 11 Unit 8, plus mechanisms used in later units.
// step = [caption, molecule, arrows (electron movement that leads to the next step), half-headed?]
const m = mol;
const SCENES = [
  { g: "Bond tootna aur intermediates", t: "Homolysis: free radical", steps: [
    ["Cl–Cl bond ke dono electron bond mein hain. Light di jati hai.", m("a:Cl@1,1 b:Cl@2,1", "a-b"), [["a-b", "a"], ["a-b", "b"]], 1],
    ["Har Cl ek-ek electron le jata hai: do Cl• radical. Aadhe teer (fishhook) = ek electron.", m("a:Cl•@0.5,1 b:Cl•@2.5,1")]] },
  { g: "Bond tootna aur intermediates", t: "Heterolysis: ion banna", steps: [
    ["C–Br bond polar hai: Br zyada electronegative.", m("c:(CH₃)₃C@1,1 x:Br@2.5,1", "c-x"), [["c-x", "x"]]],
    ["Dono electron Br le jata hai: carbocation aur Br⁻.", m("c:(CH₃)₃C⁺@0.7,1 x:Br⁻@2.9,1")]] },
  { g: "Bond tootna aur intermediates", t: "Carbocation stability", steps: [
    ["Methyl cation: koi alkyl group nahi. Sabse kam stable.", m("c:C⁺@1.5,1 a:H@0.5,1 b:H@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["1°: ek CH₃ electron dhakelta hai (+I) aur hyperconjugation (3 C–H).", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:H@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["2°: do CH₃, 6 hyperconjugative C–H. Zyada stable.", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:CH₃@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["3°: teen CH₃, 9 C–H. Order: 3° > 2° > 1° > CH₃⁺. Free radical ka bhi yahi order; carbanion ka ulta.", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:CH₃@1.5,0 d:CH₃@2.5,1", "c-a c-b c-d")]] },
  { g: "Electronic effects", t: "Inductive effect", steps: [
    ["Seedhi chain mein sab C–C bond lagbhag non-polar.", m("c3:CH₃@0,1 c2:CH₂@1,1 c1:CH₂@2,1 x:H@3,1", "c3-c2 c2-c1 c1-x")],
    ["H ki jagah Cl: σ electron Cl ki taraf khinchte hain (−I). Asar door jaate hi tezi se ghatta hai.", m("c3:CH₃δδδ+@0,1 c2:CH₂δδ+@1.3,1 c1:CH₂δ+@2.6,1 x:Clδ−@3.8,1", "c3-c2 c2-c1 c1-x")]] },
  { g: "Electronic effects", t: "Resonance: carboxylate ion", steps: [
    ["Ek O double bond mein, doosre par negative charge.", m("r:CH₃@0,1 c:C@1,1 a:O@2,0.2 b:O⁻@2,1.8", "r-c c=a c-b"), [["b", "c-b"], ["c-a", "a"]]],
    ["Electron khisakte hain: ab doosra O double bond mein. Asli molecule dono ke beech hai.", m("r:CH₃@0,1 c:C@1,1 a:O⁻@2,0.2 b:O@2,1.8", "r-c c-a c=b"), [["a", "c-a"], ["c-b", "b"]]],
    ["Resonance hybrid: charge dono O par barabar. Isliye carboxylate stable aur acid strong.", m("r:CH₃@0,1 c:C@1,1 a:O½−@2,0.2 b:O½−@2,1.8", "r-c c-a c-b")]] },
  { g: "Substitution aur elimination", t: "SN2: ek step", steps: [
    ["OH⁻, Br ke ulti taraf se carbon par aata hai.", m("n:HO⁻@0,1 c:C@2,1 a:H@2,0 b:H@1.7,2 d:H@2.5,2 x:Br@3.4,1", "c-a c-b c-d c-x"), [["n", "c"], ["c-x", "x"]]],
    ["Transition state: C–O ban raha hai, C–Br toot raha hai. Teeno H ek plane mein.", m("n:HOδ−@0.6,1 c:C@2,1 a:H@2,0 b:H@2,2 d:H@2.4,1.8 x:Brδ−@3.4,1", "n-c c-a c-b c-d c-x")],
    ["Product ban gaya aur teeno H palat gaye (inversion, chhatri ulti). Rate = k[RX][OH⁻]. Methyl > 1° > 2° > 3°.", m("n:HO@0.8,1 c:C@2,1 a:H@2,0 b:H@2.3,2 d:H@1.5,2 x:Br⁻@3.9,1", "n-c c-a c-b c-d")]] },
  { g: "Substitution aur elimination", t: "SN1: do step", steps: [
    ["Step 1 (dheema): C–Br bond khud tootta hai.", m("c:C@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 x:Br@3.1,1", "c-a c-b c-d c-x"), [["c-x", "x"]]],
    ["Flat (sp²) 3° carbocation. Paani dono taraf se aa sakta hai.", m("c:C⁺@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 x:Br⁻@3.9,1 o:H₂O@3.1,2", "c-a c-b c-d"), [["o", "c"]]],
    ["Alcohol (H⁺ nikalne ke baad). Rate = k[RX]. 3° > 2° > 1°. Chiral carbon par racemisation.", m("c:C@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 o:OH@3.1,1 x:HBr@3.9,2", "c-a c-b c-d c-o")]] },
  { g: "Substitution aur elimination", t: "E2: alcoholic KOH", steps: [
    ["Base beta carbon ka H pakadta hai.", m("n:C₂H₅O⁻@0,0 h:H@1,0.2 b:CH₂@1.3,1.2 a:CH₂@2.5,1.2 x:Br@3.5,1.2", "h-b b-a a-x"), [["n", "h"], ["h-b", "b-a"], ["a-x", "x"]]],
    ["Ek saath: C–H toota, C=C bana, Br⁻ gaya.", m("n:C₂H₅OH@0,0 h:H@0.9,0 b:CH₂@1.3,1.2 a:CH₂@2.5,1.2 x:Br⁻@4,1.2", "b=a")]] },
  { g: "Addition aur ring", t: "Markovnikov addition", steps: [
    ["Propene ka π bond H⁺ par attack karta hai.", m("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H⁺@2.4,0 x:Br⁻@4,1", "m-p p=q"), [["p-q", "h"]]],
    ["H CH₂ par gaya, isliye 2° carbocation bana (1° se zyada stable). Ab Br⁻ attack.", m("m:CH₃@0,1 p:C⁺H@1.2,1 q:CH₂@2.4,1 h:H@2.4,0 x:Br⁻@1.2,2.2", "m-p p-q q-h"), [["x", "p"]]],
    ["2-Bromopropane mukhya product.", m("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,0 x:Br@1.2,2.2", "m-p p-q q-h p-x")]] },
  { g: "Addition aur ring", t: "Electrophilic aromatic substitution", steps: [
    ["Nitrating mixture se NO₂⁺ banta hai. Ring ke π electron us par jate hain.", m("r:ring@1,1 h:H@2.2,1 e:NO₂⁺@3.6,0.3", "r-h"), [["r", "e"]]],
    ["Arenium ion: aromaticity thodi der ke liye gayi. Charge ring mein ghoomta hai.", m("r:ring@1,1 h:H@2.2,1.6 e:NO₂@2.2,0.2 p:+@0,1", "r-h r-e"), [["r-h", "r"]]],
    ["H⁺ nikla, aromaticity wapas: nitrobenzene.", m("r:ring@1,1 e:NO₂@2.2,1 h:H⁺@3.6,1.8", "r-e")]] },
  { g: "Addition aur ring", t: "Free radical chlorination", steps: [
    ["Initiation: light Cl₂ ko do radical mein todti hai.", m("a:Cl@1,1 b:Cl@2,1", "a-b"), [["a-b", "a"], ["a-b", "b"]], 1],
    ["Propagation 1: Cl• methane se H le leta hai.", m("a:Cl•@0,1 h:H@1.4,1 c:CH₃@2.6,1", "h-c")],
    ["HCl aur CH₃• bane.", m("a:Cl@0,1 h:H@1,1 c:CH₃•@2.6,1 d:Cl@3.6,1 e:Cl@4.6,1", "a-h d-e")],
    ["Propagation 2: CH₃• Cl₂ se Cl leta hai, naya Cl• banta hai (chain chalti rehti hai).", m("a:Cl@0,1 h:H@1,1 c:CH₃@2.6,1 d:Cl@3.6,1 e:Cl•@4.8,1", "a-h c-d")]] },
  { g: "Carbonyl aur alcohol", t: "Nucleophilic addition (C=O)", steps: [
    ["Carbonyl carbon δ+. CN⁻ usi par attack karta hai.", m("n:CN⁻@0,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O@2.3,0", "c-a c-b c=o"), [["n", "c"], ["c-o", "o"]]],
    ["Tetrahedral alkoxide ion (sp² se sp³).", m("n:CN@0.7,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O⁻@2.3,0 h:H⁺@3.8,0", "c-n c-a c-b c-o"), [["o", "h"]]],
    ["Cyanohydrin.", m("n:CN@0.7,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O@2.3,0 h:H@3.2,0", "c-n c-a c-b c-o o-h")]] },
  { g: "Carbonyl aur alcohol", t: "Acid dehydration of ethanol", steps: [
    ["Step 1: O ka lone pair H⁺ leta hai (fast).", m("a:CH₃@0,1 b:CH₂@1.2,1 o:OH@2.4,1 h:H⁺@3.8,1", "a-b b-o"), [["o", "h"]]],
    ["Step 2 (sabse dheema): paani nikalta hai.", m("a:CH₃@0,1 b:CH₂@1.2,1 o:OH₂⁺@2.6,1", "a-b b-o"), [["b-o", "o"]]],
    ["Step 3: padosi carbon se H⁺ nikalta hai.", m("a:CH₂@0,1 k:H@0,0 b:CH₂⁺@1.2,1 o:H₂O@3.2,1", "a-k a-b"), [["a-k", "a-b"]]],
    ["Ethene. Acid wapas mil gaya (catalyst).", m("a:CH₂@0,1 k:H⁺@0,0 b:CH₂@1.2,1 o:H₂O@3.2,1", "a=b")]] },
  { g: "Isomerism", t: "Structural isomers", steps: [
    ["C₄H₁₀O: butan-1-ol.", m("a:CH₃@0,1 b:CH₂@1,1 c:CH₂@2,1 d:CH₂@3,1 o:OH@4,1", "a-b b-c c-d d-o")],
    ["Position isomer: butan-2-ol (OH ki jagah badli). Yeh chiral bhi hai.", m("a:CH₃@0,1 b:CH₂@1,1 c:CH@2,1 d:CH₃@3,1 o:OH@2,2", "a-b b-c c-d c-o")],
    ["Chain isomer: 2-methylpropan-1-ol (chain ki shaakha badli).", m("a:CH₃@0,1 c:CH@1,1 b:CH₃@1,2 d:CH₂@2,1 o:OH@3,1", "a-c c-b c-d d-o")],
    ["Functional group isomer: ethoxyethane (alcohol ki jagah ether). Ethyl aur methyl-propyl ether aapas mein metamers.", m("a:CH₃@0,1 b:CH₂@1,1 o:O@2,1 c:CH₂@3,1 d:CH₃@4,1", "a-b b-o o-c c-d")]] },
  { g: "Biomolecules", t: "DNA base pairing", steps: [
    ["Do strand, bases andar ki taraf.", m("a:A@0,0 g:G@1.3,0 c:C@2.6,0 t:T@3.9,0 t2:T@0,2 c2:C@1.3,2 g2:G@2.6,2 a2:A@3.9,2", "a-g g-c c-t t2-c2 c2-g2 g2-a2")],
    ["A–T mein 2 hydrogen bond, G–C mein 3. Isliye strands complementary hain. RNA mein T ki jagah U.", m("a:A@0,0.5 g:G@1.3,0.5 c:C@2.6,0.5 t:T@3.9,0.5 t2:T@0,1.5 c2:C@1.3,1.5 g2:G@2.6,1.5 a2:A@3.9,1.5", "a-g g-c c-t t2-c2 c2-g2 g2-a2 a=t2 g#c2 c#g2 t=a2")]] }
];

// shown above each animation: [what it is and why it matters, exam points, NCERT section to read]
const ABOUT = {
  "Homolysis: free radical": ["Covalent bond do barabar hisson mein tootta hai: har atom ek electron le jata hai. Bante hain free radicals, jinke paas ek akela (unpaired) electron hota hai aur isliye bahut reactive hote hain.", ["Light, heat ya peroxide se hota hai.", "Radical stability: 3° > 2° > 1° > methyl."], "8-7"],
  "Heterolysis: ion banna": ["Bond ke dono electron zyada electronegative atom le jata hai. Ek positive aur ek negative ion banta hai.", ["Polar bond aur polar solvent mein aasan.", "Carbon par + ho to carbocation, − ho to carbanion."], "8-7"],
  "Carbocation stability": ["Carbocation ka carbon electron ka bhookha hai. Jitne zyada alkyl group, utna positive charge phailta hai aur ion stable hota hai.", ["Do wajah: +I effect aur hyperconjugation.", "SN1, E1, Markovnikov addition aur dehydration, sab isi order par chalte hain."], "8-7"],
  "Inductive effect": ["Polar σ bond ka asar chain mein aage khisakta hai. Yeh permanent effect hai aur doori ke saath tezi se kamzor hota hai.", ["−I group acid strength badhata hai.", "+I group (alkyl) base strength aur carbocation stability badhata hai."], "8-7"],
  "Resonance: carboxylate ion": ["Jab π electron ya lone pair ek se zyada jagah phail sake, to ek structure kaafi nahi hota. Asli ion saari structures ka hybrid hai.", ["Resonance mein sirf electron chalte hain, atom nahi.", "Isi wajah se carboxylic acid, alcohol se bahut zyada acidic hai."], "8-7"],
  "SN2: ek step": ["Substitution nucleophilic bimolecular: nucleophile ka aana aur leaving group ka jana ek hi step mein.", ["Rate substrate aur nucleophile dono par depend.", "Inversion of configuration. Bheed kam ho to tez."], "8-7"],
  "SN1: do step": ["Substitution nucleophilic unimolecular: pehle bond tootkar carbocation, phir nucleophile.", ["Dheema step pehla hai, isliye rate sirf substrate par.", "Polar protic solvent aur stable carbocation madad karte hain."], "8-7"],
  "E2: alcoholic KOH": ["Elimination: base beta H leta hai aur usi waqt halide nikalta hai, C=C banta hai.", ["Alcoholic KOH + heat: elimination. Aqueous KOH: substitution.", "Kai alkene ban sakein to Saytzeff wala mukhya."], "8-7"],
  "Markovnikov addition": ["Unsymmetrical alkene par HX judne mein H us carbon par jata hai jahan pehle se zyada H hain.", ["Asli wajah: zyada stable carbocation banta hai.", "HBr + peroxide mein ulta (anti-Markovnikov)."], "8-7"],
  "Electrophilic aromatic substitution": ["Benzene addition ki jagah substitution karta hai, taaki aromatic stability bachi rahe.", ["Teen step: electrophile banna, arenium ion, H⁺ nikalna.", "Nitration, halogenation, sulphonation, Friedel-Crafts isi raaste se."], "8-7"],
  "Free radical chlorination": ["Alkane aur halogen UV light mein chain reaction se react karte hain.", ["Initiation, propagation, termination.", "Side product mein ethane milna is mechanism ka saboot hai."], "8-7"],
  "Nucleophilic addition (C=O)": ["Carbonyl carbon δ+ hai, isliye nucleophile us par judta hai aur π electrons oxygen par chale jate hain.", ["Aldehyde ketone se zyada reactive.", "Carbon sp² (flat) se sp³ (tetrahedral) ban jata hai."], "8-7"],
  "Acid dehydration of ethanol": ["Alcohol se paani nikaal kar alkene banane ka teen-step raasta.", ["Carbocation banna sabse dheema step.", "Aasani: 3° > 2° > 1° alcohol."], "8-7"],
  "Structural isomers": ["Formula same, atoms ke judne ka tareeka alag. Properties bhi alag.", ["Chain, position, functional group aur metamerism.", "C₄H₁₀O mein alcohol aur ether dono aate hain."], "8-6"],
  "DNA base pairing": ["DNA ki do strands bases ke beech hydrogen bonds se judi hain.", ["A=T do bond, G≡C teen bond.", "RNA mein thymine ki jagah uracil."], "8-1"]
};
