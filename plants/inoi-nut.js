EA.addSpecies('inoi-nut', {
  name: "INOI NUT", latin: "Poga oleosa", family: "Anisophylleaceae (anisophyllea family)",
  origin: "Coastal rainforest from southeastern Nigeria to Cameroon, Equatorial Guinea, Gabon and Congo",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "An evergreen forest tree up to 45 m with a straight bole up to 1.5 m across, often buttressed, and grey to grey-brown bark with pink inner bark. Glossy, leathery oval leaves are 7-15 cm. Small whitish flowers grow in spikes, followed by fleshy greenish fruits 4-7 cm with a hard stone holding 2-4 oily brown seeds.",
  facts: ["RAINFOREST GIANT", "TO 45 M", "GLOSSY LEAVES", "FLESHY FRUIT", "OILY SEEDS"],
  uses: [
    ["FOOD", "The sweet fruit pulp is eaten, and the seeds are eaten fresh or roasted and pressed for cooking oil."],
    ["WOOD", "Its timber is used for furniture, plywood and canoes."],
    ["MEDICINE", "Bark powder is put on wounds and skin diseases."],
  ],
  treats: ['WOUNDS', 'SKIN PROBLEMS'],
  preparation: [
    { for: ['WOUNDS', 'SKIN PROBLEMS'], part: 'BARK', method: 'POULTICE', note: 'Bark powder is put on wounds and skin diseases.' },
  ],
  properties: ['WOUND-HEALING', 'SKIN-HEALING'],
  history: "Also called African brazil nut; the timber is traded as ovoga. Trees fruit about every second year, and farmers protect them.",
  leaf: { shape: 'oval', len: 1, wid: 0.55, note: 'GLOSSY, LEATHERY' },
  form: { type: 'tree', height: 1.6, trunk: 0.6, branches: 9, nodes: 5, spread: 0.35, stemW: 0.1, leafSize: 1.1, arrange: 'alternate', droop: 0.2, flower: { type: 'spike', size: 0.5, color: 'white' }, fruit: { type: 'big', size: 0.8, color: 1 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 0, to: 120, g: [1, 1], desc: "Evergreen crown." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [1, 1], desc: "Whitish flower spikes." },
    { id: 'fruiting', label: "FRUITING", from: 180, to: 300, g: [1, 1], desc: "Green fleshy fruits." },
    { id: 'rest', label: "REST", from: 300, to: 360, g: [1, 1], desc: "Fruits fall." },
  ],
  beds: [{ plantedDay: -4000 }],
});
