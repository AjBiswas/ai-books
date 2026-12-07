// Step animations for the "Go deeper" points of alcohols, phenols and ethers. Format and loader: point-anim.js.
animatePoints([
["pehchaan", "An enol", [
  ["An enol has OH on a carbon of a double bond.", "Enol mein OH double bond wale carbon par hota hai.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 o:OH@2.6,1.4", "a=b b-o"), "enol"],
  ["The H moves from oxygen to the other carbon, and the double bond shifts to C=O.", "H oxygen se doosre carbon par jata hai, aur double bond C=O ban jata hai.", row("CH₃ CH O", "-="), "tautomerise"],
  ["C=O is much stronger, so almost everything stays as the carbonyl compound.", "C=O kaafi mazboot hai, isliye lagbhag sab carbonyl compound hi rehta hai.", row("CH₃ CH O", "-="), "ethanal"]]],
["pehchaan", "Alcohols and ethers", [
  ["Ethanol is C₂H₆O: oxygen holds one carbon group and one H.", "Ethanol C₂H₆O hai: oxygen par ek carbon group aur ek H.", row("CH₃ CH₂ OH"), "ethanol"],
  ["Methoxymethane is also C₂H₆O: oxygen sits between two carbons.", "Methoxymethane bhi C₂H₆O: oxygen do carbon ke beech.", row("CH₃ O CH₃"), "ether"],
  ["Same formula, different family: functional isomers. Only the alcohol gives H₂ with sodium.", "Same formula, alag parivar: functional isomer. Sodium se H₂ sirf alcohol deta hai.", apart("Na C₂H₅OH", 2), "Na test"]]],
["pehchaan", "Glycerol has", [
  ["Glycerol is a three-carbon chain with one OH on every carbon.", "Glycerol teen carbon ki chain hai, har carbon par ek OH.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "propane-1,2,3-triol"],
  ["The two end carbons touch only one other carbon: 1°.", "Dono sire wale carbon sirf ek carbon se jude: 1°.", mol("a:1°@0,1.4 b:CH@1.3,1.4 c:1°@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "two 1° OH"],
  ["The middle carbon touches two: 2°.", "Beech wala do se juda: 2°.", mol("a:1°@0,1.4 b:2°@1.3,1.4 c:1°@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "one 2° OH"]]],
["banana", "Acid hydration can rearrange", [
  ["Acid adds H⁺ first, so a carbocation forms.", "Acid pehle H⁺ jodta hai, isliye carbocation banta hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "cation: may shift"],
  ["It can shift to a better cation, so OH lands in a different place.", "Woh behtar cation mein khisak sakta hai, to OH doosri jagah lagta hai.", mol("a:CH₃@0,1.4 b:CMeOH@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "rearranged alcohol"],
  ["Hydroboration adds B and H together with no cation, so nothing moves.", "Hydroboration B aur H ek saath jodta hai, cation banta hi nahi, kuch nahi khisakta.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH₂@2.8,1.4 d:CH₂OH@4.4,1.4", "a-b b-c c-d"), "clean: anti-Markovnikov"]]],
["banana", "Grignard reagents add twice", [
  ["RMgX adds to the ester and the OR' group leaves, giving a ketone.", "RMgX ester par judta hai aur OR' group nikalta hai, ketone banta hai.", apart("RMgX CH₃COOC₂H₅", 2.4), "ketone first", [["p0", "p1"]]],
  ["The ketone is more reactive than the ester, so a second RMgX adds at once.", "Ketone ester se zyada reactive hai, isliye doosra RMgX turant judta hai.", apart("RMgX CH₃COR", 2.2), "second addition", [["p0", "p1"]]],
  ["Water gives a 3° alcohol with two identical R groups.", "Paani se 3° alcohol, jisme do ek jaise R group.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 b:R@1.3,0 d:R@1.3,2.8 o:OH@2.6,1.4", "c-a c-b c-d c-o"), "3° alcohol"]]],
["banana", "NaBH₄ reduces", [
  ["NaBH₄ is a gentle source of H⁻. It reduces aldehydes and ketones.", "NaBH₄ H⁻ ka naram source hai. Aldehyde aur ketone reduce karta hai.", apart("H⁻ CHO"), "→ alcohol", [["p0", "p1"]]],
  ["Esters and acids are left untouched.", "Ester aur acid waise hi rehte hain.", apart("COOR COOH"), "NaBH₄: no change"],
  ["LiAlH₄ is much stronger and reduces all of them.", "LiAlH₄ kaafi strong hai, sabko reduce karta hai.", apart("LiAlH₄ COOH"), "all → alcohol"]]],
["banana", "To plan a Grignard", [
  ["Target: butan-2-ol. Find the carbon carrying OH.", "Target: butan-2-ol. OH wala carbon dhoondo.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 d:CH₃@3.9,1.4 o:OH@1.3,0", "a-b b-c c-d b-o"), "target"],
  ["Cut one C–C bond next to it.", "Uske bagal ka ek C–C bond kaato.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₂@3,1.4 d:CH₃@4.3,1.4 o:OH@1.3,0", "a-b c-d b-o"), "cut here"],
  ["The OH side was an aldehyde, the other side was RMgX: CH₃CHO + C₂H₅MgBr.", "OH wala hissa aldehyde tha, doosra RMgX: CH₃CHO + C₂H₅MgBr.", apart("CH₃CHO C₂H₅MgBr", 2.2), "then H₃O⁺"]]],
["acidity", "Compare acids by their anions", [
  ["Ethoxide keeps the whole negative charge on one oxygen.", "Ethoxide saara negative charge ek oxygen par rakhta hai.", row("C₂H₅ O⁻"), "weak acid"],
  ["Phenoxide shares it with the ring.", "Phenoxide use ring ke saath baant-ta hai.", arom("O⁻"), "stronger"],
  ["Carboxylate shares it equally between two oxygens: stronger still.", "Carboxylate do oxygen mein barabar baant-ta hai: aur strong.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 o:O½⁻@2.6,0.6 p:O½⁻@2.6,2.2", "c-a c-o c-p"), "RCOOH > phenol > ROH"]]],
["acidity", "m-Nitrophenol", [
  ["In o- and p-nitrophenoxide, resonance carries the charge right onto the nitro group.", "o- aur p-nitrophenoxide mein resonance charge ko seedha nitro group tak le jata hai.", arom("O⁻", "", "NO₂"), "para: charge reaches"],
  ["At meta the charge never lands on the carbon holding NO₂.", "Meta par charge kabhi NO₂ wale carbon par nahi aata.", arom("O⁻", "", "", "NO₂"), "meta: does not"],
  ["Meta gets only the inductive pull, so it is the weakest of the three.", "Meta ko sirf inductive khinchav milta hai, isliye teeno mein sabse kamzor.", arom("OH", "", "", "NO₂"), "o, p > m"]]],
["acidity", "o-Nitrophenol boils lower", [
  ["In o-nitrophenol, OH and NO₂ are neighbours and make an H-bond inside the same molecule.", "o-Nitrophenol mein OH aur NO₂ padosi hain, usi molecule ke andar H-bond banta hai.", arom("OH", "NO₂"), "intramolecular"],
  ["So its molecules hardly hold each other: it evaporates easily, even in steam.", "Isliye uske molecule ek doosre ko mushkil se pakadte hain: aasani se udta hai, steam mein bhi.", apart("o o o"), "low b.p."],
  ["p-Nitrophenol H-bonds between molecules, a long chain that is harder to pull apart.", "p-Nitrophenol molecules ke beech H-bond banata hai, lambi chain jo todni mushkil.", apart("p···p···p", 3), "high b.p."]]],
["co", "Dehydration may rearrange", [
  ["Protonated alcohol loses water and a 2° cation forms.", "Protonated alcohol paani chhodta hai, 2° cation banta hai.", mol("a:CH₃@0,1.4 b:CMe₂@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "3,3-dimethylbutan-2-ol"],
  ["A methyl group shifts across and gives a 3° cation.", "Ek methyl group khisakta hai aur 3° cation banta hai.", mol("a:CH₃@0,1.4 b:C⁺Me@1.4,1.4 c:CHMe@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "methyl shift"],
  ["Losing H⁺ now gives the most substituted alkene: 2,3-dimethylbut-2-ene.", "Ab H⁺ nikalne se sabse substituted alkene: 2,3-dimethylbut-2-ene.", mol("a:CH₃@0,1.4 b:CMe@1.4,1.4 c:CMe@2.8,1.4 d:CH₃@4.2,1.4", "a-b b=c c-d"), "2,3-dimethylbut-2-ene"]]],
["co", "SOCl₂ is preferred", [
  ["An alcohol reacts with SOCl₂.", "Alcohol SOCl₂ se react karta hai.", apart("ROH SOCl₂"), "ROH + SOCl₂"],
  ["The by-products are SO₂ and HCl, both gases. They fly off.", "By-product SO₂ aur HCl, dono gas. Ud jate hain.", apart("SO₂↑ HCl↑"), "gases leave"],
  ["What stays is nearly pure alkyl chloride. PCl₅ would leave liquid POCl₃ to separate.", "Jo bacha woh lagbhag shuddh alkyl chloride. PCl₅ se POCl₃ liquid alag karna padta.", apart("RCl"), "pure RCl"]]],
["co", "Conc. HCl alone", [
  ["A 3° alcohol is protonated and loses water very easily.", "3° alcohol protonate hokar aasani se paani chhodta hai.", apart("(CH₃)₃COH H⁺", 2.4), "protonation"],
  ["The 3° cation is stable enough to form at room temperature.", "3° cation itna stable ki room temperature par ban jata hai.", apart("(CH₃)₃C⁺", 2), "stable cation"],
  ["Cl⁻ joins it. No ZnCl₂ or heating is needed.", "Cl⁻ jud jata hai. ZnCl₂ ya garmi ki zaroorat nahi.", apart("(CH₃)₃CCl", 2), "SN1"]]],
["phenol", "In Reimer-Tiemann", [
  ["Chloroform and base give :CCl₂, which attacks the phenoxide ring.", "Chloroform aur base se :CCl₂ banta hai jo phenoxide ring par hamla karta hai.", arom("O⁻"), ":CCl₂"],
  ["After hydrolysis the CHO group is mainly ortho.", "Hydrolysis ke baad CHO group mukhya roop se ortho.", arom("OH", "CHO"), "salicylaldehyde"],
  ["There the OH hydrogen bonds to the C=O inside the same molecule, which holds it comfortably.", "Wahan OH usi molecule ke C=O se H-bond banata hai, jo use aaram se thaamta hai.", arom("OH", "CHO"), "intramolecular H-bond"]]],
["phenol", "Phenol couples", [
  ["In mild alkali, phenol becomes phenoxide.", "Halke alkali mein phenol phenoxide ban jata hai.", arom("O⁻"), "pH about 9–10"],
  ["Phenoxide has a richer ring and attacks the weak electrophile ArN₂⁺ at para.", "Phenoxide ki ring ameer hai aur kamzor electrophile ArN₂⁺ par para se hamla karti hai.", arom("O⁻", "", "N₂Ar"), "coupling at para"],
  ["The product is an orange azo dye.", "Product narangi azo dye hai.", arom("OH", "", "N=NPh"), "p-hydroxyazobenzene"]]],
["phenol", "Phenol does not give", [
  ["The Lucas test needs the C–O bond to break and give a cation.", "Lucas test mein C–O bond toot kar cation banna chahiye.", row("R OH"), "alcohol: R⁺ forms"],
  ["In phenol the oxygen lone pair is shared with the ring, so C–O has some double bond character.", "Phenol mein oxygen ka lone pair ring ke saath baant-ta hai, C–O thoda double bond jaisa.", arom("OH"), "strong C–O"],
  ["It does not break, so no cloudiness appears.", "Woh toot-ta nahi, isliye dhundhlapan nahi aata.", arom("OH"), "no turbidity"]]],
["ether", "Ethers are good solvents", [
  ["A Grignard reagent has Mg that is short of electrons.", "Grignard reagent ke Mg ko electron ki kami hai.", row("R Mg X"), "RMgX"],
  ["Ether oxygen shares its lone pairs with Mg from two sides.", "Ether ki oxygen dono taraf se Mg ko lone pair deti hai.", mol("m:Mg@1.5,1.4 r:R@0,1.4 x:X@3,1.4 a:OEt₂@1.5,0 b:OEt₂@1.5,2.8", "r-m m-x m-a m-b"), "stabilised"],
  ["Ether has no O–H, so it does not destroy the reagent.", "Ether mein O–H nahi, isliye reagent ko khatam nahi karta.", row("C₂H₅ O C₂H₅"), "no acidic H"]]],
["ether", "Old ether can explode", [
  ["In air and light, ether slowly takes up oxygen and forms a peroxide.", "Hawa aur roshni mein ether dheere-dheere oxygen lekar peroxide banata hai.", mol("a:CH₃CH@0,1.4 o:O@1.6,1.4 b:C₂H₅@3,1.4 p:OOH@0,0", "a-o o-b a-p"), "ether hydroperoxide"],
  ["Peroxides boil higher than ether, so they collect in the last drops and can explode.", "Peroxide ether se zyada temperature par ubalta hai, aakhri boondon mein jama hokar phat sakta hai.", apart("residue !"), "do not distil dry"],
  ["Test first with KI: peroxide releases brown iodine.", "Pehle KI se jaancho: peroxide bhoora iodine chhodta hai.", apart("KI I₂"), "I₂ = peroxide present"]]],
["ether", "With a 3° alkyl", [
  ["tert-Butyl methyl ether is first protonated.", "tert-Butyl methyl ether pehle protonate hota hai.", mol("m:CH₃@0,1.4 o:O⁺H@1.3,1.4 c:CMe₃@2.8,1.4", "m-o o-c"), "+ H⁺"],
  ["It breaks to give the stable 3° cation and methanol.", "Toot kar stable 3° cation aur methanol deta hai.", apart("CH₃OH Me₃C⁺", 2), "SN1"],
  ["I⁻ joins the cation: the 3° group gets the halide.", "I⁻ cation se judta hai: halide 3° group ko milta hai.", apart("CH₃OH Me₃CI", 2), "(CH₃)₃CI + CH₃OH"]]],
]);
