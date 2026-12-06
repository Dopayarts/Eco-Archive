EA.addSpecies('digitaria', {
  name: "DIGITARIA", latin: "Digitaria horizontalis", family: "Poaceae (grass family)",
  origin: "West Africa from Senegal to Nigeria and Cameroon; also introduced in the Americas",
  added: '2026-12-06',
  kind: 'annual',
  summary: "An annual grass with sprawling stems 20-100 cm long. Leaf blades are 2-20 cm long and up to 1.4 cm wide. Its flowering head carries 4-22 one-sided spikes 4-17 cm long, spread like fingers or in whorls along a short axis, holding small pointed spikelets about 2-3 mm.",
  facts: ["ANNUAL GRASS", "SPRAWLING STEMS", "FINGER SPIKES", "TINY SPIKELETS", "FIELD WEED"],
  uses: [
    ["CAUTION", "It is a weed of farms, and it was introduced as a weed in Benin."],
  ],
  history: "Its name comes from its finger-like spikes.",
  leaf: { shape: 'blade', len: 0.9, wid: 0.15 },
  form: { type: 'grass', height: 0.5, branches: 7, nodes: 3, leafSize: 0.7, droop: 0.45, flower: { type: 'plume', size: 0.6, color: 2 }, fruit: { type: 'berry', size: 0.15, color: 2 } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "First blade." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Loose tufts." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "Stems sprawl." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "Finger spikes." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Tiny grains." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1378 }],
});
