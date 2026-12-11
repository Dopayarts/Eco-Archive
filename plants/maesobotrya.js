EA.addSpecies('maesobotrya', {
  name: "BUSH CHERRY", short: "BUSHCHERRY", latin: "Maesobotrya barteri", family: "Phyllanthaceae (leaf-flower family)",
  origin: "West Africa from Sierra Leone to southern Nigeria and western Cameroon; the most widespread Maesobotrya in Nigeria",
  local: "OLOHUN (YORUBA), MIRI OGU (IGBO), ORURU (EDO)",
  added: '2026-12-07',
  kind: 'perennial',
  summary: "An understorey forest tree up to 10 m. Its succulent black-purple berries, up to 1 cm, are ovoid and pointed, grow on the trunk, and hold a jelly-like pink pulp that stains the tongue.",
  facts: ["UNDERSTOREY TREE", "FRUIT ON TRUNK", "BLACK-PURPLE BERRY", "PINK PULP", "STAINS TONGUE"],
  uses: [
    ["FOOD", "Its berries are edible."],
    ["MEDICINE", "It is used locally for diarrhoea, stomach ache, dysentery and cough."],
  ],
  treats: ['DIARRHOEA', 'DYSENTERY', 'STOMACH UPSET', 'COUGH & COLDS'],
  preparation: [
    { for: ['DIARRHOEA', 'DYSENTERY', 'STOMACH UPSET', 'COUGH & COLDS'], part: '', method: '', note: 'It is used locally for diarrhoea, stomach ache, dysentery and cough.' },
  ],
  properties: ['ANTI-DIARRHOEAL', 'DIGESTIVE', 'COUGH-EASING'],
  history: "In Liberia it is called bush cherry. It fruits from April to June.",
  leaf: { shape: 'oval', len: 0.9, wid: 0.45 },
  form: { type: 'tree', height: 0.9, trunk: 0.4, branches: 7, nodes: 5, spread: 0.4, stemW: 0.07, leafSize: 0.9, arrange: 'alternate', droop: 0.3, flower: { type: 'cluster', size: 0.3, color: 2 }, fruit: { type: 'berry', size: 0.4, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 90, to: 150, g: [1, 1], desc: "Small flowers." },
    { id: 'fruiting', label: "FRUITING", from: 150, to: 240, g: [1, 1], desc: "Berries on the trunk." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 240, to: 90, g: [1, 1], desc: "Evergreen crown." },
  ],
  beds: [{ plantedDay: -2500 }],
});
