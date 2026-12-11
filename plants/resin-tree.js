EA.addSpecies('resin-tree', {
  name: "RESIN TREE", latin: "Ozoroa insignis", family: "Anacardiaceae (cashew family)",
  origin: "Tropical Africa from Senegal to Eritrea and south to Namibia; native in Nigeria",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A much-branched shrub or small tree up to 15 m with milky, resin-rich sap and grey, corky, deeply fissured bark. Simple, leathery oblong leaves 7-22 cm, densely hairy below, grow alternately or in threes. Branched sprays of tiny whitish to yellowish flowers give flattened drupes about 1 cm that turn from red to shiny black.",
  facts: ["SAVANNA TREE", "MILKY RESIN", "CORKY BARK", "HAIRY LEAF BACKS", "BLACK DRUPES"],
  uses: [
    ["MEDICINE", "In Kenya a root and bark decoction treats kidney and liver complaints and diarrhoea; in Mali the leaves are used for fever."],
    ["WOOD", "It gives firewood, charcoal, carving wood and poles."],
    ["FOOD", "The fruits are occasionally eaten."],
  ],
  treats: ['DIARRHOEA', 'JAUNDICE & LIVER', 'URINARY & KIDNEY', 'FEVER'],
  preparation: [
    { for: ['DIARRHOEA', 'JAUNDICE & LIVER', 'URINARY & KIDNEY'], part: 'BARK / ROOT', method: 'DECOCTION', note: 'In Kenya a root and bark decoction treats kidney and liver complaints and diarrhoea' },
    { for: ['FEVER'], part: 'LEAF', method: '', note: 'in Mali the leaves are used for fever.' },
  ],
  properties: ['ANTI-DIARRHOEAL', 'LIVER-PROTECTING', 'DIURETIC', 'FEVER-REDUCING'],
  history: "Also called currant resin tree. Trees are male or female, and Zulu women grind the fruit to scent their hair.",
  leaf: { shape: 'lance', len: 1.1, wid: 0.35, note: 'HAIRY BELOW' },
  form: { type: 'tree', height: 1.0, trunk: 0.4, branches: 8, nodes: 5, spread: 0.45, stemW: 0.08, leafSize: 1.0, arrange: 'whorl', droop: 0.15, flower: { type: 'plume', size: 0.6, color: 'white' }, fruit: { type: 'berry', size: 0.4, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.9, 1], desc: "Leathery leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Tiny whitish flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 30, g: [1, 1], desc: "Red then black drupes." },
    { id: 'rest', label: "DRY REST", from: 30, to: 150, g: [1, 0.9], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -2500 }],
});
