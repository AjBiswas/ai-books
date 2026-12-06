// Chapter: NCERT Class 12, Unit 7: Alcohols, Phenols and Ethers
// Rn = alkyl group, subs = the three groups on the alpha carbon.
const ALC = {
  meoh:{name:"Methanol",kind:"methyl alcohol",R:"CH₃",f:"CH₃OH",subs:["H","H","H"],ox:"methoxide",oxy:"methoxy",alkyl:"methyl",oR:"CH₃",halo:x=>x+"methane",ane:"CH₄",ether:"CH₃OCH₃",burn:"2CH₃OH + 3O₂ → 2CO₂ + 4H₂O",carbonyl:"HCHO",ene:null},
  etoh:{name:"Ethanol",kind:"1° alcohol",R:"C₂H₅",f:"C₂H₅OH",subs:["CH₃","H","H"],ox:"ethoxide",oxy:"ethoxy",alkyl:"ethyl",oR:"C₂H₅",halo:x=>x+"ethane",ane:"C₂H₆",ether:"C₂H₅OC₂H₅",burn:"C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",carbonyl:"CH₃CHO",ene:"CH₂=CH₂"},
  ipa:{name:"Propan-2-ol",kind:"2° alcohol",R:"(CH₃)₂CH",f:"(CH₃)₂CHOH",subs:["CH₃","CH₃","H"],ox:"propan-2-oxide (isopropoxide)",oxy:"isopropoxy",alkyl:"propan-2-yl (isopropyl)",oR:"CH(CH₃)₂",halo:x=>"2-"+x+"propane",ane:"C₃H₈",ether:null,burn:"2C₃H₇OH + 9O₂ → 6CO₂ + 8H₂O",carbonyl:"CH₃COCH₃",ene:"CH₃CH=CH₂"},
  tbu:{name:"2-Methylpropan-2-ol",kind:"3° alcohol",R:"(CH₃)₃C",f:"(CH₃)₃COH",subs:["CH₃","CH₃","CH₃"],ox:"2-methylpropan-2-oxide (tert-butoxide)",oxy:"tert-butoxy",alkyl:"tert-butyl",oR:"C(CH₃)₃",halo:x=>"2-"+x+"-2-methylpropane",ane:"(CH₃)₃CH",ether:null,burn:"C₄H₉OH + 6O₂ → 4CO₂ + 5H₂O",carbonyl:null,ene:"(CH₃)₂C=CH₂"}
};

const ay = (a,eq,see,why,extra={}) => ({s:"yes",a,eq,see,why,...extra});
const acidity = " Raftaar: methanol > 1° > 2° > 3°, kyunki alkyl group O–H ko kam acidic banata hai.";

function metal(M,eq,speed){
  return ay("OH",eq,speed+" H₂ ke bubbles.","O–H bond tootta hai. Alcohol yahan acid ki tarah H deta hai."+acidity,{g:M,gas:1});
}
function halide(a,X,eq,see,why){ return ay("CO",eq,see,why,{g:X,...a}); }
const tert = a => a.kind[0]==="3";
const elimNote = a => tert(a) ? " 3° mein saath mein alkene (elimination) bhi ban sakta hai." : "";

function ester(a,other,by,see){
  return ay("OH",`${a.f} + ${other} → CH₃COO${a.oR} + ${by}`,see,
    "O–H ka H hatta hai aur CH₃CO (acetyl) group O se judta hai. Ester banta hai."+(tert(a)?" 3° mein bheed (steric hindrance) se yield bahut kam.":""),{g:"COCH₃"});
}

function oxidise(a,strong,colour){
  if(tert(a)) return no(["Alcohol oxidation mein O–H ka H aur alpha carbon ka H, dono hatte hain, tab C=O banta hai.",
     "3° alcohol ke alpha carbon par koi H nahi hai, teeno jagah CH₃ hai.",
     "C=O banane ke liye C–C bond todna padega, jo is condition mein nahi tootta.",
     ...(strong?["Dhyan do: bahut tez garam acidic condition mein pehle alkene banta hai, phir woh toot kar chhote carbonyl compounds deta hai."]:[])],
   "1° ya 2° alcohol lo. 3° ko Cu, 573 K par bhejo to alkene banega.","Rang wahi rehta hai.");
  const o={from:colour[0],to:colour[1]}, see=colour[2];
  if(a===ALC.meoh) return strong
    ? ay("burn","CH₃OH + 3[O] → CO₂ + 2H₂O",see+" CO₂ nikalti hai.","Pehle HCHO, phir HCOOH, aur HCOOH bhi oxidise hokar CO₂ ban jata hai.",{...o,gas:1})
    : ay("ox","CH₃OH + [O] → HCHO + H₂O",see,"O–H ka H aur alpha C–H ka H hatte hain, C=O banta hai.",o);
  if(a===ALC.etoh) return strong
    ? ay("acid","C₂H₅OH + 2[O] → CH₃COOH + H₂O",see+" Sirke jaisi gandh.","1° alcohol pehle aldehyde banta hai, phir strong oxidiser use acid bana deta hai.",o)
    : ay("ox","C₂H₅OH + [O] → CH₃CHO + H₂O",see,"1° alcohol se aldehyde.",o);
  return ay("ox",`(CH₃)₂CHOH + [O] → CH₃COCH₃ + H₂O`,see,"2° alcohol se ketone. Ketone aasani se aage oxidise nahi hota.",o);
}

function dehydrate(a,temp){
  if(!a.ene) return ay("CO",`CH₃OH + H₂SO₄ → CH₃OSO₃H + H₂O`,"Garam karne par naya compound.","Methanol mein beta carbon nahi hai, isliye alkene ban hi nahi sakta.",{g:"OSO₃H"});
  return ay("ene",`${a.f} → ${a.ene} + H₂O`,"Gas nikalti hai (alkene).",
    `OH aur padosi (beta) carbon ka H nikalte hain, C=C banta hai. Aasani: 3° > 2° > 1°, carbocation stability ki wajah se.${temp}`,{gas:1});
}

