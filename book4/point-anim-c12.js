// Step animations for the "Go deeper" points of carbonyls, amines and biomolecules. Format and loader: point-anim.js.
animatePoints([
["co-basics", "Resonance in C=O", [
  ["In C=O, oxygen pulls the π electrons strongly.", "C=O mein oxygen π electron zor se kheenchti hai.", row("C O", "="), "C=O"],
  ["A second form has C⁺ and O⁻, and it contributes to the real molecule.", "Doosra form C⁺ aur O⁻ wala hai, jo asli molecule mein hissa deta hai.", row("C⁺ O⁻"), "charge separation"],
  ["So the carbonyl dipole is much larger than that of the C–O bonds in an ether.", "Isliye carbonyl ka dipole ether ke C–O bond se kaafi bada.", row("R O R"), "C=O > C–O–C"]]],
["co-basics", "DIBAL-H", [
  ["At low temperature DIBAL-H gives one H⁻ to the ester.", "Low temperature par DIBAL-H ester ko ek hi H⁻ deta hai.", apart("H⁻ RCOOR'", 2), "−78 °C", [["p0", "p1"]]],
  ["The intermediate stays locked to aluminium and does not fall apart yet.", "Intermediate aluminium se bandha rehta hai, abhi toot-ta nahi.", mol("c:CHR@1.3,1.4 o:OAl@0,0.4 p:OR'@2.6,0.4", "c-o c-p"), "held"],
  ["Water then releases the aldehyde, with no reducing agent left to go further.", "Phir paani aldehyde chhodta hai, aage reduce karne wala kuch bacha nahi.", row("R CHO"), "aldehyde"]]],
["co-basics", "Dialkylcadmium", [
  ["Start with an acyl chloride and an organometallic reagent.", "Acyl chloride aur organometallic reagent se shuru karo.", apart("RCOCl R'₂Cd", 2), "2RCOCl + R'₂Cd"],
  ["R'₂Cd is mild: it attacks the very reactive acyl chloride.", "R'₂Cd naram hai: bahut reactive acyl chloride par hamla karta hai.", apart("R'⁻ RCOCl", 2), "→ ketone", [["p0", "p1"]]],
  ["It leaves the ketone alone. A Grignard would add again and give an alcohol.", "Ketone ko chhod deta hai. Grignard dobara judkar alcohol bana deta.", row("R CO R'"), "stops at ketone"]]],
["co-addition", "Electron-withdrawing groups", [
  ["The nucleophile looks for a positive carbonyl carbon.", "Nucleophile positive carbonyl carbon dhoondta hai.", arom("CHO"), "benzaldehyde"],
  ["–NO₂ pulls electrons away, so that carbon becomes more positive: faster.", "–NO₂ electron kheenchta hai, carbon aur positive: tez.", arom("CHO", "", "NO₂"), "p-nitro: fastest"],
  ["–CH₃ pushes electrons in: slower.", "–CH₃ electron deta hai: dheema.", arom("CHO", "", "CH₃"), "NO₂ > H > CH₃"]]],
["co-addition", "Imine formation", [
  ["A little acid protonates C=O and makes the carbon easier to attack.", "Thoda acid C=O ko protonate karke carbon par hamla aasan karta hai.", apart("C=O⁺H"), "acid activates"],
  ["Too much acid turns the amine into RNH₃⁺, which has no lone pair to attack with.", "Zyada acid amine ko RNH₃⁺ bana deta hai, jiske paas hamla karne ko lone pair nahi.", apart("RNH₃⁺ ✗"), "amine used up"],
  ["So the middle, about pH 4–5, is fastest.", "Isliye beech ka, lagbhag pH 4–5, sabse tez.", apart("pH4–5"), "best of both"]]],
["co-addition", "Chloral forms", [
  ["Most aldehyde hydrates lose water again at once.", "Zyadatar aldehyde ke hydrate turant paani wapas chhod dete hain.", apart("RCH(OH)₂", 2), "unstable"],
  ["In chloral, CCl₃ pulls electrons hard, so C=O is uncomfortable and water adds readily.", "Chloral mein CCl₃ zor se kheenchta hai, C=O asahaj, paani aasani se judta hai.", row("CCl₃ CH O", "-="), "very electron poor C"],
  ["The hydrate stays: chloral hydrate can be isolated.", "Hydrate tika rehta hai: chloral hydrate alag kiya ja sakta hai.", mol("c:CH@1.3,1.4 a:CCl₃@0,1.4 o:OH@2.6,0.6 p:OH@2.6,2.2", "c-a c-o c-p"), "CCl₃CH(OH)₂"]]],
["co-redox", "α-Hydroxy ketones", [
  ["A ketone with OH on the next carbon.", "Ketone jiske bagal wale carbon par OH.", mol("a:R@0,1.4 b:C@1.3,1.4 o:O@1.3,0 c:CH₂OH@2.8,1.4", "a-b b=o b-c"), "α-hydroxy ketone"],
  ["In alkali it can shift H atoms and change through an enediol into an aldehyde.", "Alkali mein H khisak kar enediol ke raaste aldehyde ban sakta hai.", mol("a:R@0,1.4 b:CHOH@1.5,1.4 c:CHO@3,1.4", "a-b b-c"), "aldehyde form"],
  ["That aldehyde reduces Tollens and Fehling. This is why fructose tests positive.", "Woh aldehyde Tollens aur Fehling ko reduce karta hai. Isiliye fructose positive aata hai.", apart("Ag↓ Cu₂O↓", 2), "positive test"]]],
["co-redox", "Methanoic acid reduces", [
  ["Methanoic acid has an H directly on the C=O carbon, like an aldehyde.", "Methanoic acid mein C=O wale carbon par seedha H, aldehyde jaisa.", mol("c:C@1.3,1.4 h:H@0,1.4 o:O@1.3,0 p:OH@2.6,1.4", "c-h c=o c-p"), "H–COOH"],
  ["That part can be oxidised further, giving CO₂ and water.", "Woh hissa aur oxidise ho sakta hai: CO₂ aur paani.", apart("CO₂ H₂O"), "oxidised"],
  ["Silver ion is reduced to a silver mirror. Ethanoic acid cannot do this.", "Silver ion silver mirror banta hai. Ethanoic acid yeh nahi kar sakta.", apart("Ag⁺ → Ag"), "silver mirror"]]],
["co-redox", "Iodoform is also given", [
  ["Butan-2-ol has the unit CH₃CH(OH)–.", "Butan-2-ol mein CH₃CH(OH)– hissa hai.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:C₂H₅@3,1.4", "a-b b-c"), "CH₃CH(OH)R"],
  ["I₂ in NaOH first oxidises it to a methyl ketone.", "NaOH mein I₂ pehle use methyl ketone mein oxidise karta hai.", row("CH₃ CO C₂H₅"), "oxidation"],
  ["The methyl ketone then gives yellow CHI₃.", "Phir methyl ketone peela CHI₃ deta hai.", apart("CHI₃↓ C₂H₅COO⁻", 2.4), "yellow precipitate"]]],
["co-aldol", "To read an aldol", [
  ["The product is a β-hydroxy aldehyde.", "Product β-hydroxy aldehyde hai.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:CH₂@3,1.4 d:CHO@4.3,1.4", "a-b b-c c-d"), "β α"],
  ["Cut the bond between the α and β carbons.", "α aur β carbon ke beech ka bond kaato.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:CH₂@3.4,1.4 d:CHO@4.7,1.4", "a-b c-d"), "cut Cα–Cβ"],
  ["The β part was the C=O, the α part gave the H: two molecules of ethanal.", "β wala hissa C=O tha, α wale ne H diya: ethanal ke do molecule.", apart("CH₃CHO CH₃CHO", 2.2), "starting materials"]]],
