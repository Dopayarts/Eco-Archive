EA.addSpecies('wild-caper', {
  name: "WILD CAPER", latin: "Capparis sepiaria", family: "Capparaceae (caper family)",
  origin: "Tropics of Africa and Asia; native in Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "An evergreen, densely branched spiny shrub up to 6 m, often scrambling to 10 m, with paired hooked spines and scaly dark grey bark. Simple oval to narrow leaves are 3-7.5 cm. Short clusters of white to pinkish flowers with 30-50 stamens give round red to dark purple berries 1-2 cm with orange pulp.",
  facts: ["SPINY SHRUB", "HOOKED SPINES", "WHITE FLOWERS", "MANY STAMENS", "PURPLE BERRIES"],
  uses: [
    ["MEDICINE", "Its roots are chewed for toothache, and root powder treats wounds and ticks in West Africa."],
    ["FOOD", "The leaves go into soups and sauces."],
    ["CAUTION", "In Nigeria the roots are used as a hunting poison, and the leaves have been reported toxic."],
  ],
  treats: ['WOUNDS', 'TOOTHACHE & MOUTH'],
  preparation: [
    { for: ['WOUNDS'], part: 'ROOT', method: 'POWDER', note: 'Its roots are chewed for toothache, and root powder treats wounds and ticks in West Africa.' },
    { for: ['TOOTHACHE & MOUTH'], part: 'ROOT', method: 'CHEWED', note: 'Its roots are chewed for toothache, and root powder treats wounds and ticks in West Africa.' },
  ],
  properties: ['WOUND-HEALING', 'CLEANS TEETH AND MOUTH'],
  history: "Also called hedge caper. In West Africa it flowers in the second half of the dry season, and fruit ripens about 3 months later.",
  leaf: { shape: 'oval', len: 0.9, wid: 0.35, note: 'SIMPLE' },
  form: { type: 'shrub', height: 1.0, branches: 7, nodes: 4, trunk: 0.3, spread: 0.45, arrange: 'spiral', leafSize: 0.6, flower: { type: 'umbel', size: 0.6, color: 'white' }, fruit: { type: 'berry', size: 0.6, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 90, to: 150, g: [1, 1], desc: "White flower clusters." },
    { id: 'fruiting', label: "FRUITING", from: 150, to: 240, g: [1, 1], desc: "Purple berries." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 240, to: 90, g: [1, 1], desc: "Evergreen." },
  ],
  beds: [{ plantedDay: -1500 }],
});