const BASE = [
 {id:"na",g:"Metals",n:"Na",run:a=>metal("Na",`2${a.f} + 2Na → 2${a.R}ONa + H₂`,tert(a)?"Dheere reaction.":"Reaction turant.")},
 {id:"k",g:"Metals",n:"K",run:a=>metal("K",`2${a.f} + 2K → 2${a.R}OK + H₂`,"Na se bhi tez.")},
 {id:"mg",g:"Metals",n:"Mg",run:(a,h)=>h?metal("Mg",`2${a.f} + Mg → (${a.R}O)₂Mg + H₂`,"Garam karne par dheere."):wait("Mg, Na jitna reactive nahi. Sookha alcohol, thoda I₂ aur heat chahiye.")},
 {id:"al",g:"Metals",n:"Al",run:(a,h)=>h?metal("Al",`6${a.f} + 2Al → 2(${a.R}O)₃Al + 3H₂`,"Garam karne par dheere."):wait("Al par oxide ki parat hoti hai. Heat chahiye.")},
 {id:"zn",g:"Metals",n:"Zn dust",run:()=>no([
   "Zn, Na, K aur Mg se kam reactive metal hai.",
   "Alcohol bahut kamzor acid hai (pKa lagbhag 16), isliye O–H se H⁺ bahut hi kam milta hai.",
   "Itne kam H⁺ se Zn H₂ nahi nikal pata."],
   "Na ya K lo: H₂ turant niklegi. Phenol ko Zn dust ke saath garam karo to benzene banta hai, par woh phenol ki reaction hai.")},
 {id:"cu",g:"Metals",n:"Cu, 573 K",run:(a,h)=>!h?wait("Cu catalyst 573 K par kaam karta hai."):tert(a)
   ?ay("ene",`${a.f} → ${a.ene} + H₂O`,"Gas nikalti hai.","3° mein alpha H nahi, isliye dehydrogenation ki jagah dehydration hota hai. JEE/NEET ka favourite.",{gas:1})
   :ay("ox",`${a.f} → ${a.carbonyl} + H₂`,"H₂ gas aur tez gandh.","Dehydrogenation: do H nikalte hain, C=O banta hai.",{gas:1})},

 {id:"naoh",g:"Bases",n:"NaOH (aq)",run:a=>no([
   "Reaction hoti to yeh banta: alcohol + OH⁻ ⇌ alkoxide + H₂O.",
   a===ALC.meoh?"Methanol aur paani ki acidity lagbhag barabar hai, isliye equilibrium poora aage nahi jata aur alag product nahi milta."
     :"Yeh alcohol paani se kamzor acid hai. Alkoxide, OH⁻ se strong base hai, isliye equilibrium peeche (reactant ki taraf) rehta hai.",
   "Alkyl group electron dhakelta hai (+I effect), jisse alkoxide ion aur kam stable hota hai."],
   "Alkoxide banana ho to Na, K ya NaH lo. Phenol NaOH se react karta hai, kyunki phenoxide ion resonance se stable hai.")},
 {id:"nahco3",g:"Bases",n:"NaHCO₃",run:()=>no([
   "NaHCO₃ se CO₂ wahi acid nikalta hai jo carbonic acid (pKa 6.4) se strong ho.",
   "Alcohol ka pKa lagbhag 16 hai, yaani woh carbonic acid se bahut hi kamzor hai.",
   "Isliye H⁺ HCO₃⁻ ko nahi milta."],
   "Carboxylic acid lo: CO₂ ke bubbles aayenge. Yahi alcohol aur acid mein fark karne ka test hai.","Koi bubble nahi.")},
 {id:"nah",g:"Bases",n:"NaH",run:a=>ay("OH",`${a.f} + NaH → ${a.R}ONa + H₂`,"H₂ ke bubbles.","H⁻ bahut strong base hai, O–H ka H kheench leta hai.",{g:"Na",gas:1})},
 {id:"grig",g:"Bases",n:"CH₃MgBr",run:a=>ay("OH",`${a.f} + CH₃MgBr → CH₄ + ${a.R}OMgBr`,"Methane ke bubbles.","Grignard pehle acidic H se react karta hai. Isliye Grignard reaction mein alcohol solvent nahi le sakte.",{g:"MgBr",gas:1})},

 {id:"lucas",g:"Halogen wale reagents",n:"HCl + ZnCl₂ (Lucas)",run:(a,h)=>{
   const eq=`${a.f} + HCl → ${a.R}Cl + H₂O`, why="C–O bond tootta hai. Carbocation jitna stable, reaction utni tez: 3° > 2° > 1°.";
   if(tert(a)) return halide({cloud:1},"Cl",eq,"Turant dhundhlapan (turbidity).",why);
   if(a===ALC.ipa) return halide({cloud:1},"Cl",eq,"Lagbhag 5 minute mein dhundhlapan.",why);
   return h?halide({cloud:1},"Cl",eq,"Garam karne par dhundhlapan.",why):wait("Room temperature par koi turbidity nahi. Lucas test mein yahi 1° ki pehchaan hai. Heat do.");}},
 {id:"hbr",g:"Halogen wale reagents",n:"HBr",run:(a,h)=>(h||tert(a))?halide({cloud:1},"Br",`${a.f} + HBr → ${a.R}Br + H₂O`,"Alag parat banti hai.","C–O bond tootta hai, Br judta hai."):wait("Methanol, 1° aur 2° ke liye heat chahiye.")},
 {id:"hip",g:"Halogen wale reagents",n:"HI + red P",run:(a,h)=>h?halide({},"H",`${a.f} + 2HI → ${a.ane} + I₂ + H₂O`,"Alkane banta hai.","Strong reduction: OH ki jagah H. Red P, I₂ ko wapas HI banata hai."):wait("Yeh reduction heat par hota hai.")},
 {id:"pcl5",g:"Halogen wale reagents",n:"PCl₅",run:a=>halide({gas:1},"Cl",`${a.f} + PCl₅ → ${a.R}Cl + POCl₃ + HCl`,"HCl ke safed dhuen.","OH ki jagah Cl."+elimNote(a))},
 {id:"pcl3",g:"Halogen wale reagents",n:"PCl₃",run:a=>halide({},"Cl",`3${a.f} + PCl₃ → 3${a.R}Cl + H₃PO₃`,"Naya compound banta hai.","OH ki jagah Cl."+elimNote(a))},
 {id:"pbr3",g:"Halogen wale reagents",n:"PBr₃",run:a=>halide({},"Br",`3${a.f} + PBr₃ → 3${a.R}Br + H₃PO₃`,"Naya compound banta hai.","OH ki jagah Br."+elimNote(a))},
 {id:"socl2",g:"Halogen wale reagents",n:"SOCl₂",run:a=>halide({gas:1},"Cl",`${a.f} + SOCl₂ → ${a.R}Cl + SO₂ + HCl`,"Do gas nikalti hain.","Best tarika: dono side product gas hain, to chloride shuddh milta hai."+elimNote(a))},
 {id:"br2",g:"Halogen wale reagents",n:"Br₂ water",run:()=>no([
   "Br₂ ka addition C=C ya C≡C par hota hai. Is alcohol mein sirf single bonds hain.",
   "Phenol jaisa electron-rich benzene ring bhi nahi hai, jahan substitution ho sake."],
   "Alkene (jaise ethene) ya phenol lo: Br₂ water ka rang udega. Phenol safed precipitate bhi deta hai.","Bromine ka bhoora-orange rang waisa hi.")},
 {id:"iodo",g:"Halogen wale reagents",n:"I₂ + NaOH",run:a=>{
   if(a!==ALC.etoh&&a!==ALC.ipa) return no(["Iodoform test ke liye CH₃–CH(OH)– group (ya CH₃CO– group) chahiye.",
     a===ALC.meoh?"Methanol mein alpha carbon par koi CH₃ nahi juda. Woh oxidise hokar HCHO banta hai, jisme CH₃CO– nahi hota."
       :"Is 3° alcohol mein CH₃ hain, par alpha carbon par H nahi hai. Isliye I₂ + NaOH use CH₃CO– mein oxidise nahi kar sakta."],
     "Ethanol, propan-2-ol, ethanal ya propanone lo: peela CHI₃ banega.","Koi peela precipitate nahi.");
   const salt=a===ALC.etoh?"HCOONa":"CH₃COONa";
   return ay("iodo",`${a.f} + 4I₂ + 6NaOH → CHI₃↓ + ${salt} + 5NaI + 5H₂O`,"Peela precipitate (iodoform).","CH₃–CH(OH)– pehle CH₃CO– banta hai, phir CH₃ wala hissa CHI₃ ban kar alag ho jata hai.",{ppt:"#e8c500"});}},

 {id:"s413",g:"Acid aur ester banane wale",n:"Conc. H₂SO₄, 413 K",run:a=>a.ether
   ?ay("OH",`2${a.f} → ${a.ether} + H₂O`,"Ether ki meethi gandh.","Do alcohol molecule judte hain (SN2). Ether banta hai.",{g:a.R,bond:"Ek molecule ka O–H aur doosre molecule ka C–O bond tootta hai. Dono ke beech naya C–O bond banta hai."})
   :dehydrate(a," 2° aur 3° mein ether ki jagah alkene mukhya product hai.")},
 {id:"s443",g:"Acid aur ester banane wale",n:"Conc. H₂SO₄, 443 K",run:a=>dehydrate(a,"")},
 {id:"acoh",g:"Acid aur ester banane wale",n:"CH₃COOH + H⁺",run:(a,h)=>h?ester(a,"CH₃COOH","H₂O","Phal jaisi meethi gandh."):wait("Esterification dheema hai. Conc. H₂SO₄ ke saath heat do.")},
 {id:"ac2o",g:"Acid aur ester banane wale",n:"(CH₃CO)₂O",run:a=>ester(a,"(CH₃CO)₂O","CH₃COOH","Meethi gandh.")},
 {id:"accl",g:"Acid aur ester banane wale",n:"CH₃COCl + pyridine",run:a=>ester(a,"CH₃COCl","HCl","Meethi gandh. Pyridine HCl ko sokh leta hai.")},

 {id:"pcc",g:"Oxidising aur reducing",n:"PCC",run:a=>oxidise(a,false,["#e8730c","#7a5230","Orange PCC bhoora ho jata hai."])},
 {id:"dichro",g:"Oxidising aur reducing",n:"K₂Cr₂O₇ + H⁺",run:a=>({...oxidise(a,true,["#e8730c","#2e8b57","Orange se hara rang."]),start:"#e8730c"})},
 {id:"kmno4",g:"Oxidising aur reducing",n:"KMnO₄ + H⁺",run:(a,h)=>({...(h?oxidise(a,true,["#8e24aa","#f3f6f8","Purple rang ud jata hai."]):wait("Yahan heat do.")),start:"#8e24aa"})},
 {id:"lah",g:"Oxidising aur reducing",n:"LiAlH₄",run:a=>ay("OH",`4${a.f} + LiAlH₄ → LiAl(O${a.oR})₄ + 4H₂`,"Tez H₂ bubbles.","Alcohol reduce nahi hota, par uska acidic H, hydride se H₂ banata hai. Isliye LiAlH₄ ko sookhe ether mein use karte hain.",{g:"Al",gas:1})},
 {id:"h2",g:"Oxidising aur reducing",n:"H₂ + Ni",run:()=>no(["H₂ + Ni, C=C, C≡C, C=O jaise multiple bonds mein H jodta hai.","Alcohol mein sirf single bonds hain, H jodne ki jagah hi nahi.","C–O single bond is catalytic hydrogenation mein nahi tootta."],
   "Aldehyde ya ketone lo: H₂ + Ni se alcohol banega. Alcohol ko alkane banana ho to HI + red P lo.")},

 {id:"water",g:"Common cheezein",n:"H₂O",run:()=>no(["Chhote alcohol paani mein har anupaat mein ghul jate hain, kyunki dono ke beech hydrogen bonding hoti hai.","Ghulna physical change hai, naya compound nahi banta.","H⁺ ki adla-badli hoti hai, par wapas wahi molecules milte hain."],
   "Alkene + H₂O (acid catalyst) se alcohol banta hai, yeh ulti disha ki reaction hai.","Saaf, ek hi parat wala mixture.")},
 {id:"o2",g:"Common cheezein",n:"O₂ (jalao)",run:(a,h)=>h?ay("burn",a.burn,"Neeli lau, CO₂ aur paani.","Poora combustion: saare C–C aur C–H bond tootte hain.",{gas:1}):wait("Jalne ke liye aag chahiye. Heat do.")}
];

