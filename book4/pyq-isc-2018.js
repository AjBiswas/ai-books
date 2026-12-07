// ISC Class 12 Chemistry 2018: organic questions (parts the book marks as out of syllabus are left out).
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2018, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(iii)", 1, "co",
  ["Propan-2-ol with iodine and sodium hydroxide gives a ______ precipitate, and the reaction is called the ______ test.", "Propan-2-ol iodine aur NaOH se ______ precipitate deta hai, aur ise ______ test kehte hain."],
  [["Yellow; iodoform test.", "Peela; iodoform test."], s("(CH₃)₂CHOH + 4I₂ + 6NaOH → CHI₃ + CH₃COONa + 5NaI + 5H₂O")],
  [["Iodine first oxidises propan-2-ol to propanone.", "Iodine pehle propan-2-ol ko propanone banata hai.", row("CH₃ CO CH₃"), "CH₃COCH₃"],
   ["Then yellow iodoform separates.", "Phir peela iodoform alag hota hai.", apart("CHI₃ CH₃COONa"), "yellow CHI₃↓"]]);

q("1(b)(i)", 1, "rx-sn",
  ["The intermediate species formed during an SN1 reaction is:<br>(a) a carbocation (b) a free radical (c) a carbanion (d) an intermediate complex", "SN1 reaction mein banne wala intermediate hai:<br>(a) carbocation (b) free radical (c) carbanion (d) intermediate complex"],
  [s("(a) A carbocation.")],
  [["In the slow step the C–X bond breaks by itself.", "Dheeme step mein C–X bond khud tootta hai.", row("(CH₃)₃C Br"), "slow step"],
   ["A carbocation is left, which the nucleophile then attacks.", "Carbocation bachta hai, jis par nucleophile hamla karta hai.", apart("(CH₃)₃C⁺ Br⁻"), "carbocation"]]);

q("1(b)(iv)", 1, "co",
  ["In the dehydration of alcohols to alkenes by heating with conc. H₂SO₄, the initiation step is:<br>(a) formation of carbocation (b) formation of an ester (c) protonation of the alcohol molecule (d) elimination of water",
   "Alcohol ka conc. H₂SO₄ se dehydration: pehla step kya hai?<br>(a) carbocation banna (b) ester banna (c) alcohol molecule par proton lagna (d) paani nikalna"],
  [s("(c) Protonation of the alcohol molecule."), ["The order is: protonation, loss of water to give the carbocation, then loss of H⁺.", "Kram: proton lagna, paani nikal kar carbocation banna, phir H⁺ nikalna."]],
  [["Step 1: an oxygen lone pair takes H⁺.", "Step 1: oxygen ka lone pair H⁺ leta hai.", row("CH₃ CH₂ OH₂⁺"), "protonation"],
   ["Step 2: water leaves and a carbocation forms.", "Step 2: paani nikalta hai aur carbocation banta hai.", row("CH₃ CH₂⁺"), "carbocation"],
   ["Step 3: H⁺ is lost and the double bond forms.", "Step 3: H⁺ nikalta hai aur double bond banta hai.", row("CH₂ CH₂", "="), "alkene"]],
  ["Formation of the carbocation is the second step. A key that gives (a) as the initiation step is wrong.", "Carbocation banna doosra step hai. Pehle step ke liye (a) batane wali key galat hai."]);

q("1(c)", 2, "bio-protein",
  ["Match the organic items: (i) Biodegradable polymer (ii) Zwitter ion, with: dialysis, glycine, Arrhenius equation, PHBV.", "Organic hisse milao: (i) Biodegradable polymer (ii) Zwitter ion, inke saath: dialysis, glycine, Arrhenius equation, PHBV."],
  [["Biodegradable polymer: PHBV", "Biodegradable polymer: PHBV"], ["Zwitter ion: glycine", "Zwitter ion: glycine"]],
  [["PHBV is a polyester that microbes can break down.", "PHBV aisa polyester hai jise keetanu tod sakte hain.", apart("PHBV microbes"), "biodegradable"],
   ["Glycine exists with both a positive and a negative end.", "Glycine mein ek positive aur ek negative sira hota hai.", row("NH₃⁺ CH₂ COO⁻"), "zwitter ion"]]);

