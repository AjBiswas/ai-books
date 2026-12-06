// English for the mechanism animations. key = scene id (its Hinglish title); value = [title, group, description, points, step captions]
{
const EN = {
"Homolysis: free radical": ["Homolysis: free radicals", "Bond breaking and intermediates", "A covalent bond splits evenly: each atom takes one electron. The products are free radicals, which carry one unpaired electron and are therefore very reactive.", ["Caused by light, heat or peroxide.", "Radical stability: 3° > 2° > 1° > methyl."],
  ["Both electrons of the Cl–Cl bond are in the bond. Light is shone on it.", "Each Cl takes one electron: two Cl• radicals. A half-headed (fishhook) arrow means one electron."]],
"Heterolysis: ion banna": ["Heterolysis: forming ions", "Bond breaking and intermediates", "The more electronegative atom takes both electrons. A positive and a negative ion form.", ["Easy with a polar bond and a polar solvent.", "Positive carbon is a carbocation, negative carbon a carbanion."],
  ["The C–Br bond is polar: Br is more electronegative.", "Br takes both electrons: a carbocation and Br⁻."]],
"Carbocation stability": ["Carbocation stability", "Bond breaking and intermediates", "The carbocation carbon is short of electrons. More alkyl groups spread the positive charge and stabilise the ion.", ["Two reasons: +I effect and hyperconjugation.", "SN1, E1, Markovnikov addition and dehydration all follow this order."],
  ["Methyl cation: no alkyl group. Least stable.", "1°: one CH₃ pushes electrons (+I) and gives hyperconjugation (3 C–H).", "2°: two CH₃, 6 hyperconjugative C–H. More stable.", "3°: three CH₃, 9 C–H. Order: 3° > 2° > 1° > CH₃⁺. Radicals follow the same order; carbanions the reverse."]],
"Inductive effect": ["Inductive effect", "Electronic effects", "The pull of a polar σ bond is passed along the chain. It is permanent and weakens quickly with distance.", ["A −I group raises acid strength.", "A +I group (alkyl) raises base strength and carbocation stability."],
  ["In a plain chain all C–C bonds are nearly non-polar.", "Replace H by Cl: σ electrons are drawn towards Cl (−I). The effect fades quickly with distance."]],
"Resonance: carboxylate ion": ["Resonance: carboxylate ion", "Electronic effects", "When π electrons or a lone pair can spread over more than one place, one structure is not enough. The real ion is a hybrid of all of them.", ["In resonance only electrons move, never atoms.", "This is why a carboxylic acid is far more acidic than an alcohol."],
  ["One O is double bonded, the other carries the negative charge.", "The electrons shift: now the other O is double bonded. The real molecule is in between.", "Resonance hybrid: the charge is shared equally by both O. So carboxylate is stable and the acid strong."]],
"SN2: ek step": ["SN2: one step", "Substitution and elimination", "Substitution nucleophilic bimolecular: the nucleophile arrives and the leaving group departs in a single step.", ["Rate depends on both substrate and nucleophile.", "Inversion of configuration. Fast when crowding is low."],
  ["OH⁻ approaches the carbon from the side opposite to Br.", "Transition state: C–O is forming, C–Br is breaking. The three H lie in one plane.", "The product has formed and the three H have flipped (inversion). Rate = k[RX][OH⁻]. Methyl > 1° > 2° > 3°."]],
"SN1: do step": ["SN1: two steps", "Substitution and elimination", "Substitution nucleophilic unimolecular: first the bond breaks to a carbocation, then the nucleophile adds.", ["The first step is slow, so the rate depends only on the substrate.", "Polar protic solvents and stable carbocations help."],
  ["Step 1 (slow): the C–Br bond breaks on its own.", "A flat (sp²) 3° carbocation. Water can come from either face.", "Alcohol (after losing H⁺). Rate = k[RX]. 3° > 2° > 1°. A chiral carbon is racemised."]],
"E2: alcoholic KOH": ["E2: alcoholic KOH", "Substitution and elimination", "Elimination: the base takes a beta H while the halide leaves, forming C=C.", ["Alcoholic KOH with heat eliminates; aqueous KOH substitutes.", "If several alkenes are possible, the Saytzeff product is major."],
  ["The base grabs an H from the beta carbon.", "All at once: C–H breaks, C=C forms, Br⁻ leaves."]],
"Markovnikov addition": ["Markovnikov addition", "Addition and rings", "When HX adds to an unsymmetrical alkene, H goes to the carbon that already has more H.", ["The real reason: the more stable carbocation forms.", "With HBr and peroxide it is reversed (anti-Markovnikov)."],
  ["The π bond of propene attacks H⁺.", "H went to CH₂, giving a 2° carbocation (more stable than 1°). Now Br⁻ attacks.", "2-Bromopropane is the major product."]],
"Electrophilic aromatic substitution": ["Electrophilic aromatic substitution", "Addition and rings", "Benzene substitutes instead of adding, so that its aromatic stability survives.", ["Three steps: make the electrophile, arenium ion, lose H⁺.", "Nitration, halogenation, sulphonation and Friedel-Crafts all use this route."],
  ["The nitrating mixture makes NO₂⁺. The ring's π electrons move to it.", "Arenium ion: aromaticity is lost for a moment. The charge moves round the ring.", "H⁺ leaves, aromaticity returns: nitrobenzene."]],
"Free radical chlorination": ["Free radical chlorination", "Addition and rings", "An alkane and a halogen react in UV light by a chain reaction.", ["Initiation, propagation, termination.", "Finding ethane as a by-product is evidence for this mechanism."],
  ["Initiation: light splits Cl₂ into two radicals.", "Propagation 1: Cl• takes an H from methane.", "HCl and CH₃• have formed.", "Propagation 2: CH₃• takes Cl from Cl₂ and a new Cl• forms, so the chain goes on."]],
"Nucleophilic addition (C=O)": ["Nucleophilic addition (C=O)", "Carbonyl and alcohol", "The carbonyl carbon is δ+, so a nucleophile adds to it and the π electrons move to oxygen.", ["Aldehydes are more reactive than ketones.", "The carbon changes from sp² (flat) to sp³ (tetrahedral)."],
  ["The carbonyl carbon is δ+. CN⁻ attacks it.", "Tetrahedral alkoxide ion (sp² to sp³).", "Cyanohydrin."]],
"Acid dehydration of ethanol": ["Acid dehydration of ethanol", "Carbonyl and alcohol", "The three-step route that removes water from an alcohol to give an alkene.", ["Forming the carbocation is the slowest step.", "Ease: 3° > 2° > 1° alcohol."],
  ["Step 1: a lone pair on O takes H⁺ (fast).", "Step 2 (slowest): water leaves.", "Step 3: H⁺ leaves from the neighbouring carbon.", "Ethene. The acid is regenerated (catalyst)."]],
"Structural isomers": ["Structural isomers", "Isomerism", "Same formula, atoms joined differently, so different properties.", ["Chain, position, functional group and metamerism.", "C₄H₁₀O includes both alcohols and ethers."],
  ["C₄H₁₀O: butan-1-ol.", "Position isomer: butan-2-ol (the OH has moved). It is also chiral.", "Chain isomer: 2-methylpropan-1-ol (the chain is branched).", "Functional isomer: ethoxyethane (an ether instead of an alcohol). It and methyl propyl ether are metamers."]],
"DNA base pairing": ["DNA base pairing", "Biomolecules", "The two strands of DNA are held by hydrogen bonds between bases.", ["A=T has two bonds, G≡C three.", "RNA has uracil instead of thymine."],
  ["Two strands, bases facing inwards.", "A–T has 2 hydrogen bonds, G–C has 3. So the strands are complementary. RNA has U instead of T."]]
};
if (LANG === "en") for (const s of SCENES) {
  const [title, group, text, points, steps] = EN[s.t];
  s.label = title; s.g = group;
  ABOUT[s.t] = [text, points, ABOUT[s.t][2]];
  s.steps = s.steps.map((x, i) => [steps[i], ...x.slice(1)]);
}
}
