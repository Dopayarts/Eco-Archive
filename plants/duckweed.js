EA.addSpecies('duckweed', {
  name: "DUCKWEED", latin: "Lemna minor", family: "Araceae (arum family)",
  origin: "Native through most of Africa, Asia, Europe and North America; found in waterways of Maiduguri, Nigeria",
  added: '2026-12-19',
  kind: 'perennial',
  summary: "A tiny floating freshwater plant. Each plant is one to four oval, light green fronds 1-8 mm long with three veins and air spaces that keep it afloat, and each frond hangs a single root 1-2 cm long in the water. Flowers are rare and only about 1 mm across, among the smallest of any flowering plant.",
  facts: ["FLOATING PLANT", "TINY FRONDS", "ONE ROOT EACH", "RARE FLOWERS", "FAST SPREADING"],
  uses: [
    ["FODDER", "It is rich in protein (about 15-45%) and is fed to livestock, poultry and fish; ducks, tadpoles and fish also eat it in the wild."],
    ["WATER", "It is used to clean wastewater, taking up nutrients and heavy metals such as lead, copper, zinc and arsenic."],
    ["CAUTION", "Duckweed grown in water polluted with heavy metals should not be eaten or fed to animals. It spreads fast and can become weedy."],
  ],
  history: "Also called common or lesser duckweed. It grows mostly by dividing: new fronds form and break away as separate plants, and birds carry it between ponds on their feet. A 2023 study sampled it in the wastewater channels of Maiduguri and found about 15% protein.",
  leaf: { shape: 'oval', len: 0.6, wid: 0.45, note: 'FLOATING FROND' },
  form: { type: 'rosette', height: 0.3, count: 12, leafSize: 1.2, pitch: [0.3, 0.7], droop: 0.05, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "SPREADING", from: 150, to: 330, g: [1, 1], desc: "Fronds divide and spread." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.8], desc: "Mats shrink." },
  ],
  beds: [{ plantedDay: -200 }],
});
