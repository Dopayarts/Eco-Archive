EA.addSpecies('wild-medlar', {
  name: "WILD MEDLAR", short: "MEDLAR", latin: "Vangueria madagascariensis", family: "Rubiaceae (coffee family)",
  origin: "Tropical and southern Africa and Madagascar; native in Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A much-branched shrub or small tree 2-15 m with smooth grey bark. Opposite oval leaves are 7-20 cm. Sweet-scented greenish-yellow or cream flowers grow in dense clusters, followed by round, shiny fruits 3-4.5 cm that turn from green to yellowish-brown and hold 4-5 woody seeds.",
  facts: ["SMALL TREE", "GREY BARK", "SCENTED FLOWERS", "SHINY FRUIT", "CHOCOLATE TASTE"],
  uses: [
    ["FOOD", "The ripe pulp has a pleasant chocolate-like flavour and is used to flavour beer."],
    ["MEDICINE", "Roots and bark are used in traditional medicine; in Tanzania a root extract treats worms."],
    ["WOOD", "It gives timber for tool handles and carving, plus firewood and charcoal; bees visit the flowers."],
  ],
  treats: ['WORMS'],
  preparation: [
    { for: ['WORMS'], part: 'ROOT', method: '', note: 'in Tanzania a root extract treats worms.' },
  ],
  properties: ['ANTHELMINTIC (EXPELS WORMS)'],
  history: "Also called common wild medlar and Spanish-tamarind. Its fruit takes 6-8 months to ripen.",
  leaf: { shape: 'oval', len: 1.1, wid: 0.6, note: 'OPPOSITE' },
  form: { type: 'tree', height: 1.0, trunk: 0.35, branches: 9, nodes: 5, spread: 0.5, stemW: 0.07, leafSize: 1.0, arrange: 'opposite', droop: 0.2, flower: { type: 'cluster', size: 0.5, color: 1 }, fruit: { type: 'big', size: 0.6, color: 'yellow' } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 120, to: 180, g: [0.9, 1], desc: "New leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 180, to: 300, g: [1, 1], desc: "Scented flowers in the rains." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 120, g: [1, 1], desc: "Fruit ripens in the dry season." },
  ],
  beds: [{ plantedDay: -2500 }],
});