["co-aldol", "Cross aldol is useful", [
  ["Benzaldehyde has no α-H, so it can only be attacked.", "Benzaldehyde mein α-H nahi, isliye sirf hamla jhel sakta hai.", arom("CHO"), "no α-H"],
  ["Ethanal has α-H, so it supplies the enolate.", "Ethanal mein α-H hai, woh enolate deta hai.", apart("⁻CH₂CHO C₆H₅CHO", 2.4), "enolate attacks", [["p0", "p1"]]],
  ["One main product, and heating gives cinnamaldehyde.", "Ek mukhya product, garam karne par cinnamaldehyde.", arom("CH=CHCHO"), "Claisen–Schmidt"]]],
["co-aldol", "In crossed Cannizzaro", [
  ["Neither formaldehyde nor benzaldehyde has an α-H.", "Formaldehyde aur benzaldehyde dono mein α-H nahi.", apart("HCHO C₆H₅CHO", 2), "conc. NaOH"],
  ["OH⁻ adds fastest to formaldehyde, the least crowded one, which then gives away H⁻.", "OH⁻ sabse tez formaldehyde par judta hai, sabse khula, aur wahi H⁻ deta hai.", apart("HCHO OH⁻"), "H⁻ donor", [["p1", "p0"]]],
  ["So formaldehyde becomes formate and benzaldehyde becomes benzyl alcohol.", "To formaldehyde formate banta hai aur benzaldehyde benzyl alcohol.", apart("HCOO⁻ C₆H₅CH₂OH", 2.4), "formate + benzyl alcohol"]]],
