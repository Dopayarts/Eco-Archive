EA.addSpecies('powder-flask', {
  name: "POWDER FLASK", short: "POWDERFLSK", latin: "Afraegle paniculata", family: "Rutaceae (citrus family)",
  origin: "West tropical Africa, from Senegal to Nigeria",
  added: '2026-12-10',
  kind: 'perennial',
  summary: "An evergreen tree up to 12 m tall and 10 m wide. It bears white flowers, followed by round or pear-shaped wrinkled fruits 6-8 cm across, filled with seeds that hold oil.",
  facts: ["EVERGREEN TREE", "CITRUS FAMILY", "WHITE FLOWERS", "ROUND FRUIT", "SEED OIL"],
  uses: [
    ["FOOD", "Its seeds give an edible oil, and the leaves are cooked as food."],
    ["WOOD", "Its wood is made into household tools."],
    ["MEDICINE", "It is used for stomach disorders, skin diseases and arthritis."],
    ["FARM", "It is used as a rootstock for the bael fruit."],
  ],
  treats: ['STOMACH UPSET', 'SKIN PROBLEMS', 'RHEUMATISM & ARTHRITIS'],
  preparation: [
    { for: ['STOMACH UPSET', 'SKIN PROBLEMS', 'RHEUMATISM & ARTHRITIS'], part: '', method: '', note: 'It is used for stomach disorders, skin diseases and arthritis.' },
  ],
  properties: ['DIGESTIVE', 'SKIN-HEALING', 'ANTI-INFLAMMATORY'],
  history: "Also called Nigerian powder-flask; in French, citron de l’éléphant. It flowers in June and July and fruits from August to December.",
  leaf: { shape: 'oval', len: 0.8, wid: 0.45 },
  form: { type: 'tree', height: 1.0, trunk: 0.4, branches: 8, nodes: 5, spread: 0.55, stemW: 0.08, leafSize: 0.8, arrange: 'alternate', droop: 0.25, flower: { type: 'cluster', size: 0.35, color: 'white' }, fruit: { type: 'big', size: 0.8, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 210, to: 270, g: [1, 1], desc: "White flowers." },
    { id: 'fruiting', label: "FRUITING", from: 270, to: 30, g: [1, 1], desc: "Round fruits swell." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 30, to: 210, g: [1, 1], desc: "Evergreen crown." },
  ],
  beds: [{ plantedDay: -3000 }],
});
