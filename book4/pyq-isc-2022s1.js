// ISC Class 12 Chemistry 2022 Semester 1 (all multiple choice): organic questions.
{
// all are 1 mark; the four options are the paper's own
const mcq = (no, topic, en, hi, opts, ans, steps, note, optsHi) => pyq("2022s1", no, 1, topic,
  [`${en}<br>${opts.map((o, i) => `(${"abcd"[i]}) ${o}`).join(" ")}`, `${hi}<br>${(optsHi || opts).map((o, i) => `(${"abcd"[i]}) ${o}`).join(" ")}`], ans, steps, note);
const same = t => [t, t];

mcq("6", "rx-sn", "When ethyl chloride is heated with alcoholic AgCN, the main product is:", "Ethyl chloride ko alcoholic AgCN ke saath garam karne par main product:",
  ["Ethyl isocyanide", "Ethyl cyanide", "Ethyl nitrate", "Ethyl amine"],
  [same("(a) Ethyl isocyanide."), same("C₂H₅Cl + AgCN → C₂H₅NC + AgCl")],
  [["AgCN is mainly covalent: the carbon is held by silver, so nitrogen attacks.", "AgCN zyaadatar covalent hai: carbon silver se bandha hai, isliye nitrogen hamla karta hai.", apart("AgCN C₂H₅ Cl"), "ambident nucleophile", [["p0", "p1"]]],
   ["Ethyl isocyanide forms.", "Ethyl isocyanide banta hai.", row("CH₃ CH₂ N C", "--#"), "C₂H₅NC"]]);

mcq("7", "phenol", "Phenol with excess bromine water gives a white precipitate of:", "Phenol zyada bromine water se safed precipitate deta hai:",
  ["m-Bromophenol", "o- and p-Bromophenol", "3,5-Dibromophenol", "2,4,6-Tribromophenol"],
  [same("(d) 2,4,6-Tribromophenol."), same("C₆H₅OH + 3Br₂(aq) → C₆H₂Br₃OH↓ + 3HBr")],
  [["OH makes the ring very rich in electrons, mostly at ortho and para.", "OH ring ko electron se bhar deta hai, khaaskar ortho aur para par.", arom("OH"), "o, p activated"],
   ["In water all three positions are brominated at once.", "Paani mein teeno jagah ek saath bromine judta hai.", arom("OH", "Br", "Br", "Br"), "2,4,6-tribromophenol"]]);

mcq("13", "co-redox", "The haloform reaction does not take place with:", "Haloform reaction kiske saath nahi hota?",
  ["Propanone", "2-Propanol", "Ethanol", "Methanol"],
  [same("(d) Methanol."), ["It has neither a CH₃CO group nor a CH₃CH(OH) group.", "Isme na CH₃CO group hai, na CH₃CH(OH)."]],
  [["The haloform reaction needs a methyl group next to C=O, or next to a CH(OH).", "Haloform ke liye C=O ya CH(OH) ke bagal mein methyl chahiye.", row("CH₃ CO CH₃"), "CH₃CO–"],
   ["Methanol has only one carbon, so it cannot qualify.", "Methanol mein ek hi carbon hai, isliye shart poori nahi hoti.", row("CH₃ OH"), "no haloform"]]);

mcq("15", "banana", "Formaldehyde with CH₃MgI forms an addition product which on hydrolysis gives:", "Formaldehyde CH₃MgI se addition product banata hai, jo hydrolysis par deta hai:",
  ["Ethyl iodide", "Methyl alcohol", "Methyl iodide", "Ethyl alcohol"],
  [same("(d) Ethyl alcohol."), same("HCHO + CH₃MgI → CH₃CH₂OMgI → CH₃CH₂OH")],
  [["The methyl group of the Grignard reagent attacks the carbonyl carbon.", "Grignard ka methyl carbonyl carbon par hamla karta hai.", mol("c:CH₂@2,1.4 o:O@3.4,1.4 m:CH₃@0.4,1.4", "c=o"), "HCHO + CH₃MgI", [["m", "c"]]],
   ["Hydrolysis gives a two carbon alcohol.", "Hydrolysis se do carbon wala alcohol.", mol("c:CH₂@2,1.4 o:OH@3.4,1.4 m:CH₃@0.4,1.4", "c-o m-c"), "C₂H₅OH"]]);

mcq("18", "ether", "Acetyl chloride heated with diethyl ether and anhydrous ZnCl₂ gives:", "Acetyl chloride ko diethyl ether aur anhydrous ZnCl₂ ke saath garam karne par milta hai:",
  ["Ethyl alcohol and acetic acid", "Methyl chloride and methyl alcohol", "Methyl acetate and methyl alcohol", "Ethyl acetate and ethyl chloride"],
  [same("(d) Ethyl acetate and ethyl chloride."), same("C₂H₅OC₂H₅ + CH₃COCl —ZnCl₂→ CH₃COOC₂H₅ + C₂H₅Cl")],
  [["ZnCl₂ helps to break one C–O bond of the ether.", "ZnCl₂ ether ka ek C–O bond todne mein madad karta hai.", apart("C₂H₅OC₂H₅ CH₃COCl"), "ZnCl₂"],
   ["The acetyl group takes the oxygen side, chlorine takes the other ethyl.", "Acetyl group oxygen wale hisse se judta hai, chlorine doosre ethyl se.", apart("CH₃COOC₂H₅ C₂H₅Cl"), "ester + halide"]],
  undefined, ["Ethyl alcohol aur acetic acid", "Methyl chloride aur methyl alcohol", "Methyl acetate aur methyl alcohol", "Ethyl acetate aur ethyl chloride"]);

mcq("21", "hc-alkenes", "Anti-Markovnikov addition of HBr is not observed in:", "HBr ka anti-Markovnikov addition kisme nahi dikhta?",
  ["Propene", "But-1-ene", "But-2-ene", "Pent-1-ene"],
  [same("(c) But-2-ene."), ["It is symmetrical: Br on either carbon of the double bond gives the same compound.", "Yeh symmetrical hai: double bond ke kisi bhi carbon par Br lage, compound ek hi."]],
  [["In propene the two carbons of the double bond are different.", "Propene mein double bond ke dono carbon alag hain.", row("CH₃ CH CH₂", "-="), "Markovnikov / anti"],
   ["In but-2-ene they are alike, so there is no choice to make.", "But-2-ene mein dono ek jaise hain, isliye koi chunav nahi.", row("CH₃ CH CH CH₃", "-=-"), "only 2-bromobutane"]]);

mcq("22", "phenol", "Phenol treated with zinc dust gives:", "Phenol zinc dust se deta hai:",
  ["Benzoic acid", "Benzaldehyde", "Benzene", "Toluene"],
  [same("(c) Benzene."), same("C₆H₅OH + Zn → C₆H₆ + ZnO")],
  [["Zinc takes the oxygen away from phenol.", "Zinc phenol se oxygen le leta hai.", arom("OH"), "C₆H₅OH + Zn"],
   ["Benzene is left.", "Benzene bachta hai.", arom(""), "C₆H₆ + ZnO"]]);

mcq("25", "co", "Excess ethanol heated with conc. H₂SO₄ at 413 K gives:", "Zyada ethanol ko conc. H₂SO₄ ke saath 413 K par garam karne par:",
  ["Diethyl sulphate", "Ethyl hydrogen sulphate", "Ethoxyethane", "Ethene"],
  [same("(c) Ethoxyethane."), same("2C₂H₅OH —H₂SO₄, 413 K→ C₂H₅OC₂H₅ + H₂O")],
  [["One ethanol is protonated.", "Ek ethanol par proton lagta hai.", row("CH₃ CH₂ OH₂⁺"), "C₂H₅OH₂⁺"],
   ["A second ethanol attacks it, and an ether forms.", "Doosra ethanol us par hamla karta hai aur ether banta hai.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅"]]);

mcq("27(i)", "rx-elim", "An alkyl halide reacts with sodium metal in dry ether. This reaction is:", "Alkyl halide dry ether mein sodium se react karta hai. Yeh reaction hai:",
  ["Frankland reaction", "Sandmeyer reaction", "Wurtz reaction", "Kolbe reaction"],
  [same("(c) Wurtz reaction."), same("2RX + 2Na → R–R + 2NaX")],
  [["Sodium removes the halogen from two molecules.", "Sodium do molecule se halogen nikalta hai.", apart("RX 2Na RX"), "dry ether"],
   ["The two alkyl groups join.", "Dono alkyl group jud jate hain.", row("R R"), "R–R + 2NaX"]]);

mcq("27(ii)", "rx-elim", "Compound ‘A’ with sodium in dry ether gives 2,2,3,3-tetramethylbutane. ‘A’ is:", "Compound ‘A’ dry ether mein sodium se 2,2,3,3-tetramethylbutane deta hai. ‘A’ hai:",
  ["tert-Butyl chloride", "sec-Butyl chloride", "Isobutyl chloride", "n-Butyl chloride"],
  [same("(a) tert-Butyl chloride."), same("2(CH₃)₃CCl + 2Na → (CH₃)₃C–C(CH₃)₃ + 2NaCl")],
  [["Cut the product in the middle: each half is a tert-butyl group.", "Product ko beech se kaato: har aadha hissa tert-butyl group hai.", row("(CH₃)₃C C(CH₃)₃"), "2 × (CH₃)₃C–"],
   ["So the starting halide is tert-butyl chloride.", "Isliye shuruaati halide tert-butyl chloride hai.", row("(CH₃)₃C Cl"), "(CH₃)₃CCl"]],
  ["In real laboratories a tertiary halide with sodium mostly gives elimination, not this coupling. The question expects the coupling.", "Asli lab mein tertiary halide sodium se zyaadatar elimination deta hai, yeh coupling nahi. Sawaal coupling hi expect karta hai."]);

mcq("29(i)", "rx-aryl", "Chlorobenzene is fused with aqueous NaOH at 623 K and 300 atm, then treated with dilute HCl. The organic product is:", "Chlorobenzene ko 623 K aur 300 atm par aqueous NaOH ke saath, phir dilute HCl se. Organic product:",
  ["Phenol", "Sodium phenoxide", "Benzene", "Cyclohexyl chloride"],
  [same("(a) Phenol."), same("C₆H₅Cl —NaOH, 623 K, 300 atm→ C₆H₅ONa —HCl→ C₆H₅OH")],
  [["Hot alkali under pressure first gives sodium phenoxide.", "Garam alkali pressure mein pehle sodium phenoxide deta hai.", arom("ONa"), "C₆H₅ONa"],
   ["Dilute HCl frees the phenol.", "Dilute HCl phenol ko azaad karta hai.", arom("OH"), "C₆H₅OH"]]);

mcq("29(ii)", "rx-aryl", "Chlorobenzene → (NaOH, 623 K, 300 atm) → (dil. HCl). This process is called:", "Chlorobenzene → (NaOH, 623 K, 300 atm) → (dil. HCl). Is process ka naam:",
  ["Williamson synthesis", "Dow's process", "Rosenmund reduction", "Kolbe reaction"],
  [same("(b) Dow's process.")],
  [["Industry uses these drastic conditions because the C–Cl bond on a ring is strong.", "Ring ka C–Cl bond mazboot hai, isliye industry itni kadi conditions lagati hai.", arom("Cl"), "623 K, 300 atm"],
   ["The method of making phenol this way is Dow's process.", "Is tarah phenol banane ka tareeka Dow process hai.", arom("OH"), "Dow's process"]]);

mcq("31(i)", "hc-alkenes", "Ethene reacts with HBr to form compound (X). (X) is:", "Ethene HBr se compound (X) banata hai. (X) hai:",
  ["C₂H₆", "C₂H₅Br", "CH₃Br", "C₂H₄Br₂"],
  [same("(b) C₂H₅Br."), same("CH₂=CH₂ + HBr → CH₃CH₂Br")],
  [["The double bond takes H and Br.", "Double bond H aur Br leta hai.", row("CH₂ CH₂", "="), "CH₂=CH₂ + HBr"],
   ["Bromoethane forms.", "Bromoethane banta hai.", row("CH₃ CH₂ Br"), "X: C₂H₅Br"]]);

mcq("31(ii)", "ether", "(X) = C₂H₅Br reacts with sodium ethoxide to form (Y) and sodium bromide. (Y) is:", "(X) = C₂H₅Br sodium ethoxide se (Y) aur sodium bromide deta hai. (Y) hai:",
  ["CH₃OH", "C₂H₅OH", "CH₃OCH₃", "C₂H₅OC₂H₅"],
  [same("(d) C₂H₅OC₂H₅."), same("C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)")],
  [["Ethoxide attacks the carbon that carries Br.", "Ethoxide Br wale carbon par hamla karta hai.", apart("C₂H₅O⁻ C₂H₅ Br"), "SN2", [["p0", "p1"]]],
   ["Diethyl ether forms.", "Diethyl ether banta hai.", row("C₂H₅ O C₂H₅"), "Y: C₂H₅OC₂H₅"]]);

mcq("33(i)", "co-acidrxn", "Silver acetate is refluxed with bromine in carbon tetrachloride. The products are:", "Silver acetate ko CCl₄ mein bromine ke saath reflux karne par products:",
  ["Ethane, silver bromide and water", "Ethanoyl bromide and silver", "Ethanoic acid and silver bromide", "Bromomethane, silver bromide and carbon dioxide"],
  [same("(d) CH₃Br, AgBr, CO₂."), same("CH₃COOAg + Br₂ —CCl₄, heat→ CH₃Br + AgBr + CO₂")],
  [["Silver takes one bromine away as AgBr.", "Silver ek bromine AgBr bana kar le leta hai.", apart("CH₃COOAg Br₂"), "CCl₄, heat"],
   ["CO₂ leaves, and the other bromine joins the methyl group.", "CO₂ nikalti hai aur doosra bromine methyl se judta hai.", apart("CH₃Br AgBr CO₂"), "one carbon less"]],
  undefined, ["Ethane, silver bromide aur paani", "Ethanoyl bromide aur silver", "Ethanoic acid aur silver bromide", "Bromomethane, silver bromide aur carbon dioxide"]);

mcq("33(ii)", "co-acidrxn", "A silver carboxylate with bromine gives an alkyl bromide with one carbon less. This is the:", "Silver carboxylate bromine se ek carbon kam wala alkyl bromide deta hai. Yeh hai:",
  ["Finkelstein reaction", "Swarts reaction", "Hunsdiecker reaction", "Sandmeyer reaction"],
  [same("(c) Hunsdiecker reaction."), same("RCOOAg + Br₂ → RBr + CO₂ + AgBr")],
  [["Start with the silver salt of an acid.", "Acid ke silver salt se shuru.", row("R CO OAg"), "RCOOAg"],
   ["Bromine removes CO₂ and gives the alkyl bromide.", "Bromine CO₂ nikal kar alkyl bromide deta hai.", row("R Br"), "Hunsdiecker"]]);

mcq("35(i)", "phenol", "Which reagent distinguishes phenol from ethyl alcohol?", "Kaunsa reagent phenol aur ethyl alcohol mein fark batata hai?",
  ["Solid PCl₅", "Dry sodium metal", "Neutral FeCl₃", "Acetyl chloride in presence of pyridine"],
  [same("(c) Neutral FeCl₃."), ["Phenol gives a violet colour. Both compounds react with PCl₅-type reagents, sodium and acetyl chloride in ways that do not give a clear single test.", "Phenol violet rang deta hai. Sodium aur acetyl chloride dono se react karte hain, isliye saaf pehchan nahi."]],
  [["Phenol forms a coloured complex with Fe³⁺.", "Phenol Fe³⁺ ke saath rangeen complex banata hai.", arom("OH"), "violet"],
   ["Ethanol does not.", "Ethanol nahi banata.", row("CH₃ CH₂ OH"), "no violet"]],
  undefined, ["Solid PCl₅", "Dry sodium metal", "Neutral FeCl₃", "Pyridine ke saath acetyl chloride"]);

mcq("35(ii)", "phenol", "The colour produced when neutral FeCl₃ is added to phenol is:", "Phenol mein neutral FeCl₃ daalne par rang:",
  ["Blue", "Green", "Red", "Violet"],
  [same("(d) Violet."), same("6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ + 6H⁺")],
  [["Six phenoxide ions surround Fe³⁺.", "Chhe phenoxide ion Fe³⁺ ko gherte hain.", apart("6C₆H₅O⁻ Fe³⁺"), "complex"],
   ["The complex is violet.", "Complex violet hota hai.", apart("[Fe(OC₆H₅)₆]³⁻"), "violet"]],
  undefined, ["Neela", "Hara", "Laal", "Violet"]);

mcq("46", "rx-aryl", "Assertion: Nitration of chlorobenzene gives m-nitrochlorobenzene. Reason: The nitro group is meta directing. Choose:", "Assertion: Chlorobenzene ke nitration se m-nitrochlorobenzene banta hai. Reason: Nitro group meta directing hai. Chuno:",
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"],
  [same("(d) Assertion is false, Reason is true."), ["The group already on the ring decides the position. Cl is ortho and para directing, so the products are o- and p-nitrochlorobenzene.", "Ring par pehle se maujood group jagah tay karta hai. Cl ortho aur para directing hai, isliye o- aur p-nitrochlorobenzene bante hain."]],
  [["Chlorine on the ring directs the newcomer to ortho and para.", "Ring ka chlorine naye group ko ortho aur para par bhejta hai.", arom("Cl"), "o, p directing"],
   ["Mainly the para and ortho nitro compounds form, not meta.", "Zyaadatar para aur ortho nitro compound bante hain, meta nahi.", arom("Cl", "", "NO₂"), "p-nitrochlorobenzene"]],
  undefined, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);

mcq("48", "phenol", "Assertion: Phenol with neutral FeCl₃ gives a violet solution. Reason: The colour is due to the complex ion [Fe(OC₆H₅)₆]³⁻. Choose:", "Assertion: Phenol neutral FeCl₃ se violet solution deta hai. Reason: Rang [Fe(OC₆H₅)₆]³⁻ complex ion ki wajah se hai. Chuno:",
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"],
  [same("(a) Both true, and the Reason explains the Assertion.")],
  [["Phenol reacts with Fe³⁺.", "Phenol Fe³⁺ se react karta hai.", apart("C₆H₅OH Fe³⁺"), "neutral FeCl₃"],
   ["The complex ion that forms is coloured violet.", "Jo complex ion banta hai, woh violet hota hai.", apart("[Fe(OC₆H₅)₆]³⁻"), "violet"]],
  undefined, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);
}
