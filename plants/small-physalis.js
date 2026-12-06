EA.addSpecies('small-physalis', {
  name: "SMALL PHYSALIS", short: "PHYSALIS 2", latin: "Physalis micrantha", family: "Solanaceae (nightshade family)",
  origin: "Pantropical; one of three Physalis species reported in Nigeria, studied at Ile-Ife",
  added: '2026-12-06',
  kind: 'annual',
  summary: "An annual herb up to 80 cm, erect or sprawling, with angled, very hairy stems that are sometimes purple at the nodes. Oval, coarsely toothed leaves are up to 5 cm. Single hanging cream flowers have a deep brown centre, and each fruit sits inside a ribbed, hairy papery husk up to 2 cm, holding about 30 small kidney-shaped seeds.",
  facts: ["ANNUAL HERB", "HAIRY STEMS", "CREAM FLOWERS", "PAPERY HUSKS", "30 SEEDS"],
  uses: [
    ["FOOD", "Physalis species are used as food, both leaves and fruits, and as medicine."],
  ],
  history: "At Ile-Ife it grows through the rains from April to October, flowers about 4 weeks after planting and lives about 119 days.",
  leaf: { shape: 'oval', len: 0.7, wid: 0.45, note: 'TOOTHED' },
  form: { type: 'herb', height: 0.6, branches: 6, nodes: 6, arrange: 'opposite', leafSize: 0.6, droop: 0.25, flower: { type: 'single', size: 0.4, color: 'white' }, fruit: { type: 'berry', size: 0.5, color: 2 } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "Two seed leaves." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Toothed leaves." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "Hairy stems branch." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "Cream flowers hang." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Papery husks." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1378 }],
});