// [what you take, conditions]
const INFO = {
 na:["Sookha alcohol aur sodium ka chhota tukda.","Room temperature. Paani bilkul nahi (Na paani se bahut tez react karta hai)."],
 k:["Sookha alcohol aur potassium.","Room temperature, paani aur hawa se bacha kar."],
 mg:["Sookha alcohol, Mg turnings aur thoda I₂ (activate karne ke liye).","Heat (reflux), bina paani."],
 al:["Sookha alcohol aur Al.","Heat. Al ki oxide parat hatni chahiye."],
 zn:["Alcohol aur Zn dust.","Room temperature ya garam, dono mein koi reaction nahi."],
 cu:["Alcohol ki bhaap aur garam copper.","Cu catalyst, 573 K."],
 naoh:["Alcohol aur NaOH ka aqueous solution.","Room temperature."],
 nahco3:["Alcohol aur NaHCO₃ solution.","Room temperature."],
 nah:["Sookha alcohol aur NaH.","Dry ether ya THF solvent, paani nahi."],
 grig:["Alcohol aur CH₃MgBr (methylmagnesium bromide).","Dry ether."],
 lucas:["Alcohol aur Lucas reagent (conc. HCl + anhydrous ZnCl₂).","3° aur 2°: room temperature. 1° aur methanol: heat. ZnCl₂ catalyst (Lewis acid) hai."],
 hbr:["Alcohol aur HBr (ya NaBr + conc. H₂SO₄).","3°: room temperature. Baaki: heat."],
 hip:["Alcohol, zyada HI aur red phosphorus.","Heat."],
 pcl5:["Sookha alcohol aur PCl₅.","Room temperature, bina paani."],
 pcl3:["Alcohol aur PCl₃ (3 : 1 mole).","Halka garam, bina paani."],
 pbr3:["Alcohol aur PBr₃ (3 : 1 mole). PBr₃ aksar red P + Br₂ se wahin banaya jata hai.","Bina paani."],
 socl2:["Alcohol aur SOCl₂ (thionyl chloride).","Aksar pyridine ke saath, reflux."],
 br2:["Alcohol aur bromine water.","Room temperature."],
 iodo:["Alcohol, I₂ aur NaOH solution (ya NaOI).","Halka garam (lagbhag 333 K)."],
 s413:["Zyada alcohol aur conc. H₂SO₄.","413 K."],
 s443:["Alcohol aur zyada conc. H₂SO₄.","443 K."],
 acoh:["Alcohol, ethanoic acid aur kuch boond conc. H₂SO₄.","Heat. Reaction reversible (⇌) hai, paani hataate rehne se ester zyada milta hai."],
 ac2o:["Alcohol aur ethanoic anhydride.","Thoda acid ya pyridine catalyst."],
 accl:["Alcohol, ethanoyl chloride aur pyridine.","Room temperature, bina paani."],
 pcc:["Alcohol aur PCC (pyridinium chlorochromate).","CH₂Cl₂ solvent, bina paani. Isi wajah se aldehyde aage acid nahi banta."],
 dichro:["Alcohol, K₂Cr₂O₇ aur dilute H₂SO₄.","Garam karne se tez hoti hai. Orange Cr₂O₇²⁻ se hara Cr³⁺ banta hai."],
 kmno4:["Alcohol, KMnO₄ aur dilute H₂SO₄.","Heat. Purple MnO₄⁻ se lagbhag berang Mn²⁺ banta hai."],
 lah:["LiAlH₄ aur alcohol (yeh galti se mix hone wala case hai).","Room temperature. LiAlH₄ hamesha dry ether mein rakhte hain."],
 h2:["Alcohol, H₂ gas aur Ni.","Ni catalyst, heat ya pressure se bhi kuch nahi."],
 water:["Alcohol aur paani.","Room temperature."],
 o2:["Alcohol aur hawa (O₂).","Aag. Poora combustion tabhi jab O₂ kaafi ho."]
};
function condition(a,id){
  if((id==="s443"||id==="s413") && a===ALC.ipa) return "Conc. H₂SO₄, heat. NCERT: 85% H₃PO₄, 440 K par bhi yahi alkene.";
  if((id==="s443"||id==="s413") && a===ALC.tbu) return "3° alcohol halki condition mein hi dehydrate ho jata hai. NCERT: 20% H₃PO₄, 358 K.";
  return INFO[id][1];
}

