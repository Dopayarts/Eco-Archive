EA.addSpecies('combretum', {
  name: "COMBRETUM", latin: "Combretum aculeatum", family: "Combretaceae (combretum family)",
  origin: "Mauritania and Senegal east to Eritrea; native in northern Nigeria",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A climbing shrub up to 8 m, or a rambling bush up to 4.5 m with no support. The old leaf stalks harden into hooked spines up to 3 cm. Soft-haired oval leaves are up to 8 cm. Fragrant small white flowers grow in short sprays, followed by 5-winged papery fruits up to 2.7 cm that turn from shiny purple to yellow-brown.",
  facts: ["CLIMBING SHRUB", "HOOKED SPINES", "HAIRY LEAVES", "WHITE FLOWERS", "5-WINGED FRUIT"],
  uses: [
    ["FODDER", "In eastern Kenya it is one of the most valued browse plants for cattle, goats, sheep and camels."],
    ["CRAFT", "Its tough, flexible twigs make baskets and donkey panniers."],
    ["MEDICINE", "The roots are a purgative and used against worms."],
    ["CAUTION", "Its tannins can lower how much sheep eat and how fast they gain weight."],
  ],
  treats: ['CONSTIPATION', 'WORMS'],
  preparation: [
    { for: ['CONSTIPATION', 'WORMS'], part: 'ROOT', method: '', note: 'The roots are a purgative and used against worms.' },
  ],
  properties: ['LAXATIVE', 'ANTHELMINTIC (EXPELS WORMS)'],
  history: "In some areas it is called goat's groundnut. It flowers at the end of the dry season or the start of the rains.",
  leaf: { shape: 'oval', len: 0.8, wid: 0.6, note: 'SOFT HAIRS' },
  form: { type: 'shrub', height: 1.0, branches: 6, nodes: 4, trunk: 0.3, spread: 0.45, arrange: 'alternate', leafSize: 0.6, flower: { type: 'cluster', size: 0.5, color: 'white' }, fruit: { type: 'pod', size: 0.5, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 210, g: [0.8, 1], desc: "Fragrant white flowers." },
    { id: 'fruiting', label: "FRUITING", from: 210, to: 330, g: [1, 1], desc: "Winged fruits." },
    { id: 'rest', label: "DRY REST", from: 330, to: 120, g: [1, 0.8], desc: "Dry season." },
  ],
  beds: [{ plantedDay: -1500 }],
});
