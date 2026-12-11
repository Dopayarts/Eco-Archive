EA.addSpecies('bonduc', {
  name: "BONDUC", latin: "Caesalpinia bonduc", family: "Fabaceae (pea family)",
  origin: "Coastal areas of tropical Africa; native in Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A scrambling, thorny shrub whose stems reach 15 m and carry robust prickles. Twice-pinnate leaves have 6-11 pairs of side stalks with oblong leaflets 2-4 cm. Yellow flowers grow in long sprays 30-60 cm, and inflated pods 5-8 cm covered in stiff prickles hold 1-2 hard, smooth, pale grey seeds about 2 cm.",
  facts: ["THORNY SCRAMBLER", "PRICKLY PODS", "YELLOW FLOWERS", "GREY NUT SEEDS", "FLOWERS ALL YEAR"],
  uses: [
    ["MEDICINE", "In Africa its leaves, bark and roots are used for fever, headache and worms."],
    ["FOOD", "In Equatorial Guinea the seed oil is used for cooking."],
    ["CRAFT", "The hard seeds become beads, weights and board-game counters, and the plant makes a live fence."],
    ["CAUTION", "In large doses it is believed to be poisonous, and the seed oil can blister the skin."],
  ],
  treats: ['FEVER', 'WORMS', 'HEADACHE'],
  preparation: [
    { for: ['FEVER', 'WORMS', 'HEADACHE'], part: 'LEAF / BARK / ROOT', method: '', note: 'In Africa its leaves, bark and roots are used for fever, headache and worms.' },
  ],
  properties: ['FEVER-REDUCING', 'ANTHELMINTIC (EXPELS WORMS)', 'PAIN-RELIEVING'],
  history: "Also called fever nut and nicker nut. It can flower and fruit throughout the year.",
  leaf: { shape: 'oval', len: 0.7, wid: 0.4, compound: 'bipinnate', note: '6-11 PAIRS' },
  form: { type: 'shrub', height: 1.1, branches: 7, nodes: 5, trunk: 0.25, spread: 0.6, arrange: 'alternate', leafSize: 0.8, droop: 0.4, flower: { type: 'spike', size: 0.8, color: 'yellow' }, fruit: { type: 'pod', size: 0.8, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 0, to: 180, g: [1, 1], desc: "Flowers and pods all year." },
    { id: 'fruiting', label: "FRUITING", from: 180, to: 360, g: [1, 1], desc: "Prickly pods and flowers." },
  ],
  beds: [{ plantedDay: -1500 }],
});