const BONDS = {
  OH:"O–H bond tootta hai. O par naya group judta hai.",
  CO:"C–O bond tootta hai. Carbon par naya atom ya group judta hai.",
  ox:"O–H aur alpha C–H bond tootte hain. C=O double bond banta hai.",
  acid:"O–H aur alpha C–H bond tootte hain, C=O banta hai. Phir us carbon par ek aur OH judta hai: –COOH.",
  ene:"C–O bond aur padosi carbon ka C–H bond tootta hai. C=C double bond banta hai.",
  iodo:"Carbon–carbon bond tootta hai: CH₃ wala hissa CHI₃ banta hai, bacha hissa sodium salt.",
  burn:"Saare C–H, C–C aur C–O bond tootte hain. CO₂ aur H₂O bante hain.",
  none:"Koi bond na tootta hai, na banta hai."
};

const cap = t => t.replace(/^(tert-)?([^a-z]*)([a-z])/,(_,p="",q,c)=>p+q+c.toUpperCase());
function alcoholNames(a){
  const R=a.R, m={
    "H₂":"Hydrogen gas","H₂O":"Water (paani)","HCl":"Hydrogen chloride","CH₄":"Methane","CO₂":"Carbon dioxide","SO₂":"Sulphur dioxide",
    "I₂":"Iodine","POCl₃":"Phosphoryl chloride (phosphorus oxychloride)","H₃PO₃":"Phosphorous acid","NaI":"Sodium iodide",
    "CHI₃":"Triiodomethane (iodoform), peela precipitate","HCOONa":"Sodium methanoate (sodium formate)","CH₃COONa":"Sodium ethanoate (sodium acetate)",
    "CH₃COOH":"Ethanoic acid (acetic acid)","HCHO":"Methanal (formaldehyde)","CH₃CHO":"Ethanal (acetaldehyde)","CH₃COCH₃":"Propanone (acetone)",
    "CH₂=CH₂":"Ethene","CH₃CH=CH₂":"Propene","(CH₃)₂C=CH₂":"2-Methylpropene","C₂H₆":"Ethane","C₃H₈":"Propane","(CH₃)₃CH":"2-Methylpropane",
    "CH₃OCH₃":"Methoxymethane (dimethyl ether)","C₂H₅OC₂H₅":"Ethoxyethane (diethyl ether)","CH₃OSO₃H":"Methyl hydrogensulphate"
  };
  m[R+"ONa"]="Sodium "+a.ox; m[R+"OK"]="Potassium "+a.ox;
  m["("+R+"O)₂Mg"]="Magnesium "+a.ox; m["("+R+"O)₃Al"]="Aluminium "+a.ox;
  m[R+"OMgBr"]=cap(a.oxy)+"magnesium bromide";
  m["LiAl(O"+a.oR+")₄"]="Lithium tetra"+(a.oxy.includes("-")||a===ALC.ipa?"kis("+a.oxy+")":a.oxy)+"aluminate";
  m[R+"Cl"]=cap(a.halo("chloro")); m[R+"Br"]=cap(a.halo("bromo"));
  m["CH₃COO"+a.oR]=cap(a.alkyl)+" ethanoate (ester)";
  Object.assign(NAMES,m);
}
Object.values(ALC).forEach(alcoholNames);

// ---------- structures ----------
const alcMol = a => mol(`c:C@1,1 s0:${a.subs[0]}@0,1 s1:${a.subs[1]}@1,0 s2:${a.subs[2]}@1,2 o:O@2,1 h:H@3,1`, "c-s0 c-s1 c-s2 c-o o-h");
function alcAfter(a, r) {
  const m = structuredClone(alcMol(a)), A = m.A;
  const k = a.subs.indexOf("H"), me = a.subs.indexOf("CH₃");
  const drop = (...ids) => { ids.forEach(i => delete A[i]); m.B = m.B.filter(([p, q]) => !ids.includes(p) && !ids.includes(q)); };
  const dbl = (p, q) => m.B.forEach(b => { if (b[0] === p && b[1] === q) b[2] = 2; });
  if (r.a === "OH") { drop("h"); A.g = [r.g, 3, 1]; m.B.push(["o", "g", 1]); }
  if (r.a === "CO") { drop("o", "h"); A.g = [r.g, 2, 1]; m.B.push(["c", "g", 1]); }
  if (r.a === "ox" || r.a === "acid") {
    drop("h", "s" + k); dbl("c", "o");
    if (r.a === "acid") A["s" + a.subs.lastIndexOf("H")][0] = "OH";
  }
  if (r.a === "ene") { drop("o", "h"); A["s" + me][0] = "CH₂"; dbl("c", "s" + me); A.w = ["H₂O", 3, 2]; }
  if (r.a === "iodo") {
    const [, x, y] = A["s" + me];
    drop("s" + me, "h"); if (k >= 0) drop("s" + k); dbl("c", "o");
    A.na = ["ONa", x, y]; m.B.push(["c", "na", 1]); A.chi = ["CHI₃", 0, 2];
  }
  if (r.a === "burn") return mol("p:CO₂@0.7,1 w:H₂O@2.3,1");
  return m;
}

const RING = "r:ring@1,1";
const phenol = mol(RING + " o:O@2.2,1 h:H@3.1,1", "r-o o-h");
const ether = mol("c1:CH₃@0,1 c2:CH₂@1,1 o:O@2,1 c3:CH₂@3,1 c4:CH₃@4,1", "c1-c2 c2-o o-c3 c3-c4");
const anisole = mol(RING + " o:O@2.2,1 me:CH₃@3.2,1", "r-o o-me");
const ph = (extra, bonds = "") => mol(RING + " " + extra, bonds);
const phO = g => ph(`o:O@2.2,1 g:${g}@3.2,1`, "r-o o-g");
const ringSub = (base, ...subs) => {           // base molecule + groups on the ring
  const m = structuredClone(base), where = { p: [-.3, 1], o: [1.5, -.15], o2: [1.5, 2.15] };
  subs.forEach(([pos, label]) => { m.A[pos] = [label, ...where[pos]]; m.B.push(["r", pos, 1]); });
  return m;
};

