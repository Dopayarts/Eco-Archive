EA.addSpecies('cowpea-striga', {
  name: "COWPEA STRIGA", short: "CPSTRIGA", latin: "Striga gesnerioides", family: "Orobanchaceae (broomrape family)",
  origin: "Africa and Asia; a severe pest of cowpea in Nigeria",
  added: '2026-11-30',
  kind: 'annual',
  summary: "A parasitic plant that cannot live without a host. It has a poorly developed root system and joins the roots of cowpea through a swelling 3-4 cm across, and on cowpea its stems branch mainly below the soil. The flowers are mauve to white, and each plant makes about 60,000 tiny seeds.",
  facts: ["ROOT PARASITE", "ATTACKS COWPEA", "MAUVE-WHITE FLOWERS", "60,000 SEEDS", "TINY SEEDS"],
  uses: [
    ["CAUTION", "A serious weed: infested cowpea grows poorly, is dwarfed, ages early and sets few pods. Infested seed lots are banned from international distribution."],
  ],
  history: "Also called cowpea witchweed. In a survey around Kano, at least a quarter of farmers reported severe infestation.",
  leaf: { shape: 'lance', len: 0.6, wid: 0.2, note: 'ROOT PARASITE' },
  form: { type: 'herb', height: 0.25, branches: 5, nodes: 4, arrange: 'alternate', leafSize: 0.4, droop: 0.1, flower: { type: 'spike', size: 0.4, color: 3 } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "Seed meets a cowpea root." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Shoots push up." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "Stems branch." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "Mauve flowers." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Tiny seeds spill." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1240 }],
});