["co-acids", "The closer an electron", [
  ["A Cl atom pulls electrons through the chain, helping the carboxylate ion.", "Cl atom chain se electron kheench kar carboxylate ion ki madad karta hai.", row("Cl CH₂ COO⁻"), "−I effect"],
  ["Right next to COOH the help is large.", "COOH ke theek bagal mein madad badi.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CHCl@2.6,1.4 d:COOH@4,1.4", "a-b b-c c-d"), "2-chloro: strong"],
  ["The effect fades quickly with every extra bond.", "Har extra bond ke saath asar tezi se ghat-ta hai.", mol("a:CH₂Cl@0,1.4 b:CH₂@1.5,1.4 c:CH₂@2.8,1.4 d:COOH@4.1,1.4", "a-b b-c c-d"), "4-chloro: weak"]]],
["co-acids", "Carboxylic acids show doubled", [
  ["In benzene there is nothing for the acid to H-bond with except another acid.", "Benzene mein acid ko H-bond ke liye doosre acid ke siva koi nahi.", apart("RCOOH RCOOH", 2), "non-polar solvent"],
  ["Two molecules lock together with two H-bonds.", "Do molecule do H-bond se jud jate hain.", mol("a:R@0,1.4 b:C@1,1.4 o:O@2,0.5 p:OH@2,2.3 q:HO@3.6,0.5 s:O@3.6,2.3 c:C@4.6,1.4 d:R@5.6,1.4", "a-b b=o b-p c-q c=s c-d"), "dimer"],
  ["The solution counts one particle for two molecules, so the molar mass looks doubled.", "Solution do molecule ko ek particle ginta hai, isliye molar mass dugna dikhta hai.", apart("(RCOOH)₂", 2), "≈ 2 × M"]]],
["co-acids", "Both C–O bonds", [
  ["The acid has one C=O and one C–OH, of different lengths.", "Acid mein ek C=O aur ek C–OH, alag lambai.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O@2.4,0.5 p:OH@2.4,2.3", "c-a c=o c-p"), "unequal"],
  ["After H⁺ leaves, the charge and the π bond can be drawn on either oxygen.", "H⁺ jane ke baad charge aur π bond kisi bhi oxygen par bana sakte hain.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O⁻@2.4,0.5 p:O@2.4,2.3", "c-a c-o c=p"), "two equal forms"],
  ["The real ion is the average: two identical bonds.", "Asli ion dono ka ausat: do ek jaise bond.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O½⁻@2.4,0.5 p:O½⁻@2.4,2.3", "c-a c-o c-p"), "equal C–O"]]],
