EA.addSpecies('loudetia', {
  name: "LOUDETIA", latin: "Loudetia togoensis", family: "Poaceae (grass family)",
  origin: "West, west-central and northeast tropical Africa; native in Nigeria",
  added: '2026-11-30',
  kind: 'annual',
  summary: "A tufted annual grass 30-100 cm tall with hairy blades 2.5-20 cm long. A narrow panicle 6-25 cm carries large spikelets 2.2-2.7 cm long in threes, with dark brown glumes and long curved awns.",
  facts: ["ANNUAL GRASS", "HAIRY BLADES", "NARROW PANICLE", "LARGE SPIKELETS", "CURVED AWNS"],
  uses: [
    ["ECOLOGY", "A common annual grass found from Senegal to Sudan and south to Congo."],
  ],
  history: "Its grain has the fruit wall fused to the seed.",
  leaf: { shape: 'blade', len: 1.1, wid: 0.1, note: 'HAIRY BLADE' },
  form: { type: 'grass', height: 0.7, count: 18, stems: 5, droop: 0.4, flower: { type: 'plume', size: 0.8, color: 3 }, fruit: { type: 'berry', size: 1.2, color: 3 } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "A single grass blade." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Hairy blades." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "The tuft fills out." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "Dark awned panicles." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Grain ripens." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1236 }],
});
