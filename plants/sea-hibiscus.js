EA.addSpecies('sea-hibiscus', {
  name: "SEA HIBISCUS", short: "SEAHIBISCS", latin: "Hibiscus tiliaceus", family: "Malvaceae (mallow family)",
  origin: "Coastal areas throughout tropical Africa and the tropics",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "An evergreen coastal shrub or small tree up to 15 m with brown-grey branches and a wide, shallow root system. Big heart-shaped leaves 3-22 cm sit on long stalks. Flowers open bright yellow with a deep red centre and turn orange then red before falling, followed by hairy oval capsules up to 3 cm.",
  facts: ["COASTAL TREE", "HEART LEAVES", "YELLOW FLOWERS", "COLOUR-CHANGING", "SHALLOW ROOTS"],
  uses: [
    ["CRAFT", "Its bark fibre makes ropes, fishing lines and nets; in DR Congo fine stems are woven into mats."],
    ["WOOD", "The light wood serves for tool handles, boat frames and floats."],
    ["MEDICINE", "In Tanzania a root decoction is taken for high blood pressure."],
    ["CAUTION", "Its seed oil contains acids known to cause physiological disorders in animals."],
  ],
  treats: ['HIGH BLOOD PRESSURE'],
  preparation: [
    { for: ['HIGH BLOOD PRESSURE'], part: 'ROOT', method: 'DECOCTION', note: 'In Tanzania a root decoction is taken for high blood pressure.' },
  ],
  properties: ['BLOOD-PRESSURE LOWERING'],
  history: "Also called beach hibiscus and coastal cottonwood. It is planted as living fences and windbreaks on seashores.",
  leaf: { shape: 'heart', len: 1.2, wid: 1.1 },
  form: { type: 'tree', height: 0.9, trunk: 0.35, branches: 8, nodes: 5, spread: 0.6, stemW: 0.08, leafSize: 1.2, arrange: 'alternate', droop: 0.3, flower: { type: 'single', size: 0.9, color: 'yellow' }, fruit: { type: 'pod', size: 0.5, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [1, 1], desc: "Big heart leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 330, g: [1, 1], desc: "Yellow flowers turn red." },
    { id: 'fruiting', label: "FRUITING", from: 330, to: 60, g: [1, 1], desc: "Hairy capsules." },
    { id: 'rest', label: "DRY REST", from: 60, to: 150, g: [1, 1], desc: "Evergreen." },
  ],
  beds: [{ plantedDay: -2000 }],
});
