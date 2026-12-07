// Previous year questions: ISC Class 12 Chemistry, organic parts of the 2025 and 2024 papers.
// Question wording follows the paper; answers, explanations and animations are written for this book.
// Needs tr(), LESSONS, row(), apart(), arom() (pack.js).
// pyq(year, number, marks, topic, [question en, hi], [[answer en, hi]...], [[step en, hi, molecule, board, arrows?]...], [note en, hi]?)
const PYQ = [];
const STRUCT_LATER = name => ({ A: { later: [name, 0, 0] }, B: [] });   // struct.js puts the drawing in
// Papers in the order of their chapters. Add new ones at the end, so existing chapter addresses stay the same.
// `year` in pyq() is the paper id here.
const PAPERS = [[2025, "ISC 2025"], [2024, "ISC 2024"], [2023, "ISC 2023"], ["2022s2", "ISC 2022 Semester 2"], ["2022s1", "ISC 2022 Semester 1"],
  [2020, "ISC 2020"], [2019, "ISC 2019"], [2018, "ISC 2018"],
  ["j23-25jan1", "JEE Main 2023, 25 January Shift 1"], ["j23-25jan2", "JEE Main 2023, 25 January Shift 2"], ["j23-29jan1", "JEE Main 2023, 29 January Shift 1"],
  ["j23-29jan2", "JEE Main 2023, 29 January Shift 2"], ["j23-30jan1", "JEE Main 2023, 30 January Shift 1"],
  ["j22-29jun1", "JEE Main 2022, 29 June Shift 1"], ["j22-29jun2", "JEE Main 2022, 29 June Shift 2"],
  ["j23-24jan1", "JEE Main 2023, 24 January Shift 1"], ["j23-24jan2", "JEE Main 2023, 24 January Shift 2"],
  ["j23-08apr1", "JEE Main 2023, 8 April Shift 1"], ["j23-08apr2", "JEE Main 2023, 8 April Shift 2"]];
const paperName = id => PAPERS.find(p => p[0] === id)[1];
// A multiple choice question (JEE): q = [en, hi], options as strings, right = 0..3, why = [[en, hi]...]
function mcqQ(paper, no, topic, q, opts, right, why, steps, note, optsHi) {
  const line = o => o.map((x, i) => `(${"abcd"[i]}) ${x}`).join(" "), hiOpts = optsHi || opts;
  pyq(paper, no, 4, topic, [`${q[0]}<br>${line(opts)}`, `${q[1]}<br>${line(hiOpts)}`],
    [[`(${"abcd"[right]}) ${opts[right]}`, `(${"abcd"[right]}) ${hiOpts[right]}`], ...why], steps, note);
}
function pyq(year, no, marks, topic, q, ans, steps, note) {
  const key = `pyq-${year}-${no.replace(/\W+/g, "")}`;
  const n = PYQ.filter(p => p.year === year).length + 1;   // shown to the student; `no` is the paper's own number
  PYQ.push({ key, year, no, n, marks, topic, q, ans, note });
  LESSONS[key] = { title: `${paperName(year)}, ${tr("Question", "Sawaal")} ${n}`, beats: steps.map(([en, hi, m, b, a]) => ({ t: tr(en, hi), m, b, a })) };
}

// ====================================================================== 2025
pyq(2025, "1(A)(iii)", 1, "co-redox",
  ["When acetaldehyde is treated with hydrazine and KOH in the high boiling solvent glycol, ______ is formed and the reaction is known as ______ reduction.",
   "Acetaldehyde ko hydrazine aur KOH ke saath high boiling solvent glycol mein garam karte hain, to ______ banta hai aur reaction ko ______ reduction kehte hain."],
  [["Ethane; Wolff–Kishner reduction.", "Ethane; Wolff–Kishner reduction."],
   ["CH₃CHO + NH₂NH₂ → CH₃CH=NNH₂ + H₂O, then KOH/glycol, heat → CH₃CH₃ + N₂", "CH₃CHO + NH₂NH₂ → CH₃CH=NNH₂ + H₂O, phir KOH/glycol, heat → CH₃CH₃ + N₂"]],
  [["Start with ethanal. The carbonyl carbon is joined to oxygen by a double bond.", "Ethanal se shuru karo. Carbonyl carbon par oxygen double bond se juda hai.", row("CH₃ CH O", "-="), "CH₃CHO"],
   ["Hydrazine attacks the carbonyl carbon. Water leaves and a hydrazone forms.", "Hydrazine carbonyl carbon par hamla karta hai. Paani nikalta hai aur hydrazone banta hai.", row("CH₃ CH N NH₂", "-=-"), "CH₃CH=N–NH₂ + H₂O"],
   ["KOH and heat remove the nitrogen as N₂ gas. The carbon is now CH₃: ethane.", "KOH aur heat se nitrogen N₂ gas ban kar nikal jati hai. Carbon ab CH₃ hai: ethane.", row("CH₃ CH₃"), "CH₃CH₃ + N₂↑"]]);

pyq(2025, "1(B)(i)", 1, "am-tests",
  ["Which one of the following can produce the foul smelling compound methyl isocyanide in presence of alcoholic KOH?<br>(a) Chloroform and aniline (b) Chloroform and methanol (c) Chloroform and dimethylamine (d) Chloroform and methylamine",
   "Alcoholic KOH ki maujoodgi mein kisse badboodar methyl isocyanide banta hai?<br>(a) Chloroform aur aniline (b) Chloroform aur methanol (c) Chloroform aur dimethylamine (d) Chloroform aur methylamine"],
  [["(d) Chloroform and methylamine.", "(d) Chloroform aur methylamine."],
   ["CH₃NH₂ + CHCl₃ + 3KOH → CH₃NC + 3KCl + 3H₂O (carbylamine reaction, primary amines only)", "CH₃NH₂ + CHCl₃ + 3KOH → CH₃NC + 3KCl + 3H₂O (carbylamine reaction, sirf primary amine)"],
   ["Aniline would give phenyl isocyanide, not methyl isocyanide.", "Aniline se phenyl isocyanide banta, methyl isocyanide nahi."]],
  [["KOH removes H⁺ and then Cl⁻ from chloroform. A very reactive carbene, :CCl₂, forms.", "KOH chloroform se H⁺ aur phir Cl⁻ nikalta hai. Bahut reactive carbene :CCl₂ banta hai.", apart("CHCl₃ KOH"), "CHCl₃ → :CCl₂"],
   ["The lone pair on the nitrogen of methylamine attacks the carbene carbon.", "Methylamine ke nitrogen ka lone pair carbene carbon par hamla karta hai.", apart("CH₃NH₂ CCl₂"), "CH₃NH₂ + :CCl₂", [["p0", "p1"]]],
   ["Two molecules of HCl are removed by the base. Methyl isocyanide is left.", "Base do HCl nikal deta hai. Methyl isocyanide bachta hai.", row("CH₃ N C", "-#"), "CH₃–N≡C"]]);

pyq(2025, "1(B)(iii)", 1, "acidity",
  ["Which one of the following alcohols is the strongest acid?<br>(a) Phenol (b) Methanol (c) Ethanol (d) t-Butyl alcohol",
   "Inmein sabse strong acid kaun hai?<br>(a) Phenol (b) Methanol (c) Ethanol (d) t-Butyl alcohol"],
  [["(a) Phenol.", "(a) Phenol."],
   ["After losing H⁺, the phenoxide ion spreads its negative charge into the ring. The alkoxide ions cannot.", "H⁺ dene ke baad phenoxide ion apna negative charge ring mein phaila deta hai. Alkoxide ion aisa nahi kar sakte."],
   ["Order: phenol > methanol > ethanol > t-butyl alcohol.", "Order: phenol > methanol > ethanol > t-butyl alcohol."]],
  [["Phenol has the OH group directly on the benzene ring.", "Phenol mein OH seedha benzene ring par hai.", arom("OH"), "C₆H₅OH"],
   ["It gives away H⁺. Oxygen now carries the negative charge.", "Yeh H⁺ deta hai. Ab negative charge oxygen par hai.", arom("O⁻"), "C₆H₅O⁻ + H⁺"],
   ["That charge moves into the ring by resonance, so the ion is stable. A stable ion means a stronger acid.", "Resonance se charge ring mein chala jata hai, isliye ion stable hai. Stable ion matlab strong acid.", arom("O", "", "δ−"), "charge ring mein / in the ring"],
   ["In an alkoxide the charge stays on oxygen, and alkyl groups push still more electrons onto it.", "Alkoxide mein charge oxygen par hi rehta hai, aur alkyl group aur electron dhakelte hain.", row("CH₃ CH₂ O⁻"), "C₂H₅O⁻"]]);

