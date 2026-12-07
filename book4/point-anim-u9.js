// Step animations for the "Go deeper" points of hydrocarbons and haloalkanes. Format and loader: point-anim.js.
animatePoints([
["hc-alkanes", "Monochlorination gives", [
  ["Propane has two kinds of hydrogen: on the end carbons and on the middle carbon.", "Propane mein do tarah ke H: sire wale carbon par aur beech wale par.", row("CH₃ CH₂ CH₃"), "2 kinds of H"],
  ["Replace an end H: 1-chloropropane.", "Sire ka H badlo: 1-chloropropane.", row("Cl CH₂ CH₂ CH₃"), "product 1"],
  ["Replace a middle H: 2-chloropropane. Two kinds of H, two isomers.", "Beech ka H badlo: 2-chloropropane. Do tarah ke H, do isomer.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₃@2.6,1.4 x:Cl@1.3,0", "a-b b-c b-x"), "product 2"]]],
["hc-alkanes", "Bromination is selective", [
  ["Br• takes an H atom from the alkane. This step needs energy.", "Br• alkane se H atom leta hai. Is step mein energy lagti hai.", apart("Br• H R"), "endothermic", [["p0", "p1"]]],
  ["So the top of the hill comes late and already looks like the radical.", "Isliye pahadi ki choti der se aati hai aur radical jaisi dikhti hai.", apart("R• HBr"), "late transition state"],
  ["A more stable radical means a clearly lower hill: 3° is chosen strongly.", "Zyada stable radical matlab kaafi neechi pahadi: 3° saaf jeetta hai.", mol("c:C•@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "3° >> 2° > 1°"]]],
["hc-alkanes", "Octane number", [
  ["A straight chain such as heptane knocks badly in an engine: octane number 0.", "Seedhi chain jaise heptane engine mein bahut knock karti hai: octane number 0.", row("CH₃ CH₂ CH₂ CH₂ CH₂ CH₂ CH₃"), "heptane = 0"],
  ["2,2,4-Trimethylpentane is highly branched and burns smoothly.", "2,2,4-Trimethylpentane bahut branched hai aur aaram se jalta hai.", mol("a:CH₃@0,1.4 b:C@1.3,1.4 c:CH₂@2.6,1.4 d:CH@3.9,1.4 e:CH₃@5.2,1.4 f:CH₃@1.3,0 g:CH₃@1.3,2.8 h:CH₃@3.9,0", "a-b b-c c-d d-e b-f b-g d-h"), "isooctane = 100"],
  ["More branching, higher octane number, less knocking.", "Zyada branching, zyada octane number, kam knocking.", apart("branched"), "better fuel"]]],
["hc-alkenes", "Addition of Br₂", [
  ["The alkene attacks Br₂ and a three-membered bromonium ion forms.", "Alkene Br₂ par hamla karta hai aur teen member wala bromonium ion banta hai.", mol("a:CH₂@0.4,2 b:CH₂@2.2,2 x:Br⁺@1.3,0.6", "a-b a-x b-x"), "bromonium ion"],
  ["Br⁻ can only come from the opposite face: anti addition.", "Br⁻ sirf ulti taraf se aa sakta hai: anti addition.", mol("a:CH₂@0.4,1.4 b:CH₂@2.2,1.4 x:Br⁺@1.3,0 y:Br⁻@3.4,2.8", "a-b a-x b-x"), "anti", [["y", "b"]]],
  ["On a metal surface both H atoms come from the same face: syn addition.", "Metal surface par dono H ek hi taraf se aate hain: syn addition.", mol("a:C@1,1 b:C@2.4,1 h:H@1,2.3 i:H@2.4,2.3 m:Ni@1.7,3.5", "a-b a-h b-i"), "H₂/Ni: syn"]]],
["hc-alkenes", "Markovnikov is really", [
  ["H⁺ adds first. It adds so that the more stable cation is left.", "Pehle H⁺ judta hai, is tarah ki zyada stable cation bache.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH@2.8,1.4 d:CH₂@4.2,1.4", "a-b b-c c=d"), "3-methylbut-1-ene + HBr"],
  ["A 2° cation forms next to a carbon with one H.", "Ek 2° cation banta hai, jiske bagal wale carbon par ek H hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "2° cation"],
  ["A hydride shift gives a 3° cation, and Br⁻ ends up there: 2-bromo-2-methylbutane.", "Hydride shift se 3° cation, aur Br⁻ wahin judta hai: 2-bromo-2-methylbutane.", mol("a:CH₃@0,1.4 b:CMeBr@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "rearranged product"]]],
["hc-alkenes", "Ozonolysis in reverse", [
  ["Suppose ozonolysis gave ethanal and propanone.", "Maan lo ozonolysis se ethanal aur propanone mile.", mol("a:CH₃CH@0,1.4 o:O@1.5,1.4 p:O@3,1.4 b:CMe₂@4.5,1.4", "a=o p=b"), "two C=O"],
  ["Remove both oxygen atoms.", "Dono oxygen hata do.", apart("CH₃CH CMe₂", 2), "remove O"],
  ["Join the two carbons with a double bond: 2-methylbut-2-ene.", "Dono carbon ko double bond se jodo: 2-methylbut-2-ene.", row("CH₃CH CMe₂", "=", 1.4, "a", 0, 1.8), "2-methylbut-2-ene"]]],
["hc-alkynes", "Acidity test order", [
  ["An acid is stronger when its anion holds the electron pair more comfortably.", "Acid tab strong jab uska anion electron pair aaram se sambhale.", apart("OH⁻ OR⁻"), "water > alcohol"],
  ["A terminal alkyne's carbon is sp: half s character holds the pair close.", "Terminal alkyne ka carbon sp hai: aadha s character pair ko paas rakhta hai.", row("RC C⁻", "#"), "alkyne > ammonia"],
  ["Then come NH₃, then alkene (sp²), then alkane (sp³).", "Phir NH₃, phir alkene (sp²), phir alkane (sp³).", apart("NH₃ sp² sp³"), "H₂O > ROH > HC≡CH > NH₃ > alkene > alkane"]]],
["hc-alkynes", "Acetylide ions", [
  ["NaNH₂ removes the end H and leaves a negative carbon.", "NaNH₂ sire ka H nikalta hai aur negative carbon chhodta hai.", row("CH₃ C C⁻", "-#"), "CH₃C≡C⁻"],
  ["That carbon attacks a 1° halide from the back.", "Woh carbon 1° halide par peeche se hamla karta hai.", apart("C⁻ CH₃CH₂ Br", 1.8), "SN2", [["p0", "p1"]]],
  ["A new C–C bond: the chain is longer by two carbons.", "Naya C–C bond: chain do carbon lambi.", row("CH₃ C C CH₂ CH₃", "-#"), "pent-2-yne"]]],
["hc-alkynes", "Alkynes add electrophiles", [
  ["Adding H⁺ to an alkyne puts the positive charge on a double-bonded carbon.", "Alkyne par H⁺ jodne se positive charge double bond wale carbon par aata hai.", row("CH₂ C⁺ CH₃", "="), "vinyl cation"],
  ["That carbon is sp and holds the charge badly.", "Woh carbon sp hai aur charge theek se nahi sambhalta.", row("CH₂ C⁺ CH₃", "="), "poorly stabilised"],
  ["A harder step means a slower reaction than for an alkene.", "Mushkil step matlab alkene se dheemi reaction.", row("CH₃ C⁺H CH₃"), "alkyl cation is easier"]]],
["hc-benzene", "Resonance energy", [
  ["One C=C in cyclohexene releases about 120 kJ/mol on hydrogenation.", "Cyclohexene ke ek C=C par hydrogenation se lagbhag 120 kJ/mol nikalta hai.", apart("C₆H₁₀"), "−120"],
  ["Three separate double bonds should release about 360.", "Teen alag double bond se lagbhag 360 nikalna chahiye.", apart("expected"), "−360"],
  ["Benzene releases only about 208. It was about 150 kJ/mol more stable than expected.", "Benzene se sirf lagbhag 208 nikalta hai. Woh ummeed se lagbhag 150 kJ/mol zyada stable tha.", apart("C₆H₆"), "360 − 208 ≈ 150"]]],
["hc-benzene", "Cyclopentadienyl anion", [
  ["Aromatic needs a flat ring, all atoms with a p orbital, and 4n + 2 π electrons.", "Aromatic ke liye flat ring, har atom par p orbital, aur 4n + 2 π electron.", apart("4n+2"), "n = 1 → 6"],
  ["C₅H₅⁻: two double bonds give 4, the lone pair gives 2. Total 6.", "C₅H₅⁻: do double bond se 4, lone pair se 2. Total 6.", apart("C₅H₅⁻"), "6 π: aromatic"],
  ["C₇H₇⁺: three double bonds give 6, the positive carbon adds none. Total 6.", "C₇H₇⁺: teen double bond se 6, positive carbon se kuch nahi. Total 6.", apart("C₇H₇⁺"), "6 π: aromatic"]]],
["hc-benzene", "Friedel-Crafts alkylation", [
  ["With 1-chloropropane the 1° cation shifts to 2°, so mostly isopropylbenzene forms.", "1-chloropropane se 1° cation 2° ban jata hai, isliye zyadatar isopropylbenzene.", arom("CHMe₂"), "rearranged"],
  ["The alkyl ring is more reactive than benzene, so it can be alkylated again.", "Alkyl wali ring benzene se zyada reactive, isliye dobara alkylate ho sakti hai.", arom("R", "", "R"), "poly-substitution"],
  ["Acylation gives one product that cannot rearrange; Clemmensen then gives the straight chain.", "Acylation se ek hi product, rearrange nahi hota; phir Clemmensen se seedhi chain.", arom("COC₂H₅"), "then Zn–Hg/HCl → propylbenzene"]]],
["hc-benzene", "With two groups", [
  ["p-Methylphenol has two directors: OH and CH₃.", "p-Methylphenol mein do director: OH aur CH₃.", arom("OH", "", "CH₃"), "who decides?"],
  ["OH is a far stronger activator than CH₃.", "OH, CH₃ se bahut strong activator hai.", arom("OH", "", "CH₃"), "OH > CH₃"],
  ["The new group goes ortho to OH.", "Naya group OH ke ortho jata hai.", arom("OH", "E", "CH₃"), "ortho to OH"]]],
["rx-basics", "Dipole moment", [
  ["Dipole moment = charge separated × distance between the charges.", "Dipole moment = alag hua charge × charges ke beech doori.", row("δ⁺C Xδ⁻"), "μ = q × d"],
  ["C–F pulls more charge, but the bond is very short.", "C–F zyada charge kheenchta hai, par bond bahut chhota.", row("CH₃ F"), "big q, small d"],
  ["The longer C–Cl bond wins slightly: CH₃Cl > CH₃F.", "Lamba C–Cl bond thoda jeet jata hai: CH₃Cl > CH₃F.", row("CH₃ Cl"), "CH₃Cl > CH₃F"]]],
["rx-basics", "Among isomeric halides", [
  ["A straight chain has a large surface to touch its neighbours: highest boiling.", "Seedhi chain ka surface bada, padosi se zyada sampark: boiling point sabse zyada.", row("CH₃ CH₂ CH₂ CH₂ Br"), "highest b.p."],
  ["A branched, ball-like molecule touches less: boils lowest.", "Branched, gend jaisa molecule kam chhoota hai: sabse jaldi ubalta hai.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@1.3,2.8 x:Br@2.6,1.4", "c-a c-b c-d c-x"), "lowest b.p."],
  ["But its neat shape packs well in a crystal, so it often melts highest.", "Par uska gol aakar crystal mein achhe se bhar jata hai, isliye melting point aksar zyada.", apart("● ● ●"), "packs well"]]],
["rx-basics", "Iodoalkanes darken", [
  ["The C–I bond is long and weak.", "C–I bond lamba aur kamzor hai.", row("R I"), "weak C–I"],
  ["Light is enough to break it into radicals.", "Roshni hi use radical mein tod deti hai.", apart("R• I•"), "light"],
  ["Iodine atoms pair up to I₂, which is brown.", "Iodine atom jud kar I₂ banate hain, jo bhoora hai.", row("I I"), "I₂: brown"]]],
["rx-sn", "Neopentyl halides", [
  ["The Br of neopentyl bromide is on a 1° carbon.", "Neopentyl bromide ka Br 1° carbon par hai.", mol("a:CH₂@2.6,1.4 x:Br@3.9,1.4 c:C@1.3,1.4 m:Me@0,1.4 n:Me@1.3,0 o:Me@1.3,2.8", "a-x a-c c-m c-n c-o"), "1° carbon"],
  ["But the next carbon carries three methyl groups, right behind.", "Par bagal ke carbon par teen methyl hain, theek peeche.", mol("a:CH₂@2.6,1.4 x:Br@3.9,1.4 c:C@1.3,1.4 m:Me@0,1.4 n:Me@1.3,0 o:Me@1.3,2.8", "a-x a-c c-m c-n c-o"), "back side blocked"],
  ["The nucleophile cannot reach, so SN2 is extremely slow.", "Nucleophile pahunch nahi pata, isliye SN2 bahut dheema.", apart("Nu⁻ ✗"), "very slow SN2"]]],
["rx-sn", "Polar aprotic", [
  ["In water or alcohol, H-bonds wrap the anion in a coat of solvent.", "Paani ya alcohol mein H-bond anion ko solvent ka coat pehna dete hain.", apart("H₂O Nu⁻ H₂O"), "caged"],
  ["DMSO and acetone have no O–H. They hold the cation, not the anion.", "DMSO aur acetone mein O–H nahi. Woh cation ko pakadte hain, anion ko nahi.", apart("DMSO Na⁺"), "cation held"],
  ["The bare nucleophile attacks much faster.", "Nanga nucleophile bahut tez hamla karta hai.", apart("Nu⁻ R X"), "faster SN2", [["p0", "p1"]]]]],
["rx-sn", "Inversion does not", [
  ["SN2 turns the three other groups inside out, like an umbrella.", "SN2 baaki teen group ko chhatri ki tarah palat deta hai.", apart("Nu⁻ C Br"), "inversion of shape", [["p0", "p1"]]],
  ["R or S is decided by ranking the four groups, not by the shape change alone.", "R ya S chaaron group ki priority se tay hota hai, sirf aakar badalne se nahi.", apart("1 2 3 4"), "CIP priority"],
  ["If the new group ranks differently from the one that left, the letter may stay the same.", "Agar naye group ki priority nikle hue se alag ho, to akshar wahi reh sakta hai.", apart("R → R?"), "check, do not assume"]]],
["rx-elim", "A bulky base", [
  ["2-Bromo-2-methylbutane has β hydrogens inside the chain and on a methyl group.", "2-Bromo-2-methylbutane mein β-H chain ke andar bhi hain aur methyl par bhi.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CMeBr@2.8,1.4 d:CH₃@4.3,1.4", "a-b b-c c-d"), "two choices"],
  ["A small base takes the inner H: the more substituted alkene (Saytzeff).", "Chhota base andar ka H leta hai: zyada substituted alkene (Saytzeff).", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CMe@2.6,1.4 d:CH₃@3.9,1.4", "a-b b=c c-d"), "2-methylbut-2-ene"],
  ["t-BuO⁻ is too big to reach inside, so it takes an outer H: the Hofmann alkene.", "t-BuO⁻ itna bada ki andar nahi pahunchta, bahar ka H leta hai: Hofmann alkene.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CMe@2.6,1.4 d:CH₂@3.9,1.4", "a-b b-c c=d"), "2-methylbut-1-ene"]]],
["rx-elim", "E2 needs", [
  ["E2 happens in one step: the C–H and C–X bonds break together.", "E2 ek hi step mein: C–H aur C–X bond saath tootte hain.", mol("h:H@0,0.4 a:C@1,1.4 b:C@2.4,1.4 x:Br@3.4,2.4", "h-a a-b b-x"), "one step"],
  ["The H and the leaving group must point in opposite directions: anti.", "H aur leaving group ulti disha mein hone chahiye: anti.", mol("h:H@0,0.4 a:C@1,1.4 b:C@2.4,1.4 x:Br@3.4,2.4", "h-a a-b b-x"), "anti-periplanar"],
  ["Then the electrons slide straight into the new π bond.", "Tab electron seedhe naye π bond mein khisakte hain.", row("C C", "="), "alkene"]]],
["rx-elim", "Higher temperature", [
  ["Substitution and elimination compete in the same flask.", "Substitution aur elimination ek hi flask mein muqabla karte hain.", apart("RX OH⁻"), "two paths"],
  ["Elimination makes more particles: alkene, water and halide ion.", "Elimination se zyada particle bante hain: alkene, paani aur halide ion.", apart("alkene H₂O X⁻"), "more disorder"],
  ["Heat rewards that, so a hot reaction gives more alkene.", "Garmi isko fayda deti hai, isliye garam reaction mein zyada alkene.", row("C C", "="), "heat → elimination"]]],
["rx-elim", "A Grignard cannot", [
  ["The carbon bonded to Mg is a very strong base.", "Mg se juda carbon bahut strong base hai.", row("Cδ⁻ MgX"), "R⁻ like"],
  ["Any O–H or N–H nearby gives it a proton and destroys it.", "Paas ka koi O–H ya N–H use proton dekar khatam kar deta hai.", apart("R⁻ H O", 1.4), "R–H forms", [["p0", "p1"]]],
  ["A C=O in the same molecule would be attacked too. Protect such groups or avoid them.", "Usi molecule ka C=O bhi attack ho jata. Aise group ko protect karo ya bachao.", apart("R⁻ C=O"), "self reaction"]]],
["rx-aryl", "With –NO₂ at o and p", [
  ["Chlorobenzene needs 623 K and high pressure to react with NaOH.", "Chlorobenzene ko NaOH se react karne ke liye 623 K aur high pressure chahiye.", arom("Cl"), "623 K, 300 atm"],
  ["A nitro group at ortho or para takes the negative charge of the intermediate.", "Ortho ya para ka nitro group intermediate ka negative charge sambhal leta hai.", arom("Cl", "", "NO₂"), "milder: 443 K"],
  ["With three nitro groups, warm water is enough.", "Teen nitro group ho to garam paani hi kaafi.", arom("Cl", "NO₂", "NO₂", "NO₂"), "2,4,6-trinitro → picric acid"]]],
["rx-aryl", "Benzyl chloride", [
  ["In chlorobenzene the Cl sits on a ring carbon, sp².", "Chlorobenzene mein Cl ring ke carbon par hai, sp².", arom("Cl"), "aryl halide"],
  ["In benzyl chloride a CH₂ stands between the ring and Cl: sp³.", "Benzyl chloride mein ring aur Cl ke beech CH₂ hai: sp³.", arom("CH₂Cl"), "not aryl"],
  ["Its cation is stabilised by the ring, so it substitutes easily.", "Iska cation ring se stable hota hai, isliye substitution aasani se.", arom("CH₂⁺"), "reactive"]]],
["rx-aryl", "The para product", [
  ["An ortho/para director offers two ortho places and one para place.", "Ortho/para director do ortho jagah aur ek para jagah deta hai.", arom("Cl"), "2 ortho, 1 para"],
  ["At ortho the new group is squeezed against the old one.", "Ortho par naya group purane se takrata hai.", arom("Cl", "E"), "crowded"],
  ["At para there is room, so para is usually the major product.", "Para par jagah hai, isliye aam taur par para major.", arom("Cl", "", "E"), "para major"]]],
["rx-poly", "Chloroform is stored", [
  ["In light and air chloroform slowly turns into phosgene, a poisonous gas.", "Roshni aur hawa mein chloroform dheere-dheere phosgene banata hai, ek zehreeli gas.", apart("CHCl₃ O₂"), "COCl₂ forms"],
  ["So it is kept in dark, full bottles with about 1% ethanol.", "Isliye gehre rang ki bhari botal mein lagbhag 1% ethanol ke saath rakhte hain.", apart("COCl₂ C₂H₅OH", 2), "add ethanol"],
  ["Ethanol changes phosgene into harmless diethyl carbonate.", "Ethanol phosgene ko bekhatar diethyl carbonate mein badal deta hai.", mol("c:C@1.5,1.4 o:O@1.5,0 a:OC₂H₅@0,2.2 b:OC₂H₅@3,2.2", "c=o c-a c-b"), "(C₂H₅O)₂CO"]]],
["rx-poly", "The ozone problem", [
  ["UV light breaks a Cl atom off a CFC high in the sky.", "UV light upar aasman mein CFC se Cl atom tod deti hai.", apart("CF₂Cl₂ UV"), "Cl• forms"],
  ["Cl• takes one oxygen from ozone.", "Cl• ozone se ek oxygen le leta hai.", apart("Cl• O₃"), "ClO• + O₂", [["p0", "p1"]]],
  ["ClO• meets an O atom and Cl• is free again to attack more ozone.", "ClO• ek O atom se milta hai aur Cl• phir azad, aur ozone todne ko.", apart("ClO• O"), "Cl• + O₂: chain"]]],
]);
