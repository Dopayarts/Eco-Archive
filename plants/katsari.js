EA.addSpecies('katsari', {
  name: "KATSARI", latin: "Albizia chevalieri", family: "Fabaceae (pea family)",
  origin: "Dry savanna from Senegal and Niger to Nigeria; collected near Zaria",
  local: "KATSARI (HAUSA)",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A shrub or tree 5-12 m, often branching low, with an open rounded crown and thick, corky, pale grey bark that is deeply cracked. Feathery twice-pinnate leaves have 10-15 pairs of side stalks, each with many tiny leaflets under 1 cm. Flowers form round balls with purple to reddish petals and white stamens, followed by flat oblong pods that dry pale brown with 7-10 seeds.",
  facts: ["SAVANNA TREE", "CORKY BARK", "FEATHERY LEAVES", "BALL FLOWERS", "FLAT PODS"],
  uses: [
    ["MEDICINE", "In Sokoto and Niger the leaf extract is used for diabetes; in Northern Nigeria a leaf decoction treats dysentery."],
    ["MEDICINE", "In Borno it is used as a purgative and for diarrhoea, worms and coughs."],
    ["CRAFT", "The bark is used to tan hides."],
  ],
  history: "Known in Zarma as nkolo.",
  leaf: { shape: 'lance', len: 1, wid: 0.3, compound: 'bipinnate', note: 'TINY LEAFLETS' },
  form: { type: 'tree', height: 1.1, trunk: 0.35, branches: 9, nodes: 5, spread: 0.45, stemW: 0.08, leafSize: 1.0, arrange: 'alternate', droop: 0.1, flower: { type: 'head', size: 0.6, color: 3 }, fruit: { type: 'pod', size: 0.9, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.8, 1], desc: "Feathery crown." },
    { id: 'bloom', label: "IN FLOWER", from: 300, to: 330, g: [1, 1], desc: "Purple-red ball flowers." },
    { id: 'fruiting', label: "PODDING", from: 330, to: 60, g: [1, 1], desc: "Flat pods." },
    { id: 'rest', label: "DRY REST", from: 60, to: 180, g: [1, 0.8], desc: "Dry season." },
  ],
  beds: [{ plantedDay: -2500 }],
});
