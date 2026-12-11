EA.addSpecies('musizi', {
  name: "MUSIZI", latin: "Maesopsis eminii", family: "Rhamnaceae (buckthorn family)",
  origin: "West and Central Africa to Uganda; one subspecies grows from Nigeria to Angola",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A fast-growing, unarmed, semi-deciduous tree 15-25 m, sometimes 45 m, with pale grey to grey-brown bark. Simple, finely toothed leaves 7-14 cm sit almost opposite. Small yellowish-green flowers grow in short clusters, and oval fruits 2-3.5 cm ripen from green to yellow to purple-black.",
  facts: ["FAST-GROWING TREE", "GREY BARK", "TOOTHED LEAVES", "GREEN FLOWERS", "PURPLE FRUIT"],
  uses: [
    ["SHADE", "In Uganda it shades coffee, and in DR Congo it shades cocoa."],
    ["WOOD", "In Africa it is kept for timber and fuel, and the leaves feed livestock."],
    ["MEDICINE", "The bark is used as a purgative and diuretic in Africa."],
  ],
  treats: ['CONSTIPATION'],
  preparation: [
    { for: ['CONSTIPATION'], part: 'BARK', method: '', note: 'The bark is used as a purgative and diuretic in Africa.' },
  ],
  properties: ['DIURETIC', 'LAXATIVE'],
  history: "Also called umbrella tree; musizi is its trade name. It starts flowering when only a few years old.",
  leaf: { shape: 'oval', len: 1, wid: 0.4, note: 'TOOTHED' },
  form: { type: 'tree', height: 1.5, trunk: 0.55, branches: 9, nodes: 5, spread: 0.4, stemW: 0.09, leafSize: 1.0, arrange: 'opposite', droop: 0.15, flower: { type: 'cluster', size: 0.4, color: 1 }, fruit: { type: 'berry', size: 0.7, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.9, 1], desc: "Full crown." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Greenish flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 30, g: [1, 1], desc: "Purple-black fruit." },
    { id: 'rest', label: "DRY REST", from: 30, to: 150, g: [1, 0.85], desc: "Some leaves drop." },
  ],
  beds: [{ plantedDay: -3000 }],
});