q("1(d)(ii)", 2, "co-acidrxn",
  ["Identify A, B, C, D: CH₃CN —H₂O/H⁺→ A —NH₃→ B —heat→ C —Br₂/KOH→ D.", "A, B, C, D pehchano: CH₃CN —H₂O/H⁺→ A —NH₃→ B —heat→ C —Br₂/KOH→ D."],
  [s("A = CH₃COOH, B = CH₃COONH₄, C = CH₃CONH₂, D = CH₃NH₂")],
  [["Hydrolysis of the nitrile gives ethanoic acid.", "Nitrile ke hydrolysis se ethanoic acid.", row("CH₃ CO OH"), "A"],
   ["Ammonia first forms the ammonium salt.", "Ammonia pehle ammonium salt banata hai.", row("CH₃ CO O⁻NH₄⁺"), "B"],
   ["Heating removes water and gives the amide.", "Garam karne par paani nikal kar amide.", row("CH₃ CO NH₂"), "C"],
   ["Br₂/KOH removes one carbon.", "Br₂/KOH ek carbon nikalta hai.", row("CH₃ NH₂"), "D: methanamine"]]);

q("4", 2, "am-diazo",
  ["An aromatic compound [A] heated with NH₃ and Cu₂O at high pressure gives [B]. [B] with ice-cold NaNO₂ and HCl gives [C], which on heating with Cu/HCl gives [A] again. Identify [A], [B], [C] and name the reaction converting the product of this last step.",
   "Aromatic compound [A], NH₃ aur Cu₂O ke saath high pressure par [B] deta hai. [B] thande NaNO₂ aur HCl se [C], jo Cu/HCl ke saath garam karne par wapas [A]. [A], [B], [C] pehchano aur aakhri step ke reaction ka naam batao."],
  [s("A = chlorobenzene, B = aniline, C = benzene diazonium chloride"), ["C → A with Cu powder and HCl is the Gattermann reaction (with CuCl it is the Sandmeyer reaction).", "Cu powder aur HCl se C → A Gattermann reaction hai (CuCl ho to Sandmeyer)."]],
  [["Ammonia with Cu₂O replaces Cl of chlorobenzene.", "Ammonia Cu₂O ke saath chlorobenzene ka Cl badalta hai.", arom("NH₂"), "B: aniline"],
   ["Cold nitrous acid gives the diazonium salt.", "Thanda nitrous acid diazonium salt deta hai.", arom("N₂⁺Cl⁻"), "C"],
   ["Copper powder and HCl put Cl back on the ring.", "Copper powder aur HCl ring par wapas Cl lagate hain.", arom("Cl"), "A: chlorobenzene"]],
  ["A cannot be benzyl chloride: the diazonium salt from an aromatic amine puts the halogen directly on the ring.", "A benzyl chloride nahi ho sakta: aromatic amine ke diazonium salt se halogen seedha ring par aata hai."]);

q("6", 2, "bio-vitdna",
  ["Name the purine and pyrimidine bases present in RNA and in DNA.", "RNA aur DNA mein purine aur pyrimidine base batao."],
  [["RNA: purines adenine, guanine; pyrimidines cytosine, uracil.", "RNA: purine adenine, guanine; pyrimidine cytosine, uracil."], ["DNA: purines adenine, guanine; pyrimidines cytosine, thymine.", "DNA: purine adenine, guanine; pyrimidine cytosine, thymine."]],
  [["Both nucleic acids share the two purines.", "Dono nucleic acid mein do purine same hain.", apart("A G"), "purines"],
   ["RNA uses cytosine and uracil.", "RNA mein cytosine aur uracil.", apart("C U"), "RNA"],
   ["DNA uses cytosine and thymine.", "DNA mein cytosine aur thymine.", apart("C T"), "DNA"]]);

