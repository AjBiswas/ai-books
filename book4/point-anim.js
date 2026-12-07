// Step-by-step animation for a "Go deeper" point: [topic, start of the English point, steps].
// step = [English, Hinglish, molecule, board, arrows?]. Loaded after extras.js.
// Adds the steps to the point (as p[2]) and makes a lesson named pt-<topic>-<number>.
// also used by point-anim-*.js
function animatePoints(A) {
  for (const [id, start, steps] of A) {
    const i = DEEP[id].points.findIndex(p => p[0].startsWith(start));
    if (i < 0) throw new Error(`animation for a missing point: ${id} "${start}"`);
    DEEP[id].points[i] = [DEEP[id].points[i][0], DEEP[id].points[i][1], steps.length];
    LESSONS[`pt-${id}-${i}`] = { title: tr("Step by step", "Ek-ek step"), beats: steps.map(([en, hi, m, b, a]) => ({ t: tr(en, hi), m, b, a })) };
  }
}
{
const A = [
["x-polymers", "Low density polythene", [
  ["Start with ethene under very high pressure with a little peroxide.", "Ethene, bahut high pressure aur thoda peroxide.", row("CH₂ CH₂", "="), "peroxide, high pressure"],
  ["Free radicals grow the chain in a messy way, so side branches form. Branched chains cannot pack closely: soft, flexible LDP.", "Free radical chain ko bedhange tareeke se badhate hain, isliye branch banti hai. Branched chain paas nahi aa sakti: naram, lachila LDP.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 d:CH₂@3.9,1.4 s:CH₃@1.3,0", "a-b b-c c-d b-s"), "LDP: branched"],
  ["With a Ziegler–Natta catalyst the chain grows straight. Straight chains pack tightly: tough HDP.", "Ziegler–Natta catalyst se chain seedhi badhti hai. Seedhi chain kas kar judti hai: mazboot HDP.", row("CH₂ CH₂ CH₂ CH₂"), "HDP: straight"]]],
["x-polymers", "Natural rubber", [
  ["Natural rubber is a chain of isoprene units, with the chain on the same side of each double bond: cis.", "Natural rubber isoprene units ki chain hai, har double bond par chain ek hi taraf: cis.", row("CH₂ CMe CH CH₂", "-=-"), "cis-polyisoprene"],
  ["The chains are separate and slide past each other: soft and sticky.", "Chain alag-alag hain aur phisalti hain: naram aur chipchipa.", apart("chain chain"), "no cross links"],
  ["Heating with sulphur ties neighbouring chains together. This is vulcanisation: strong and springy.", "Sulphur ke saath garam karne par padosi chain judti hain. Yahi vulcanisation: mazboot aur lachila.", row("chain S S chain"), "sulphur bridges"]]],
["x-polymers", "Thermoplastics soften", [
  ["In a thermoplastic the chains are held only by weak forces.", "Thermoplastic mein chain sirf kamzor force se judi hain.", apart("chain chain"), "weak forces"],
  ["Heat lets them slide: it softens and can be moulded again.", "Garmi se woh phisalti hain: naram, dobara dhal sakta hai.", apart("chain chain"), "polythene, PVC"],
  ["In a thermosetting polymer, heating builds strong bonds between chains. It sets once and cannot be remoulded.", "Thermosetting mein garam karne par chain ke beech mazboot bond bante hain. Ek baar jam gaya to dobara nahi dhalta.", row("chain CH₂ chain"), "bakelite, melamine"]]],
["x-everyday", "Bactericidal drugs", [
  ["Bacteria are multiplying.", "Bacteria badh rahe hain.", apart("germ germ germ"), "infection"],
  ["A bactericidal drug kills them: their number falls.", "Bactericidal dawa unhe maarti hai: ginti ghatti hai.", apart("drug germ"), "penicillin, ofloxacin: kill", [["p0", "p1"]]],
  ["A bacteriostatic drug only stops them from multiplying. The body's defences clear the rest.", "Bacteriostatic dawa sirf unka badhna rokti hai. Baaki shareer saaf karta hai.", apart("drug germ germ"), "erythromycin, tetracycline: stop"]]],
["x-everyday", "Dettol is a mixture", [
  ["Dettol joins two compounds. One is chloroxylenol, a phenol with chlorine and two methyl groups.", "Dettol do compound ka mel hai. Ek chloroxylenol: chlorine aur do methyl wala phenol.", arom("OH", "CH₃", "Cl", "CH₃"), "chloroxylenol"],
  ["The other is terpineol. Together they act as an antiseptic.", "Doosra terpineol. Dono milkar antiseptic.", apart("terpineol"), "Dettol"],
  ["Tincture of iodine, 2–3% iodine in alcohol and water, is also an antiseptic.", "Tincture of iodine, alcohol-paani mein 2–3% iodine, bhi antiseptic hai.", apart("I₂ C₂H₅OH"), "tincture of iodine"]]],
["x-everyday", "Detergents are anionic", [
  ["Every detergent has a long oily tail and a water-loving head. The charge on the head gives the type.", "Har detergent mein lambi tel-pasand poonch aur paani-pasand sir hota hai. Sir ka charge uska prakar batata hai.", row("tail head"), "tail + head"],
  ["Head is negative: anionic, such as sodium lauryl sulphate.", "Sir negative: anionic, jaise sodium lauryl sulphate.", row("C₁₂H₂₅ OSO₃⁻"), "anionic"],
  ["Head is positive: cationic, such as cetyltrimethylammonium bromide.", "Sir positive: cationic, jaise cetyltrimethylammonium bromide.", row("C₁₆H₃₃ N⁺Me₃"), "cationic"],
  ["Head has no charge: non-ionic.", "Sir par charge nahi: non-ionic.", row("tail OH"), "non-ionic"]]],
["hc-alkanes", "Butane about C2–C3", [
  ["Look along the C2–C3 bond. Here the two methyl groups are right on top of each other: highest energy.", "C2–C3 bond ke saath dekho. Yahan dono methyl ek ke upar ek: sabse zyada energy.", mol("a:CH₃@1.4,0 c:C@2,1.5 b:CH₃@2.6,0", "a-c c-b"), "0°: fully eclipsed"],
  ["Turn by 60°. The bonds are staggered, but the methyl groups are still close: gauche.", "60° ghumao. Bond staggered, par methyl abhi paas: gauche.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@3.5,0.7", "a-c c-b"), "60°: gauche"],
  ["At 120° a methyl group eclipses a hydrogen: another high point.", "120° par methyl hydrogen ke saamne: phir ooncha.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@3.4,2.2", "a-c c-b"), "120°: eclipsed"],
  ["At 180° the methyl groups are opposite: anti, the most stable.", "180° par methyl aamne-saamne: anti, sabse stable.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@2,3", "a-c c-b"), "180°: anti"]]],
