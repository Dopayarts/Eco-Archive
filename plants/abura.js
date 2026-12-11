EA.addSpecies('abura', {
  name: "ABURA", latin: "Mitragyna ciliata", family: "Rubiaceae (coffee family)",
  origin: "Rainforest from Liberia to Gabon and DR Congo; timber exported from Nigeria",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "An evergreen swamp-forest tree up to 35-40 m with a straight bole up to 1 m across, greyish-brown bark and knee roots that arch above the soil. Simple, opposite, leathery leaves are almost round to oval and can reach 60 cm. Scented white flowers form heads of up to 70, followed by round clusters of tiny capsules with winged seeds.",
  facts: ["SWAMP TREE", "KNEE ROOTS", "HUGE LEAVES", "WHITE FLOWER HEADS", "TIMBER TREE"],
  uses: [
    ["WOOD", "Its timber, traded as abura, is used for light construction, flooring and furniture; Nigeria was the main exporter to Britain in the 1960s."],
    ["MEDICINE", "A bark decoction is used for fever, dysentery and high blood pressure."],
    ["CAUTION", "The bark is a fish poison, and its sawdust can cause nausea, eye irritation and dizziness."],
  ],
  treats: ['FEVER', 'DYSENTERY', 'HIGH BLOOD PRESSURE'],
  preparation: [
    { for: ['FEVER', 'DYSENTERY', 'HIGH BLOOD PRESSURE'], part: 'BARK', method: 'DECOCTION', note: 'A bark decoction is used for fever, dysentery and high blood pressure.' },
  ],
  properties: ['FEVER-REDUCING', 'ANTI-DIARRHOEAL', 'BLOOD-PRESSURE LOWERING'],
  history: "Also called Mitragyna ledermannii. In Nigeria it fruits twice a year; its leaves wrap kola nuts.",
  leaf: { shape: 'round', len: 1.4, wid: 1.0, note: 'LEATHERY' },
  form: { type: 'tree', height: 1.6, trunk: 0.65, branches: 9, nodes: 5, spread: 0.4, stemW: 0.1, leafSize: 1.4, arrange: 'opposite', droop: 0.1, flower: { type: 'head', size: 0.6, color: 'white' }, fruit: { type: 'berry', size: 0.5, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 0, to: 90, g: [1, 1], desc: "White flower heads." },
    { id: 'fruiting', label: "FRUITING", from: 90, to: 180, g: [1, 1], desc: "Round fruit clusters." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 270, g: [1, 1], desc: "Evergreen crown." },
    { id: 'rest', label: "SECOND FRUITING", from: 270, to: 360, g: [1, 1], desc: "Fruits again." },
  ],
  beds: [{ plantedDay: -4000 }],
});
