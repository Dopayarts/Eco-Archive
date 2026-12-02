EA.addSpecies('agelaea', {
  name: "AGELAEA", latin: "Agelaea pentagyna", family: "Connaraceae (connarus family)",
  origin: "Tropical Africa; native in Nigeria",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A shrub, small tree or woody twining liana up to 25 m. Each leaf has 3 leathery leaflets, the end one up to 26 cm. Scented green or creamy white flowers grow in sprays up to 30 cm, followed by curved, rusty-haired orange or red pods 1.5 cm that hang in grape-like bunches.",
  facts: ["TWINING LIANA", "3 LEAFLETS", "SCENTED FLOWERS", "RED POD BUNCHES", "POISONOUS"],
  uses: [
    ["MEDICINE", "The leaves are used in medicine."],
    ["DYE", "Its bark sap makes a yellow dye."],
    ["CAUTION", "It is poisonous and listed as a poison for mammals."],
  ],
  history: "Caterpillars of the moth Paraccra mimesa feed on its fruits. In Cameroon it flowers from April to November.",
  leaf: { shape: 'oval', len: 1.2, wid: 0.8, compound: 'trifoliate', note: 'LEATHERY' },
  form: { type: 'vine', height: 1.3, nodes: 11, leafSize: 1.2, droop: 0.3, flower: { type: 'plume', size: 0.8, color: 'white' }, fruit: { type: 'berry', size: 0.6, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 120, to: 150, g: [0.8, 1], desc: "New leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 150, to: 240, g: [1, 1], desc: "Scented sprays." },
    { id: 'fruiting', label: "FRUITING", from: 240, to: 360, g: [1, 1], desc: "Red pod bunches." },
    { id: 'rest', label: "DRY REST", from: 0, to: 120, g: [1, 0.9], desc: "Dry season." },
  ],
  beds: [{ plantedDay: -1200 }],
});
