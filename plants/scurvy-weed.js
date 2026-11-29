EA.addSpecies('scurvy-weed', {
  name: "SCURVY WEED", short: "SCURVYWEED", latin: "Commelina diffusa", family: "Commelinaceae (spiderwort family)",
  origin: "Tropical and subtropical Africa; native in Nigeria, recorded in Abia, Rivers, Bayelsa and Delta States",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "A sprawling, much-branched herb with stems up to 1 m that root at the nodes. Lance-shaped to oval leaves 3-12 cm wrap the stem in a sheath. Small bright blue flowers of 3 petals grow from a spathe, and give small capsules with brown seeds.",
  facts: ["SPRAWLING HERB", "ROOTS AT NODES", "SHEATHED LEAVES", "BLUE FLOWERS", "3 PETALS"],
  uses: [
    ["MEDICINE", "In China it is used against fever and as a diuretic; in Hawaii for deep cuts."],
    ["FOOD", "In New Guinea the young leaf tips are cooked and eaten."],
    ["DYE", "A blue dye from the petals is used for painting."],
    ["CAUTION", "It spreads quickly as a weed."],
  ],
  history: "Also called climbing or spreading dayflower. It is annual, or perennial in the tropics.",
  leaf: { shape: 'lance', len: 1, wid: 0.3, note: 'SHEATHS THE STEM' },
  form: { type: 'herb', height: 0.4, branches: 6, nodes: 7, arrange: 'alternate', leafSize: 0.7, droop: 0.35, flower: { type: 'single', size: 0.4, color: 3 }, fruit: { type: 'pod', size: 0.3, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 230, g: [0.6, 1], desc: "Stems sprawl and root." },
    { id: 'bloom', label: "IN FLOWER", from: 230, to: 300, g: [1, 1], desc: "Blue flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 340, g: [1, 1], desc: "Small capsules." },
    { id: 'rest', label: "DRY REST", from: 340, to: 180, g: [1, 0.6], desc: "Stems thin out." },
  ],
  beds: [{ plantedDay: -150 }],
});