Object.assign(NAMES, {
  "C₆H₆": "Benzene", "ZnO": "Zinc oxide", "C₆H₅ONa": "Sodium phenoxide", "C₆H₅OK": "Potassium phenoxide",
  "(C₆H₅O)₂Mg": "Magnesium phenoxide", "(C₆H₅O)₃Al": "Aluminium phenoxide", "C₆H₅OMgBr": "Phenoxymagnesium bromide",
  "LiAl(OC₆H₅)₄": "Lithium tetraphenoxyaluminate", "C₆H₂Br₃OH": "2,4,6-Tribromophenol, safed precipitate",
  "HOC₆H₄SO₃H": "Hydroxybenzenesulphonic acid (o- ya p-)", "C₆H₅OCOCH₃": "Phenyl ethanoate (ester)", "C₆H₄O₂": "p-Benzoquinone",
  "C₆H₁₁OH": "Cyclohexanol", "HOC₆H₄NO₂": "o-Nitrophenol aur p-Nitrophenol", "C₆H₂(NO₂)₃OH": "2,4,6-Trinitrophenol (picric acid)",
  "HOC₆H₄Br": "o-Bromophenol aur p-Bromophenol (para zyada)", "HOC₆H₄CHO": "2-Hydroxybenzaldehyde (salicylaldehyde)",
  "HOC₆H₄COOH": "2-Hydroxybenzoic acid (salicylic acid)", "H₃[Fe(OC₆H₅)₆]": "Iron-phenol complex, baingani (violet) rang",
  "C₆H₅OCH₃": "Methoxybenzene (anisole)", "C₆H₅OH": "Phenol", "CH₃Br": "Bromomethane", "CH₃I": "Iodomethane",
  "C₂H₅I": "Iodoethane", "C₂H₅Br": "Bromoethane", "C₂H₅Cl": "Chloroethane", "(CH₃)₂CHI": "2-Iodopropane", "(CH₃)₃CI": "2-Iodo-2-methylpropane",
  "CH₃OC₆H₄NO₂": "o-Nitroanisole aur p-Nitroanisole", "CH₃OC₆H₄Br": "p-Bromoanisole (mukhya)",
  "CH₃OC₆H₄CH₃": "4-Methylanisole (mukhya) aur 2-methylanisole", "CH₃OC₆H₄COCH₃": "4-Methoxyacetophenone (mukhya) aur ortho isomer"
});

const mix = (see, why, extra = {}) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Kai jagah bond tootte aur bante hain, isliye ek product nahi milta.", ...extra });
const phy = (eq, see, why, after, bond, extra = {}) => yes(eq, see, why, after, { bond, ...extra });
const OHB = "Phenol ka O–H bond tootta hai.";
const RINGB = "Benzene ring ka C–H bond tootta hai, us carbon par naya group judta hai (electrophilic substitution).";
const phMetal = (M, eq) => phy(eq, "H₂ ke bubbles.", ["Phenol, alcohol se zyada acidic hai.", "Phenoxide ion ka negative charge ring mein resonance se phail jata hai, isliye woh stable hai."], phO(M), OHB, { gas: 1 });
const phNoCO = () => no(["Phenol mein O, benzene ring ke sp² carbon se juda hai.", "O ka lone pair ring ke saath resonance karta hai, isliye C–O bond mein double bond jaisa character hai.", "Yeh bond aasani se nahi tootta, aur phenyl cation bahut unstable hai."],
  "Phenol ka C–O bond sirf Zn dust ke saath garam karne par hatta hai (benzene banta hai).");