pyq(2025, "1(B)(iv)", 1, "bio-carbs",
  ["Which one of the following does NOT form a silver mirror on heating with Tollens' reagent?<br>(a) Glucose (b) Fructose (c) Sucrose (d) Lactose",
   "Tollens reagent ke saath garam karne par silver mirror kaun NAHI banata?<br>(a) Glucose (b) Fructose (c) Sucrose (d) Lactose"],
  [["(c) Sucrose.", "(c) Sucrose."],
   ["In sucrose the glycosidic bond joins C1 of glucose to C2 of fructose, so neither unit has a free aldehyde or ketone group.", "Sucrose mein glycosidic bond glucose ke C1 ko fructose ke C2 se jodta hai, isliye kisi mein free aldehyde ya ketone group nahi."],
   ["Fructose is a ketose, but in basic Tollens' reagent it changes into glucose and mannose, so it reduces.", "Fructose ketose hai, par basic Tollens mein glucose aur mannose mein badal jata hai, isliye reduce karta hai."]],
  [["A reducing sugar needs a free anomeric carbon that can open into an aldehyde.", "Reducing sugar ko free anomeric carbon chahiye jo khul kar aldehyde bane.", apart("Glucose –CHO"), "free –CHO → Ag"],
   ["In sucrose both anomeric carbons are tied up in the glycosidic bond.", "Sucrose mein dono anomeric carbon glycosidic bond mein bandhe hain.", row("Glucose O Fructose"), "C1–O–C2"],
   ["No free carbonyl group, so no silver mirror.", "Free carbonyl group nahi, isliye silver mirror nahi.", row("Glucose O Fructose"), "Sucrose: non-reducing"]]);

pyq(2025, "1(B)(vi)", 1, "hc-benzene",
  ["Assertion: Halogenation of benzene takes place in the presence of anhydrous FeCl₃.<br>Reason: Anhydrous FeCl₃ prepares a nucleophile to attack the benzene ring.<br>(a) Both true, Reason explains Assertion (b) Both true, Reason does not explain (c) Assertion true, Reason false (d) Both false",
   "Assertion: Benzene ka halogenation anhydrous FeCl₃ ki maujoodgi mein hota hai.<br>Reason: Anhydrous FeCl₃ benzene ring par hamla karne ke liye nucleophile banata hai.<br>(a) Dono sahi, Reason sahi wajah (b) Dono sahi, Reason wajah nahi (c) Assertion sahi, Reason galat (d) Dono galat"],
  [["(c) Assertion is true, Reason is false.", "(c) Assertion sahi, Reason galat."],
   ["FeCl₃ is a Lewis acid. It makes an electrophile, Cl⁺, not a nucleophile.", "FeCl₃ Lewis acid hai. Yeh electrophile Cl⁺ banata hai, nucleophile nahi."]],
  [["FeCl₃ pulls one chlorine away from Cl₂.", "FeCl₃ Cl₂ se ek chlorine kheench leta hai.", apart("Cl₂ FeCl₃"), "Cl₂ + FeCl₃ → Cl⁺ + FeCl₄⁻"],
   ["The electron rich benzene ring attacks Cl⁺, the electrophile.", "Electron se bhara benzene ring electrophile Cl⁺ par hamla karta hai.", apart("C₆H₆ Cl⁺"), "electrophile = Cl⁺", [["p0", "p1"]]],
   ["The ring loses H⁺ and becomes aromatic again.", "Ring H⁺ chhodti hai aur dobara aromatic ho jati hai.", arom("Cl"), "C₆H₅Cl + HCl"]]);

pyq(2025, "3", 2, "am-tests",
  ["An organic compound [A] has molecular formula C₇H₆O₂. [A] with SOCl₂ gives [B]. [B] heated with NH₃ gives [C]. [C] with Br₂/KOH gives [D]. [D] responds to the carbylamine test. Identify [A], [B], [C] and [D].",
   "Compound [A] ka formula C₇H₆O₂ hai. [A] SOCl₂ se [B] deta hai. [B] NH₃ ke saath garam karne par [C]. [C] Br₂/KOH se [D]. [D] carbylamine test deta hai. [A], [B], [C], [D] pehchano."],
  [["A = benzoic acid, C₆H₅COOH", "A = benzoic acid, C₆H₅COOH"], ["B = benzoyl chloride, C₆H₅COCl", "B = benzoyl chloride, C₆H₅COCl"],
   ["C = benzamide, C₆H₅CONH₂", "C = benzamide, C₆H₅CONH₂"], ["D = aniline, C₆H₅NH₂", "D = aniline, C₆H₅NH₂"]],
  [["C₇H₆O₂ that reacts with SOCl₂ is benzoic acid. This is A.", "C₇H₆O₂ jo SOCl₂ se react kare, benzoic acid hai. Yahi A.", arom("COOH"), "A: C₆H₅COOH"],
   ["SOCl₂ replaces OH by Cl. SO₂ and HCl leave as gases.", "SOCl₂ OH ki jagah Cl lagata hai. SO₂ aur HCl gas ban kar nikalte hain.", arom("COCl"), "B: C₆H₅COCl + SO₂ + HCl"],
   ["Ammonia replaces Cl by NH₂.", "Ammonia Cl ki jagah NH₂ lagata hai.", arom("CONH₂"), "C: C₆H₅CONH₂"],
   ["Br₂ and KOH: Hofmann bromamide reaction. The C=O carbon is lost, and NH₂ joins the ring directly.", "Br₂ aur KOH: Hofmann bromamide reaction. C=O wala carbon nikal jata hai aur NH₂ seedha ring se judta hai.", arom("NH₂"), "D: C₆H₅NH₂ (K₂CO₃ nikla / formed)"],
   ["D is a primary amine, so it gives the carbylamine test. The answer fits.", "D primary amine hai, isliye carbylamine test deta hai. Jawab sahi baithta hai.", arom("NH₂"), "primary amine ✓"]]);

pyq(2025, "5", 2, "rx-sn",
  ["[A], C₄H₉Br, with aqueous KOH reacts at a rate that depends only on [A]. Its structural isomer [B] reacts at a rate that depends on both [B] and KOH. Identify [A] and [B].",
   "[A], C₄H₉Br, aqueous KOH ke saath: rate sirf [A] par depend karta hai. Uske structural isomer [B] ka rate [B] aur KOH dono par. [A] aur [B] pehchano."],
  [["A = 2-bromo-2-methylpropane, (CH₃)₃CBr: SN1, rate = k[A]", "A = 2-bromo-2-methylpropane, (CH₃)₃CBr: SN1, rate = k[A]"],
   ["B = 1-bromobutane, CH₃CH₂CH₂CH₂Br: SN2, rate = k[B][OH⁻]", "B = 1-bromobutane, CH₃CH₂CH₂CH₂Br: SN2, rate = k[B][OH⁻]"]],
  [["Rate depends only on A: the slow step has only A in it. That is SN1.", "Rate sirf A par: dheeme step mein sirf A hai. Yeh SN1 hai.", apart("(CH₃)₃C Br"), "rate = k[A]"],
   ["First C–Br breaks by itself and a stable 3° carbocation forms.", "Pehle C–Br apne aap tootta hai aur stable 3° carbocation banta hai.", apart("(CH₃)₃C⁺ Br⁻"), "3° carbocation"],
   ["Then OH⁻ joins quickly.", "Phir OH⁻ jaldi se jud jata hai.", row("(CH₃)₃C OH"), "(CH₃)₃COH"],
   ["Rate depends on both: one step with both present. That is SN2, favoured by a primary halide.", "Rate dono par: ek hi step mein dono. Yeh SN2 hai, primary halide mein aasaan.", apart("HO⁻ C₃H₇CH₂ Br"), "rate = k[B][OH⁻]", [["p0", "p1"]]],
   ["OH⁻ enters from the back as Br⁻ leaves.", "OH⁻ peeche se aata hai aur Br⁻ nikalta hai.", apart("HOCH₂C₃H₇ Br⁻"), "CH₃CH₂CH₂CH₂OH"]]);

