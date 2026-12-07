// Step animations for the "Go deeper" points of Class 11, Unit 8. Format and loader: point-anim.js.
animatePoints([
["b-structure", "Count σ and π", [
  ["Take ethane. Every single bond is one σ bond: 6 C–H and 1 C–C.", "Ethane lo. Har single bond ek σ bond: 6 C–H aur 1 C–C.", row("CH₃ CH₃"), "7σ, 0π"],
  ["In ethene the double bond is 1σ + 1π.", "Ethene mein double bond 1σ + 1π.", row("CH₂ CH₂", "="), "5σ, 1π"],
  ["In ethyne the triple bond is 1σ + 2π.", "Ethyne mein triple bond 1σ + 2π.", row("CH CH", "#"), "3σ, 2π"]]],
["b-structure", "Hybridisation shortcut", [
  ["Carbon in methane has 4 σ bonds and no lone pair: total 4, so sp³.", "Methane ke carbon par 4 σ bond, lone pair nahi: total 4, yaani sp³.", row("H₃C H"), "4 → sp³"],
  ["Carbon in ethene has 3 σ bonds: total 3, so sp².", "Ethene ke carbon par 3 σ bond: total 3, yaani sp².", row("CH₂ CH₂", "="), "3 → sp²"],
  ["Carbon in ethyne has 2 σ bonds: total 2, so sp.", "Ethyne ke carbon par 2 σ bond: total 2, yaani sp.", row("CH CH", "#"), "2 → sp"],
  ["Nitrogen in ammonia: 3 σ bonds + 1 lone pair = 4, so sp³.", "Ammonia ka nitrogen: 3 σ bond + 1 lone pair = 4, yaani sp³.", apart("NH₃"), "3 + 1 → sp³"]]],
["b-structure", "In allene", [
  ["The middle carbon of allene makes two double bonds. It is sp.", "Allene ka beech wala carbon do double bond banata hai. Woh sp hai.", row("CH₂ C CH₂", "=="), "middle C: sp"],
  ["It has two unhybridised p orbitals at 90° to each other, one for each π bond.", "Iske do bache p orbital aapas mein 90° par hain, har π bond ke liye ek.", row("CH₂ C CH₂", "=="), "π ⊥ π"],
  ["So the two H atoms of one end lie in a plane at 90° to the two H atoms of the other end.", "Isliye ek sire ke do H, doosre sire ke do H se 90° wale plane mein hote hain.", mol("a:C@1,1.4 b:C@2.4,1.4 c:C@3.8,1.4 h1:H@0,0.4 h2:H@0,2.4 h3:H↑@4.8,0.8 h4:H↓@4.8,2", "a=b b=c a-h1 a-h2 c-h3 c-h4"), "planes at 90°"]]],
["b-structure", "A carbocation is sp²", [
  ["Methyl cation: three bonds and an empty p orbital. sp² and flat.", "Methyl cation: teen bond aur ek khali p orbital. sp² aur flat.", apart("CH₃⁺"), "sp², planar"],
  ["Methyl anion: three bonds and one lone pair. sp³ and pyramidal.", "Methyl anion: teen bond aur ek lone pair. sp³, pyramid jaisa.", apart("CH₃⁻"), "sp³, pyramidal"],
  ["Methyl radical: three bonds and one single electron. It is nearly flat.", "Methyl radical: teen bond aur ek akela electron. Lagbhag flat.", apart("CH₃•"), "almost planar"]]],
["b-naming", "The parent chain must contain", [
  ["This molecule has a –COOH group and also a longer carbon path that misses it.", "Is molecule mein –COOH hai, aur ek lamba rasta bhi jo use chhod deta hai.", mol("c:COOH@0,0 a:CH@1.3,1 b:CH₂@2.6,1 d:CH₂@3.9,1 e:CH₃@5.2,1 f:CH₂@1.3,2.4 g:CH₃@2.6,2.4", "c-a a-b b-d d-e a-f f-g"), "which chain?"],
  ["The chain must start at the COOH carbon. The longer path without it is rejected.", "Chain COOH ke carbon se shuru honi chahiye. Use chhodne wala lamba rasta nahi chalega.", row("COOH CH CH₂ CH₂ CH₃"), "pentanoic acid"],
  ["What is left over is named as a branch: 2-ethylpentanoic acid.", "Jo bacha woh branch hai: 2-ethylpentanoic acid.", mol("c:COOH@0,1 a:CH@1.3,1 b:CH₂@2.6,1 d:CH₂@3.9,1 e:CH₃@5.2,1 f:C₂H₅@1.3,2.4", "c-a a-b b-d d-e a-f"), "2-ethylpentanoic acid"]]],
["b-naming", "Carbon of –CHO", [
  ["The carbon inside –CHO, –COOH or –CN belongs to the chain: count it.", "–CHO, –COOH ya –CN ka carbon chain ka hissa hai: use gino.", row("CH₃ CH₂ CHO"), "propanal: 3 C"],
  ["It is at an end, so it is always C-1 and no number is written.", "Yeh sire par hota hai, isliye hamesha C-1 aur number nahi likhte.", row("CH₃ CH₂ COOH"), "propanoic acid"],
  ["CH₃CH₂CN has three carbons: propanenitrile, not ethanenitrile.", "CH₃CH₂CN mein teen carbon: propanenitrile, ethanenitrile nahi.", row("CH₃ CH₂ C N", "--#"), "propanenitrile"]]],
["b-naming", "With both C=C", [
  ["This chain has a double bond at one end and a triple bond at the other.", "Is chain mein ek sire par double bond, doosre par triple bond hai.", row("CH₂ CH CH₂ C CH", "=--#"), "tie"],
  ["Numbering from either end gives the locants 1 and 4.", "Dono taraf se number karne par locant 1 aur 4 hi aate hain.", row("CH₂ CH CH₂ C CH", "=--#"), "{1,4} = {1,4}"],
  ["In a tie the double bond wins the lower number: pent-1-en-4-yne.", "Tie mein chhota number double bond ko: pent-1-en-4-yne.", row("CH₂ CH CH₂ C CH", "=--#"), "pent-1-en-4-yne"]]],
["b-naming", "Compare locant sets", [
  ["One way of numbering gives {2,7,8}, the other gives {3,4,9}.", "Ek taraf se {2,7,8}, doosri taraf se {3,4,9}.", apart("{2,7,8} {3,4,9}", 2.4), "two choices"],
  ["Look only at the first numbers that differ: 2 against 3.", "Sirf pehla alag number dekho: 2 aur 3.", apart("2 3"), "2 < 3"],
  ["So {2,7,8} is correct, although its sum, 17, is bigger than 16.", "Isliye {2,7,8} sahi, chahe uska jod 17, 16 se bada hai.", apart("{2,7,8}"), "first difference, not sum"]]],
["b-isomer", "Degree of unsaturation", [
  ["Take C₆H₆. A saturated open chain with 6 carbons would have 2×6 + 2 = 14 H.", "C₆H₆ lo. 6 carbon ki saturated khuli chain mein 2×6 + 2 = 14 H hote.", apart("C₆H₁₄"), "14 H"],
  ["Eight H are missing. Each ring or π bond removes two.", "Aath H kam hain. Har ring ya π bond do H kam karta hai.", apart("C₆H₆"), "(14 − 6) / 2 = 4"],
  ["Four: in benzene that is one ring and three π bonds.", "Chaar: benzene mein ek ring aur teen π bond.", apart("ring"), "1 ring + 3 π"]]],
["b-isomer", "Ring and chain isomers", [
  ["Propene is an open chain with one double bond: C₃H₆.", "Propene ek double bond wali khuli chain hai: C₃H₆.", row("CH₂ CH CH₃", "="), "C₃H₆"],
  ["Cyclopropane is a three-carbon ring with only single bonds: also C₃H₆.", "Cyclopropane teen carbon ki ring, sirf single bond: yeh bhi C₃H₆.", mol("a:CH₂@1.2,0.4 b:CH₂@0.4,1.9 c:CH₂@2,1.9", "a-b b-c c-a"), "C₃H₆"],
  ["Same formula, one ring and one chain: ring-chain isomers.", "Same formula, ek ring ek chain: ring-chain isomer.", mol("a:·@0,-0.7 b:·@-0.7,0.5 c:·@0.7,0.5 d:·@2,0.4 e:·@3,-0.2 f:·@4,0.4", "a-b b-c c-a d=e e-f"), "cyclopropane ↔ propene"]]],
["b-isomer", "Tautomers are", [
  ["The keto form has C=O and an H on the next carbon.", "Keto form mein C=O hai aur bagal wale carbon par H.", row("CH₃ C CH₃", "-="), "keto form"],
  ["That H moves to oxygen and the double bond shifts to C=C: the enol form.", "Woh H oxygen par jata hai aur double bond C=C ban jata hai: enol form.", mol("a:CH₂@0,1.4 b:C@1.3,1.4 o:OH@1.3,0 c:CH₃@2.6,1.4", "a=b b-o b-c"), "enol form"],
  ["The two keep changing into each other. For propanone the keto form wins by far.", "Dono ek doosre mein badalte rehte hain. Propanone mein keto form bahut zyada.", apart("keto ⇌ enol"), "equilibrium"]]],
["b-isomer", "A meso compound", [
  ["Tartaric acid has two chiral carbons.", "Tartaric acid mein do chiral carbon hain.", row("COOH CHOH CHOH COOH"), "2 chiral C"],
  ["In the meso form one half is the mirror image of the other.", "Meso form mein ek aadha doosre aadhe ka mirror image hai.", mol("a:COOH@1,0 b:C@1,1.1 c:C@1,2.4 d:COOH@1,3.5 e:OH@2.3,1.1 f:OH@2.3,2.4 g:H@0,1.1 h:H@0,2.4", "a-b b-c c-d b-e c-f b-g c-h"), "mirror plane in the middle"],
  ["The two halves rotate light equally in opposite ways, so the total is zero.", "Dono aadhe light ko barabar ulti disha mein ghumate hain, isliye total zero.", apart("+θ −θ"), "optically inactive"]]],
["b-intermediates", "Allylic and benzylic", [
  ["The allyl cation has a positive carbon next to a double bond.", "Allyl cation mein positive carbon double bond ke bagal mein hai.", row("CH₂ CH CH₂⁺", "="), "CH₂=CH–CH₂⁺"],
  ["The π electrons move over, and the charge appears at the other end.", "π electron khisakte hain aur charge doosre sire par dikhta hai.", row("CH₂⁺ CH CH₂", "-="), "⁺CH₂–CH=CH₂"],
  ["Benzyl cation does the same with the ring. A spread charge is a stable charge.", "Benzyl cation ring ke saath yahi karta hai. Phaila hua charge stable hota hai.", arom("CH₂⁺"), "charge shared with the ring"]]],
["b-intermediates", "Carbanion stability", [
  ["A carbanion already has extra electrons on carbon.", "Carbanion ke carbon par pehle se extra electron hain.", apart("CH₃⁻"), "CH₃⁻ most stable"],
  ["Alkyl groups push electrons towards it, which makes it worse.", "Alkyl group aur electron dhakelte hain, jisse halat bigadti hai.", row("CH₃ CH₂⁻"), "1°: less stable"],
  ["Three alkyl groups push the most.", "Teen alkyl group sabse zyada dhakelte hain.", mol("c:C⁻@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "CH₃⁻ > 1° > 2° > 3°"]]],
["b-intermediates", "Carbocations rearrange", [
  ["A secondary cation forms next to a carbon that carries an H.", "Ek 2° cation bana, bagal ke carbon par H hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "2° cation"],
  ["That H moves across with its electron pair: a hydride shift.", "Woh H apne electron pair ke saath khisakta hai: hydride shift.", mol("a:CH₃@0,2 b:CMe@1.4,2 h:H@1.4,0.5 c:CH⁺@2.8,2 d:CH₃@4.2,2", "a-b b-c c-d b-h"), "hydride shift", [["b-h", "c"]]],
  ["The charge is now on a carbon with three alkyl groups: more stable.", "Ab charge teen alkyl wale carbon par hai: zyada stable.", mol("a:CH₃@0,1.4 b:C⁺Me@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "3° cation"]]],
["b-intermediates", "A transition state", [
  ["Reactants climb an energy hill. The very top is the transition state.", "Reactant energy ki pahadi chadhte hain. Sabse upar transition state hai.", apart("A TS‡"), "top of hill"],
  ["There bonds are half made and half broken. It cannot be taken out and bottled.", "Wahan bond aadhe bane, aadhe toote hote hain. Ise nikal kar rakh nahi sakte.", apart("HO···C···Br", 3), "half bonds"],
  ["An intermediate sits in a dip between two hills. It lives for a short time and can sometimes be detected.", "Intermediate do pahadiyon ke beech gaddhe mein hota hai. Thodi der jeeta hai, kabhi pakda bhi ja sakta hai.", apart("TS₁ R⁺ TS₂"), "valley: intermediate"]]],
["b-effects", "Order of influence", [
  ["A group on a ring can pull through the σ bond and give through the π system.", "Ring par laga group σ bond se kheench sakta hai aur π system se de sakta hai.", arom("OH"), "−I and +R"],
  ["In OH or NH₂, resonance wins: the ring becomes richer and reacts faster.", "OH ya NH₂ mein resonance jeetta hai: ring ameer hoti hai, tez react karti hai.", arom("NH₂"), "+R > −I"],
  ["In halogens the pull wins for speed, so the ring is slower, but resonance still sends the new group ortho and para.", "Halogen mein speed ke liye kheench jeetti hai, ring dheemi; par resonance naya group ortho-para hi bhejta hai.", arom("Cl"), "slow, but o/p"]]],
["b-effects", "Ortho effect", [
  ["Put a group right next to –COOH on the benzene ring.", "Benzene ring par –COOH ke theek bagal mein ek group lagao.", arom("COOH", "CH₃"), "o-substituted"],
  ["It pushes the –COOH out of the plane of the ring, so the ring no longer feeds electrons into it.", "Woh –COOH ko ring ke plane se bahar dhakelta hai, to ring use electron nahi de pati.", arom("COOH", "CH₃"), "twisted COOH"],
  ["The acid gives up H⁺ more readily: usually stronger than the meta and para isomers.", "Acid H⁺ aasani se deta hai: aam taur par meta aur para se strong.", arom("COO⁻", "CH₃"), "o- is strongest"]]],
["b-effects", "Resonance needs planarity", [
  ["Resonance needs the p orbitals to stand parallel, side by side.", "Resonance ke liye p orbital parallel, bagal-bagal chahiye.", arom("NMe₂"), "flat: overlap"],
  ["Bulky groups on both sides force the group to twist.", "Dono taraf bade group use ghumne par majboor karte hain.", arom("NMe₂", "Me", "", "Me"), "twisted"],
  ["Now the orbitals do not overlap, and that resonance is lost.", "Ab orbital overlap nahi karte, aur woh resonance khatam.", arom("NMe₂", "Me", "", "Me"), "steric inhibition"]]],
["b-effects", "Heat of hydrogenation", [
  ["Adding H₂ to an alkene gives out heat. A stable alkene starts lower, so it gives out less.", "Alkene mein H₂ jodne par garmi nikalti hai. Stable alkene pehle se neeche hai, isliye kam nikalti hai.", apart("alkene H₂"), "less heat = more stable"],
  ["But-1-ene has one alkyl group on the double bond.", "But-1-ene mein double bond par ek alkyl group.", row("CH₂ CH CH₂ CH₃", "="), "more heat"],
  ["But-2-ene has two. More hyperconjugation, more stable, less heat.", "But-2-ene mein do. Zyada hyperconjugation, zyada stable, kam garmi.", row("CH₃ CH CH CH₃", "-="), "less heat"]]],
["b-purify", "Choose by the property", [
  ["One part evaporates easily and the other does not: sublimation or distillation.", "Ek aasani se udta hai, doosra nahi: sublimation ya distillation.", apart("camphor NaCl", 2), "volatility"],
  ["One dissolves in a hot solvent and the impurity does not: crystallisation.", "Ek garam solvent mein ghulta hai, impurity nahi: crystallisation.", apart("solid solvent", 2), "solubility"],
  ["Parts stick to a surface with different strength: chromatography.", "Hisse surface par alag taakat se chipakte hain: chromatography.", apart("dye paper", 2), "adsorption"]]],
["b-purify", "A mixed melting point", [
  ["You have an unknown solid and a known sample that melt at the same temperature.", "Ek anjaan solid aur ek pehchana sample same temperature par pighalte hain.", apart("unknown known", 2), "same m.p."],
  ["Grind a little of both together and find the melting point of the mixture.", "Dono ko saath peeso aur mixture ka melting point nikalo.", apart("mixture"), "mix"],
  ["Same and sharp: same compound. Lower and spread out: they are different.", "Wahi aur sharp: ek hi compound. Kam aur phaila hua: alag-alag.", apart("same? lower?", 2), "impurity lowers m.p."]]],
["b-purify", "Azeotropes boil", [
  ["Distil ethanol and water: the vapour becomes richer in ethanol.", "Ethanol-paani distil karo: bhaap mein ethanol badhta jata hai.", apart("C₂H₅OH H₂O", 2), "distil"],
  ["At about 95% ethanol, the vapour has the same composition as the liquid.", "Lagbhag 95% ethanol par bhaap aur liquid ki banawat ek jaisi ho jati hai.", apart("95% 95%"), "vapour = liquid"],
  ["So more distillation changes nothing. The last water is removed in another way, for example with a drying agent.", "Isliye aur distil karne se kuch nahi badalta. Bacha paani doosre tareeke se, jaise drying agent se, hatate hain.", apart("CaO H₂O"), "azeotrope"]]],
["b-qual", "Lassaigne", [
  ["Fusing with sodium turns carbon and nitrogen of the compound into NaCN.", "Sodium ke saath fuse karne par compound ke C aur N se NaCN banta hai.", apart("Na C N"), "Na + C + N → NaCN"],
  ["NaCN with FeSO₄ and then Fe³⁺ gives Prussian blue.", "NaCN, FeSO₄ aur phir Fe³⁺ se Prussian blue deta hai.", apart("CN⁻ Fe²⁺ Fe³⁺"), "Prussian blue"],
  ["Hydrazine has nitrogen but no carbon, so no CN⁻ forms: the test is negative.", "Hydrazine mein nitrogen hai par carbon nahi, CN⁻ nahi banta: test negative.", row("H₂N NH₂"), "no C, no CN⁻"]]],
["b-qual", "Beilstein test", [
  ["Heat a copper wire in a flame until it gives no colour.", "Copper wire ko flame mein tab tak garam karo jab tak rang na de.", apart("Cu CuO"), "clean wire"],
  ["Touch the sample and heat again. A copper halide forms and is volatile.", "Sample lagakar phir garam karo. Copper halide banta hai jo udta hai.", apart("Cu X"), "CuX₂ forms"],
  ["A green flame suggests halogen, but some other compounds also give it, so confirm with another test.", "Hari flame halogen ka ishara hai, par kuch aur compound bhi deti hain, isliye doosre test se pakka karo.", apart("green?"), "quick, not specific"]]],
["b-qual", "Sulphuric acid is avoided", [
  ["For sulphur, the sodium extract has S²⁻. We add lead acetate.", "Sulphur ke liye sodium extract mein S²⁻ hota hai. Lead acetate milate hain.", apart("S²⁻ Pb²⁺"), "PbS: black"],
  ["The extract is first acidified with acetic acid.", "Pehle extract ko acetic acid se acidify karte hain.", apart("CH₃COOH"), "correct acid"],
  ["H₂SO₄ would bring SO₄²⁻, and white PbSO₄ would confuse the result.", "H₂SO₄ se SO₄²⁻ aata, aur safed PbSO₄ natija bigad deta.", apart("Pb²⁺ SO₄²⁻"), "white PbSO₄ ✗"]]],
["b-quant", "Convert gas volume", [
  ["In Dumas method the N₂ is collected over water, so the gas also contains water vapour.", "Dumas method mein N₂ paani ke upar jama hoti hai, isliye usme bhaap bhi hai.", apart("N₂ H₂O"), "wet gas"],
  ["Pressure of dry N₂ = total pressure − aqueous tension.", "Sookhi N₂ ka pressure = total pressure − aqueous tension.", apart("N₂"), "p = P − f"],
  ["Then change the volume to STP: p₁V₁/T₁ = p₂V₂/T₂, and use 22400 mL = 28 g.", "Phir STP par badlo: p₁V₁/T₁ = p₂V₂/T₂, aur 22400 mL = 28 g lagao.", apart("STP"), "% N = 28 × V × 100 / (22400 × w)"]]],
["b-quant", "In Kjeldahl", [
  ["The nitrogen of the compound leaves as NH₃ and goes into a known amount of acid.", "Compound ki nitrogen NH₃ ban kar naape hue acid mein jati hai.", apart("NH₃ H⁺"), "NH₃ absorbed"],
  ["HCl takes one NH₃ per molecule.", "HCl ka ek molecule ek NH₃ leta hai.", apart("HCl NH₃"), "1 : 1"],
  ["H₂SO₄ has two H⁺, so it takes two NH₃.", "H₂SO₄ mein do H⁺, isliye do NH₃ leta hai.", apart("H₂SO₄ 2NH₃", 2), "1 : 2"]]],
["b-quant", "Empirical formula", [
  ["A compound has 40% C, 6.7% H and 53.3% O. Divide each by its atomic mass.", "Compound mein 40% C, 6.7% H, 53.3% O. Har ek ko atomic mass se bhaag do.", apart("C H O"), "3.33 : 6.7 : 3.33"],
  ["Now divide all by the smallest number.", "Ab sabko sabse chhote number se bhaag do.", apart("C H O"), "1 : 2 : 1"],
  ["Write them as subscripts: CH₂O.", "Inhe subscript mein likho: CH₂O.", apart("CH₂O"), "empirical formula"]]],
]);