["co-aldol", "Benzoin condensation", [
  ["Cyanide attacks the carbonyl carbon of one benzaldehyde.", "Cyanide ek benzaldehyde ke carbonyl carbon par hamla karta hai.", apart("CN⁻ PhCHO"), "CN⁻ adds", [["p0", "p1"]]],
  ["The H moves from carbon to oxygen. That carbon is now negative: it can attack, though before it was positive.", "H carbon se oxygen par jata hai. Woh carbon ab negative: pehle δ+ tha, ab hamla kar sakta hai.", mol("p:Ph@0,1.4 c:C⁻@1.4,1.4 o:OH@2.8,1.4 n:CN@1.4,0", "p-c c-o c-n"), "carbanion"],
  ["It attacks the second benzaldehyde.", "Woh doosre benzaldehyde par hamla karta hai.", apart("carbanion PhCHO"), "new C–C bond", [["p0", "p1"]]],
  ["Cyanide leaves. Benzoin has a CHOH next to a C=O.", "Cyanide nikal jata hai. Benzoin mein C=O ke bagal CHOH.", row("Ph CHOH CO Ph"), "benzoin"]]],
["co-addition", "Methanal with ammonia", [
  ["Ammonia adds to methanal.", "Ammonia methanal par judta hai.", apart("NH₃ HCHO"), "addition", [["p0", "p1"]]],
  ["This repeats until each nitrogen holds three CH₂ groups.", "Yeh dohrata hai jab tak har nitrogen par teen CH₂ na ho.", mol("n:N@2,1.4 a:CH₂@0.6,1.4 b:CH₂@3.4,1.4 c:CH₂@2,0", "n-a n-b n-c"), "N(CH₂)₃"],
  ["Four nitrogen atoms and six CH₂ groups close into a cage: urotropine.", "Chaar nitrogen aur chhe CH₂ ek pinjra band karte hain: urotropine.", mol("t:N@2,0 a:CH₂@1,1 b:CH₂@3,1 n:N@0.2,2.2 m:N@3.8,2.2 c:CH₂@2,2.6", "t-a t-b a-n b-m n-c c-m"), "(CH₂)₆N₄"]]],
