EA.addSpecies('trichilia-emetica', {
  name: "ASHAPA", latin: "Trichilia emetica", family: "Meliaceae (mahogany family)",
  origin: "Tropical and southern Africa, including Nigeria",
  local: "ASHAPA (YORUBA), JAN SAIWA (HAUSA)",
  added: '2026-12-07',
  kind: 'perennial',
  summary: "An evergreen tree usually up to 21 m, sometimes 30 m. Compound leaves up to 50 cm have 3-5 pairs of glossy dark green leaflets plus one at the tip, with short brownish hairs below. Fragrant creamy to pale yellow-green flowers about 2 cm grow in clusters, and furry red-brown capsules up to 3 cm split to show black seeds in scarlet arils.",
  facts: ["EVERGREEN TREE", "GLOSSY LEAFLETS", "FRAGRANT FLOWERS", "FURRY CAPSULES", "SCARLET ARILS"],
  uses: [
    ["FOOD", "A sweet drink is made from the arils, and the skinned seeds are eaten."],
    ["WOOD", "Its timber is used for furniture and canoes, and seed oil for soap and candles."],
    ["MEDICINE", "The bark is used as an emetic or enema."],
    ["CAUTION", "The seed coat is extremely poisonous, and the fruit causes vomiting."],
  ],
  treats: ['CONSTIPATION'],
  preparation: [
    { for: ['CONSTIPATION'], part: 'BARK', method: '', note: 'The bark is used as an emetic or enema.' },
  ],
  properties: ['EMETIC (CAUSES VOMITING)', 'LAXATIVE'],
  history: "Its name emetica points to its emetic fruit.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, compound: 'pinnate', leaflets: 9, note: 'GLOSSY, HAIRY BELOW' },
  form: { type: 'tree', height: 1.3, trunk: 0.45, branches: 9, nodes: 5, spread: 0.55, stemW: 0.09, leafSize: 1.0, arrange: 'alternate', droop: 0.3, flower: { type: 'cluster', size: 0.4, color: 'white' }, fruit: { type: 'pod', size: 0.5, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 270, g: [1, 1], desc: "Dense glossy crown." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 0, g: [1, 1], desc: "Fragrant flowers." },
    { id: 'fruiting', label: "FRUITING", from: 0, to: 150, g: [1, 1], desc: "Capsules split open." },
  ],
  beds: [{ plantedDay: -3000 }],
});