["co-acidrxn", "In Fischer esterification", [
  ["Label the alcohol's oxygen with ¹⁸O and mix with the acid and H⁺.", "Alcohol ki oxygen par ¹⁸O ka nishan lagao, acid aur H⁺ milao.", apart("RCOOH R'¹⁸OH", 2.2), "isotope label"],
  ["The alcohol oxygen attacks the carbonyl carbon, and the acid's OH leaves as water.", "Alcohol ki oxygen carbonyl carbon par hamla karti hai, acid ka OH paani ban kar nikalta hai.", apart("¹⁸O C OH", 1.4), "C–OH of acid breaks", [["p0", "p1"]]],
  ["The label is found in the ester, not in the water.", "Nishan ester mein milta hai, paani mein nahi.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O@1.3,0 p:¹⁸OR'@2.8,1.4", "c-a c=o c-p"), "water O from the acid"]]],
["co-acidrxn", "Reactivity of derivatives", [
  ["Acyl chloride: Cl pulls electrons and gives little back. Most reactive.", "Acyl chloride: Cl kheenchta hai, wapas kam deta hai. Sabse reactive.", row("R CO Cl"), "fastest"],
  ["Anhydride, then ester: oxygen gives back more electrons to the carbonyl carbon.", "Phir anhydride, phir ester: oxygen carbonyl carbon ko zyada electron lautati hai.", row("R CO OR'"), "middle"],
  ["Amide: nitrogen gives back the most. Least reactive.", "Amide: nitrogen sabse zyada lautata hai. Sabse kam reactive.", row("R CO NH₂"), "Cl > anhydride > ester > amide"]]],
["co-acidrxn", "β-Keto acids", [
  ["A β-keto acid has C=O two carbons away from –COOH.", "β-Keto acid mein C=O, –COOH se do carbon door.", mol("a:R@0,1.4 b:CO@1.3,1.4 c:CH₂@2.6,1.4 d:COOH@4,1.4", "a-b b-c c-d"), "β-keto acid"],
  ["A six-membered ring forms inside the molecule, and CO₂ breaks away on gentle heating.", "Molecule ke andar chhe member wala ring banta hai aur halki garmi par CO₂ nikalta hai.", apart("CO₂↑ enol", 2), "decarboxylation"],
  ["The enol turns into a ketone.", "Enol ketone ban jata hai.", row("R CO CH₃"), "methyl ketone"]]],
["am-basics", "Gabriel and Hoffmann", [
  ["Ammonia with alkyl halide keeps reacting: 1°, 2°, 3° and a salt.", "Ammonia alkyl halide se baar-baar react karta hai: 1°, 2°, 3° aur salt.", apart("1° 2° 3° 4°"), "mixture"],
  ["Gabriel: phthalimide can take only one alkyl group on N.", "Gabriel: phthalimide ke N par sirf ek alkyl lag sakta hai.", apart("N⁻ R X"), "only 1°", [["p0", "p1"]]],
  ["Hoffmann: the amide turns into a 1° amine only.", "Hoffmann: amide se sirf 1° amine banta hai.", row("R NH₂"), "pure 1° amine"]]],
["am-basics", "Track the carbon count", [
  ["Start with a nitrile: three carbons, one of them in CN.", "Nitrile se shuru: teen carbon, ek CN mein.", row("CH₃ CH₂ C N", "--#"), "3 C"],
  ["Reducing it keeps every carbon.", "Reduce karne par har carbon rehta hai.", row("CH₃ CH₂ CH₂ NH₂"), "3 C → propan-1-amine"],
  ["Hoffmann on propanamide removes the C=O carbon.", "Propanamide par Hoffmann C=O wala carbon hata deta hai.", row("CH₃ CH₂ NH₂"), "3 C → 2 C"]]],