["co-addition", "An acetal survives", [
  ["Protect: two alcohol molecules turn the C=O into two C–OR bonds, in dry acid.", "Protect karo: sookhe acid mein do alcohol C=O ko do C–OR bond banate hain.", mol("c:C@2,1.4 o:OR@3.4,1.4 p:OR@2,0 r:R@0.6,1.4", "c-o c-p c-r"), "acetal"],
  ["Now a base or a Grignard reagent does something elsewhere in the molecule. The acetal is untouched.", "Ab base ya Grignard molecule mein kahin aur kaam karta hai. Acetal ko kuch nahi.", apart("base acetal"), "stable to base"],
  ["Aqueous acid then gives the C=O back.", "Phir aqueous acid C=O wapas deta hai.", row("R CH O", "-="), "H₃O⁺: C=O back"]]],
["co-addition", "Semicarbazide gives", [
  ["Semicarbazide has two NH₂ groups. The one next to C=O shares its lone pair with that C=O, so it is not free.", "Semicarbazide mein do NH₂. C=O ke paas wale ka lone pair us C=O mein phans jata hai.", row("NH₂ NH CO NH₂"), "two NH₂"],
  ["The far NH₂ attacks the carbonyl carbon of the aldehyde or ketone.", "Door wala NH₂ aldehyde/ketone ke carbonyl carbon par hamla karta hai.", apart("NH₂R R₂C=O"), "attack", [["p0", "p1"]]],
  ["Water leaves and a semicarbazone forms.", "Paani nikalta hai aur semicarbazone banta hai.", row("R₂C N NH CO NH₂", "=---"), "semicarbazone"]]],
["co-acidrxn", "Hunsdiecker reaction", [
  ["Take the silver salt of an acid and bromine.", "Acid ka silver salt aur bromine lo.", apart("RCOOAg Br₂"), "in CCl₄"],
  ["Silver leaves as AgBr. An acyl hypobromite forms.", "Silver AgBr bankar nikalta hai. Acyl hypobromite banta hai.", row("R CO O Br"), "RCOOBr"],
  ["The weak O–Br bond breaks and CO₂ escapes, leaving an alkyl radical.", "Kamzor O–Br bond tootta hai, CO₂ nikalti hai, alkyl radical bachta hai.", apart("R• CO₂"), "radical"],
  ["The radical takes bromine. The product has one carbon less than the acid.", "Radical bromine leta hai. Product mein acid se ek carbon kam.", row("R Br"), "RBr"]]],
["phenol", "Chlorobenzene to phenol", [
  ["The C–Cl bond on a ring is short and strong, so mild alkali does nothing.", "Ring ka C–Cl bond chhota aur mazboot, isliye halke alkali se kuch nahi.", arom("Cl"), "inert normally"],
  ["At 623 K and 300 atm, NaOH forces chlorine out and sodium phenoxide forms.", "623 K, 300 atm par NaOH chlorine ko nikal deta hai: sodium phenoxide.", arom("ONa"), "623 K, 300 atm"],
  ["Acid then frees phenol. This industrial route is Dow's process.", "Phir acid phenol deta hai. Industry ka yeh raasta Dow process.", arom("OH"), "Dow's process"]]],
["b-purify", "In thin layer chromatography", [
  ["A spot of the mixture is put on the baseline.", "Mixture ka dhabba baseline par.", mol("f:front@2,0 s:spot@2,3", ""), "start"],
  ["The solvent climbs the plate and carries each compound a different distance.", "Solvent plate par chadhta hai aur har compound ko alag doori le jata hai.", mol("f:front@2,0.2 s:spot@2,1.4 b:base@0.4,3", ""), "solvent rising"],
  ["Divide the spot's distance by the solvent's distance, both from the baseline. For 3 cm and 5 cm, Rf = 0.6.", "Spot ki doori ko solvent ki doori se bhaag do, dono baseline se. 3 cm aur 5 cm ho to Rf = 0.6.", mol("f:5cm@2,0 s:3cm@2,1.4 b:base@2,3", ""), "Rf = 3/5 = 0.6"]]],
["b-isomer", "Tautomers are isomers", [
  ["Propanone is a ketone: C=O, and hydrogens on the carbon next to it.", "Propanone ketone hai: C=O, aur bagal wale carbon par hydrogen.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@4,1.4", "a-c c=o c-b b-h"), "keto"],
  ["One H moves from carbon to oxygen, and the double bond shifts to C=C.", "Ek H carbon se oxygen par jata hai, aur double bond C=C ban jata hai.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@2.8,0", "a-c c-o c=b o-h"), "enol"],
  ["The two forms keep changing into each other. The keto form is far more common.", "Dono ek doosre mein badalte rehte hain. Keto form kahin zyada hoti hai.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@4,1.4", "a-c c=o c-b b-h"), "keto ⇌ enol"]]],
