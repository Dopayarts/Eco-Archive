EA.addSpecies('hippocratea', {
  name: "HIPPOCRATEA", short: "HIPPOCRAT", latin: "Hippocratea myriantha", family: "Celastraceae (staff-tree family)",
  origin: "Guinea to Ghana and Nigeria to the Central African Republic, DR Congo and Angola",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A tall liana up to 45 m whose old stems grow 4 ridges and reach 10 cm across. Opposite, glossy oval leaves are 4-15 cm. Dense, soft-haired sprays carry tiny yellowish or white flowers, and each fruit splits into up to 3 flat parts 5-10 cm holding winged seeds.",
  facts: ["GIANT LIANA", "RIDGED STEMS", "GLOSSY LEAVES", "TINY FLOWERS", "WINGED SEEDS"],
  uses: [
    ["CRAFT", "In DR Congo the stems tie loads and lash oil presses."],
    ["MEDICINE", "In Congo the leaves are used for high blood pressure and the bark for dysentery."],
  ],
  treats: ['DYSENTERY', 'HIGH BLOOD PRESSURE'],
  preparation: [
    { for: ['DYSENTERY', 'HIGH BLOOD PRESSURE'], part: 'LEAF / BARK', method: '', note: 'In Congo the leaves are used for high blood pressure and the bark for dysentery.' },
  ],
  properties: ['ANTI-DIARRHOEAL', 'BLOOD-PRESSURE LOWERING'],
  history: "Its wood is very hard. In West Africa it flowers from December to June.",
  leaf: { shape: 'oval', len: 1, wid: 0.55, note: 'GLOSSY, OPPOSITE' },
  form: { type: 'vine', height: 1.4, nodes: 12, leafSize: 1.0, droop: 0.3, arrange: 'opposite', flower: { type: 'cluster', size: 0.5, color: 'yellow' }, fruit: { type: 'pod', size: 0.8, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 30, to: 240, g: [1, 1], desc: "Tiny yellowish flowers." },
    { id: 'fruiting', label: "FRUITING", from: 240, to: 330, g: [1, 1], desc: "Flat winged fruits." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 330, to: 30, g: [1, 1], desc: "Glossy leaves." },
  ],
  beds: [{ plantedDay: -1500 }],
});