pyq(2025, "6", 2, "am-basics",
  ["Write a balanced equation for each: (i) Ethyl cyanide is reduced with LiAlH₄. (ii) Aniline is treated with bromine water.",
   "Balanced equation likho: (i) Ethyl cyanide ka LiAlH₄ se reduction. (ii) Aniline par bromine water."],
  [["(i) CH₃CH₂CN + 4[H] → CH₃CH₂CH₂NH₂ (propan-1-amine)", "(i) CH₃CH₂CN + 4[H] → CH₃CH₂CH₂NH₂ (propan-1-amine)"],
   ["(ii) C₆H₅NH₂ + 3Br₂(aq) → 2,4,6-tribromoaniline (white precipitate) + 3HBr", "(ii) C₆H₅NH₂ + 3Br₂(aq) → 2,4,6-tribromoaniline (safed precipitate) + 3HBr"]],
  [["(i) The nitrile has a carbon–nitrogen triple bond.", "(i) Nitrile mein carbon–nitrogen triple bond hai.", row("CH₃ CH₂ C N", "--#"), "CH₃CH₂C≡N"],
   ["LiAlH₄ adds four hydrogen atoms. Notice that the carbon chain keeps all three carbons.", "LiAlH₄ chaar hydrogen jodta hai. Dhyan do, teeno carbon bane rehte hain.", row("CH₃ CH₂ CH₂ NH₂"), "CH₃CH₂CH₂NH₂"],
   ["(ii) NH₂ pushes electrons into the ring, especially to the ortho and para positions.", "(ii) NH₂ ring mein electron dhakelta hai, khaaskar ortho aur para par.", arom("NH₂"), "C₆H₅NH₂"],
   ["No catalyst is needed. Three Br atoms enter at once.", "Catalyst ki zaroorat nahi. Teen Br ek saath ghus jate hain.", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline ↓ + 3HBr"]]);

pyq(2025, "8", 2, "acidity",
  ["(i) Arrange in increasing order of acidic strength: CH₃CH₂OH, CF₃CH₂OH, CCl₃CH₂OH. (ii) Arrange in increasing order of boiling point: CH₃CH₂OH, HOCH₂CH₂OH, CH₃CH₂Cl.",
   "(i) Acidic strength ke badhte kram mein: CH₃CH₂OH, CF₃CH₂OH, CCl₃CH₂OH. (ii) Boiling point ke badhte kram mein: CH₃CH₂OH, HOCH₂CH₂OH, CH₃CH₂Cl."],
  [["(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH (expected answer: F pulls electrons more strongly than Cl)", "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH (expected jawab: F, Cl se zyada electron kheenchta hai)"],
   ["(ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH", "(ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH"]],
  [["(i) Halogens pull electrons away, so the negative charge on oxygen is shared and the ion is more stable.", "(i) Halogen electron kheenchte hain, isliye oxygen ka negative charge bant jata hai aur ion stable hota hai.", row("CF₃ CH₂ O⁻"), "–I effect"],
   ["Ethanol has no such help, so it is the weakest of the three.", "Ethanol ko aisi madad nahi, isliye teeno mein sabse kamzor.", row("CH₃ CH₂ O⁻"), "+I effect"],
   ["(ii) Chloroethane has no hydrogen bonding: lowest boiling point, about 285 K.", "(ii) Chloroethane mein hydrogen bond nahi: sabse kam boiling point, lagbhag 285 K.", row("CH₃ CH₂ Cl"), "285 K"],
   ["Ethanol has one OH group and forms hydrogen bonds: about 351 K.", "Ethanol mein ek OH, hydrogen bond banta hai: lagbhag 351 K.", row("CH₃ CH₂ OH"), "351 K"],
   ["Ethylene glycol has two OH groups, so many more hydrogen bonds: about 470 K.", "Ethylene glycol mein do OH, isliye kaafi zyada hydrogen bond: lagbhag 470 K.", row("HO CH₂ CH₂ OH"), "470 K"]],
  ["Measured pKa values of CCl₃CH₂OH (about 12.2) and CF₃CH₂OH (about 12.4) are very close, with the chloro compound slightly more acidic. Examiners expect the electronegativity order shown above.",
   "CCl₃CH₂OH (lagbhag 12.2) aur CF₃CH₂OH (lagbhag 12.4) ke measured pKa bahut paas hain, aur chloro wala thoda zyada acidic hai. Exam mein upar wala electronegativity order hi expected hai."]);

pyq(2025, "9(i)", 2, "co-basics",
  ["Identify [A], [B], [C], [D]: CH₃COOH + PCl₅ → [A]; [A] + H₂, Pd/BaSO₄, boiling xylene → [B]; [B] + K₂Cr₂O₇/H₂SO₄ → [C]; [C] + Ca(OH)₂, heat → [D].",
   "[A], [B], [C], [D] pehchano: CH₃COOH + PCl₅ → [A]; [A] + H₂, Pd/BaSO₄, boiling xylene → [B]; [B] + K₂Cr₂O₇/H₂SO₄ → [C]; [C] + Ca(OH)₂, heat → [D]."],
  [["A = ethanoyl (acetyl) chloride, CH₃COCl", "A = ethanoyl (acetyl) chloride, CH₃COCl"], ["B = ethanal, CH₃CHO", "B = ethanal, CH₃CHO"],
   ["C = ethanoic acid, CH₃COOH", "C = ethanoic acid, CH₃COOH"], ["D = propanone, CH₃COCH₃ (through calcium ethanoate)", "D = propanone, CH₃COCH₃ (calcium ethanoate ke through)"]],
  [["Start: ethanoic acid.", "Shuru: ethanoic acid.", row("CH₃ CO OH"), "CH₃COOH"],
   ["PCl₅ puts Cl in place of OH.", "PCl₅ OH ki jagah Cl lagata hai.", row("CH₃ CO Cl"), "A: CH₃COCl"],
   ["Rosenmund reduction: the poisoned palladium catalyst stops at the aldehyde.", "Rosenmund reduction: poisoned palladium catalyst aldehyde par ruk jata hai.", row("CH₃ CH O", "-="), "B: CH₃CHO"],
   ["Acidified dichromate oxidises the aldehyde back to the acid.", "Acidified dichromate aldehyde ko wapas acid banata hai.", row("CH₃ CO OH"), "C: CH₃COOH"],
   ["With Ca(OH)₂ it forms calcium ethanoate. Heating that gives propanone and calcium carbonate.", "Ca(OH)₂ se calcium ethanoate banta hai. Use garam karne par propanone aur calcium carbonate.", row("CH₃ CO CH₃"), "D: CH₃COCH₃ + CaCO₃"]]);

pyq(2025, "9(ii) OR", 2, "co-acidrxn",
  ["Write equations to convert: (a) benzaldehyde to benzene (b) benzoic acid to benzaldehyde.",
   "Equation likho: (a) benzaldehyde se benzene (b) benzoic acid se benzaldehyde."],
  [["(a) C₆H₅CHO —[O]→ C₆H₅COOH —NaOH→ C₆H₅COONa —NaOH + CaO, heat→ C₆H₆ + Na₂CO₃", "(a) C₆H₅CHO —[O]→ C₆H₅COOH —NaOH→ C₆H₅COONa —NaOH + CaO, heat→ C₆H₆ + Na₂CO₃"],
   ["(b) C₆H₅COOH —SOCl₂ or PCl₅→ C₆H₅COCl —H₂, Pd/BaSO₄→ C₆H₅CHO", "(b) C₆H₅COOH —SOCl₂ ya PCl₅→ C₆H₅COCl —H₂, Pd/BaSO₄→ C₆H₅CHO"]],
  [["(a) Benzaldehyde is first oxidised to benzoic acid.", "(a) Pehle benzaldehyde ko oxidise karke benzoic acid.", arom("COOH"), "C₆H₅CHO + [O] → C₆H₅COOH"],
   ["NaOH turns the acid into its sodium salt.", "NaOH acid ko sodium salt banata hai.", arom("COONa"), "C₆H₅COONa"],
   ["Soda lime and heat remove the COONa group: decarboxylation.", "Soda lime aur heat COONa group hata dete hain: decarboxylation.", arom(""), "C₆H₆ + Na₂CO₃"],
   ["(b) Benzoic acid is converted into the acid chloride.", "(b) Benzoic acid ko acid chloride banao.", arom("COCl"), "C₆H₅COCl"],
   ["Rosenmund reduction gives the aldehyde and stops there.", "Rosenmund reduction aldehyde deta hai aur wahin rukta hai.", arom("CHO"), "C₆H₅CHO"]]);

pyq(2025, "11", 2, "co-redox",
  ["Write a chemical test to distinguish between: (i) ethanol and propan-1-al (ii) phenol and benzoic acid.",
   "Chemical test se pehchano: (i) ethanol aur propan-1-al (ii) phenol aur benzoic acid."],
  [["(i) Tollens' reagent, warm: propanal gives a silver mirror, ethanol does not.", "(i) Tollens reagent, garam: propanal silver mirror deta hai, ethanol nahi."],
   ["(ii) NaHCO₃ solution: benzoic acid gives brisk effervescence of CO₂, phenol does not.", "(ii) NaHCO₃ solution: benzoic acid se CO₂ ke tez bulbule, phenol se nahi."]],
  [["(i) Propanal has a CHO group that can be oxidised easily.", "(i) Propanal mein CHO group hai jo aasaani se oxidise hota hai.", row("CH₃ CH₂ CH O", "--="), "C₂H₅CHO"],
   ["It reduces Ag⁺ to silver metal, which coats the tube.", "Yeh Ag⁺ ko silver metal banata hai, jo tube par chadh jata hai.", row("CH₃ CH₂ COO⁻"), "C₂H₅COO⁻ + 2Ag↓"],
   ["(ii) Benzoic acid is stronger than carbonic acid, so it frees CO₂ from NaHCO₃.", "(ii) Benzoic acid carbonic acid se strong hai, isliye NaHCO₃ se CO₂ nikalta hai.", arom("COOH"), "C₆H₅COOH + NaHCO₃ → C₆H₅COONa + H₂O + CO₂↑"],
   ["Phenol is weaker than carbonic acid: no bubbles.", "Phenol carbonic acid se kamzor hai: koi bulbule nahi.", arom("OH"), "no reaction"]]);

pyq(2025, "12", 3, "am-tests",
  ["Identify [A], [B], [C]: (i) C₂H₅Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 0–5 °C→ [C]. (ii) C₂H₅CONH₂ —Br₂/KOH→ [A] —CHCl₃ + KOH→ [B] —Na/C₂H₅OH→ [C].",
   "[A], [B], [C] pehchano: (i) C₂H₅Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 0–5 °C→ [C]. (ii) C₂H₅CONH₂ —Br₂/KOH→ [A] —CHCl₃ + KOH→ [B] —Na/C₂H₅OH→ [C]."],
  [["(i) A = CH₃CH₂CN, B = CH₃CH₂CH₂NH₂, C = CH₃CH₂CH₂OH (+ N₂)", "(i) A = CH₃CH₂CN, B = CH₃CH₂CH₂NH₂, C = CH₃CH₂CH₂OH (+ N₂)"],
   ["(ii) A = C₂H₅NH₂, B = C₂H₅NC, C = C₂H₅NHCH₃ (N-methylethanamine)", "(ii) A = C₂H₅NH₂, B = C₂H₅NC, C = C₂H₅NHCH₃ (N-methylethanamine)"]],
  [["(i) CN⁻ replaces Br. The chain grows by one carbon.", "(i) CN⁻ Br ki jagah leta hai. Chain ek carbon badh jati hai.", row("CH₃ CH₂ C N", "--#"), "A: C₂H₅CN"],
   ["LiAlH₄ reduces the nitrile to a primary amine.", "LiAlH₄ nitrile ko primary amine banata hai.", row("CH₃ CH₂ CH₂ NH₂"), "B: C₃H₇NH₂"],
   ["Nitrous acid turns the amine into an unstable diazonium ion. N₂ leaves and OH takes its place.", "Nitrous acid amine ko unstable diazonium ion banata hai. N₂ nikalta hai aur OH aa jata hai.", row("CH₃ CH₂ CH₂ OH"), "C: C₃H₇OH + N₂↑"],
   ["(ii) Br₂/KOH on propanamide removes the C=O carbon: one carbon less.", "(ii) Propanamide par Br₂/KOH se C=O carbon nikal jata hai: ek carbon kam.", row("CH₃ CH₂ NH₂"), "A: C₂H₅NH₂"],
   ["Carbylamine reaction.", "Carbylamine reaction.", row("CH₃ CH₂ N C", "--#"), "B: C₂H₅NC"],
   ["Reducing an isocyanide gives a secondary amine: the end carbon becomes CH₃.", "Isocyanide ka reduction secondary amine deta hai: aakhri carbon CH₃ banta hai.", row("CH₃ CH₂ NH CH₃"), "C: C₂H₅NHCH₃"]],
  ["With a primary aliphatic amine and HNO₂, some rearranged alcohol and alkene also form. The school answer is propan-1-ol.", "Primary aliphatic amine aur HNO₂ se thoda rearranged alcohol aur alkene bhi banta hai. School ka jawab propan-1-ol hai."]);

pyq(2025, "14", 3, "ether",
  ["Write equations to illustrate: (i) Finkelstein reaction (ii) Williamson synthesis (iii) Reimer–Tiemann reaction.",
   "Equation likho: (i) Finkelstein reaction (ii) Williamson synthesis (iii) Reimer–Tiemann reaction."],
  [["(i) C₂H₅Cl + NaI —dry acetone→ C₂H₅I + NaCl↓", "(i) C₂H₅Cl + NaI —dry acetone→ C₂H₅I + NaCl↓"],
   ["(ii) C₂H₅ONa + CH₃I → C₂H₅OCH₃ + NaI", "(ii) C₂H₅ONa + CH₃I → C₂H₅OCH₃ + NaI"],
   ["(iii) C₆H₅OH + CHCl₃ + aqueous NaOH, 340 K, then H⁺ → salicylaldehyde (2-hydroxybenzaldehyde)", "(iii) C₆H₅OH + CHCl₃ + aqueous NaOH, 340 K, phir H⁺ → salicylaldehyde (2-hydroxybenzaldehyde)"]],
  [["(i) Finkelstein: iodide pushes chloride out. NaCl does not dissolve in acetone, so the reaction goes forward.", "(i) Finkelstein: iodide chloride ko bahar karta hai. NaCl acetone mein nahi ghulta, isliye reaction aage badhti hai.", apart("I⁻ C₂H₅ Cl"), "halogen exchange", [["p0", "p1"]]],
   ["Ethyl iodide forms.", "Ethyl iodide ban gaya.", apart("IC₂H₅ NaCl"), "C₂H₅I + NaCl↓"],
   ["(ii) Williamson: an alkoxide attacks an alkyl halide in SN2 fashion.", "(ii) Williamson: alkoxide alkyl halide par SN2 hamla karta hai.", apart("C₂H₅O⁻ CH₃ I"), "SN2", [["p0", "p1"]]],
   ["An ether forms. Use a primary or methyl halide.", "Ether banta hai. Primary ya methyl halide lo.", row("C₂H₅ O CH₃"), "C₂H₅OCH₃"],
   ["(iii) Reimer–Tiemann: dichlorocarbene attacks the phenoxide ring at the ortho position.", "(iii) Reimer–Tiemann: dichlorocarbene phenoxide ring ke ortho par hamla karta hai.", arom("O⁻", "CHCl₂"), "CHCl₃ + NaOH → :CCl₂"],
   ["Hydrolysis and then acid give CHO next to OH.", "Hydrolysis aur phir acid se OH ke bagal mein CHO.", arom("OH", "CHO"), "salicylaldehyde"]]);

pyq(2025, "17", 3, "bio-protein",
  ["(i) An amino acid exists in water as R–CH(NH₂)–COOH ⇌ R–CH(NH₃⁺)–COO⁻. The second structure is an example of ______. If R is replaced by hydrogen, the amino acid is ______. (ii) Janice's gums bleed. Which water soluble vitamin should she take? (iii) Which linkage holds two monosaccharide units in a disaccharide?",
   "(i) Amino acid paani mein R–CH(NH₂)–COOH ⇌ R–CH(NH₃⁺)–COO⁻ ke roop mein rehta hai. Doosra structure ______ ka example hai. Agar R ki jagah hydrogen ho to amino acid ______ hai. (ii) Janice ke masoodon se khoon aata hai. Kaunsa water soluble vitamin le? (iii) Disaccharide mein do monosaccharide kis linkage se jude hain?"],
  [["(i) Zwitter ion; glycine", "(i) Zwitter ion; glycine"], ["(ii) Vitamin C (its lack causes scurvy)", "(ii) Vitamin C (kami se scurvy)"], ["(iii) Glycosidic linkage", "(iii) Glycosidic linkage"]],
  [["(i) One molecule has an acid group and a basic group.", "(i) Ek hi molecule mein acid group aur basic group.", row("NH₂ CHR COOH"), "R–CH(NH₂)COOH"],
   ["H⁺ moves from COOH to NH₂. Both charges sit on the same molecule: a zwitter ion.", "H⁺ COOH se NH₂ par chala jata hai. Dono charge ek hi molecule par: zwitter ion.", row("NH₃⁺ CHR COO⁻"), "zwitter ion"],
   ["With R = H it is glycine.", "R = H ho to glycine.", row("NH₃⁺ CH₂ COO⁻"), "glycine"],
   ["(ii) Bleeding gums point to lack of vitamin C.", "(ii) Masoodon se khoon vitamin C ki kami batata hai.", apart("Vitamin C"), "ascorbic acid"],
   ["(iii) Two sugar rings are joined through one oxygen.", "(iii) Do sugar ring ek oxygen se judi hain.", row("Sugar O Sugar"), "glycosidic linkage"]]);

pyq(2025, "19", 5, "phenol",
  ["(i) How is picric acid prepared from phenol? (ii) Why is phenol less soluble in water than aliphatic alcohols? (iii) Write the equation for phenol from chlorobenzene. (iv) [A], C₄H₁₀O, gives the Lucas test within five minutes. On oxidation with K₂Cr₂O₇/H₂SO₄ it gives [B], which does not respond to Tollens' test. Identify [A] and [B]. (v) [B] with Zn/Hg and HCl gives [C]. Identify [C] and write the equation.",
   "(i) Phenol se picric acid kaise banta hai? (ii) Phenol aliphatic alcohol se kam ghulta kyun hai? (iii) Chlorobenzene se phenol ka equation. (iv) [A], C₄H₁₀O, paanch minute mein Lucas test deta hai. K₂Cr₂O₇/H₂SO₄ se oxidise hokar [B] banata hai jo Tollens test nahi deta. [A], [B] pehchano. (v) [B] Zn/Hg aur HCl se [C] deta hai. [C] aur equation likho."],
  [["(i) Phenol + conc. H₂SO₄ gives phenol-2,4-disulphonic acid; conc. HNO₃ then gives 2,4,6-trinitrophenol (picric acid).", "(i) Phenol + conc. H₂SO₄ se phenol-2,4-disulphonic acid; phir conc. HNO₃ se 2,4,6-trinitrophenol (picric acid)."],
   ["(ii) The large water-hating benzene ring outweighs the one OH group that can hydrogen bond.", "(ii) Bada paani-virodhi benzene ring, hydrogen bond banane wale ek OH group par bhaari padta hai."],
   ["(iii) C₆H₅Cl + 2NaOH —623 K, 300 atm→ C₆H₅ONa; then HCl → C₆H₅OH (Dow's process)", "(iii) C₆H₅Cl + 2NaOH —623 K, 300 atm→ C₆H₅ONa; phir HCl → C₆H₅OH (Dow process)"],
   ["(iv) A = butan-2-ol; B = butan-2-one", "(iv) A = butan-2-ol; B = butan-2-one"],
   ["(v) C = butane: CH₃COCH₂CH₃ + 4[H] —Zn/Hg, HCl→ CH₃CH₂CH₂CH₃ + H₂O (Clemmensen)", "(v) C = butane: CH₃COCH₂CH₃ + 4[H] —Zn/Hg, HCl→ CH₃CH₂CH₂CH₃ + H₂O (Clemmensen)"]],
  [["(i) Sulphonation first protects the ring from being destroyed by strong nitric acid.", "(i) Pehle sulphonation ring ko tez nitric acid se tootne se bachata hai.", arom("OH", "SO₃H", "SO₃H"), "phenol-2,4-disulphonic acid"],
   ["Nitric acid then puts NO₂ at positions 2, 4 and 6.", "Phir nitric acid 2, 4 aur 6 par NO₂ lagata hai.", arom("OH", "NO₂", "NO₂", "NO₂"), "picric acid"],
   ["(ii) Only the OH part likes water; the ring does not.", "(ii) Sirf OH wala hissa paani pasand karta hai, ring nahi.", arom("OH"), "bada ring / large ring"],
   ["(iii) Very hot NaOH under high pressure replaces Cl; acid then frees phenol.", "(iii) Bahut garam NaOH high pressure par Cl ko hatata hai; phir acid phenol deta hai.", arom("ONa"), "C₆H₅ONa + HCl → C₆H₅OH"],
   ["(iv) Lucas turbidity in about five minutes means a secondary alcohol.", "(iv) Paanch minute mein Lucas dhundhlapan matlab secondary alcohol.", row("CH₃ CHOH CH₂ CH₃"), "A: butan-2-ol"],
   ["A secondary alcohol oxidises to a ketone, which does not give Tollens' test.", "Secondary alcohol ketone banata hai, jo Tollens test nahi deta.", row("CH₃ CO CH₂ CH₃"), "B: butan-2-one"],
   ["(v) Clemmensen reduction turns C=O into CH₂.", "(v) Clemmensen reduction C=O ko CH₂ bana deta hai.", row("CH₃ CH₂ CH₂ CH₃"), "C: butane"]]);

// ====================================================================== 2024
pyq(2024, "1(A)(iii)", 1, "rx-poly",
  ["The addition of a small quantity of ethanol to chloroform prevents the formation of ______ and converts it into the harmless compound ______.",
   "Chloroform mein thoda ethanol milane se ______ banne se bachta hai, aur woh harmless compound ______ mein badal jata hai."],
  [["Phosgene; ethyl carbonate (diethyl carbonate).", "Phosgene; ethyl carbonate (diethyl carbonate)."],
   ["COCl₂ + 2C₂H₅OH → (C₂H₅O)₂CO + 2HCl", "COCl₂ + 2C₂H₅OH → (C₂H₅O)₂CO + 2HCl"]],
  [["In light and air, chloroform slowly oxidises.", "Roshni aur hawa mein chloroform dheere-dheere oxidise hota hai.", apart("CHCl₃ O₂"), "2CHCl₃ + O₂ → 2COCl₂ + 2HCl"],
   ["The product is phosgene, a very poisonous gas.", "Product phosgene hai, bahut zehreeli gas.", row("Cl CO Cl"), "COCl₂"],
   ["Ethanol changes it into diethyl carbonate, which is not harmful.", "Ethanol use diethyl carbonate mein badal deta hai, jo nuksaan nahi karta.", row("C₂H₅O CO OC₂H₅"), "(C₂H₅O)₂CO"]]);

pyq(2024, "1(A)(iv)", 1, "co",
  ["Dehydration of ethyl alcohol with conc. H₂SO₄ at 140 °C mainly yields ______ while at 170 °C the main product is ______.",
   "Ethyl alcohol ka conc. H₂SO₄ se dehydration 140 °C par mainly ______ deta hai, aur 170 °C par ______."],
  [["Diethyl ether at 140 °C; ethene at 170 °C.", "140 °C par diethyl ether; 170 °C par ethene."]],
  [["The acid first protonates the OH group, making it a good leaving group.", "Acid pehle OH par proton lagata hai, jisse woh achha leaving group banta hai.", row("CH₃ CH₂ OH₂⁺"), "C₂H₅OH₂⁺"],
   ["At 140 °C another ethanol molecule attacks. Two molecules join and give an ether.", "140 °C par doosra ethanol hamla karta hai. Do molecule judkar ether banate hain.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅ + H₂O"],
   ["At 170 °C one molecule loses water by itself and a double bond forms.", "170 °C par ek hi molecule paani chhodta hai aur double bond banta hai.", row("CH₂ CH₂", "="), "CH₂=CH₂ + H₂O"]]);

pyq(2024, "1(B)(iv)", 1, "am-basics",
  ["Ethanamide with alcoholic sodium hydroxide and bromine gives:<br>(a) ethylamine (b) methylamine (c) propylamine (d) aniline",
   "Ethanamide alcoholic sodium hydroxide aur bromine se deta hai:<br>(a) ethylamine (b) methylamine (c) propylamine (d) aniline"],
  [["(b) Methylamine.", "(b) Methylamine."],
   ["CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (Hofmann: one carbon less)", "CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (Hofmann: ek carbon kam)"]],
  [["Ethanamide has two carbons.", "Ethanamide mein do carbon hain.", row("CH₃ CO NH₂"), "CH₃CONH₂"],
   ["Br replaces one H on nitrogen.", "Nitrogen ka ek H Br se badalta hai.", row("CH₃ CO NHBr"), "N-bromoamide"],
   ["The methyl group moves from carbon to nitrogen, giving an isocyanate.", "Methyl group carbon se nitrogen par chala jata hai, isocyanate banta hai.", row("CH₃ N C O", "-=="), "CH₃–N=C=O"],
   ["Alkali removes the C=O part as carbonate. One carbon is left.", "Alkali C=O hisse ko carbonate bana kar nikal deta hai. Ek carbon bachta hai.", row("CH₃ NH₂"), "CH₃NH₂"]]);

pyq(2024, "1(B)(vii)", 1, "am-basics",
  ["Assertion: Ammonolysis of alkyl halides involves reaction between alkyl halides and alcoholic ammonia.<br>Reason: Ammonolysis of alkyl halides produces secondary amines only.<br>(a) Both true, Reason explains (b) Both true, Reason does not explain (c) Assertion true, Reason false (d) Assertion false, Reason true",
   "Assertion: Alkyl halide ka ammonolysis alcoholic ammonia ke saath reaction hai.<br>Reason: Ammonolysis se sirf secondary amine banta hai.<br>(a) Dono sahi, Reason wajah (b) Dono sahi, Reason wajah nahi (c) Assertion sahi, Reason galat (d) Assertion galat, Reason sahi"],
  [["(c) Assertion is true, Reason is false.", "(c) Assertion sahi, Reason galat."],
   ["A mixture of primary, secondary, tertiary amines and the quaternary salt forms.", "Primary, secondary, tertiary amine aur quaternary salt ka mixture banta hai."]],
  [["Ammonia attacks the alkyl halide and gives a primary amine.", "Ammonia alkyl halide par hamla karke primary amine deta hai.", row("R NH₂"), "RNH₂"],
   ["The amine still has a lone pair, so it attacks another molecule of halide.", "Amine ke paas abhi bhi lone pair hai, isliye woh doosre halide par hamla karta hai.", row("R NH R"), "R₂NH"],
   ["This repeats, giving a tertiary amine and finally a salt.", "Yeh dohraya jata hai: tertiary amine aur aakhir mein salt.", apart("R₃N R₄N⁺X⁻"), "mixture"]]);

pyq(2024, "2", 2, "co-addition",
  ["(i) Write a chemical test to distinguish between ethanol and phenol. (ii) Give a reaction to convert acetaldehyde into secondary propyl alcohol.",
   "(i) Ethanol aur phenol mein fark ka chemical test. (ii) Acetaldehyde ko secondary propyl alcohol mein badlo."],
  [["(i) Neutral FeCl₃: phenol gives a violet colour, ethanol does not.", "(i) Neutral FeCl₃: phenol violet rang deta hai, ethanol nahi."],
   ["(ii) CH₃CHO —(1) CH₃MgBr, dry ether (2) H₃O⁺→ CH₃CH(OH)CH₃ (propan-2-ol)", "(ii) CH₃CHO —(1) CH₃MgBr, dry ether (2) H₃O⁺→ CH₃CH(OH)CH₃ (propan-2-ol)"]],
  [["(i) Phenol forms a coloured complex with iron(III).", "(i) Phenol iron(III) ke saath rangeen complex banata hai.", arom("OH"), "FeCl₃ → violet"],
   ["Ethanol gives no such colour.", "Ethanol aisa rang nahi deta.", row("CH₃ CH₂ OH"), "no violet"],
   ["(ii) The methyl of the Grignard reagent attacks the δ+ carbonyl carbon.", "(ii) Grignard ka methyl δ+ carbonyl carbon par hamla karta hai.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:O@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1=a2"), "CH₃MgBr", [["m", "a1"]]],
   ["A new C–C bond forms; oxygen holds MgBr.", "Naya C–C bond banta hai; oxygen par MgBr.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:OMgBr@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1-a2 a1-m"), "addition product"],
   ["Acid water gives the secondary alcohol.", "Acidic paani secondary alcohol deta hai.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:OH@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1-a2 a1-m"), "propan-2-ol"]]);

