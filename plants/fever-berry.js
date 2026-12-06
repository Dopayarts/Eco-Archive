EA.addSpecies('fever-berry', {
  name: "FEVER BERRY", short: "FEVERBERRY", latin: "Croton gratissimus", family: "Euphorbiaceae (spurge family)",
  origin: "Tropical and southern Africa, including Nigeria",
  added: '2026-12-06',
  kind: 'perennial',
  summary: "A shrub or small tree, often about 8 m, with corky, rough grey bark and slender angled twigs covered in silver and rust-coloured scales. Leaves are glossy dark green above and silvery to rusty below. Small white to yellowish flowers grow in spikes about 10 cm, giving 3-lobed capsules about 1 cm that turn yellowish-brown.",
  facts: ["SHRUB OR TREE", "CORKY BARK", "SILVER UNDERSIDES", "FLOWER SPIKES", "3-LOBED FRUIT"],
  uses: [
    ["MEDICINE", "In Nigeria stem bark and leaves are used for malaria; leaves also for dysentery and diarrhoea."],
    ["MEDICINE", "In South Africa the bark treats stomach complaints; in Kenya the leaves are used for wounds."],
    ["CAUTION", "Its toxicity is not well established, and some studies suggest it may harm the liver."],
  ],
  history: "Also called lavender croton and lavender fever berry. In Namibia its roots and leaves are used as perfume.",
  leaf: { shape: 'lance', len: 0.9, wid: 0.35, note: 'SILVER BELOW' },
  form: { type: 'tree', height: 0.9, trunk: 0.35, branches: 8, nodes: 5, spread: 0.45, stemW: 0.07, leafSize: 0.8, arrange: 'alternate', droop: 0.2, flower: { type: 'spike', size: 0.6, color: 'white' }, fruit: { type: 'pod', size: 0.4, color: 2 } },
  seasons: [
    { id: 'dormant', label: "DRY REST", from: 60, to: 120, g: [1, 0.8], desc: "Some leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [0.8, 1], desc: "Flower spikes." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [1, 1], desc: "Silvery leaves." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 60, g: [1, 1], desc: "3-lobed capsules." },
  ],
  beds: [{ plantedDay: -2000 }],
});
