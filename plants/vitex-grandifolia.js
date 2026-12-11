EA.addSpecies('vitex-grandifolia', {
  name: "VITEX", latin: "Vitex grandifolia", family: "Lamiaceae (mint family)",
  origin: "West and west-central tropical Africa from Sierra Leone to Gabon, including Nigeria",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "An evergreen shrub or tree up to 20 m with a spreading crown. Its bole is often crooked and slightly fluted at the base, usually up to 60 cm across, and can be branchless for 15 m. Black juice oozes from the leaves when they are heated.",
  facts: ["FOREST TREE", "SPREADING CROWN", "FLUTED BOLE", "EDIBLE FRUIT", "INK LEAVES"],
  uses: [
    ["FOOD", "The fruit is edible, makes an alcoholic drink, and a fruit tea is drunk as a tonic."],
    ["MEDICINE", "The bark is used for diarrhoea, chest complaints, sores and fever; leaves for colic and toothache."],
    ["WOOD", "The wood is used locally for light construction, drums and canoe seats, and leaf juice serves as ink."],
  ],
  treats: ['FEVER', 'DIARRHOEA', 'WOUNDS', 'COUGH & COLDS', 'STOMACH UPSET', 'TOOTHACHE & MOUTH'],
  preparation: [
    { for: ['FEVER', 'DIARRHOEA', 'WOUNDS', 'COUGH & COLDS'], part: 'BARK', method: '', note: 'The bark is used for diarrhoea, chest complaints, sores and fever' },
    { for: ['STOMACH UPSET', 'TOOTHACHE & MOUTH'], part: 'LEAF', method: '', note: 'leaves for colic and toothache.' },
  ],
  properties: ['FEVER-REDUCING', 'ANTI-DIARRHOEAL', 'WOUND-HEALING', 'COUGH-EASING', 'DIGESTIVE', 'CLEANS TEETH AND MOUTH'],
  history: "Also called black plum. It often flowers all year, and its fruit ripens in two seasons.",
  leaf: { shape: 'oval', len: 1.2, wid: 0.5 },
  form: { type: 'tree', height: 1.3, trunk: 0.5, branches: 9, nodes: 5, spread: 0.6, stemW: 0.09, leafSize: 1.1, arrange: 'opposite', droop: 0.15, flower: { type: 'cluster', size: 0.5, color: 'white' }, fruit: { type: 'berry', size: 0.6, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 0, to: 120, g: [1, 1], desc: "Flowers much of the year." },
    { id: 'fruiting', label: "FRUITING", from: 120, to: 210, g: [1, 1], desc: "First fruit crop." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 210, to: 270, g: [1, 1], desc: "Evergreen crown." },
    { id: 'rest', label: "SECOND FRUITING", from: 270, to: 360, g: [1, 1], desc: "Second fruit crop." },
  ],
  beds: [{ plantedDay: -3000 }],
});