pyq(2024, "4", 2, "ether",
  ["Convert, giving equations: (i) ethyl bromide to diethyl ether (ii) phenol to salicylaldehyde.",
   "Equation ke saath badlo: (i) ethyl bromide se diethyl ether (ii) phenol se salicylaldehyde."],
  [["(i) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)", "(i) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)"],
   ["(ii) C₆H₅OH + CHCl₃ + NaOH, 340 K, then H⁺ → o-HOC₆H₄CHO (Reimer–Tiemann)", "(ii) C₆H₅OH + CHCl₃ + NaOH, 340 K, phir H⁺ → o-HOC₆H₄CHO (Reimer–Tiemann)"]],
  [["(i) Ethoxide attacks the carbon that carries Br.", "(i) Ethoxide us carbon par hamla karta hai jis par Br hai.", apart("C₂H₅O⁻ C₂H₅ Br"), "SN2", [["p0", "p1"]]],
   ["Diethyl ether forms.", "Diethyl ether ban gaya.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅ + NaBr"],
   ["(ii) NaOH makes phenoxide, which is very reactive.", "(ii) NaOH phenoxide banata hai, jo bahut reactive hai.", arom("O⁻"), "C₆H₅O⁻"],
   ["Dichlorocarbene from CHCl₃ enters at the ortho position.", "CHCl₃ se bana dichlorocarbene ortho par aata hai.", arom("O⁻", "CHCl₂"), ":CCl₂"],
   ["Hydrolysis and acid give salicylaldehyde.", "Hydrolysis aur acid se salicylaldehyde.", arom("OH", "CHO"), "salicylaldehyde"]]);

