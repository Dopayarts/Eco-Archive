EA.addSpecies('wild-mangosteen', {
  name: "WILD PLUM", latin: "Garcinia livingstonei", family: "Clusiaceae (mangosteen family)",
  origin: "Tropical and southern Africa, including Nigeria",
  added: '2026-12-10',
  kind: 'perennial',
  summary: "A shrub or small evergreen tree, usually up to 10 m. Stiff, leathery, glossy leaves 6-11 cm, egg- or lance-shaped, grow mostly in whorls of three. Small scented white to yellowish-green flowers cluster on older branches, giving round orange-yellow to reddish berries 2.5-3.5 cm with 1-2 seeds.",
  facts: ["EVERGREEN TREE", "LEAVES IN THREES", "SCENTED FLOWERS", "ORANGE BERRIES", "YELLOW SAP"],
  uses: [
    ["FOOD", "Its acid-sweet fruit is eaten raw or with porridge, and fermented into a drink."],
    ["WOOD", "It gives fuel, timber and fodder."],
    ["MEDICINE", "A root infusion is used for pain in pregnancy."],
    ["CAUTION", "Its sticky yellow sap is used as arrow poison."],
  ],
  treats: ['PAIN', 'WOMEN\'S HEALTH'],
  preparation: [
    { for: ['PAIN', 'WOMEN\'S HEALTH'], part: 'ROOT', method: 'INFUSION', note: 'A root infusion is used for pain in pregnancy.' },
  ],
  properties: ['PAIN-RELIEVING'],
  history: "Also called wild mangosteen. In South Africa it is umPhimbi in isiZulu.",
  leaf: { shape: 'oval', len: 0.9, wid: 0.45, note: 'LEATHERY, IN THREES' },
  form: { type: 'tree', height: 0.9, trunk: 0.4, branches: 8, nodes: 5, spread: 0.4, stemW: 0.07, leafSize: 0.8, arrange: 'whorl', droop: 0.2, flower: { type: 'cluster', size: 0.3, color: 'white' }, fruit: { type: 'berry', size: 0.5, color: 'yellow' } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 210, to: 270, g: [1, 1], desc: "Scented flowers." },
    { id: 'fruiting', label: "FRUITING", from: 270, to: 330, g: [1, 1], desc: "Orange berries." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 330, to: 210, g: [1, 1], desc: "Glossy crown." },
  ],
  beds: [{ plantedDay: -3000 }],
});