["am-basics", "Amines invert", [
  ["An amine with three different groups and a lone pair looks chiral.", "Teen alag group aur lone pair wala amine chiral dikhta hai.", mol("n:N@1.5,1 a:R@0,2 b:R'@1.5,2.6 c:R\"@3,2", "n-a n-b n-c"), "pyramid"],
  ["The pyramid flips inside out, like an umbrella in wind.", "Pyramid ulat jata hai, jaise hawa mein chhatri.", mol("n:N@1.5,2 a:R@0,1 b:R'@1.5,0.4 c:R\"@3,1", "n-a n-b n-c"), "its mirror image"],
  ["It flips so fast that the two forms cannot be separated.", "Itni tez palat-ta hai ki dono form alag nahi kiye ja sakte.", apart("⇌ ⇌ ⇌"), "cannot resolve"]]],
["am-basicity", "Benzylamine is much stronger", [
  ["In aniline the lone pair of N is next to the ring and spreads into it.", "Aniline mein N ka lone pair ring ke bagal mein hai aur usme phail jata hai.", arom("NH₂"), "weak base"],
  ["In benzylamine a CH₂ separates N from the ring.", "Benzylamine mein CH₂ N ko ring se alag rakhta hai.", arom("CH₂NH₂"), "no resonance"],
  ["The lone pair stays on N, ready to take H⁺.", "Lone pair N par hi, H⁺ lene ko taiyar.", arom("CH₂NH₃⁺"), "strong base"]]],
["am-basicity", "p-Methoxyaniline", [
  ["Start with aniline for comparison.", "Tulna ke liye aniline.", arom("NH₂"), "reference"],
  ["–OCH₃ pushes electrons into the ring and towards N: more basic.", "–OCH₃ ring aur N ki taraf electron dhakelta hai: zyada basic.", arom("NH₂", "", "OCH₃"), "stronger"],
  ["–NO₂ pulls the lone pair out strongly: far less basic.", "–NO₂ lone pair ko zor se kheenchta hai: bahut kam basic.", arom("NH₂", "", "NO₂"), "much weaker"]]],
["am-basicity", "Amides are barely basic", [
  ["An amide has N next to C=O.", "Amide mein N, C=O ke bagal mein hai.", row("R CO NH₂"), "amide"],
  ["The N lone pair shifts towards oxygen.", "N ka lone pair oxygen ki taraf khisakta hai.", mol("a:R@0,1.4 c:C@1.3,1.4 o:O⁻@1.3,0 n:N⁺H₂@2.8,1.4", "a-c c-o c=n"), "resonance"],
  ["Little is left on N to catch a proton.", "Proton pakadne ko N par kam hi bachta hai.", row("R CO NH₂"), "very weak base"]]],
["am-tests", "Hinsberg separates", [
  ["Shake the mixture with benzenesulphonyl chloride and alkali. 1° and 2° react, 3° does not.", "Mixture ko benzenesulphonyl chloride aur alkali ke saath hilao. 1° aur 2° react karte hain, 3° nahi.", apart("1° 2° 3°"), "PhSO₂Cl, KOH"],
  ["Only the 1° product still has an H on N, so alkali dissolves it.", "Sirf 1° ke product mein N par H bachta hai, isliye alkali mein ghulta hai.", apart("PhSO₂N⁻R K⁺", 3), "1°: dissolves"],
  ["The 2° product stays solid, and the 3° amine can be distilled off.", "2° ka product thos rehta hai, aur 3° amine distil kar sakte hain.", apart("solid 3°", 2), "three separated"]]],
["am-tests", "Aromatic 1° amines", [
  ["Treat aniline with NaNO₂ and HCl at 0–5 °C: a diazonium salt.", "Aniline ko 0–5 °C par NaNO₂ aur HCl do: diazonium salt.", arom("N₂⁺Cl⁻"), "stable when cold"],
  ["Add alkaline β-naphthol: an orange-red dye appears.", "Alkaline β-naphthol milao: narangi-laal dye.", apart("ArN₂⁺ naphthol", 2.2), "coupling", [["p1", "p0"]]],
  ["An aliphatic diazonium salt breaks at once, giving N₂ and no dye.", "Aliphatic diazonium salt turant toot jata hai: N₂ nikalti hai, dye nahi.", apart("RN₂⁺ N₂↑", 2), "no dye"]]],
