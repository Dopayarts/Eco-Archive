EA.addSpecies('willow-boscia', {
  name: "WILLOW BOSCIA", short: "ZURE", latin: "Boscia salicifolia", family: "Capparaceae (caper family)",
  origin: "Sahel and Sudan savanna from Mauritania east to Somalia; eaten in Kano State",
  local: "ZURE (HAUSA)",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A shrub or small tree up to 12 m, usually deciduous, with a rounded crown of drooping branches and rough grey bark that cracks into scales. Narrow, willow-like leaves are 4.5-17.5 cm. Greenish-yellow flowers without petals grow in short sprays, followed by round orange-yellow berries 1-2 cm with 1-3 seeds.",
  facts: ["SAVANNA TREE", "WILLOW LEAVES", "DROOPING TWIGS", "GREEN FLOWERS", "ORANGE BERRIES"],
  uses: [
    ["FOOD", "In Kano State the berries and leaves are eaten; bark and leaves go into soup."],
    ["MEDICINE", "Root decoctions treat diarrhoea, and the leaves are put on wounds."],
    ["CAUTION", "Its roasted roots have been called toxic, and in Niger the roots go into arrow poison."],
  ],
  history: "Also called willow-leaved boscia. In West Africa it flowers in the first part of the dry season, and birds eat its fruit.",
  leaf: { shape: 'lance', len: 1.2, wid: 0.2, note: 'WILLOW-LIKE' },
  form: { type: 'tree', height: 1.1, trunk: 0.4, branches: 8, nodes: 5, spread: 0.4, stemW: 0.08, leafSize: 1.0, arrange: 'alternate', droop: 0.5, flower: { type: 'spike', size: 0.5, color: 1 }, fruit: { type: 'berry', size: 0.6, color: 'yellow' } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 0, to: 60, g: [1, 1], desc: "Greenish flowers." },
    { id: 'fruiting', label: "FRUITING", from: 60, to: 150, g: [1, 0.8], desc: "Orange berries." },
    { id: 'dormant', label: "LEAF FALL", from: 150, to: 180, g: [0.8, 0.7], desc: "Some leaves drop." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 360, g: [0.7, 1], desc: "Drooping leafy crown." },
  ],
  beds: [{ plantedDay: -3000 }],
});
