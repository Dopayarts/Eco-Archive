EA.addSpecies('white-nongo', {
  name: "WHITE NONGO", short: "NONGO", latin: "Albizia glaberrima", family: "Fabaceae (pea family)",
  origin: "Tropical Africa; native in Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A deciduous tree up to 30 m with a flat, umbrella-shaped crown and smooth grey bark dotted with pores. Twice-pinnate leaves carry 1-4 pairs of side stalks, each with 3-8 pairs of lopsided diamond-shaped leaflets up to 9 cm. White flowers with long white stamens form round heads, followed by flat brown pods 12-26 cm with about 10 seeds.",
  facts: ["UMBRELLA CROWN", "GREY BARK", "BIG LEAFLETS", "WHITE PUFF FLOWERS", "FLAT PODS"],
  uses: [
    ["MEDICINE", "In southern Nigeria the bark is applied to treat fever and pain."],
    ["WOOD", "In Uganda the wood is used for furniture, and it gives firewood and charcoal."],
    ["SHADE", "It is grown as a shade tree, and its root nodules fix nitrogen."],
  ],
  treats: ['FEVER', 'PAIN'],
  preparation: [
    { for: ['FEVER', 'PAIN'], part: 'BARK', method: 'POULTICE', note: 'In southern Nigeria the bark is applied to treat fever and pain.' },
  ],
  properties: ['FEVER-REDUCING', 'PAIN-RELIEVING'],
  history: "White nongo is its trade name in Uganda. It is often confused with Albizia zygia.",
  leaf: { shape: 'oval', len: 1, wid: 0.5, compound: 'bipinnate', note: 'LOPSIDED LEAFLETS' },
  form: { type: 'tree', height: 1.5, trunk: 0.55, branches: 9, nodes: 5, spread: 0.5, stemW: 0.09, leafSize: 1.1, arrange: 'alternate', droop: 0.1, flower: { type: 'head', size: 0.7, color: 'white' }, fruit: { type: 'pod', size: 1.0, color: 2 } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 60, to: 120, g: [1, 0.6], desc: "Leaves drop in the dry season." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [0.6, 0.9], desc: "White puff flowers." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.9, 1], desc: "Umbrella crown." },
    { id: 'fruiting', label: "PODDING", from: 300, to: 60, g: [1, 1], desc: "Flat brown pods." },
  ],
  beds: [{ plantedDay: -3500 }],
});