["am-tests", "To get p-nitroaniline", [
  ["Direct nitration protonates aniline and gives much meta product. So first acetylate.", "Seedha nitration aniline ko protonate karke kaafi meta deta hai. Isliye pehle acetylate.", arom("NHCOCH₃"), "step 1: (CH₃CO)₂O"],
  ["Nitrate the protected ring: mainly para.", "Protected ring ko nitrate karo: zyadatar para.", arom("NHCOCH₃", "", "NO₂"), "step 2: HNO₃/H₂SO₄"],
  ["Hydrolyse to free the NH₂ again.", "Hydrolyse karke NH₂ wapas lao.", arom("NH₂", "", "NO₂"), "step 3: p-nitroaniline"]]],
["am-diazo", "Diazonium salts are the gateway", [
  ["The diazonium group can leave as N₂, a very good leaving group.", "Diazonium group N₂ ban kar nikal sakta hai, bahut achha leaving group.", arom("N₂⁺"), "ArN₂⁺"],
  ["KI gives ArI. HBF₄ and heat give ArF.", "KI se ArI. HBF₄ aur garmi se ArF.", apart("ArI ArF"), "halides"],
  ["CuCN gives ArCN, warm water gives ArOH.", "CuCN se ArCN, garam paani se ArOH.", apart("ArCN ArOH"), "CN and OH"]]],
