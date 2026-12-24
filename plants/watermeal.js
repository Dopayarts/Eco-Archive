EA.addSpecies('watermeal', {
  name: "WATERMEAL", latin: "Wolffia arrhiza", family: "Araceae (arum family)",
  origin: "Native to Europe, Africa including Nigeria, and parts of Asia",
  added: '2026-12-24',
  kind: 'perennial',
  summary: "The smallest flowering plant on Earth. Each plant is a single rootless green speck about 1 mm wide, round underneath with a flat top that floats on still water; masses of them feel gritty, like green cornmeal. It rarely flowers, and its tiny flower has just one stamen and one pistil. It multiplies by budding off new plants and can double in number in under four days.",
  facts: ["SMALLEST PLANT", "NO ROOTS", "FLOATING SPECKS", "BUDS OFF", "PROTEIN RICH"],
  uses: [
    ["FOOD", "It is nutritious, about 40% protein when dry, with minerals and vitamin B12, and is eaten cheaply in Myanmar, Laos and Thailand as khai-nam, eggs of the water."],
    ["FODDER", "Plants grown in wastewater are fed to carp, Nile tilapia and chickens, and ducks eat it in the wild."],
    ["WATER", "It is used to clean farm, city and shrimp-farm wastewater."],
    ["CAUTION", "In small, sheltered ponds rich in nutrients it can cover the surface and block nearly all light."],
  ],
  history: "Also called rootless duckweed or spotless watermeal. In cool weather it forms a starchy resting bud that sinks to the bottom until conditions improve.",
  leaf: { shape: 'round', len: 0.4, wid: 0.4, note: 'TINY FLOATING SPECK' },
  form: { type: 'rosette', height: 0.2, count: 16, leafSize: 0.8, pitch: [0.2, 0.5], droop: 0.0, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "SPREADING", from: 150, to: 330, g: [1, 1], desc: "Specks bud and multiply." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.7], desc: "Resting buds sink." },
  ],
  beds: [{ plantedDay: -150 }],
});