q("7(a)", 2, "phenol",
  ["How will you obtain (balanced equations): (i) picric acid from phenol (ii) ethyl chloride from diethyl ether?", "Balanced equation ke saath: (i) phenol se picric acid (ii) diethyl ether se ethyl chloride."],
  [s("(i) C₆H₅OH + 3HNO₃ —conc. H₂SO₄→ 2,4,6-(O₂N)₃C₆H₂OH + 3H₂O"), s("(ii) C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃")],
  [["(i) Three nitro groups enter at 2, 4 and 6.", "(i) 2, 4, 6 par teen nitro group.", arom("OH", "NO₂", "NO₂", "NO₂"), "picric acid"],
   ["(ii) PCl₅ splits the ether.", "(ii) PCl₅ ether ko tod deta hai.", apart("C₂H₅Cl C₂H₅Cl"), "+ POCl₃"]]);

q("7(b) OR", 2, "ether",
  ["How will you obtain (balanced equations): (i) anisole from phenol (ii) ethyl acetate from ethanol?", "Balanced equation ke saath: (i) phenol se anisole (ii) ethanol se ethyl acetate."],
  [s("(i) C₆H₅OH + NaOH → C₆H₅ONa; C₆H₅ONa + CH₃Br → C₆H₅OCH₃ + NaBr"), s("(ii) C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)")],
  [["(i) Phenol is turned into phenoxide.", "(i) Phenol ko phenoxide banao.", arom("ONa"), "C₆H₅ONa"],
   ["Methyl bromide gives the ether.", "Methyl bromide se ether.", arom("OCH₃"), "anisole"],
   ["(ii) Ethanol and ethanoic acid give the ester.", "(ii) Ethanol aur ethanoic acid se ester.", row("CH₃ CO O C₂H₅"), "ethyl acetate"]]);

q("14", 3, "am-basicity",
  ["(a) Arrange in increasing basic strength: C₂H₅NH₂, C₆H₅NH₂, (C₂H₅)₂NH. (b) Convert methyl cyanide to ethyl alcohol (equations). (c) What happens when benzene diazonium chloride reacts with phenol in weak alkaline medium?",
   "(a) Basic strength ke badhte kram mein: C₂H₅NH₂, C₆H₅NH₂, (C₂H₅)₂NH. (b) Methyl cyanide se ethyl alcohol (equation). (c) Benzene diazonium chloride phenol se halke alkaline medium mein kya karta hai?"],
  [s("(a) C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH"), s("(b) CH₃CN —H₃O⁺→ CH₃COOH —LiAlH₄→ CH₃CH₂OH"), ["(c) Coupling at the para position gives p-hydroxyazobenzene, an orange dye.", "(c) Para par coupling se p-hydroxyazobenzene, narangi dye."]],
  [["(a) Aniline's lone pair is shared with the ring: weakest.", "(a) Aniline ka lone pair ring ke saath bata hai: sabse kamzor.", arom("NH₂"), "weakest"],
   ["Two ethyl groups push more electrons than one.", "Do ethyl group ek se zyada electron dhakelte hain.", row("C₂H₅ NH C₂H₅"), "strongest"],
   ["(b) Hydrolyse, then reduce.", "(b) Pehle hydrolysis, phir reduction.", row("CH₃ CH₂ OH"), "C₂H₅OH"],
   ["(c) The two rings join through N=N.", "(c) Dono ring N=N se judti hain.", row("C₆H₅ N N C₆H₄OH", "-=-"), "orange dye"]]);