pyq(2024, "6", 2, "rx-aryl",
  ["How will you bring about: (i) benzene to biphenyl (ii) iodoform to acetylene?",
   "Kaise badloge: (i) benzene se biphenyl (ii) iodoform se acetylene?"],
  [["(i) C₆H₆ —Br₂/FeBr₃→ C₆H₅Br; 2C₆H₅Br + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaBr (Fittig)", "(i) C₆H₆ —Br₂/FeBr₃→ C₆H₅Br; 2C₆H₅Br + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaBr (Fittig)"],
   ["(ii) 2CHI₃ + 6Ag —heat→ HC≡CH + 6AgI", "(ii) 2CHI₃ + 6Ag —heat→ HC≡CH + 6AgI"]],
  [["(i) Brominate benzene first.", "(i) Pehle benzene par bromine.", arom("Br"), "C₆H₅Br"],
   ["Sodium in dry ether joins two rings: the Fittig reaction.", "Dry ether mein sodium do ring jodta hai: Fittig reaction.", apart("C₆H₅ C₆H₅"), "2C₆H₅Br + 2Na"],
   ["Biphenyl has the two rings bonded directly.", "Biphenyl mein dono ring seedhi judi hain.", row("C₆H₅ C₆H₅"), "C₆H₅–C₆H₅"],
   ["(ii) Silver removes the iodine atoms from two iodoform molecules.", "(ii) Silver do iodoform molecule se iodine nikalta hai.", apart("CHI₃ 6Ag CHI₃"), "2CHI₃ + 6Ag"],
   ["The two CH fragments join with a triple bond.", "Dono CH tukde triple bond se judte hain.", row("CH CH", "#"), "HC≡CH + 6AgI"]]);

