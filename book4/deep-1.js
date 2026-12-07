// Depth for each topic: extra animation types, deeper points, and worked examples revealed step by step.
// point = [English, Hinglish]; example = [question en, question hi, steps en, steps hi] with steps separated by "|"
const DEEP = {};
const deep = (id, widgets, points, examples) => { DEEP[id] = { widgets, points, examples }; };

deep("b-structure", [["threeD", ["methane", "ethene", "ethyne", "benzene"]]], [
  ["Count σ and π quickly: every single bond is 1σ, a double bond 1σ + 1π, a triple bond 1σ + 2π.", "σ aur π jaldi gino: single bond 1σ, double 1σ + 1π, triple 1σ + 2π."],
  ["Hybridisation shortcut: count σ bonds + lone pairs on the atom. 4 means sp³, 3 means sp², 2 means sp.", "Hybridisation shortcut: atom par σ bonds + lone pairs gino. 4 = sp³, 3 = sp², 2 = sp."],
  ["In allene, CH₂=C=CH₂, the two CH₂ planes are at 90° to each other because the two π bonds are perpendicular.", "Allene CH₂=C=CH₂ mein dono CH₂ ke plane 90° par hote hain, kyunki dono π bond perpendicular hain."],
  ["A carbocation is sp², a carbanion (CH₃⁻) is sp³ with a lone pair, a methyl radical is nearly planar.", "Carbocation sp², carbanion (CH₃⁻) lone pair ke saath sp³, methyl radical lagbhag planar."]
], [
  ["Hybridisation of each carbon in CH₃–CH=CH–C≡N?", "CH₃–CH=CH–C≡N mein har carbon ka hybridisation?", "CH₃ has 4 σ bonds: sp³|Each CH of C=C has 3 σ bonds: sp²|C of C≡N has 2 σ bonds: sp", "CH₃ par 4 σ bond: sp³|C=C ke dono CH par 3 σ bond: sp²|C≡N wale C par 2 σ bond: sp"],
  ["How many σ and π bonds in CH₂=CH–C≡CH?", "CH₂=CH–C≡CH mein kitne σ aur π?", "C–C σ bonds: 3|C–H σ bonds: 2 + 1 + 1 = 4|π: one in C=C and two in C≡C = 3|Answer: 7 σ, 3 π", "C–C σ: 3|C–H σ: 2 + 1 + 1 = 4|π: C=C ka 1, C≡C ke 2 = 3|Jawab: 7 σ, 3 π"]
]);
deep("b-naming", [], [
  ["The parent chain must contain the principal functional group, even if a longer chain exists without it.", "Parent chain mein principal functional group hona hi chahiye, chahe usse lambi chain doosri ho."],
  ["Carbon of –CHO, –COOH and –CN is counted in the chain and is C-1.", "–CHO, –COOH aur –CN ka carbon chain mein gina jata hai aur wahi C-1 hai."],
  ["With both C=C and C≡C and equal numbering both ways, the double bond gets the lower number.", "C=C aur C≡C dono ho aur numbering barabar pade, to double bond ko chhota number."],
  ["Compare locant sets at the first point of difference, not by their sum.", "Locant sets ko pehle fark par compare karo, jod (sum) se nahi."]
], [
  ["Name CH₂=CH–CH₂–CH(OH)–CH₃", "Naam batao: CH₂=CH–CH₂–CH(OH)–CH₃", "Principal group is –OH: suffix -ol|Number from the end nearer –OH: OH on C-2|Double bond then starts at C-4|Pent-4-en-2-ol", "Principal group –OH: suffix -ol|–OH ke paas wale sire se number: OH C-2 par|Double bond C-4 se shuru|Pent-4-en-2-ol"],
  ["Name OHC–CH₂–CH₂–COOH", "Naam batao: OHC–CH₂–CH₂–COOH", "–COOH outranks –CHO, so it is C-1|The chain has 4 carbons: butanoic acid|The CHO carbon is C-4, named as oxo|4-Oxobutanoic acid", "–COOH, –CHO se upar, isliye C-1|Chain 4 carbon: butanoic acid|CHO wala carbon C-4, prefix oxo|4-Oxobutanoic acid"]
]);
deep("b-isomer", [["threeD", ["mirrorA", "mirrorB"]]], [
  ["Degree of unsaturation for CₓHᵧ = (2x + 2 − y) / 2. It tells how many rings plus π bonds exist.", "Degree of unsaturation = (2x + 2 − y) / 2. Isse rings + π bonds ki ginti milti hai."],
  ["Ring and chain isomers share formulas: cyclopropane and propene are both C₃H₆.", "Ring aur chain isomer ka formula same ho sakta hai: cyclopropane aur propene dono C₃H₆."],
  ["Tautomers are a special functional isomerism in equilibrium, such as keto and enol forms.", "Tautomers equilibrium mein rehne wale functional isomer hain, jaise keto aur enol."],
  ["A meso compound has chiral carbons but is optically inactive because of internal symmetry (tartaric acid).", "Meso compound mein chiral carbon hote hain par andar ki symmetry se optically inactive (tartaric acid)."]
], [
  ["How many structural alcohols have formula C₄H₁₀O?", "C₄H₁₀O ke kitne alcohol isomer?", "Straight chain: butan-1-ol, butan-2-ol|Branched: 2-methylpropan-1-ol, 2-methylpropan-2-ol|Four alcohols", "Seedhi chain: butan-1-ol, butan-2-ol|Branched: 2-methylpropan-1-ol, 2-methylpropan-2-ol|Chaar alcohol"],
  ["Does butan-2-ol show optical isomerism?", "Kya butan-2-ol optical isomerism dikhata hai?", "C-2 carries H, OH, CH₃ and C₂H₅|All four differ, so C-2 is chiral|Yes: two enantiomers", "C-2 par H, OH, CH₃ aur C₂H₅|Chaaron alag, C-2 chiral|Haan: do enantiomer"]
]);
deep("b-intermediates", [["energy", ["sn1", "sn2"]]], [
  ["Allylic and benzylic cations and radicals are extra stable because resonance spreads the charge or electron.", "Allylic aur benzylic cation/radical resonance ki wajah se extra stable."],
  ["Carbanion stability runs opposite to carbocations: CH₃⁻ > 1° > 2° > 3°.", "Carbanion stability carbocation ke ulti: CH₃⁻ > 1° > 2° > 3°."],
  ["Carbocations rearrange by a hydride or methyl shift whenever a more stable cation results.", "Zyada stable cation banta ho to carbocation hydride ya methyl shift se rearrange karta hai."],
  ["A transition state is the top of a hill and cannot be isolated; an intermediate sits in a valley.", "Transition state pahaad ki choti hai, alag nahi kar sakte; intermediate ghaati mein hota hai."]
], [
  ["Which is more stable: CH₂=CH–CH₂⁺ or CH₃CH₂CH₂⁺?", "Kaun zyada stable: CH₂=CH–CH₂⁺ ya CH₃CH₂CH₂⁺?", "Both look primary|The allyl cation has resonance: charge on both end carbons|The allyl cation is far more stable", "Dono 1° dikhte hain|Allyl cation mein resonance: charge dono kinare|Allyl cation bahut zyada stable"],
  ["(CH₃)₂CH–CH₂⁺ forms in a reaction. What happens next?", "(CH₃)₂CH–CH₂⁺ banta hai. Aage?", "It is a 1° cation next to a CH carbon|A hydride shifts from that carbon|A 3° cation, (CH₃)₃C⁺, results", "Yeh 1° cation hai, bagal mein CH|Wahan se hydride shift|3° cation (CH₃)₃C⁺ banta hai"]
]);
deep("b-effects", [["bars", ["pka", "pkb"]]], [
  ["Order of influence when effects compete is usually resonance over inductive; halogens on benzene are the famous exception for reactivity.", "Effects takraayein to aam taur par resonance, inductive par bhaari; benzene par halogen reactivity mein mashhoor exception."],
  ["Ortho effect: ortho-substituted benzoic acids are usually stronger than the meta and para isomers.", "Ortho effect: ortho-substituted benzoic acid aksar meta aur para se zyada strong."],
  ["Resonance needs planarity: if a group is twisted out of the ring plane, its resonance is lost (steric inhibition).", "Resonance ke liye planarity chahiye: group twist ho jaye to resonance khatam (steric inhibition)."],
  ["Heat of hydrogenation falls as an alkene gets more stable: more alkyl groups, more hyperconjugation.", "Alkene jitna stable, heat of hydrogenation utni kam: zyada alkyl, zyada hyperconjugation."]
], [
  ["Arrange by acid strength: CH₃COOH, FCH₂COOH, ClCH₂COOH", "Acid strength ka kram: CH₃COOH, FCH₂COOH, ClCH₂COOH", "−I of F > Cl, and CH₃ is +I|Stronger −I stabilises the anion more|FCH₂COOH > ClCH₂COOH > CH₃COOH", "F ka −I, Cl se zyada; CH₃ +I hai|Zyada −I se anion zyada stable|FCH₂COOH > ClCH₂COOH > CH₃COOH"],
  ["Which butene is most stable: but-1-ene, cis- or trans-but-2-ene?", "Sabse stable butene: but-1-ene, cis ya trans but-2-ene?", "But-2-enes have more α C–H than but-1-ene|In cis the two CH₃ crowd each other|trans > cis > but-1-ene", "But-2-ene mein α C–H zyada|cis mein do CH₃ takraate hain|trans > cis > but-1-ene"]
]);
deep("b-purify", [], [
  ["Choose by the property that differs: volatility, solubility, boiling point or adsorption.", "Method us property se chuno jisme fark hai: volatility, solubility, boiling point ya adsorption."],
  ["A mixed melting point that stays sharp and unchanged shows two samples are the same compound.", "Mixed melting point sharp aur same rahe to dono sample ek hi compound hain."],
  ["Azeotropes boil unchanged and cannot be separated by ordinary distillation (95% ethanol and water).", "Azeotrope bina badle ubalte hain, saadharan distillation se alag nahi hote (95% ethanol-paani)."]
], [
  ["A solvent moves 8 cm and a spot moves 2 cm. Find Rf.", "Solvent 8 cm chala, spot 2 cm. Rf?", "Rf = distance of substance / distance of solvent|= 2 / 8|= 0.25", "Rf = substance ki doori / solvent ki doori|= 2 / 8|= 0.25"],
  ["How would you separate o- and p-nitrophenol?", "o- aur p-nitrophenol alag kaise karoge?", "o-isomer has intramolecular H-bonding and is volatile|p-isomer molecules stick to each other|Use steam distillation: o comes over", "o mein intramolecular H-bond, volatile|p molecules aapas mein judte hain|Steam distillation: o ud kar aata hai"]
]);
deep("b-qual", [], [
  ["Lassaigne's test needs carbon along with nitrogen: hydrazine (no carbon) gives a negative nitrogen test.", "N test ke liye carbon bhi chahiye: hydrazine mein carbon nahi, isliye N test negative."],
  ["Beilstein test (green flame on copper wire) is a quick halogen check but not specific.", "Beilstein test (copper wire par hari lau) halogen ka jaldi test hai, par specific nahi."],
  ["Sulphuric acid is avoided in the sulphur test because it would give lead sulphate, a white precipitate.", "S test mein H₂SO₄ nahi lete, warna safed lead sulphate aa jayega."]
], [
  ["An extract gives blood red colour with Fe³⁺ but no Prussian blue. Which elements?", "Extract Fe³⁺ se blood red deta hai, Prussian blue nahi. Kaunse element?", "Blood red means thiocyanate, SCN⁻|SCN⁻ needs both N and S|Both nitrogen and sulphur are present", "Blood red matlab SCN⁻|SCN⁻ ke liye N aur S dono|Dono maujood hain"],
  ["Why boil the extract with HNO₃ before AgNO₃?", "AgNO₃ se pehle HNO₃ ke saath kyun ubaalte hain?", "CN⁻ and S²⁻ also precipitate with Ag⁺|HNO₃ removes them as HCN and H₂S|Only halide is left to test", "CN⁻ aur S²⁻ bhi Ag⁺ se precipitate dete hain|HNO₃ unhe HCN, H₂S bana kar hata deta hai|Sirf halide bachta hai"]
]);
deep("b-quant", [], [
  ["Convert gas volume to STP before using the Dumas formula, and subtract aqueous tension first.", "Dumas formula se pehle volume ko STP par lao, aur aqueous tension ghatao."],
  ["In Kjeldahl, moles of NH₃ = moles of acid used × its basicity.", "Kjeldahl mein NH₃ ke mole = kharch acid ke mole × basicity."],
  ["Empirical formula: divide each percentage by atomic mass, then by the smallest value.", "Empirical formula: har % ko atomic mass se bhaag do, phir sabse chhote se."]
], [
  ["A compound has C 40%, H 6.67%, O 53.33%. Empirical formula?", "C 40%, H 6.67%, O 53.33%. Empirical formula?", "Moles: C 40/12 = 3.33, H 6.67/1 = 6.67, O 53.33/16 = 3.33|Divide by 3.33: C 1, H 2, O 1|CH₂O", "Mole: C 40/12 = 3.33, H 6.67/1 = 6.67, O 53.33/16 = 3.33|3.33 se bhaag: C 1, H 2, O 1|CH₂O"],
  ["0.2 g of an organic compound gives 0.188 g AgBr. %Br?", "0.2 g compound se 0.188 g AgBr. %Br?", "AgBr = 188 g/mol contains 80 g Br|Br in sample = 80 × 0.188 / 188 = 0.08 g|%Br = 0.08 × 100 / 0.2 = 40%", "188 g AgBr mein 80 g Br|Br = 80 × 0.188 / 188 = 0.08 g|%Br = 0.08 × 100 / 0.2 = 40%"]
]);
deep("hc-alkanes", [["newman"], ["bars", ["bpAlkane"]]], [
  ["Monochlorination gives as many isomers as there are different kinds of hydrogen.", "Monochlorination se utne isomer, jitne alag tarah ke hydrogen."],
  ["Bromination is selective: H removal by Br• is endothermic, so its transition state resembles the radical, and 3° wins clearly.", "Bromination selective hai: Br• ka H nikalna endothermic hai, isliye transition state radical jaisa hota hai aur 3° saaf jeetta hai."],
  ["Octane number rises with branching: 2,2,4-trimethylpentane is rated 100.", "Branching se octane number badhta hai: 2,2,4-trimethylpentane ki rating 100."]
], [
  ["How many monochloro isomers does 2-methylbutane give?", "2-methylbutane ke kitne monochloro isomer?", "(CH₃)₂CH–CH₂–CH₃ has four kinds of H|The two CH₃ on C-2 are equivalent|Four isomers", "(CH₃)₂CH–CH₂–CH₃ mein chaar tarah ke H|C-2 ke dono CH₃ barabar|Chaar isomer"],
  ["Which C₅H₁₂ gives only one monochloride?", "Kaunsa C₅H₁₂ sirf ek monochloride deta hai?", "All 12 H must be equivalent|Only 2,2-dimethylpropane fits", "Saare 12 H barabar hone chahiye|Sirf 2,2-dimethylpropane"]
]);
deep("hc-alkenes", [["energy", ["cat"]]], [
  ["Addition of Br₂ is anti: the two Br enter from opposite faces. H₂ on a metal is syn.", "Br₂ ka addition anti hai: dono Br ulti taraf se. Metal par H₂ syn judta hai."],
  ["Markovnikov is really a statement about the more stable carbocation, so watch for rearrangements.", "Markovnikov asal mein stable carbocation ki baat hai, isliye rearrangement par nazar rakho."],
  ["Ozonolysis in reverse: join the two C=O carbons to rebuild the alkene.", "Ozonolysis ulta socho: dono C=O carbon jod do, alkene mil jayega."]
], [
  ["3-Methylbut-1-ene + HCl: major product?", "3-methylbut-1-ene + HCl: major product?", "H⁺ gives a 2° cation at C-2|A hydride shifts from C-3 to give a 3° cation|2-Chloro-2-methylbutane (rearranged)", "H⁺ se C-2 par 2° cation|C-3 se hydride shift: 3° cation|2-Chloro-2-methylbutane (rearranged)"],
  ["An alkene gives only propanone on ozonolysis. Identify it.", "Ozonolysis se sirf propanone. Alkene?", "Two molecules of propanone come from one alkene|Join the two carbonyl carbons|(CH₃)₂C=C(CH₃)₂, 2,3-dimethylbut-2-ene", "Ek alkene se do propanone|Dono carbonyl carbon jodo|(CH₃)₂C=C(CH₃)₂"]
]);
deep("hc-alkynes", [["threeD", ["ethyne", "ethene"]]], [
  ["Acidity test order: water > alcohol > terminal alkyne > ammonia > alkene > alkane.", "Acidity: paani > alcohol > terminal alkyne > ammonia > alkene > alkane."],
  ["Acetylide ions are nucleophiles: with a 1° halide they lengthen the carbon chain.", "Acetylide ion nucleophile hai: 1° halide ke saath chain lambi karta hai."],
  ["Alkynes add electrophiles more slowly than alkenes because the vinyl cation is poorly stabilised.", "Alkyne par electrophilic addition alkene se dheema, kyunki vinyl cation kam stable."]
], [
  ["Make but-2-yne from ethyne.", "Ethyne se but-2-yne banao.", "NaNH₂ then CH₃I gives propyne|NaNH₂ again, then CH₃I|But-2-yne", "NaNH₂ phir CH₃I: propyne|Dobara NaNH₂, phir CH₃I|But-2-yne"],
  ["How do you tell but-1-yne from but-2-yne?", "But-1-yne aur but-2-yne mein fark kaise?", "Only a terminal alkyne has ≡C–H|Add ammoniacal AgNO₃|But-1-yne gives a white precipitate", "≡C–H sirf terminal alkyne mein|Ammoniacal AgNO₃ daalo|But-1-yne safed precipitate dega"]
]);
deep("hc-benzene", [["threeD", ["benzene"]]], [
  ["Resonance energy of benzene is about 150 kJ/mol: hydrogenation releases that much less than expected.", "Benzene ki resonance energy lagbhag 150 kJ/mol: hydrogenation mein utni heat kam nikalti hai."],
  ["Cyclopentadienyl anion and cycloheptatrienyl cation are aromatic with 6 π electrons.", "Cyclopentadienyl anion aur cycloheptatrienyl cation 6 π ke saath aromatic."],
  ["Friedel-Crafts alkylation tends to over-substitute and rearrange; acylation then Clemmensen avoids both.", "FC alkylation mein over-substitution aur rearrangement; acylation phir Clemmensen se dono se bachte hain."],
  ["With two groups, the stronger activator decides where the next one goes.", "Do group hon to zyada activating wala agli jagah tay karta hai."]
], [
  ["Make n-propylbenzene from benzene.", "Benzene se n-propylbenzene banao.", "Direct alkylation rearranges to isopropylbenzene|Acylate with CH₃CH₂COCl / AlCl₃|Reduce C=O with Zn–Hg / HCl", "Seedha alkylation isopropylbenzene deta hai|CH₃CH₂COCl / AlCl₃ se acylation|Zn–Hg / HCl se C=O reduce"],
  ["m-Nitrochlorobenzene from benzene: which step first?", "Benzene se m-nitrochlorobenzene: pehle kya?", "The final groups are meta to each other|–NO₂ directs meta, –Cl directs o/p|Nitrate first, then chlorinate", "Dono group meta chahiye|–NO₂ meta director, –Cl o/p|Pehle nitration, phir chlorination"]
]);
deep("rx-basics", [["bars", ["bond"]]], [
  ["Dipole moment CH₃Cl > CH₃F: the shorter C–F bond outweighs fluorine's higher electronegativity.", "Dipole moment CH₃Cl > CH₃F: C–F bond chhota hai, isliye."],
  ["Among isomeric halides the most branched boils lowest and often melts highest.", "Isomer halides mein sabse branched ka b.p. sabse kam, m.p. aksar zyada."],
  ["Iodoalkanes darken in light because they release iodine.", "Iodoalkane roshni mein iodine chhodkar gehre ho jate hain."]
], [
  ["Best way to make 1-iodopropane from 1-chloropropane?", "1-chloropropane se 1-iodopropane?", "Halogen exchange is the tool|NaI in dry acetone|NaCl precipitates and drives it forward (Finkelstein)", "Halogen exchange karo|Dry acetone mein NaI|NaCl precipitate hota hai (Finkelstein)"],
  ["Why can CH₃F not be made by direct fluorination?", "CH₃F seedhe fluorination se kyun nahi?", "Fluorination is violently exothermic|It cannot be controlled|Use the Swarts reaction instead", "Fluorination bahut tez exothermic|Control nahi hota|Swarts reaction use karo"]
]);
deep("rx-sn", [["energy", ["sn1", "sn2"]], ["bars", ["bond"]]], [
  ["Neopentyl halides are 1° yet barely react by SN2: the bulk next door blocks the back side.", "Neopentyl halide 1° hote hue bhi SN2 mushkil se: bagal ki bheed peeche ka raasta rokti hai."],
  ["Polar aprotic solvents (DMSO, acetone) speed SN2 because they leave the nucleophile bare.", "Polar aprotic solvent (DMSO, acetone) nucleophile ko khula chhodkar SN2 tez karte hain."],
  ["Inversion does not always flip R to S: priorities of the new group can differ.", "Inversion se R hamesha S nahi banta: naye group ki priority alag ho sakti hai."]
], [
  ["Order for SN2: CH₃Br, (CH₃)₂CHBr, (CH₃)₃CBr, C₂H₅Br", "SN2 ka kram: CH₃Br, (CH₃)₂CHBr, (CH₃)₃CBr, C₂H₅Br", "SN2 depends on crowding|Methyl is the most open, 3° the most blocked|CH₃Br > C₂H₅Br > (CH₃)₂CHBr > (CH₃)₃CBr", "SN2 bheed par depend|Methyl sabse khula, 3° sabse band|CH₃Br > C₂H₅Br > (CH₃)₂CHBr > (CH₃)₃CBr"],
  ["Why does benzyl chloride react fast by SN1?", "Benzyl chloride SN1 mein tez kyun?", "Loss of Cl⁻ gives C₆H₅CH₂⁺|The ring delocalises the charge|A stable cation forms easily", "Cl⁻ nikalne par C₆H₅CH₂⁺|Ring charge phaila deta hai|Stable cation aasani se banta hai"]
]);
deep("rx-elim", [["energy", ["sn2"]]], [
  ["A bulky base such as potassium tert-butoxide gives the less substituted (Hofmann) alkene.", "Bhaari base (potassium tert-butoxide) kam substituted (Hofmann) alkene deta hai."],
  ["E2 needs the β-H and the leaving group anti to each other.", "E2 mein β-H aur leaving group ulti taraf (anti) hone chahiye."],
  ["Higher temperature favours elimination over substitution.", "Zyada temperature elimination ko favour karta hai."],
  ["A Grignard cannot be made if the molecule also carries –OH, –NH₂ or C=O.", "Molecule mein –OH, –NH₂ ya C=O ho to Grignard nahi ban sakta."]
], [
  ["Convert 1-bromopropane to 2-bromopropane.", "1-bromopropane se 2-bromopropane banao.", "Eliminate with alcoholic KOH: propene|Add HBr without peroxide (Markovnikov)|2-Bromopropane", "Alcoholic KOH se propene|Bina peroxide HBr (Markovnikov)|2-Bromopropane"],
  ["How do you turn C₂H₅Br into C₂H₅D?", "C₂H₅Br se C₂H₅D kaise?", "Make the Grignard with Mg in dry ether|Add D₂O|C₂H₅D forms", "Dry ether mein Mg se Grignard|D₂O daalo|C₂H₅D milta hai"]
]);
deep("rx-aryl", [], [
  ["With –NO₂ at o and p, chlorobenzene hydrolyses at far lower temperatures; three nitro groups allow warm water.", "o/p par –NO₂ se hydrolysis kam temperature par; teen nitro ho to garam paani kaafi."],
  ["Benzyl chloride is not an aryl halide: its Cl is on sp³ carbon and substitutes easily.", "Benzyl chloride aryl halide nahi: Cl sp³ carbon par hai, aasani se hat-ta hai."],
  ["The para product usually dominates over ortho because it is less crowded.", "Para product aksar ortho se zyada, kyunki bheed kam."]
], [
  ["Which gives a precipitate with AgNO₃: C₆H₅Cl or C₆H₅CH₂Cl?", "AgNO₃ se precipitate kaun: C₆H₅Cl ya C₆H₅CH₂Cl?", "A precipitate needs free Cl⁻|Benzyl chloride ionises to a stable cation|Only C₆H₅CH₂Cl precipitates", "Precipitate ke liye Cl⁻ chahiye|Benzyl chloride stable cation deta hai|Sirf C₆H₅CH₂Cl"],
  ["Make toluene from chlorobenzene.", "Chlorobenzene se toluene banao.", "Use Wurtz-Fittig|C₆H₅Cl + CH₃Cl + 2Na in dry ether|Toluene", "Wurtz-Fittig lagao|C₆H₅Cl + CH₃Cl + 2Na, dry ether|Toluene"]
]);
deep("rx-poly", [], [
  ["Chloroform is stored with about 1% ethanol, which turns any phosgene into harmless ethyl carbonate.", "Chloroform mein thoda ethanol milate hain, jo phosgene ko ethyl carbonate bana deta hai."],
  ["The ozone problem is a chain: one Cl• destroys many O₃ molecules before it is removed.", "Ozone ki dikkat chain hai: ek Cl• bahut saare O₃ todta hai."]
], [
  ["How is chloroform's purity checked before use?", "Chloroform shuddh hai, kaise jaanchein?", "Impure chloroform contains HCl from phosgene formation|Add AgNO₃|A white precipitate shows it has decomposed", "Kharab chloroform mein HCl hota hai|AgNO₃ daalo|Safed precipitate matlab kharab"],
  ["Why is DDT found in higher animals?", "DDT bade jaanwaron mein kyun milta hai?", "It breaks down very slowly|It is fat soluble and stored|It accumulates up the food chain", "Bahut dheere tootta hai|Fat mein ghulta aur jama hota hai|Food chain mein badhta jata hai"]
]);