q("18(a)", 5, "co-addition",
  ["(i) Give balanced equations: (1) benzaldehyde with hydrazine (2) acetic acid with PCl₅ (3) acetone with sodium bisulphite. (ii) Give a test to distinguish: (1) ethanol and acetic acid (2) acetaldehyde and benzaldehyde.",
   "(i) Balanced equation: (1) benzaldehyde aur hydrazine (2) acetic acid aur PCl₅ (3) acetone aur sodium bisulphite. (ii) Test se pehchano: (1) ethanol aur acetic acid (2) acetaldehyde aur benzaldehyde."],
  [s("(1) C₆H₅CHO + NH₂NH₂ → C₆H₅CH=NNH₂ + H₂O"), s("(2) CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl"), s("(3) (CH₃)₂CO + NaHSO₃ → (CH₃)₂C(OH)SO₃Na"),
   ["(ii)(1) NaHCO₃: acetic acid gives CO₂, ethanol does not.", "(ii)(1) NaHCO₃: acetic acid CO₂ deta hai, ethanol nahi."], ["(ii)(2) Iodoform test: acetaldehyde gives yellow CHI₃, benzaldehyde does not.", "(ii)(2) Iodoform test: acetaldehyde peela CHI₃ deta hai, benzaldehyde nahi."]],
  [["(1) Water leaves and a hydrazone forms.", "(1) Paani nikalta hai aur hydrazone banta hai.", arom("CH=NNH₂"), "hydrazone"],
   ["(2) Cl replaces OH.", "(2) Cl OH ki jagah.", row("CH₃ CO Cl"), "CH₃COCl"],
   ["(3) Bisulphite adds across C=O: a white crystalline product.", "(3) Bisulphite C=O par judta hai: safed crystal.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:OH@1.5,0 s:SO₃Na@1.5,2.9", "a-c c-b c-o c-s"), "(CH₃)₂C(OH)SO₃Na"],
   ["(ii) Only the acid frees CO₂.", "(ii) Sirf acid CO₂ nikalta hai.", row("CH₃ CO OH"), "CO₂↑"],
   ["Only acetaldehyde has the CH₃CO group.", "Sirf acetaldehyde mein CH₃CO group.", row("CH₃ CH O", "-="), "CHI₃↓"]]);