pyq(2024, "8(i)", 2, "ether",
  ["Give reasons: (a) Ethoxyethane does not react with sodium but ethanol does. (b) Methoxyethane with conc. HI at 373 K gives C₂H₅OH and CH₃I, not CH₃OH and C₂H₅I.",
   "Wajah do: (a) Ethoxyethane sodium se react nahi karta par ethanol karta hai. (b) Methoxyethane conc. HI se 373 K par C₂H₅OH aur CH₃I deta hai, CH₃OH aur C₂H₅I nahi."],
  [["(a) Ethanol has an acidic H on oxygen: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. The ether has no O–H.", "(a) Ethanol mein oxygen par acidic H hai: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. Ether mein O–H nahi."],
   ["(b) The ether is protonated, then I⁻ attacks by SN2 at the smaller, less crowded methyl carbon.", "(b) Pehle ether par proton lagta hai, phir I⁻ SN2 se chhote, kam bheed wale methyl carbon par hamla karta hai."]],
  [["(a) Sodium can only take the H that sits on oxygen.", "(a) Sodium sirf oxygen wala H le sakta hai.", row("C₂H₅ O H"), "O–H hai / present"],
   ["The ether has carbon on both sides of oxygen: nothing to give.", "Ether mein oxygen ke dono taraf carbon: dene ko kuch nahi.", row("C₂H₅ O C₂H₅"), "O–H nahi / absent"],
   ["(b) HI first gives H⁺ to the ether oxygen.", "(b) HI pehle ether ke oxygen ko H⁺ deta hai.", row("CH₃ OH⁺ C₂H₅"), "protonated ether"],
   ["I⁻ attacks the methyl carbon because it is the least hindered.", "I⁻ methyl carbon par hamla karta hai kyunki wahan sabse kam rukawat hai.", mol("i:I⁻@0,1.4 a0:CH₃@1.5,1.4 a1:O⁺H@3,1.4 a2:C₂H₅@4.5,1.4", "a0-a1 a1-a2"), "SN2", [["i", "a0"]]],
   ["The C–O bond to methyl breaks.", "Methyl wala C–O bond toot jata hai.", mol("i:I@0,1.4 a0:CH₃@1.5,1.4 a1:OH@3,1.4 a2:C₂H₅@4.5,1.4", "i-a0 a1-a2"), "CH₃I + C₂H₅OH"]]);