// ---------- phenol with each reagent ----------
const PHENOL = {
  na: () => phMetal("Na", "2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂"),
  k: () => phMetal("K", "2C₆H₅OH + 2K → 2C₆H₅OK + H₂"),
  mg: h => h ? phMetal("Mg", "2C₆H₅OH + Mg → (C₆H₅O)₂Mg + H₂") : wait("Mg ke saath heat chahiye."),
  al: h => h ? phMetal("Al", "6C₆H₅OH + 2Al → 2(C₆H₅O)₃Al + 3H₂") : wait("Al ke saath heat chahiye."),
  zn: h => h ? phy("C₆H₅OH + Zn → C₆H₆ + ZnO", "Benzene banta hai.", "Zn, phenol se oxygen nikal leta hai (reduction).", ph("h:H@2.2,1 z:ZnO@3.2,2", "r-h"), "C–O bond tootta hai, ring par H aa jata hai.") : wait("Zn dust ke saath garam karna padta hai."),
  cu: () => no(["Cu, 573 K wala dehydrogenation alpha carbon ke H par depend karta hai.", "Phenol ke OH wale carbon par koi H nahi hai."], "1° ya 2° alcohol lo."),
  naoh: () => phy("C₆H₅OH + NaOH → C₆H₅ONa + H₂O", "Phenol ghul kar saaf solution banata hai.", ["Phenol (pKa 10) paani (pKa 15.7) se strong acid hai.", "Phenoxide ion resonance se stable hai."], phO("Na"), OHB, { exam: "Alcohol NaOH se react nahi karta, phenol karta hai. Fark karne ka sawaal yahin se banta hai." }),
  nahco3: () => no(["Phenol (pKa 10), carbonic acid (pKa 6.4) se kamzor acid hai.", "Isliye woh HCO₃⁻ ko H⁺ dekar CO₂ nahi nikal sakta."], "Carboxylic acid ya picric acid lo: CO₂ niklegi.", "Koi bubble nahi."),
  nah: () => phy("C₆H₅OH + NaH → C₆H₅ONa + H₂", "H₂ ke bubbles.", "H⁻ strong base hai.", phO("Na"), OHB, { gas: 1 }),
  grig: () => phy("C₆H₅OH + CH₃MgBr → CH₄ + C₆H₅OMgBr", "Methane ke bubbles.", "Grignard phenol ke acidic H se react karta hai.", phO("MgBr"), OHB, { gas: 1 }),
  lucas: phNoCO, hbr: phNoCO, hip: phNoCO, hi: phNoCO, pcl5: () => no(["Phenol ka C–O bond partial double bond hai, Cl use aasani se nahi hata pata.", "PCl₅ ke saath chlorobenzene bahut kam banta hai; mukhya product triphenyl phosphate hota hai."], "Chlorobenzene banana ho to benzene + Cl₂ / FeCl₃, ya diazonium salt + CuCl lo."),
  pcl3: phNoCO, pbr3: phNoCO, socl2: phNoCO,
  br2: () => phy("C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr", "Bromine water ka rang udta hai aur safed precipitate banta hai.", ["–OH ring ko bahut activate karta hai.", "Paani mein phenoxide ion banta hai, jo aur bhi reactive hai. Ortho, ortho aur para teeno jagah Br lagta hai."], ringSub(phenol, ["o", "Br"], ["o2", "Br"], ["p", "Br"]), RINGB, { ppt: "#ffffff", from: "#d9822b", to: "#eef3f4", exam: "Br₂ water mein tribromo, par CS₂ ya CHCl₃ mein kam temperature par monobromo." }),
  iodo: () => no(["Iodoform banne ke liye CH₃CO– ya CH₃CH(OH)– group chahiye.", "Phenol mein koi CH₃ group nahi hai."], "Ethanol, propan-2-ol, propanone ya acetophenone lo.", "Peela CHI₃ nahi banta."),
  s413: () => phy("C₆H₅OH + H₂SO₄ → HOC₆H₄SO₃H + H₂O", "Phenol sulphonate ho jata hai.", ["Phenol dehydrate nahi hota: ring se H₂O nikalne ka raasta nahi.", "Conc. H₂SO₄ ring par sulphonation karta hai."], ringSub(phenol, ["p", "SO₃H"]), RINGB),
  acoh: h => h ? phy("C₆H₅OH + CH₃COOH → C₆H₅OCOCH₃ + H₂O", "Ester banta hai (dheere).", "Phenol ka O, acyl group par attack karta hai. Acid chloride ya anhydride se yeh behtar hota hai.", phO("COCH₃"), OHB) : wait("Conc. H₂SO₄ ke saath heat chahiye."),
  ac2o: () => phy("C₆H₅OH + (CH₃CO)₂O → C₆H₅OCOCH₃ + CH₃COOH", "Meethi gandh wala ester.", "Acetylation: O–H ka H hatta hai, CH₃CO judta hai.", phO("COCH₃"), OHB, { exam: "Salicylic acid ka acetylation aspirin deta hai." }),
  accl: () => phy("C₆H₅OH + CH₃COCl → C₆H₅OCOCH₃ + HCl", "Ester banta hai.", "Pyridine HCl ko hata kar reaction aage dhakelta hai.", phO("COCH₃"), OHB),
  pcc: () => no(["PCC 1° aur 2° alcohol ke alpha C–H ko oxidise karta hai.", "Phenol ke OH wale carbon par koi H nahi hai."], "Phenol ko chromic acid se oxidise karo: benzoquinone banta hai."),
  dichro: () => phy("C₆H₅OH + 2[O] → C₆H₄O₂ + H₂O", "Orange rang badal kar gehra ho jata hai.", "Chromic acid phenol ko conjugated diketone, benzoquinone, mein oxidise karta hai.", ph("o:O@2.2,1 o4:O@-0.3,1", "r=o r=o4"), "O–H aur para C–H bond tootte hain, do C=O bante hain.", { from: "#e8730c", to: "#8a6d1d" }),
  kmno4: () => mix("Purple rang udta hai.", "Strong oxidiser ring ko hi todne lagta hai.", { start: "#8e24aa" }),
  lah: () => phy("4C₆H₅OH + LiAlH₄ → LiAl(OC₆H₅)₄ + 4H₂", "H₂ ke bubbles.", "Acidic O–H hydride se H₂ banata hai. Ring reduce nahi hoti.", phO("Al"), OHB, { gas: 1 }),
  h2: h => h ? phy("C₆H₅OH + 3H₂ → C₆H₁₁OH", "Cyclohexanol banta hai.", "Ni par high temperature aur pressure mein aromatic ring bhi hydrogenate hoti hai.", mol("r:C₆H₁₁@1,1 o:O@2.2,1 h:H@3.1,1", "r-o o-h"), "Ring ke teen C=C mein H judta hai.", { cond: "Ni, lagbhag 433 K, pressure." }) : wait("Ring ko hydrogenate karne ke liye heat aur pressure chahiye."),
  water: () => no(["Phenol paani mein sirf thoda ghulta hai: bada benzene ring paani se hydrogen bond nahi banata.", "Bahut thoda ionise hota hai, par naya stable compound nahi banta."], "NaOH daalo: phenol sodium phenoxide ban kar poora ghul jayega.", "Dhundhla mixture."),
  o2: h => h ? phy("C₆H₅OH + 7O₂ → 6CO₂ + 3H₂O", "Dhuen wali (sooty) lau.", "Poora combustion. Hawa kam ho to carbon ka dhuan.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 }) : mix("Hawa mein dheere-dheere gulabi ya bhoora rang.", "Hawa ka O₂ phenol ko dheere oxidise karke rangeen quinones ka mixture banata hai."),
  hno3d: () => phy("C₆H₅OH + HNO₃ → HOC₆H₄NO₂ + H₂O", "Peele-bhoore o- aur p-nitrophenol.", "–OH ortho aur para jagah electron badhata hai.", ringSub(phenol, ["p", "NO₂"]), RINGB, { cond: "Dilute HNO₃, 298 K.", exam: "o-Nitrophenol steam volatile hai (intramolecular H-bond). p-isomer nahi (intermolecular H-bond)." }),
  hno3c: () => phy("C₆H₅OH + 3HNO₃ → C₆H₂(NO₂)₃OH + 3H₂O", "Peela picric acid.", "Conc. HNO₃ teeno activated jagah nitrate karta hai. Yield kam hoti hai.", ringSub(phenol, ["o", "NO₂"], ["o2", "NO₂"], ["p", "NO₂"]), RINGB, { ppt: "#e8c500" }),
  br2cs2: () => phy("C₆H₅OH + Br₂ → HOC₆H₄Br + HBr", "Monobromophenol banta hai.", "Kam polar solvent mein phenoxide ion nahi banta, isliye sirf ek Br lagta hai. Lewis acid ki zarurat nahi.", ringSub(phenol, ["p", "Br"]), RINGB, { from: "#d9822b", to: "#f0d9a8" }),
  rt: () => phy("C₆H₅OH + CHCl₃ + 3NaOH → HOC₆H₄CHO + 3NaCl + 2H₂O", "Salicylaldehyde (acid daalne ke baad).", ["Reimer-Tiemann reaction.", "CHCl₃ + NaOH se :CCl₂ (dichlorocarbene) electrophile banta hai, jo ortho jagah attack karta hai."], ringSub(phenol, ["o", "CHO"]), RINGB, { exam: "Electrophile :CCl₂ hai. CCl₄ lene par salicylic acid milta hai." }),
  kolbe: () => phy("C₆H₅OH + NaOH + CO₂ + HCl → HOC₆H₄COOH + NaCl + H₂O", "Salicylic acid.", ["Kolbe reaction.", "Phenoxide ion phenol se zyada reactive hai, isliye kamzor electrophile CO₂ bhi attack kar leta hai."], ringSub(phenol, ["o", "COOH"]), RINGB),
  fecl3: () => phy("6C₆H₅OH + FeCl₃ → H₃[Fe(OC₆H₅)₆] + 3HCl", "Baingani (violet) rang.", "Phenol Fe³⁺ ke saath rangeen complex banata hai. Yeh phenol ka pehchaan test hai.", phO("Fe"), OHB, { from: "#e7c66b", to: "#6a2c91" }),
  mei: () => phy("C₆H₅OH + NaOH + CH₃I → C₆H₅OCH₃ + NaI + H₂O", "Anisole banta hai.", ["Williamson synthesis.", "Phenoxide ion CH₃I par SN2 attack karta hai."], anisole, "O–H aur C–I bond tootte hain, naya O–CH₃ bond banta hai."),
  mecl: () => mix("Product kam aur mila-jula.", "AlCl₃ phenol ke O se coordinate ho jata hai, isliye Friedel-Crafts achha nahi chalta."),
  accl_al: () => mix("Product mila-jula.", "AlCl₃ ke saath phenyl ester aur ring acylation dono ho sakte hain.")
};

// ---------- ethers ----------
const noOH = alt => () => no(["Ether mein O–H bond nahi hai: oxygen dono taraf carbon se juda hai.", "Isliye dene layak acidic H nahi hai.", "C–O bond mazboot hai, yeh reagent use nahi tod pata."], alt || "Ether ko todna ho to garam conc. HI ya HBr lo.");
const inert = (why, alt) => () => no(["Ether sabse kam reactive functional groups mein se ek hai.", why], alt || "Garam conc. HI ya HBr se ether ka C–O bond tootta hai.");
const cleave = (c, X, h) => !h ? wait("Ether ka C–O bond todne ke liye conc. acid aur high temperature chahiye.") : c === "ether"
  ? phy(`C₂H₅OC₂H₅ + 2H${X} → 2C₂H₅${X} + H₂O`, "Do alkyl halide ban kar alag parat.", ["O protonate hota hai, phir X⁻ carbon par attack karta hai (SN2).", "Zyada HX aur heat mein bana ethanol bhi halide ban jata hai."], mol(`c1:CH₃@0,1 c2:CH₂@1,1 x:${X}@2,1 y:${X}@2.7,2 c3:CH₂@3.7,2 c4:CH₃@4.7,2`, "c1-c2 c2-x y-c3 c3-c4"), "Dono C–O bond tootte hain, do C–X bond bante hain.")
  : phy(`C₆H₅OCH₃ + H${X} → C₆H₅OH + CH₃${X}`, `Phenol aur CH₃${X}.`, ["Aryl–O bond mein partial double bond character hai, isliye O–CH₃ bond tootta hai.", "X⁻ chhote CH₃ par SN2 attack karta hai."], ph(`o:O@2.2,1 h:H@3,1 me:CH₃@3.2,2 x:${X}@4.2,2`, "r-o o-h me-x"), "O–CH₃ bond tootta hai, aryl–O bond bacha rehta hai.", { exam: `Yahan C₆H₅${X} kabhi nahi banta. Yeh sabse zyada pucha jane wala trap hai.` });
const ETHER = {
  na: noOH(), k: noOH(), mg: noOH(), al: noOH(), zn: noOH(), nah: noOH(), naoh: noOH(), nahco3: noOH(), lah: noOH(),
  grig: () => no(["Ether mein acidic H nahi hai.", "Ether ka O lone pair dekar Mg ko stabilise karta hai, isliye Grignard reagent ether mein hi banate hain."], "Alcohol, paani ya carbonyl compound lo: Grignard react karega.", "Saaf solution."),
  cu: inert("Dehydrogenation ke liye O–H aur alpha C–H dono chahiye."),
  lucas: inert("HCl, HI aur HBr se bahut kam reactive hai (HI > HBr > HCl).", "HCl ki jagah garam conc. HI lo."),
  hbr: (h, c) => cleave(c, "Br", h), hi: (h, c) => cleave(c, "I", h),
  hip: h => h ? mix("Ether tootta hai, aage reduction.", "HI C–O bond todta hai, phir red P/HI bane iodide ko aur reduce kar sakta hai.") : wait("Heat chahiye."),
  pcl5: (h, c) => c === "anisole" ? no(["Anisole mein aryl–O bond bahut mazboot hai.", "PCl₅ normal condition mein ise nahi todta."], "Garam conc. HI lo.") : h ? phy("C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃", "Do chloroethane.", "Garam PCl₅ ether ka C–O bond tod deta hai.", mol("c1:CH₃@0,1 c2:CH₂@1,1 x:Cl@2,1 y:Cl@2.7,2 c3:CH₂@3.7,2 c4:CH₃@4.7,2", "c1-c2 c2-x y-c3 c3-c4"), "C–O bond tootte hain, C–Cl bante hain.") : wait("Heat chahiye."),
  pcl3: inert("PCl₃ ko replace karne ke liye –OH group chahiye."), pbr3: inert("PBr₃ ko –OH group chahiye."), socl2: inert("SOCl₂ ko –OH group chahiye."),
  br2: (h, c) => c === "anisole" ? mix("Bromine ka rang udta hai.", "–OCH₃ ring ko activate karta hai, bromination hota hai. Saaf product ke liye Br₂ in CH₃COOH lete hain.") : no(["Ether mein C=C ya activated ring nahi hai.", "Br₂ ke paas attack karne ki jagah nahi."], "Anisole ya phenol lo."),
  iodo: inert("Iodoform ke liye CH₃CO– ya CH₃CH(OH)– group chahiye."),
  s413: (h, c) => c === "anisole" ? mix("Sulphonation hota hai.", "Activated ring par o- aur p-sulphonic acid ka mixture.") : no(["Ether conc. H₂SO₄ mein ghul kar oxonium salt banata hai.", "Paani daalne par wahi ether wapas mil jata hai, naya compound nahi."], "Garam conc. HI se C–O bond todo."),
  acoh: noOH("Ester ke liye alcohol ya phenol lo."), ac2o: noOH("Ester ke liye alcohol ya phenol lo."), accl: noOH("Ester ke liye alcohol ya phenol lo. Anisole par ring acylation ke liye AlCl₃ chahiye."),
  pcc: inert("Ether ke liye PCC koi aasan oxidation raasta nahi deta."), dichro: inert("Normal condition mein ether oxidise nahi hota."), kmno4: inert("Normal condition mein ether oxidise nahi hota."),
  h2: inert("C–O single bond catalytic hydrogenation mein nahi tootta."),
  water: () => no(["Ether paani se thoda hydrogen bond banata hai aur thoda ghulta hai.", "Normal condition mein C–O bond paani se nahi tootta."], "Dilute acid, pressure aur heat se ether dheere hydrolyse hota hai.", "Zyadatar alag parat."),
  o2: (h, c) => !h ? mix("Dikhta kuch nahi, par khatra.", "Hawa aur roshni mein ether dheere explosive peroxide banata hai. Isliye ether band, gehri bottle mein rakhte hain.") : c === "ether"
    ? phy("C₂H₅OC₂H₅ + 6O₂ → 4CO₂ + 5H₂O", "Tez lau.", "Ether bahut jwalansheel hai.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 })
    : phy("2C₆H₅OCH₃ + 17O₂ → 14CO₂ + 8H₂O", "Dhuen wali lau.", "Poora combustion.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 }),
  hno3d: (h, c) => c === "anisole" ? mix("Dheere nitration.", "Anisole ke saaf nitration ke liye conc. HNO₃ + H₂SO₄ lete hain.") : inert("Dilute HNO₃ ether se react nahi karta.")(),
  hno3c: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + HNO₃ → CH₃OC₆H₄NO₂ + H₂O", "o- aur p-nitroanisole.", "–OCH₃ ortho/para director hai.", ringSub(anisole, ["p", "NO₂"]), RINGB) : mix("Tez, khatarnak oxidation.", "Conc. nitrating mixture ether ko oxidise karta hai."),
  br2cs2: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + Br₂ → CH₃OC₆H₄Br + HBr", "Mukhya product para isomer.", "–OCH₃ ring ko itna activate karta hai ki FeBr₃ ki zarurat nahi.", ringSub(anisole, ["p", "Br"]), RINGB, { cond: "Br₂ in ethanoic acid, bina FeBr₃.", from: "#d9822b", to: "#f0d9a8", exam: "NCERT: para isomer lagbhag 90%." }) : inert("Br₂ ko attack karne ke liye C=C ya activated ring chahiye.")(),
  rt: noOH("Reimer-Tiemann ke liye phenol lo (free –OH chahiye)."), kolbe: noOH("Kolbe reaction ke liye phenol lo."), fecl3: noOH("FeCl₃ test phenol deta hai."), mei: noOH("Williamson ke liye alkoxide ya phenoxide chahiye."),
  mecl: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + CH₃Cl → CH₃OC₆H₄CH₃ + HCl", "Mukhya para-methylanisole.", "Friedel-Crafts alkylation: AlCl₃, CH₃⁺ electrophile banata hai.", ringSub(anisole, ["p", "CH₃"]), RINGB) : inert("Friedel-Crafts ke liye aromatic ring chahiye.")(),
  accl_al: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + CH₃COCl → CH₃OC₆H₄COCH₃ + HCl", "Mukhya para product.", "Friedel-Crafts acylation: CH₃CO⁺ electrophile.", ringSub(anisole, ["p", "COCH₃"]), RINGB) : inert("Friedel-Crafts ke liye aromatic ring chahiye.")()
};

// ---------- reagents that only phenol and ethers use much ----------
const onlyAromatic = (why, alt) => () => no(["Yeh reaction benzene ring ya phenoxide ion par hoti hai.", why], alt);
const EXTRA = [
  { id: "hi", g: "Halogen wale reagents", n: "Conc. HI", need: "Compound aur conc. hydroiodic acid.", cond: "Alcohol: room temperature se halka garam. Ether: high temperature.",
    run: a => ay("CO", `${a.f} + HI → ${a.R}I + H₂O`, "Alkyl iodide ki alag parat.", "C–O bond tootta hai, I judta hai. HI sabse reactive hydrogen halide hai.", { g: "I", cloud: 1 }) },
  { id: "br2cs2", g: "Phenol aur ring wale", n: "Br₂ in CS₂", need: "Compound aur CS₂ (ya CHCl₃) mein Br₂.", cond: "Kam temperature (273 K).", run: onlyAromatic("Is alcohol mein ring hi nahi hai.", "Phenol ya anisole lo.") },
  { id: "hno3d", g: "Phenol aur ring wale", n: "Dilute HNO₃", need: "Compound aur dilute nitric acid.", cond: "298 K.", run: onlyAromatic("Alcohol dilute HNO₃ se is temperature par saaf reaction nahi deta.", "Phenol lo.") },
  { id: "hno3c", g: "Phenol aur ring wale", n: "Conc. HNO₃ + H₂SO₄", need: "Compound, conc. HNO₃ aur conc. H₂SO₄.", cond: "Nitrating mixture, temperature control ke saath.", run: () => mix("Tez, khatarnak reaction.", "Alcohol conc. HNO₃ se oxidise hota hai aur nitrate ester bhi bana sakta hai. Lab mein yeh nahi karte.") },
  { id: "rt", g: "Phenol aur ring wale", n: "CHCl₃ + NaOH", need: "Compound, chloroform aur aqueous NaOH; baad mein dilute acid.", cond: "Lagbhag 340 K, phir H⁺.", run: onlyAromatic("Alcohol mein ring nahi, isliye –CHO lagne ki jagah nahi.", "Phenol lo: salicylaldehyde banega.") },
  { id: "kolbe", g: "Phenol aur ring wale", n: "NaOH, CO₂, phir H⁺", need: "Compound, NaOH, CO₂ gas aur dilute acid.", cond: "Lagbhag 400 K aur 4–7 atm, phir H⁺.", run: onlyAromatic("Alcohol NaOH se phenoxide jaisa ion nahi banata.", "Phenol lo: salicylic acid banega.") },
  { id: "fecl3", g: "Phenol aur ring wale", n: "Neutral FeCl₃", need: "Compound aur neutral FeCl₃ solution.", cond: "Room temperature.", run: () => no(["Violet rang ke liye phenol jaisa (enol) –OH chahiye.", "Alcohol ka alkoxide Fe³⁺ ke saath aisa stable rangeen complex nahi banata."], "Phenol lo: baingani rang aayega.", "Rang halka peela hi rehta hai.") },
  { id: "mei", g: "Phenol aur ring wale", n: "NaOH + CH₃I", need: "Compound, NaOH aur iodomethane.", cond: "Halka garam.", run: () => no(["Alcohol itna acidic nahi ki aqueous NaOH use alkoxide bana de.", "Alkoxide ke bina SN2 wala Williamson step nahi hota."], "Pehle Na se alkoxide banao, phir CH₃I daalo (Williamson synthesis).") },
  { id: "mecl", g: "Phenol aur ring wale", n: "CH₃Cl + AlCl₃", need: "Compound, chloromethane aur anhydrous AlCl₃.", cond: "Bina paani.", run: onlyAromatic("Friedel-Crafts ke liye aromatic ring chahiye. AlCl₃ alcohol se complex bana leta hai.", "Anisole ya benzene lo.") },
  { id: "accl_al", g: "Phenol aur ring wale", n: "CH₃COCl + AlCl₃", need: "Compound, ethanoyl chloride aur anhydrous AlCl₃.", cond: "Bina paani.", run: onlyAromatic("Friedel-Crafts ke liye aromatic ring chahiye.", "Anisole ya benzene lo.") }
];

const REAGENTS = [
  ...BASE.map(g => ({ ...g, need: INFO[g.id][0], cond: INFO[g.id][1] })),
  ...EXTRA
].map(g => ({
  id: g.id, g: g.g, n: g.n, need: g.need, cond: g.cond,
  run(cid, hot) {
    if (cid === "phenol") return { ...PHENOL[g.id === "s443" ? "s413" : g.id](hot) };
    if (cid === "ether" || cid === "anisole") return { ...ETHER[g.id === "s443" ? "s413" : g.id](hot, cid) };
    const a = ALC[cid], r = g.run(a, hot);
    if (!r.a) return r;                                   // already a finished result
    const out = { ...r, why: [].concat(r.why) };
    if (r.s === "yes") { out.after = alcAfter(a, r); out.bond = r.bond || BONDS[r.a]; }
    if (["s443", "s413"].includes(g.id)) out.cond = condition(a, g.id);
    return out;
  }
}));

const CHAPTER = {
  id: "alcohols", title: "Alcohols, Phenols aur Ethers", ncert: "Class 12, Unit 7",
  intro: "Compound chuno, kuch bhi milao, aur dekho kaunsa bond tootta hai.",
  compounds: {
    ...Object.fromEntries(Object.entries(ALC).map(([id, a]) => [id, { name: a.name, sub: `${a.f}, ${a.kind}`, mol: alcMol(a) }])),
    phenol: { name: "Phenol", sub: "C₆H₅OH", mol: phenol },
    ether: { name: "Ethoxyethane", sub: "C₂H₅OC₂H₅, ether", mol: ether },
    anisole: { name: "Anisole", sub: "C₆H₅OCH₃, aryl ether", mol: anisole }
  },
  reagents: REAGENTS,
  missions: [
    ["Peela precipitate banao", r => r.ppt === "#e8c500"],
    ["Safed precipitate banao", r => r.ppt === "#ffffff"],
    ["Baingani rang wala test dhoondo", (r, c, x) => c === "phenol" && x === "fecl3"],
    ["3° alcohol ko oxidise karne ki koshish karo aur dekho kya hota hai", (r, c, x) => c === "tbu" && ["pcc", "dichro", "kmno4"].includes(x)],
    ["Ethanol se ether banao", (r, c, x) => c === "etoh" && x === "s413"],
    ["Anisole ko HI se todo", (r, c, x) => c === "anisole" && x === "hi" && r.s === "yes"]
  ]
};
