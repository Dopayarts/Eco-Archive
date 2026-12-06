EA.addSpecies('jumping-seed', {
  name: "JUMPING SEED", short: "JUMPSEED", latin: "Shirakiopsis elliptica", family: "Euphorbiaceae (spurge family)",
  origin: "Tropical and southern Africa; native in Nigeria",
  added: '2026-12-06',
  kind: 'perennial',
  summary: "A small to medium deciduous or semi-deciduous tree up to 12 m, sometimes 25 m, with rough light brown to blackish bark, drooping twigs and white latex. Glossy, simple leaves 6-15 cm have finely toothed edges. Yellow catkin-like spikes 5-10 cm carry many male flowers above a few female ones, followed by small two-lobed fruits that ripen to purple or black.",
  facts: ["DROOPING TWIGS", "WHITE LATEX", "GLOSSY LEAVES", "YELLOW CATKINS", "TWO-LOBED FRUIT"],
  uses: [
    ["WOOD", "It gives firewood, charcoal and soft timber for tool handles."],
    ["FODDER", "Its leaves feed livestock, especially in East Africa."],
    ["CAUTION", "Its latex is poisonous and caustic to the skin, and has been used as arrow poison."],
  ],
  history: "Also called jumping seed tree and Sapium ellipticum. Its fruit is said to be edible in Tanzania and Nigeria, but this needs caution.",
  leaf: { shape: 'oval', len: 1, wid: 0.35, note: 'GLOSSY, TOOTHED' },
  form: { type: 'tree', height: 1.1, trunk: 0.4, branches: 8, nodes: 5, spread: 0.45, stemW: 0.08, leafSize: 1.0, arrange: 'alternate', droop: 0.5, flower: { type: 'spike', size: 0.6, color: 'yellow' }, fruit: { type: 'berry', size: 0.4, color: 3 } },
  seasons: [
    { id: 'dormant', label: "LEAF FALL", from: 60, to: 120, g: [1, 0.7], desc: "Some leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [0.7, 0.9], desc: "Yellow catkins." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.9, 1], desc: "Glossy crown." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 60, g: [1, 1], desc: "Dark two-lobed fruits." },
  ],
  beds: [{ plantedDay: -2500 }],
});