pyq(2024, "8(ii) OR", 2, "co",
  ["[A], C₄H₁₀O, on oxidation forms [B], C₄H₈O. [B] gives a positive iodoform test. [B] with CH₃MgBr followed by hydrolysis gives [C], C₅H₁₂O. Identify [A], [B], [C] and write the reaction A → B.",
   "[A], C₄H₁₀O, oxidise hokar [B], C₄H₈O, banata hai. [B] iodoform test deta hai. [B] CH₃MgBr aur phir hydrolysis se [C], C₅H₁₂O, deta hai. [A], [B], [C] pehchano aur A → B likho."],
  [["A = butan-2-ol; B = butan-2-one; C = 2-methylbutan-2-ol", "A = butan-2-ol; B = butan-2-one; C = 2-methylbutan-2-ol"],
   ["CH₃CH(OH)CH₂CH₃ + [O] —K₂Cr₂O₇/H⁺→ CH₃COCH₂CH₃ + H₂O", "CH₃CH(OH)CH₂CH₃ + [O] —K₂Cr₂O₇/H⁺→ CH₃COCH₂CH₃ + H₂O"]],
  [["B has one oxygen and gives iodoform: it has a CH₃CO group. So B is butanone.", "B mein ek oxygen hai aur iodoform deta hai: CH₃CO group hai. To B butanone hai.", row("CH₃ CO CH₂ CH₃"), "B: butan-2-one"],
   ["The alcohol that oxidises to it is butan-2-ol.", "Jo alcohol oxidise hokar yeh bane, woh butan-2-ol hai.", row("CH₃ CHOH CH₂ CH₃"), "A: butan-2-ol"],
   ["CH₃MgBr adds a methyl group to the carbonyl carbon. After hydrolysis, a tertiary alcohol forms.", "CH₃MgBr carbonyl carbon par methyl jodta hai. Hydrolysis ke baad tertiary alcohol.", mol("a0:CH₃@0,1.4 a1:C@1.3,1.4 a2:CH₂@2.6,1.4 a3:CH₃@3.9,1.4 o:OH@1.3,0 m:CH₃@1.3,2.8", "a0-a1 a1-a2 a2-a3 a1-o a1-m"), "C: 2-methylbutan-2-ol"]]);

pyq(2024, "10", 2, "co-addition",
  ["(i) Benzaldehyde is less reactive than propanal. Why? (ii) While preparing ethanal by oxidising ethanol, ethanal must be removed as soon as it forms. Why?",
   "(i) Benzaldehyde propanal se kam reactive kyun? (ii) Ethanol se ethanal banate waqt ethanal ko turant kyun nikalte hain?"],
  [["(i) The ring donates electrons into C=O by resonance, so the carbonyl carbon is less δ+. The bulky ring also hinders attack.", "(i) Ring resonance se C=O mein electron deti hai, isliye carbonyl carbon kam δ+. Bada ring raasta bhi rokta hai."],
   ["(ii) Otherwise it is oxidised further to ethanoic acid. It boils at only about 294 K, so it distils off easily.", "(ii) Warna woh aage oxidise hokar ethanoic acid ban jata hai. Boiling point sirf lagbhag 294 K hai, isliye aasaani se distil ho jata hai."]],
  [["(i) In propanal the carbonyl carbon is strongly δ+.", "(i) Propanal mein carbonyl carbon kaafi δ+ hai.", row("C₂H₅ CHδ+ O", "-="), "Nu⁻ aasaani se / easily"],
   ["In benzaldehyde the ring shares its electrons with C=O and reduces that positive charge.", "Benzaldehyde mein ring apne electron C=O ko deti hai aur positive charge ghatati hai.", arom("CHO"), "resonance"],
   ["(ii) Ethanol is oxidised to ethanal.", "(ii) Ethanol oxidise hokar ethanal banata hai.", row("CH₃ CH O", "-="), "C₂H₅OH + [O] → CH₃CHO"],
   ["If it stays in the flask, it oxidises again to the acid.", "Flask mein ruka to dobara oxidise hokar acid.", row("CH₃ CO OH"), "CH₃COOH"]]);

pyq(2024, "13", 3, "am-diazo",
  ["(i) Illustrate with one example each: (a) coupling reaction (b) acetylation of ethylamine. (ii) Aniline does not give the Friedel–Crafts reaction. Why?",
   "(i) Ek-ek example do: (a) coupling reaction (b) ethylamine ka acetylation. (ii) Aniline Friedel–Crafts reaction kyun nahi deta?"],
  [["(a) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻, 273–278 K→ p-hydroxyazobenzene (orange dye) + HCl", "(a) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻, 273–278 K→ p-hydroxyazobenzene (orange dye) + HCl"],
   ["(b) C₂H₅NH₂ + CH₃COCl —pyridine→ C₂H₅NHCOCH₃ (N-ethylethanamide) + HCl", "(b) C₂H₅NH₂ + CH₃COCl —pyridine→ C₂H₅NHCOCH₃ (N-ethylethanamide) + HCl"],
   ["(ii) Aniline is a Lewis base and binds the AlCl₃ catalyst. Nitrogen becomes positive and the ring is strongly deactivated.", "(ii) Aniline Lewis base hai aur AlCl₃ catalyst se chipak jata hai. Nitrogen positive ho jata hai aur ring bahut deactivate."]],
  [["(a) The diazonium ion is a weak electrophile.", "(a) Diazonium ion kamzor electrophile hai.", arom("N₂⁺"), "C₆H₅N₂⁺"],
   ["It attacks the para position of phenoxide. The N=N link joins two rings and gives colour.", "Yeh phenoxide ke para par hamla karta hai. N=N do ring jodta hai aur rang deta hai.", row("C₆H₅ N N C₆H₄OH", "-=-"), "orange dye"],
   ["(b) Nitrogen of ethylamine attacks the carbonyl carbon of acetyl chloride.", "(b) Ethylamine ka nitrogen acetyl chloride ke carbonyl carbon par hamla karta hai.", apart("C₂H₅NH₂ CH₃COCl"), "acylation", [["p0", "p1"]]],
   ["HCl is removed, and an amide forms.", "HCl nikalta hai aur amide banta hai.", row("C₂H₅ NH CO CH₃"), "C₂H₅NHCOCH₃"],
   ["(ii) AlCl₃ takes the lone pair of aniline, so the catalyst is tied up.", "(ii) AlCl₃ aniline ka lone pair le leta hai, catalyst phans jata hai.", arom("NH₂⁺AlCl₃⁻"), "no Friedel–Crafts"]]);

pyq(2024, "14", 3, "bio-vitdna",
  ["(i) Aradhana has rickets and joint pain. Which fat soluble vitamin should be prescribed? (ii) Somesh puts a few drops of vinegar in milk. What does he observe, and what is the phenomenon called? (iii) Name the product of hydrolysis of sucrose. Is it a reducing or a non-reducing sugar?",
   "(i) Aradhana ko rickets aur jodon mein dard hai. Kaunsa fat soluble vitamin den? (ii) Somesh doodh mein sirka daalta hai. Kya dikhega aur ise kya kehte hain? (iii) Sucrose ke hydrolysis ka product batao. Woh reducing sugar hai ya non-reducing?"],
  [["(i) Vitamin D", "(i) Vitamin D"],
   ["(ii) The milk curdles: the protein (casein) is denatured and coagulates.", "(ii) Doodh phat jata hai: protein (casein) denature hokar jam jata hai."],
   ["(iii) Equal amounts of glucose and fructose (invert sugar). These products are reducing sugars; sucrose itself is non-reducing.", "(iii) Barabar glucose aur fructose (invert sugar). Yeh products reducing sugar hain; sucrose khud non-reducing hai."]],
  [["(i) Rickets comes from lack of vitamin D.", "(i) Rickets vitamin D ki kami se hota hai.", apart("Vitamin D"), "fat soluble"],
   ["(ii) Acid disturbs the folded shape of the protein. It clumps together.", "(ii) Acid protein ka mudha hua aakaar bigaad deta hai. Woh ikattha ho jata hai.", apart("Casein H⁺"), "denaturation", [["p1", "p0"]]],
   ["(iii) Sucrose is two sugar units joined by an oxygen.", "(iii) Sucrose mein do sugar unit oxygen se judi hain.", row("Glucose O Fructose"), "non-reducing"],
   ["Water breaks that link. Both free sugars can now reduce Tollens' reagent.", "Paani woh link todta hai. Ab dono free sugar Tollens reagent ko reduce kar sakte hain.", apart("Glucose Fructose"), "reducing"]],
  ["The wording “Is it …” can be read as the product or as sucrose. In the exam, write both: products reducing, sucrose non-reducing.", "“Is it …” product ke liye bhi padha ja sakta hai aur sucrose ke liye bhi. Exam mein dono likho: products reducing, sucrose non-reducing."]);

