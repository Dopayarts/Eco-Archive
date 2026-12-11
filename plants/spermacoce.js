EA.addSpecies('spermacoce', {
  name: "SPERMACOCE", latin: "Spermacoce verticillata", family: "Rubiaceae (coffee family)",
  origin: "Native to tropical and subtropical America; introduced into Nigeria and elsewhere in Africa",
  added: '2026-12-09',
  kind: 'perennial',
  summary: "A bushy perennial herb or small shrub 30-120 cm, sometimes sprawling, with fine stems. Narrow, pointed leaves 1-6 cm sit in whorls at the nodes and are rough underneath. Tiny white flowers, sometimes tinged red, crowd into dense round balls at the stem tips and leaf joints, giving tiny two-seeded capsules about 2 mm.",
  facts: ["BUSHY HERB", "WHORLED LEAVES", "WHITE FLOWER BALLS", "TINY CAPSULES", "CROP WEED"],
  uses: [
    ["MEDICINE", "In Africa its leaves are used for leprous sores, boils and ulcers, and an infusion for diarrhoea."],
    ["FODDER", "It is used as animal food."],
    ["CAUTION", "It is an invasive weed that competes with crops and plantations in Africa."],
  ],
  treats: ['DIARRHOEA', 'ULCERS', 'WOUNDS', 'SKIN PROBLEMS'],
  preparation: [
    { for: ['DIARRHOEA'], part: 'LEAF', method: 'INFUSION', note: 'In Africa its leaves are used for leprous sores, boils and ulcers, and an infusion for diarrhoea.' },
    { for: ['ULCERS', 'WOUNDS', 'SKIN PROBLEMS'], part: 'LEAF', method: 'DECOCTION', note: 'In Africa its leaves are used for leprous sores, boils and ulcers, and an infusion for diarrhoea.' },
  ],
  properties: ['ANTI-DIARRHOEAL', 'ULCER-HEALING', 'WOUND-HEALING', 'SKIN-HEALING'],
  history: "Also called Borreria verticillata. In wet places it can flower almost all year.",
  leaf: { shape: 'lance', len: 0.7, wid: 0.15, note: 'ROUGH BELOW' },
  form: { type: 'herb', height: 0.6, branches: 7, nodes: 6, arrange: 'whorl', leafSize: 0.5, droop: 0.2, flower: { type: 'head', size: 0.45, color: 'white' }, fruit: { type: 'berry', size: 0.15, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.8, 1], desc: "Bushy stems." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 30, g: [1, 1], desc: "White flower balls." },
    { id: 'fruiting', label: "SEEDING", from: 30, to: 150, g: [1, 0.9], desc: "Tiny capsules." },
  ],
  beds: [{ plantedDay: -500 }],
});
