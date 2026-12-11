// Remedies: which illnesses each plant is used for, how it is prepared, and the
// actions (properties) those uses point to. Used by the illness search grid.
//
// A plant record can carry these fields (tools/remedies.cjs writes them from the
// plant's `uses` text, and they can be edited by hand):
//   treats:      ['MALARIA', 'FEVER']                      illnesses, names from CONDITIONS
//   preparation: [{ for: ['MALARIA'], part: 'LEAF', method: 'INFUSION', note: '...' }]
//   properties:  ['ANTIMALARIAL', 'FEVER-REDUCING']
// A record without them is read from its `uses` the same way when the page loads.
(function (root) {
  const EA = root.EA = root.EA || {};

  // Illness name, the words that mean it (in uses text and in searches), and the
  // action a plant used for it is said to have.
  const CONDITIONS = [
    ['MALARIA', /malaria|antimalarial|antiplasmod/, 'ANTIMALARIAL'],
    ['FEVER', /fever|febrifug|antipyretic/, 'FEVER-REDUCING'],
    ['TYPHOID', /typhoid/, 'ANTIBACTERIAL'],
    ['DIARRHOEA', /diarrh/, 'ANTI-DIARRHOEAL'],
    ['DYSENTERY', /dysenter|bloody flux/, 'ANTI-DIARRHOEAL'],
    ['CHOLERA', /cholera/, 'ANTI-DIARRHOEAL'],
    ['STOMACH UPSET', /stomach|indigestion|colic|digesti|\bgut\b|nausea|vomit|flatulen|\bgas\b|dyspeps|bellyache|belly ache/, 'DIGESTIVE'],
    ['ULCERS', /ulcer/, 'ULCER-HEALING'],
    ['CONSTIPATION', /constipat|laxative|purgative|\bpurge|enema/, 'LAXATIVE'],
    ['WORMS', /worm|anthelmint|helminth|vermifug|intestinal parasite/, 'ANTHELMINTIC (EXPELS WORMS)'],
    ['WOUNDS', /wound|\bcuts?\b|\bsores?\b|abrasion/, 'WOUND-HEALING'],
    ['BURNS', /\bburns?\b/, 'WOUND-HEALING'],
    ['SKIN PROBLEMS', /\bskin\b|eczema|ringworm|scabies|rash|\bboils?\b|abscess|itch|\bwarts?\b|leprosy|craw-craw|fungal/, 'SKIN-HEALING'],
    ['PAIN', /\bpains?\b|painful|\baches?\b|analgesic|pain relie/, 'PAIN-RELIEVING'],
    ['HEADACHE', /headache|migraine/, 'PAIN-RELIEVING'],
    ['RHEUMATISM & ARTHRITIS', /rheumat|arthrit|\bgout\b|joint pain|lumbago/, 'ANTI-INFLAMMATORY'],
    ['INFLAMMATION & SWELLING', /inflamm|swelling|oedema|edema/, 'ANTI-INFLAMMATORY'],
    ['COUGH & COLDS', /cough|\bcolds?\b|catarrh|chest complaint|chest trouble|chest problem|bronchit|sore throat|throats?\b|flu\b|influenza/, 'COUGH-EASING'],
    ['ASTHMA', /asthma/, 'COUGH-EASING'],
    ['PNEUMONIA & TB', /pneumonia|tubercul/, 'ANTIBACTERIAL'],
    ['DIABETES', /diabet|blood.sugar|blood glucose/, 'BLOOD-SUGAR LOWERING'],
    ['HIGH BLOOD PRESSURE', /blood.pressure|hypertens/, 'BLOOD-PRESSURE LOWERING'],
    ['HEART TROUBLE', /\bheart\b|palpitation/, 'HEART TONIC'],
    ['ANAEMIA', /anaemi|anemi|blood tonic|blood-building/, 'BLOOD-BUILDING'],
    ['SICKLE CELL', /sickle/, 'ANTI-SICKLING'],
    ['JAUNDICE & LIVER', /jaundice|\bliver\b|hepatit/, 'LIVER-PROTECTING'],
    ['URINARY & KIDNEY', /urinar|kidney|bladder/, 'DIURETIC'],
    ['STIS', /gonorrh|syphilis|venereal|sexually transmitted/, 'ANTIMICROBIAL'],
    ['INFECTIONS', /infection|bacteri|antimicrob|antiseptic|germ/, 'ANTIMICROBIAL'],
    ['TOOTHACHE & MOUTH', /tooth|teeth|\bgums?\b|mouth|dental|gingivit/, 'CLEANS TEETH AND MOUTH'],
    ['EYE PROBLEMS', /\beyes?\b|conjunctiv/, ''],
    ['EAR PROBLEMS', /earache|\bears?\b/, ''],
    ['SNAKEBITE & STINGS', /snake|sting|scorpion/, 'ANTIDOTE'],
    ['EPILEPSY & CONVULSIONS', /epilep|convuls|\bfits\b/, 'ANTICONVULSANT'],
    ['SLEEP & NERVES', /insomnia|\bsleep\b(?! sickness)|calming|sedative|anxiety|nervous|mental/, 'CALMING'],
    ['SLEEPING SICKNESS', /sleeping sickness|trypanos/, 'ANTIPARASITIC'],
    ["WOMEN'S HEALTH", /childbirth|labour|\bwomb\b|menstru|\bperiods?\b|infertil|pregnan|after birth|post-partum|postpartum|miscarri/, ''],
    ['BREAST MILK', /breast milk|nursing mothers|increase milk|milk flow|milk supply|galactagog/, 'INCREASES MILK'],
    ["MEN'S HEALTH", /impoten|aphrodis|erectile|sperm/, 'APHRODISIAC'],
    ['PILES', /\bpiles\b|haemorrhoid|hemorrhoid/, ''],
    ['BLEEDING', /bleed|haemorrhag|hemorrhag|styptic/, 'STOPS BLEEDING'],
    ['FRACTURES & SPRAINS', /fracture|broken bone|sprain/, ''],
    ['HERNIA', /hernia/, ''],
    ['MEASLES & POX', /measles|chickenpox|smallpox/, ''],
    ['CANCER', /cancer|tumou?r|leuk/, 'STUDIED AGAINST CANCER'],
  ];
  // Properties a use text can name outright.
  const ACTIONS = [
    [/antioxidant/, 'ANTIOXIDANT'], [/anti-inflammatory/, 'ANTI-INFLAMMATORY'],
    [/antibacterial|antibiotic/, 'ANTIBACTERIAL'], [/antifungal/, 'ANTIFUNGAL'],
    [/antimicrobial|germ-killing|antiseptic/, 'ANTIMICROBIAL'], [/antiviral/, 'ANTIVIRAL'],
    [/diuretic/, 'DIURETIC'], [/laxative|purgative/, 'LAXATIVE'], [/astringent/, 'ASTRINGENT'],
    [/emetic|induce vomiting/, 'EMETIC (CAUSES VOMITING)'], [/sedative|calming/, 'CALMING'],
    [/\btonic\b/, 'TONIC'], [/aphrodisiac/, 'APHRODISIAC'], [/stimulant/, 'STIMULANT'],
    [/insect|repel|mosquito/, 'INSECT-REPELLING'], [/expectorant/, 'EXPECTORANT'],
  ];
  // How a plant is made into a remedy, with a plain description.
  const METHODS = [
    ['DECOCTION', /decoction|boiled|\bboil|brew|agbo|cooked in water/, 'BOILED IN WATER FOR SOME TIME; THE LIQUID IS DRUNK OR USED AS A WASH'],
    ['INFUSION', /infusion|\btea\b|steeped|soaked/, 'STEEPED IN HOT OR COLD WATER LIKE TEA, THEN DRUNK'],
    ['JUICE', /juice|squeezed|pressed/, 'CRUSHED OR SQUEEZED FOR ITS JUICE'],
    ['POULTICE', /poultice|paste|pounded|crushed|mashed|rubbed|applied|dressing|put on|put onto|plaster/, 'CRUSHED TO A PASTE AND PUT ON THE SKIN'],
    ['POWDER', /powder|ground|\bash\b|charred|burnt/, 'DRIED AND GROUND, OR BURNT, TO A POWDER'],
    ['CHEWED', /chew/, 'CHEWED FRESH'],
    ['SAP', /\bsap\b|latex|resin|gum\b|exudate/, 'THE SAP, LATEX OR RESIN IS USED'],
    ['OIL', /\boil\b|ointment|balm|butter/, 'AN OIL OR OINTMENT, RUBBED ON'],
    ['BATH', /\bbath|wash|lotion/, 'USED TO BATHE OR WASH THE BODY'],
    ['INHALED', /steam|inhal|sniff|snuff|smoke|vapou?r/, 'BREATHED IN AS STEAM, SMOKE OR SNUFF'],
    ['DROPS', /drops?\b|dropped/, 'PUT IN DROPS INTO THE EYE, EAR OR NOSE'],
    ['EATEN', /eaten|\beat\b|food|soup|cooked|raw|meal/, 'EATEN AS FOOD'],
    ['LAB STUDY', /extract|\blab\b|studies|study|tests?\b|tested|rats|mice|in mice|in rats/, 'TESTED IN LABORATORY STUDIES; NOT A HOME REMEDY'],
  ];
  const PARTS = [
    ['LEAF', /\bleaf|leaves|foliage/], ['BARK', /\bbark/], ['ROOT', /\broots?\b|root-/], ['SEED', /\bseeds?|kernel|\bnuts?\b/],
    ['FRUIT', /\bfruits?|\bpods?\b|berr|pulp/], ['FLOWER', /flower|petal|calyx|calyces/], ['STEM', /\bstems?|twig|branch|stick|\bwood\b|shoot|pith/],
    ['SAP', /\bsap\b|latex|resin|gum\b/], ['TUBER', /tuber|rhizome|\bbulb|corm/], ['WHOLE PLANT', /whole plant|whole herb|aerial part/],
  ];
  const LAB = /\b(lab|laborator|studies|study|tested|tests|rats|mice)\b/;
  const HOME = /\b(decoction|infusion|tea|poultice|chewed|juice|boiled|brews?)\b/;
  const PIECE = /,\s*(?:and|but|while|whereas)\s+|,\s+(?=(?:the |its |a |an )?(?:leaf|leaves|bark|roots?|seeds?|fruits?|flowers?|stems?|sap|latex|resin|twigs?|tubers?|powdered|ground)\b)/;
  const partsIn = s => PARTS.filter(p => p[1].test(s)).map(p => p[0]);
  const methodIn = s => (METHODS.find(m => m[0] !== 'LAB STUDY' && m[1].test(s)) || [])[0] || '';
  const MED = /^(MEDIC|TRADITION|TEETH|HEALTH|RESEARCH|REMED|HERB)/;

  // Split use text into sentences and clauses that each say one thing.
  function clauses(text) {
    return String(text).split(/(?<=[.;!?])\s+(?=[A-Z])|;\s*/).map(s => s.trim()).filter(Boolean);
  }
  // PAIN is implied by headache, toothache or rheumatic pains: keep only the specific one.
  function refine(found, low) {
    const general = low.replace(/(rheumatic|stomach|joint|chest|period|labour|menstrual|body|back) ?pains?|stomach-? ?aches?|(tooth|head|ear|belly)-? ?aches?/g, '');
    return found.includes('PAIN') && !/\bpains?\b|\baches?\b|painful|analgesic|pain relie/.test(general) ? found.filter(f => f !== 'PAIN') : found;
  }
  const conditionsIn = s => refine(CONDITIONS.filter(c => c[1].test(s)).map(c => c[0]), s);

  // Read treats / preparation / properties from a plant's uses.
  function derive(sp) {
    const treats = [], preparation = [], props = new Set();
    for (const [cat, text] of sp.uses || []) {
      if (cat === 'CAUTION') continue;
      for (const s of clauses(text)) {
        const low = s.toLowerCase();
        // Outside medicine, only count a clause that clearly says it treats something.
        if (!MED.test(cat) && !/\b(treat|remed|cure|medicin|used for|used against|taken for|given for|given to|relie|heal|ease)/.test(low)) continue;
        const found = conditionsIn(low);
        if (cat === 'TEETH' && !found.includes('TOOTHACHE & MOUTH')) found.push('TOOTHACHE & MOUTH');
        for (const [re, a] of ACTIONS) if (re.test(low)) props.add(a);
        if (!found.length) continue;
        // A clause can give each illness its own part and method ("bark for malaria, and
        // resin to dress wounds"), so read those from the piece that names the illness.
        const pieces = [];
        for (const x of low.split(PIECE)) { // a piece naming no illness ("seeds, bark and roots are...") joins the next
          if (pieces.length && !conditionsIn(pieces[pieces.length - 1]).length) pieces[pieces.length - 1] += ', ' + x; else pieces.push(x);
        }
        const groups = {};
        for (const f of found) {
          const c = CONDITIONS.find(x => x[0] === f);
          const piece = pieces.find(x => c[1].test(x) || (f === 'TOOTHACHE & MOUTH' && cat === 'TEETH')) || low;
          const part = partsIn(piece).length ? partsIn(piece) : partsIn(low);
          const lab = LAB.test(piece) && !HOME.test(piece);
          const method = lab ? 'LAB STUDY' : methodIn(piece) || (pieces.length > 1 ? '' : methodIn(low));
          const key = part.join('/') + '|' + method;
          (groups[key] = groups[key] || { for: [], part: part.join(' / '), method, note: s }).for.push(f);
          if (!treats.includes(f)) treats.push(f);
          if (c[2] && !(lab && c[2] === 'ANTIMICROBIAL' && props.has('ANTIBACTERIAL'))) props.add(c[2]);
        }
        for (const g of Object.values(groups)) preparation.push(g);
      }
    }
    return { treats, preparation, properties: [...props] };
  }

  // The remedy fields of a plant: its own, or read from its uses.
  const cache = {};
  function of(id) {
    const sp = EA.species && EA.species[id];
    if (!sp) return { treats: [], preparation: [], properties: [] };
    if (sp.treats) return { treats: sp.treats, preparation: sp.preparation || [], properties: sp.properties || [] };
    return cache[id] || (cache[id] = derive(sp));
  }

  // Which illnesses a search names: by name ("malaria", "stomach") or by the words
  // that mean it ("hypertension", "sugar", "worm").
  function match(q) {
    const s = String(q).toLowerCase().trim();
    if (!s) return [];
    const byName = CONDITIONS.filter(c => c[0].toLowerCase() === s);
    if (byName.length) return byName.map(c => c[0]);
    const words = s.split(/\s+/);
    const hit = CONDITIONS.filter(c => c[1].test(s) || c[0].toLowerCase().split(/[^a-z']+/).some(w => w.length > 3 && words.includes(w)) ||
      (words.length === 1 && s.length > 3 && c[0].toLowerCase().includes(s)));
    // "sugar", "pressure" and other single words that only appear inside the patterns
    if (!hit.length && words.length === 1 && s.length > 3) return CONDITIONS.filter(c => c[1].source.includes(s)).map(c => c[0]);
    return refine(hit.map(c => c[0]), s);
  }

  const methodInfo = m => (METHODS.find(x => x[0] === m) || [])[2] || '';

  // ---------- sections: browse plants by what people use them for ----------
  // Each use in a record has a category (FOOD, DYE, PESTS...). A section gathers the
  // categories that belong together; `text` also catches a use filed elsewhere that
  // plainly says it (a HOUSEHOLD use that keeps insects away is pest eviction).
  const SECTIONS = [
    { key: 'treatment', title: 'DISEASE TREATMENT', words: /treat|medic|disease|illness|remed|heal|cure/, blurb: 'PLANTS USED TO TREAT ILLNESS, WITH HOW THEY ARE PREPARED' },
    { key: 'cooking', title: 'COOKING', words: /cook|food|culin|eat|recipe|soup|kitchen/, cats: /^(FOOD|CULIN|NUTRI|DRINK|TEA|SPICE|FLAVO|SWEET|VEGET|FAMINE|BREW|KOLA|FAT|SALT|STARCH|SHOOTS|LEAVES|SUPPLEMENT|OIL)/,
      text: /\b(soup|stew|cooked|eaten|spice|seasoning|condiment|snack)\b/, blurb: 'FOOD, SPICES, DRINKS AND SOUP LEAVES' },
    { key: 'gardening', title: 'GARDENING & FARMING', words: /garden|farm|soil|grow|crop|bee|fodder|livestock|hedge/, cats: /^(GARDEN|FARM|SOIL|SHADE|BEES|HEDGE|FENC|LIVE FENCE|BOUNDARY|MULCH|CROP|PLANTATION|GROWTH|FODDER|ANIMALS|BREEDING|WEED|LAND|SPREAD|FORESTRY|SEEDS|BUTTERFLIES)/,
      blurb: 'SOIL, SHADE, HEDGES, FODDER, BEES AND FARM USES' },
    { key: 'dyeing', title: 'CLOTH DYEING', words: /dye|cloth|colou?r|tann|indigo|stain/, cats: /^(DYE|TANNIN|TANNING|BODY ART|LEATHER)/, text: /\bdyes?\b|\bdyed\b|dyeing|indigo|tanning|tans leather|stain hands/,
      blurb: 'DYES FOR CLOTH, LEATHER, HAIR AND SKIN' },
    { key: 'pests', title: 'PEST EVICTION', words: /pest|insect|mosquito|repel|weevil|tick|evict|termite/, cats: /^(PESTS|PEST CONTROL|REPELLENT|FUMIGANT|MOSQUITO)/,
      text: /repel|insecticid|pesticid|weevil|mosquito|fumigat|against ticks|keeps? (insects|snakes|flies|ants)|drives? off|insects? away/, blurb: 'PLANTS THAT KEEP INSECTS, MOSQUITOES AND PESTS AWAY' },
    { key: 'decoration', title: 'DECORATION', words: /decor|ornament|beaut|flower|bead/, cats: /^(ORNAMENT|BEAUTY|BEADS|AQUARIUM|SCENT)/, text: /ornamental|decorat|\bbeads?\b|garlands?|planted for (its )?(flowers|beauty)/,
      blurb: 'ORNAMENTAL PLANTS, BEADS, SCENT AND BEAUTY' },
    { key: 'craft', title: 'CRAFT & FIBRE', words: /craft|fibre|fiber|weav|basket|mat|rope|broom|soap/, cats: /^(CRAFT|FIBRE|MATS|BROOM|THATCH|WRAPPING|CANE|SPONGE|MUSIC|TOY|SILK|KAPOK|CLOTH|TOOLS|GLUE|RUBBER|LATEX|GUM|RESIN|SOAP|PULP|INDUSTRY|PLAY|GAME|HOUSEHOLD)/,
      blurb: 'BASKETS, MATS, ROPE, DRUMS, SOAP AND HOUSEHOLD THINGS' },
    { key: 'wood', title: 'WOOD & BUILDING', words: /wood|timber|build|fuel|firewood|charcoal|boat|canoe/, cats: /^(WOOD|TIMBER|BUILDING|FUEL|BOATS|CANOES|ENERGY)/, blurb: 'TIMBER, FIREWOOD, POSTS, BOATS AND BUILDING' },
    { key: 'culture', title: 'CULTURE & TRADE', words: /cultur|custom|ritual|trade|market|tradition/, cats: /^(CUSTOM|CULTUR|CHARM|RITUAL|ORDEAL|NAMES|STATUS|MARKET|TRADE|LIVELIHOOD|BODY)/, blurb: 'CUSTOMS, RITUALS, MARKETS AND LIVELIHOODS' },
    { key: 'nature', title: 'NATURE & ENVIRONMENT', words: /nature|environment|ecolog|wildlife|conserv|shore|coast|wetland|forest/, cats: /^(CONSERV|ECOLOGY|WILDLIFE|SHORE|COAST|WETLAND|FOREST|WATER|ENVIRONMENT|CLEAN-UP|SAND|FISH)/,
      blurb: 'WILDLIFE, SHORELINES, WETLANDS AND CONSERVATION' },
  ];
  // The uses of a plant that fall in a section, as [category, text] pairs.
  function usesIn(id, key) {
    const sp = EA.species && EA.species[id];
    if (!sp) return [];
    if (key === 'treatment') return (sp.uses || []).filter(([k, v]) => k !== 'CAUTION' && derive({ uses: [[k, v]] }).treats.length);
    const S = SECTIONS.find(s => s.key === key);
    return (sp.uses || []).filter(([k, v]) => k !== 'CAUTION' && k !== 'WARNING' &&
      ((S.cats && S.cats.test(k)) || (S.text && S.text.test(v.toLowerCase()) && !/^(WOOD|TIMBER|BUILDING)/.test(k))));
  }
  function inSection(id, key) { return key === 'treatment' ? of(id).treats.length > 0 : usesIn(id, key).length > 0; }
  // A section a search names: "cooking", "dye", "pests", "decoration"...
  function section(q) {
    const s = String(q).toLowerCase().trim();
    return SECTIONS.find(x => x.key === s || x.title.toLowerCase() === s) || (s.length > 2 && !/\s/.test(s) ? SECTIONS.find(x => x.words.test(s)) : null) || null;
  }

  EA.remedies = { CONDITIONS, METHODS, SECTIONS, derive, of, match, methodInfo, conditionsIn, usesIn, inSection, section };
  if (typeof module !== 'undefined') module.exports = EA.remedies;
})(globalThis);