pyq(2024, "16", 3, "co-redox",
  ["A compound C₂H₄O gives a red precipitate with Fehling solution and undergoes aldol condensation with dilute NaOH. (i) Identify it and give its IUPAC name. (ii) What forms with hydroxylamine? (iii) What is observed on heating it with ammoniacal silver nitrate?",
   "C₂H₄O compound Fehling se laal precipitate deta hai aur dilute NaOH se aldol condensation karta hai. (i) Pehchano aur IUPAC naam. (ii) Hydroxylamine se kya banega? (iii) Ammoniacal silver nitrate ke saath garam karne par kya dikhega?"],
  [["(i) Ethanal, CH₃CHO", "(i) Ethanal, CH₃CHO"], ["(ii) Ethanal oxime: CH₃CHO + NH₂OH → CH₃CH=NOH + H₂O", "(ii) Ethanal oxime: CH₃CHO + NH₂OH → CH₃CH=NOH + H₂O"],
   ["(iii) A silver mirror: CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag + 4NH₃ + 2H₂O", "(iii) Silver mirror: CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag + 4NH₃ + 2H₂O"]],
  [["Fehling test says aldehyde; aldol says it has an α hydrogen. With two carbons it is ethanal.", "Fehling matlab aldehyde; aldol matlab α hydrogen hai. Do carbon, to ethanal.", row("CH₃ CH O", "-="), "ethanal"],
   ["Hydroxylamine attacks the carbonyl carbon and water leaves.", "Hydroxylamine carbonyl carbon par hamla karta hai aur paani nikalta hai.", row("CH₃ CH N OH", "-=-"), "CH₃CH=NOH"],
   ["Tollens' reagent oxidises ethanal, and silver metal coats the tube.", "Tollens reagent ethanal ko oxidise karta hai aur silver tube par jam jata hai.", row("CH₃ CO O⁻"), "CH₃COO⁻ + Ag↓"]]);

pyq(2024, "17(i)", 3, "co-acids",
  ["Identify [A], [B], [C]: (a) C₂H₅OH —PCl₅→ [A] —KCN→ [B] —H₃O⁺→ C₂H₅COOH —NH₃, heat→ [C]. (b) C₆H₅OH —Zn dust→ [A] —CH₃Cl, anhydrous AlCl₃→ [B] —[O], K₂Cr₂O₇/H₂SO₄→ [C].",
   "[A], [B], [C] pehchano: (a) C₂H₅OH —PCl₅→ [A] —KCN→ [B] —H₃O⁺→ C₂H₅COOH —NH₃, heat→ [C]. (b) C₆H₅OH —Zn dust→ [A] —CH₃Cl, anhydrous AlCl₃→ [B] —[O], K₂Cr₂O₇/H₂SO₄→ [C]."],
  [["(a) A = C₂H₅Cl, B = C₂H₅CN, C = C₂H₅CONH₂ (propanamide)", "(a) A = C₂H₅Cl, B = C₂H₅CN, C = C₂H₅CONH₂ (propanamide)"],
   ["(b) A = benzene, B = toluene, C = benzoic acid", "(b) A = benzene, B = toluene, C = benzoic acid"]],
  [["(a) PCl₅ replaces OH by Cl.", "(a) PCl₅ OH ki jagah Cl lagata hai.", row("CH₃ CH₂ Cl"), "A: C₂H₅Cl"],
   ["KCN replaces Cl by CN, adding one carbon.", "KCN Cl ki jagah CN lagata hai, ek carbon badhta hai.", row("CH₃ CH₂ C N", "--#"), "B: C₂H₅CN"],
   ["Hydrolysis gives propanoic acid; with ammonia and heat it becomes the amide.", "Hydrolysis se propanoic acid; ammonia aur heat se amide.", row("CH₃ CH₂ CO NH₂"), "C: C₂H₅CONH₂"],
   ["(b) Zinc dust takes oxygen out of phenol.", "(b) Zinc dust phenol se oxygen nikal leta hai.", arom(""), "A: C₆H₆ + ZnO"],
   ["Friedel–Crafts alkylation puts a methyl group on the ring.", "Friedel–Crafts alkylation ring par methyl lagata hai.", arom("CH₃"), "B: C₆H₅CH₃"],
   ["Strong oxidation turns the side chain into COOH.", "Tez oxidation side chain ko COOH banata hai.", arom("COOH"), "C: C₆H₅COOH"]]);

pyq(2024, "17(ii) OR", 3, "co",
  ["Give a chemical test to distinguish: (a) ethanol and methanol (b) ethanol and ethanal (c) propan-2-ol and 2-methylpropan-2-ol.",
   "Chemical test se pehchano: (a) ethanol aur methanol (b) ethanol aur ethanal (c) propan-2-ol aur 2-methylpropan-2-ol."],
  [["(a) Iodoform test (I₂/NaOH): ethanol gives a yellow precipitate, methanol does not.", "(a) Iodoform test (I₂/NaOH): ethanol peela precipitate deta hai, methanol nahi."],
   ["(b) Tollens' reagent: ethanal gives a silver mirror, ethanol does not.", "(b) Tollens reagent: ethanal silver mirror deta hai, ethanol nahi."],
   ["(c) Lucas reagent: the 3° alcohol turns cloudy at once, the 2° alcohol after about 5 minutes.", "(c) Lucas reagent: 3° alcohol turant dhundhla, 2° alcohol lagbhag 5 minute baad."]],
  [["(a) Ethanol has the CH₃CH(OH) unit needed for iodoform.", "(a) Ethanol mein iodoform ke liye zaroori CH₃CH(OH) unit hai.", row("CH₃ CH₂ OH"), "CHI₃↓ yellow"],
   ["Methanol does not have it.", "Methanol mein yeh nahi.", row("CH₃ OH"), "no CHI₃"],
   ["(b) Only the aldehyde reduces Ag⁺.", "(b) Sirf aldehyde Ag⁺ ko reduce karta hai.", row("CH₃ CH O", "-="), "Ag mirror"],
   ["(c) The tertiary alcohol forms a stable carbocation, so it reacts at once.", "(c) Tertiary alcohol stable carbocation banata hai, isliye turant react.", row("(CH₃)₃C OH"), "turant / at once"],
   ["The secondary alcohol is slower.", "Secondary alcohol dheema hai.", row("(CH₃)₂CH OH"), "~5 min"]]);

pyq(2024, "19", 5, "co-aldol",
  ["(i) [A], with a specific smell, gives [B] and [C] with conc. NaOH. [B] is C₇H₈O and gives [A] again on oxidation. [C] gives benzene on heating with soda lime. Give [A], [B], [C] and the reactions. (ii) Identify [A], [B]: (a) C₆H₆ —CH₃Cl/AlCl₃→ [A] —[O]→ [B]  (b) CH₃CH(OH)CH₃ —[O]→ [A] —NH₂OH→ [B].",
   "(i) Khaas khushboo wala [A], conc. NaOH se [B] aur [C] deta hai. [B] C₇H₈O hai aur oxidation par wapas [A] deta hai. [C] soda lime ke saath garam karne par benzene deta hai. [A], [B], [C] aur reactions likho. (ii) [A], [B] pehchano: (a) C₆H₆ —CH₃Cl/AlCl₃→ [A] —[O]→ [B]  (b) CH₃CH(OH)CH₃ —[O]→ [A] —NH₂OH→ [B]."],
  [["(i) A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate", "(i) A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate"],
   ["Cannizzaro: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa; C₆H₅COONa + NaOH —CaO, heat→ C₆H₆ + Na₂CO₃", "Cannizzaro: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa; C₆H₅COONa + NaOH —CaO, heat→ C₆H₆ + Na₂CO₃"],
   ["(ii)(a) A = toluene, B = benzoic acid  (b) A = propanone, B = propanone oxime", "(ii)(a) A = toluene, B = benzoic acid  (b) A = propanone, B = propanone oxime"]],
  [["(i) An aldehyde with no α hydrogen and a bitter almond smell: benzaldehyde.", "(i) α hydrogen rahit aldehyde, kadwe badaam jaisi khushboo: benzaldehyde.", arom("CHO"), "A: C₆H₅CHO"],
   ["With strong NaOH one molecule is reduced to the alcohol.", "Tez NaOH mein ek molecule reduce hokar alcohol banta hai.", arom("CH₂OH"), "B: C₆H₅CH₂OH"],
   ["The other molecule is oxidised to the salt. This is the Cannizzaro reaction.", "Doosra molecule oxidise hokar salt banta hai. Yeh Cannizzaro reaction hai.", arom("COONa"), "C: C₆H₅COONa"],
   ["Soda lime removes the carboxylate group.", "Soda lime carboxylate group hata deta hai.", arom(""), "C₆H₆"],
   ["(ii)(a) Methylation gives toluene.", "(ii)(a) Methylation se toluene.", arom("CH₃"), "A: toluene"],
   ["Oxidation of the side chain gives benzoic acid.", "Side chain ke oxidation se benzoic acid.", arom("COOH"), "B: benzoic acid"],
   ["(b) Propan-2-ol oxidises to propanone.", "(b) Propan-2-ol oxidise hokar propanone.", row("CH₃ CO CH₃"), "A: propanone"],
   ["Hydroxylamine gives the oxime.", "Hydroxylamine se oxime.", mol("a0:CH₃@0,1.4 a1:C@1.3,1.4 a2:CH₃@2.6,1.4 n:N@1.3,0 o:OH@2.6,0", "a0-a1 a1-a2 a1=n n-o"), "B: (CH₃)₂C=NOH"]]);
