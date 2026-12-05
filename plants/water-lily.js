EA.addSpecies('water-lily', {
  name: "WATER LILY", latin: "Nymphaea micrantha", family: "Nymphaeaceae (water lily family)",
  origin: "West tropical Africa to Chad, including Nigeria",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "A water lily that grows from a tuber in seasonal pools, 20-80 cm tall. Its oval to round floating leaves are 8-12 cm and carry a cluster of tiny bulbils where the stalk meets the leaf, which grow into new plantlets. Flowers up to 10 cm across have white to bluish petals and spotted sepals.",
  facts: ["WATER LILY", "FLOATING LEAVES", "LEAF PLANTLETS", "PALE BLUE FLOWERS", "TUBER"],
  uses: [
    ["FOOD", "Its seeds are eaten in Senegal."],
    ["GROWTH", "From its second year it sprouts new plantlets on its leaves."],
  ],
  history: "Also called blue Egyptian lotus. Its flowers appear from about September to October.",
  leaf: { shape: 'round', len: 1, wid: 0.9, note: 'FLOATING' },
  form: { type: 'rosette', height: 0.3, count: 7, leafSize: 1.0, pitch: [0.2, 0.6], droop: 0.1, flower: { type: 'single', size: 0.8, color: 'white' } },
  seasons: [
    { id: 'regrowth', label: "RAINY GROWTH", from: 150, to: 240, g: [0.5, 1], desc: "Leaves float up." },
    { id: 'bloom', label: "IN FLOWER", from: 300, to: 360, g: [1, 1], desc: "Pale blue flowers." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 240, to: 300, g: [1, 1], desc: "Leaf plantlets form." },
    { id: 'dormant', label: "DRY REST", from: 0, to: 150, g: [1, 0.2], desc: "Tuber rests as pools dry." },
  ],
  beds: [{ plantedDay: -500 }],
});