["am-diazo", "To remove –NH₂", [
  ["Aniline directs three bromine atoms to 2, 4 and 6.", "Aniline teen bromine 2, 4 aur 6 par bhejta hai.", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline"],
  ["Diazotise the NH₂.", "NH₂ ko diazotise karo.", arom("N₂⁺", "Br", "Br", "Br"), "NaNO₂/HCl, cold"],
  ["H₃PO₂ replaces N₂⁺ with H: 1,3,5-tribromobenzene, which direct bromination cannot give.", "H₃PO₂ N₂⁺ ki jagah H lagata hai: 1,3,5-tribromobenzene, jo seedhe bromination se nahi banta.", arom("H", "Br", "Br", "Br"), "1,3,5-tribromobenzene"]]],
["am-diazo", "Coupling happens para", [
  ["The diazonium ion is a weak and bulky electrophile.", "Diazonium ion kamzor aur bada electrophile hai.", arom("OH"), "phenol + ArN₂⁺"],
  ["It takes the roomy para position.", "Woh khuli para jagah leta hai.", arom("OH", "", "N=NAr"), "para"],
  ["If para is already filled, it goes ortho.", "Para bhara ho to ortho jata hai.", arom("OH", "N=NAr", "CH₃"), "ortho"]]],
["bio-carbs", "Mutarotation", [
  ["α-Glucose in water slowly opens into the chain form.", "Paani mein α-glucose dheere-dheere khul kar chain banta hai.", apart("α chain", 2), "ring opens"],
  ["The chain can close again with the C1 OH on either side.", "Chain dobara band hoti hai, C1 ka OH kisi bhi taraf.", apart("chain β", 2), "closes as β"],
  ["The rotation of light changes until the mixture settles at +52.7°.", "Light ka rotation badalta hai jab tak mixture +52.7° par na tik jaye.", apart("α ⇌ β"), "+112° and +19° → +52.7°"]]],
["bio-carbs", "Glucose and mannose", [
  ["Glucose: look at the OH at C-2 and at C-4.", "Glucose: C-2 aur C-4 ke OH dekho.", row("C1 C2 C3 C4 C5 C6"), "glucose"],
  ["Flip only C-2 and you have mannose.", "Sirf C-2 palto, mannose.", row("C1 C2* C3 C4 C5 C6"), "mannose: C-2 epimer"],
  ["Flip only C-4 and you have galactose.", "Sirf C-4 palto, galactose.", row("C1 C2 C3 C4* C5 C6"), "galactose: C-4 epimer"]]],
["bio-carbs", "Starch and cellulose", [
  ["Both are long chains of glucose.", "Dono glucose ki lambi chain hain.", row("Glc Glc Glc Glc"), "same unit"],
  ["Starch uses α links: the chain coils, and our enzymes can cut it.", "Starch mein α link: chain kundli banati hai, hamare enzyme ise kaat sakte hain.", row("Glc α Glc α Glc"), "food"],
  ["Cellulose uses β links: straight chains bundle into fibres, and we cannot digest them.", "Cellulose mein β link: seedhi chain fibre banati hai, hum pacha nahi sakte.", row("Glc β Glc β Glc"), "wood, cotton"]]],
["bio-protein", "At its isoelectric point", [
  ["In acid the amino acid is positive and moves to the negative electrode.", "Acid mein amino acid positive, negative electrode ki taraf jata hai.", row("H₃N⁺ CHR COOH"), "low pH: +"],
  ["In base it is negative and moves to the positive electrode.", "Base mein negative, positive electrode ki taraf.", row("H₂N CHR COO⁻"), "high pH: −"],
  ["At one pH both charges balance: no net charge, so it does not move.", "Ek pH par dono charge barabar: net charge zero, isliye hilta nahi.", row("H₃N⁺ CHR COO⁻"), "pI: zwitter ion"]]],
["bio-protein", "A change in one amino acid", [
  ["Normal haemoglobin has glutamic acid at position 6 of its β chain.", "Normal haemoglobin ki β chain mein position 6 par glutamic acid.", row("Val Glu Lys"), "water loving"],
  ["In sickle cell it is replaced by valine, which avoids water.", "Sickle cell mein wahan valine, jo paani se bachta hai.", row("Val Val Lys"), "one change"],
  ["Molecules stick together and the red cell bends into a sickle shape.", "Molecule chipak jate hain aur laal cell hansiya jaisa mud jata hai.", apart("sickle"), "disease"]]],
["bio-protein", "n different amino acids", [
  ["Take three different amino acids: Gly, Ala, Val, each used once.", "Teen alag amino acid lo: Gly, Ala, Val, har ek ek baar.", apart("Gly Ala Val"), "n = 3"],
  ["The first place has 3 choices, the next 2, the last 1.", "Pehli jagah 3 option, agli 2, aakhri 1.", apart("3 × 2 × 1"), "3! = 6"],
  ["Six different tripeptides, because Gly–Ala is not the same as Ala–Gly.", "Chhe alag tripeptide, kyunki Gly–Ala aur Ala–Gly alag hain.", row("Gly Ala Val"), "direction matters"]]],
["bio-vitdna", "Chargaff", [
  ["In double stranded DNA every A faces a T.", "Double strand DNA mein har A ke saamne T.", row("A T"), "A = T"],
  ["Every G faces a C.", "Har G ke saamne C.", row("G C"), "G = C"],
  ["So purines equal pyrimidines. If A is 30%, then T is 30% and G and C are 20% each.", "To purine = pyrimidine. A 30% ho to T 30%, G aur C 20-20%.", apart("A30 T30 G20 C20"), "A + G = T + C"]]],
["bio-vitdna", "More G–C pairs", [
  ["A pairs with T by two H-bonds.", "A, T se do H-bond.", row("A T", "="), "2 H-bonds"],
  ["G pairs with C by three H-bonds.", "G, C se teen H-bond.", row("G C", "#"), "3 H-bonds"],
  ["More G–C means more heat is needed to separate the strands.", "Zyada G–C matlab strand alag karne ko zyada garmi.", apart("heat"), "higher melting temperature"]]],
["bio-vitdna", "Vitamin C is lost", [
  ["Vitamin C has many OH groups, so it dissolves in water.", "Vitamin C mein kai OH group, isliye paani mein ghulta hai.", apart("vit.C H₂O", 2), "water soluble"],
  ["Heat and air oxidise it.", "Garmi aur hawa use oxidise karti hain.", apart("vit.C O₂", 2), "destroyed"],
  ["Cut late, cook briefly and do not throw away the water.", "Der se kaato, kam pakao, paani mat phenko.", apart("fresh"), "keep more"]]],
]);
