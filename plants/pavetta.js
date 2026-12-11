EA.addSpecies('pavetta', {
  name: "PAVETTA", latin: "Pavetta crassipes", family: "Rubiaceae (coffee family)",
  origin: "Tropical savanna; its leaves are used as medicine in Nigeria",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "A deciduous shrub, more rarely a tree up to 7 m, with stout branches and grey-black peeling bark. Narrow leathery leaves 12-20 cm grow opposite or in whorls of 3-4. Fragrant creamy-white flowers crowd the leafless branches, followed by small round black fruits up to 8 mm.",
  facts: ["DECIDUOUS SHRUB", "PEELING BARK", "WHORLED LEAVES", "CREAMY FLOWERS", "BLACK FRUIT"],
  uses: [
    ["MEDICINE", "In Nigeria the leaves are used for respiratory infections and stomach disorders."],
    ["FODDER", "It is used as fodder and bee forage."],
    ["FOOD", "In Kenya the leaves are eaten."],
  ],
  treats: ['STOMACH UPSET', 'INFECTIONS'],
  preparation: [
    { for: ['STOMACH UPSET', 'INFECTIONS'], part: 'LEAF', method: '', note: 'In Nigeria the leaves are used for respiratory infections and stomach disorders.' },
  ],
  properties: ['DIGESTIVE', 'ANTIMICROBIAL'],
  history: "Also known by the synonym Pavetta barteri. It flowers on bare branches.",
  leaf: { shape: 'lance', len: 1.2, wid: 0.35, note: 'LEATHERY' },
  form: { type: 'shrub', height: 1.2, branches: 5, nodes: 4, trunk: 0.35, spread: 0.3, arrange: 'whorl', leafSize: 1.2, flower: { type: 'cluster', size: 1, color: 'white' }, fruit: { type: 'berry', size: 0.6, color: 3 } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 30, to: 120, g: [1, 0.7], desc: "Leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 160, g: [0.7, 0.8], desc: "Creamy flowers on bare twigs." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 160, to: 270, g: [0.8, 1], desc: "New leaves." },
    { id: 'fruiting', label: "FRUITING", from: 270, to: 30, g: [1, 1], desc: "Small black fruits." },
  ],
  beds: [{ plantedDay: -1500 }],
});