q("18(b) OR", 5, "co-aldol",
  ["(i) Illustrate: (1) Clemmensen reduction (2) Rosenmund reduction (3) HVZ reaction. (ii) Explain: (1) Acetaldehyde undergoes aldol condensation but formaldehyde does not. (2) Acetic acid is a weaker acid than formic acid.",
   "(i) Equation do: (1) Clemmensen (2) Rosenmund (3) HVZ. (ii) Samjhao: (1) Acetaldehyde aldol deta hai par formaldehyde nahi. (2) Acetic acid formic acid se kamzor hai."],
  [s("(1) R₂C=O + 4[H] —Zn/Hg, HCl→ R₂CH₂ + H₂O"), s("(2) RCOCl + H₂ —Pd/BaSO₄→ RCHO + HCl"), s("(3) RCH₂COOH + Br₂ —red P, then H₂O→ RCHBrCOOH + HBr"),
   ["(ii)(1) Aldol needs an α hydrogen; HCHO has no α carbon.", "(ii)(1) Aldol ko α hydrogen chahiye; HCHO mein α carbon hi nahi."], ["(ii)(2) The CH₃ group pushes electrons and destabilises the carboxylate ion.", "(ii)(2) CH₃ group electron dhakel kar carboxylate ion ko asthir karta hai."]],
  [["(1) C=O becomes CH₂.", "(1) C=O CH₂ banta hai.", row("R CH₂ R"), "Clemmensen"],
   ["(2) The acid chloride stops at the aldehyde.", "(2) Acid chloride aldehyde par rukta hai.", row("R CH O", "-="), "Rosenmund"],
   ["(3) Br enters the α position.", "(3) Br α position par.", row("R CHBr CO OH"), "HVZ"],
   ["(ii) Ethanal has α hydrogens on its methyl; methanal has none.", "(ii) Ethanal ke methyl par α hydrogen hain; methanal mein nahi.", row("CH₃ CH O", "-="), "α-H"],
   ["Acetate carries an electron pushing methyl, formate does not.", "Acetate par electron dhakelne wala methyl hai, formate par nahi.", row("CH₃ CO O⁻"), "+I effect"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2018-1aiii": ["yellow; iodoform", "white; Lucas", "red; Fehling", "yellow; Tollens'"],
  "pyq-2018-1c": ["biodegradable polymer: PHBV; zwitter ion: glycine", "biodegradable polymer: glycine; zwitter ion: PHBV", "biodegradable polymer: PHBV; zwitter ion: dialysis", "biodegradable polymer: dialysis; zwitter ion: glycine"],
  "pyq-2018-1dii": ["A CH₃COOH, B CH₃COONH₄, C CH₃CONH₂, D CH₃NH₂", "A CH₃COOH, B CH₃CONH₂, C CH₃CN, D C₂H₅NH₂", "A CH₃CHO, B CH₃CH₂NH₂, C C₂H₄, D CH₃NH₂", "A CH₃COOH, B CH₃COONH₄, C CH₃CONH₂, D C₂H₅NH₂"],
  "pyq-2018-4": ["A chlorobenzene, B aniline, C diazonium salt; Gattermann", "A benzyl chloride, B benzylamine, C diazonium salt; Gattermann", "A chlorobenzene, B aniline, C diazonium salt; Wurtz", "A nitrobenzene, B aniline, C phenol; Gattermann"],
  "pyq-2018-6": ["purines A, G in both; pyrimidines C + U (RNA), C + T (DNA)", "purines C, U in RNA; pyrimidines A, G in both", "purines A, G in both; pyrimidines C + T (RNA), C + U (DNA)", "purines A, T in DNA; pyrimidines G, C in both"],
  "pyq-2018-7a": ["(i) nitrate with conc. HNO₃/H₂SO₄  (ii) PCl₅", "(i) bromine water  (ii) PCl₅", "(i) nitrate with conc. HNO₃/H₂SO₄  (ii) NaCl solution", "(i) dilute HNO₃  (ii) Cl₂ water"],
  "pyq-2018-7bOR": ["(i) NaOH, then CH₃Br  (ii) esterify with CH₃COOH", "(i) CH₃OH and NaCl  (ii) esterify with CH₃COOH", "(i) NaOH, then CH₃Br  (ii) heat with conc. H₂SO₄ at 443 K", "(i) CHCl₃ and NaOH  (ii) reduce with LiAlH₄"],
  "pyq-2018-14": [["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolyse, then reduce; orange azo dye", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolysis, phir reduction; narangi azo dye"], ["(C₂H₅)₂NH < C₂H₅NH₂ < C₆H₅NH₂; hydrolyse, then reduce; orange azo dye", "(C₂H₅)₂NH < C₂H₅NH₂ < C₆H₅NH₂; hydrolysis, phir reduction; narangi azo dye"], ["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; heat with Zn dust; orange azo dye", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; Zn dust ke saath garam; narangi azo dye"], ["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolyse, then reduce; chlorobenzene forms", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolysis, phir reduction; chlorobenzene banta hai"]],
  "pyq-2018-18a": ["hydrazone, CH₃COCl, bisulphite adduct; NaHCO₃, iodoform", "oxime, CH₃COCl, bisulphite adduct; NaHCO₃, iodoform", "hydrazone, ClCH₂COOH, sulphonic acid; Na metal, Tollens'", "hydrazone, CH₃COCl, bisulphite adduct; Fehling, Lucas"],
  "pyq-2018-18bOR": [["(ii) HCHO has no α hydrogen; CH₃ pushes electrons in acetate", "(ii) HCHO mein α hydrogen nahi; acetate mein CH₃ electron dhakelta hai"], ["(ii) HCHO has no carbonyl group; CH₃ pushes electrons in acetate", "(ii) HCHO mein carbonyl group nahi; acetate mein CH₃ electron dhakelta hai"], ["(ii) HCHO has no α hydrogen; CH₃ pulls electrons in acetate", "(ii) HCHO mein α hydrogen nahi; acetate mein CH₃ electron kheenchta hai"], ["(ii) HCHO is a ketone; formic acid has no O–H", "(ii) HCHO ketone hai; formic acid mein O–H nahi"]]
});
}
