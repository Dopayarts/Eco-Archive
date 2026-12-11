EA.addSpecies('antrocaryon', {
  name: "ANTROCARYON", short: "ANTROCARYN", latin: "Antrocaryon micraster", family: "Anacardiaceae (cashew family)",
  origin: "West and Central African forest from Guinea to Uganda, including Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A deciduous forest tree up to 45 m with a straight bole and grey, fissured bark whose reddish inner bark smells of turpentine. Long pinnate leaves 20-50 cm cluster at the branch tips, with 5-10 pairs of leaflets. Tiny yellowish flowers grow in loose sprays, and the fruits are flattened round yellow drupes about 5 cm wide with a 3-4-seeded stone.",
  facts: ["FOREST GIANT", "TURPENTINE BARK", "LONG LEAVES", "YELLOW FRUIT", "OILY SEEDS"],
  uses: [
    ["FOOD", "The fruit flesh and oily seeds are eaten."],
    ["WOOD", "Its timber is used for carpentry, house planks and furniture."],
    ["MEDICINE", "The fruit is used for chest and stomach pain and toothache."],
  ],
  treats: ['STOMACH UPSET', 'TOOTHACHE & MOUTH'],
  preparation: [
    { for: ['STOMACH UPSET', 'TOOTHACHE & MOUTH'], part: 'FRUIT', method: '', note: 'The fruit is used for chest and stomach pain and toothache.' },
  ],
  properties: ['DIGESTIVE', 'CLEANS TEETH AND MOUTH'],
  history: "Trees are male or female. In Nigeria it fruits from September to October.",
  leaf: { shape: 'lance', len: 1, wid: 0.35, compound: 'pinnate', note: '5-10 PAIRS' },
  form: { type: 'tree', height: 1.6, trunk: 0.6, branches: 9, nodes: 5, spread: 0.35, stemW: 0.1, leafSize: 1.2, arrange: 'spiral', droop: 0.2, flower: { type: 'plume', size: 0.6, color: 1 }, fruit: { type: 'big', size: 0.8, color: 'yellow' } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 60, to: 120, g: [1, 0.7], desc: "Leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [0.7, 0.9], desc: "Tiny yellowish flowers." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.9, 1], desc: "Full crown." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 60, g: [1, 1], desc: "Yellow drupes." },
  ],
  beds: [{ plantedDay: -4000 }],
});