["bio-vitdna", "DNA has adenine", [
  ["DNA uses four bases: A and G are the larger purines, C and T the smaller pyrimidines.", "DNA mein chaar base: A aur G bade purine, C aur T chhote pyrimidine.", apart("A G C T"), "DNA"],
  ["A pairs with T through two hydrogen bonds.", "A, T se do hydrogen bond se judta hai.", row("A T", "="), "A=T"],
  ["G pairs with C through three.", "G, C se teen se.", row("G C", "#"), "G≡C"],
  ["RNA replaces thymine with uracil.", "RNA mein thymine ki jagah uracil.", apart("A G C U"), "RNA"]]],
["bio-vitdna", "Deficiency list", [
  ["Fat soluble vitamins: A (night blindness), D (rickets), E (fragile red cells), K (slow clotting).", "Fat soluble: A (raat mein na dikhna), D (rickets), E (kamzor RBC), K (khoon der se jamna).", apart("A D E K"), "fat soluble"],
  ["Water soluble B group: B₁ beriberi, B₂ cracked lips, B₆ convulsions, B₁₂ pernicious anaemia.", "Water soluble B group: B₁ beriberi, B₂ hont phatna, B₆ convulsions, B₁₂ pernicious anaemia.", apart("B₁ B₂ B₆ B₁₂"), "water soluble"],
  ["Vitamin C: scurvy, bleeding gums. Water soluble ones are not stored much, so they are needed regularly.", "Vitamin C: scurvy, masoodon se khoon. Water soluble zyada jama nahi hote, isliye roz chahiye.", apart("C scurvy"), "vitamin C"]]],
["bio-carbs", "Haworth drawing", [
  ["Open glucose has an aldehyde at C1 and an OH at C5.", "Khuli glucose mein C1 par aldehyde aur C5 par OH.", row("C1HO chain C5OH"), "open form"],
  ["The C5 oxygen attacks C1 and a six membered ring closes: pyranose. C1 is now the anomeric carbon.", "C5 ki oxygen C1 par hamla karti hai, chhe wali ring: pyranose. C1 ab anomeric carbon.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4", "o-a a-b b-c c-d d-e e-o"), "ring"],
  ["OH on C1 pointing down is α.", "C1 ka OH neeche: α.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4 h:OH@4.6,2.8", "o-a a-b b-c c-d d-e e-o a-h"), "α: down"],
  ["Pointing up it is β.", "Upar ho to β.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4 h:OH@4.6,0.2", "o-a a-b b-c c-d d-e e-o a-h"), "β: up"]]],
["bio-carbs", "Links: sucrose", [
  ["A glycosidic link is an oxygen bridge between two sugar units, formed with loss of water.", "Glycosidic link do sugar ke beech oxygen ka pul hai, paani nikal kar banta hai.", row("sugar O sugar"), "– H₂O"],
  ["Sucrose: C1 of glucose to C2 of fructose. Both anomeric carbons are used, so it is non-reducing.", "Sucrose: glucose C1 se fructose C2. Dono anomeric carbon band, isliye non-reducing.", row("Glc O Fru"), "C1–C2: non-reducing"],
  ["Maltose: α-1,4 between two glucose units. One anomeric carbon stays free: reducing.", "Maltose: do glucose ke beech α-1,4. Ek anomeric carbon free: reducing.", row("Glc O Glc"), "α-1,4: reducing"],
  ["Lactose: β-1,4 from galactose to glucose: also reducing.", "Lactose: galactose se glucose β-1,4: yeh bhi reducing.", row("Gal O Glc"), "β-1,4: reducing"]]],
["rx-sn", "Silver oxide", [
  ["Moist Ag₂O behaves like silver hydroxide and supplies OH⁻.", "Geela Ag₂O silver hydroxide jaisa hai aur OH⁻ deta hai.", apart("OH⁻ R X"), "moist Ag₂O", [["p0", "p1"]]],
  ["The product is an alcohol, and silver halide precipitates.", "Product alcohol, aur silver halide precipitate.", row("R OH"), "ROH + AgX↓"],
  ["Dry Ag₂O has no water: its oxygen joins two alkyl groups.", "Sookhe Ag₂O mein paani nahi: uski oxygen do alkyl jodti hai.", row("R O R"), "dry: ether"]]],
];

animatePoints(A);
}
