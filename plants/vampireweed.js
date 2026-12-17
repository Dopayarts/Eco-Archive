EA.addSpecies('vampireweed', {
  name: "VAMPIREWEED", short: "VAMPWEED", latin: "Rhamphicarpa fistulosa", family: "Orobanchaceae (broomrape family)",
  origin: "Africa; Nigeria loses the most rice to it",
  added: '2026-12-17',
  kind: 'annual',
  summary: "An annual herb that can live on its own but often taps the roots of rice and other plants as a half-parasite. It has needle-like leaves and white flowers with long tubes that open only after sunset and are thought to be pollinated by night moths.",
  facts: ["HALF-PARASITE", "NEEDLE LEAVES", "WHITE TUBE FLOWERS", "OPENS AT NIGHT", "RICE PEST"],
  uses: [
    ["CAUTION", "It is a parasitic weed of rice that often cuts yields by more than half. Across Africa it costs about 204,000 tonnes of milled rice a year, and Nigeria loses the most, about 80,000 tonnes."],
  ],
  history: "Also called rice vampireweed. About 140,000 farm households in Africa are affected by it.",
  leaf: { shape: 'thread', len: 0.5, wid: 0.04 },
  form: { type: 'herb', height: 0.45, branches: 6, nodes: 6, arrange: 'opposite', leafSize: 0.5, droop: 0.15, flower: { type: 'single', size: 0.45, color: 'white' }, fruit: { type: 'berry', size: 0.15, color: 2 } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "Two seed leaves." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Needle leaves." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "Roots tap the rice." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "White night flowers." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Seeding." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1642 }],
});
