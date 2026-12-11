EA.addSpecies('wild-asparagus', {
  name: "ASPARAGUS", latin: "Asparagus africanus", family: "Asparagaceae (asparagus family)",
  origin: "Widely distributed in tropical and southern Africa; native in Nigeria",
  added: '2026-12-11',
  kind: 'perennial',
  summary: "A spiny scrambling shrub up to 1 m, or a climber with stems to about 3 m, growing from a rhizome. Its true leaves are tiny scales; instead it has clusters of up to 12 sharp, needle-like green branchlets 6-15 mm, and reddish-brown spines. Small, sweetly scented white flowers cluster along the stems, followed by round one-seeded berries 5-6 mm that turn from green to orange-red.",
  facts: ["SPINY CLIMBER", "NEEDLE BRANCHLETS", "SCENTED FLOWERS", "RED BERRIES", "EDIBLE SHOOTS"],
  uses: [
    ["FOOD", "Its young shoots are eaten as a vegetable, and the berries mainly in times of famine."],
    ["MEDICINE", "It has many medicinal uses, including for rheumatism."],
    ["CAUTION", "Its berries contain saponins and are toxic; eating more than a few can cause stomach pain and vomiting. It is a problem weed in Queensland."],
  ],
  treats: ['RHEUMATISM & ARTHRITIS'],
  preparation: [
    { for: ['RHEUMATISM & ARTHRITIS'], part: '', method: '', note: 'It has many medicinal uses, including for rheumatism.' },
  ],
  properties: ['ANTI-INFLAMMATORY'],
  history: "In South Africa it is called haakdoring or wag-n-bietjie in Afrikaans. Fruits can be present for most of the year.",
  leaf: { shape: 'thread', len: 0.5, wid: 0.04, note: 'NEEDLE BRANCHLETS' },
  form: { type: 'vine', height: 1.0, nodes: 12, leafSize: 0.5, droop: 0.3, flower: { type: 'cluster', size: 0.3, color: 'white' }, fruit: { type: 'berry', size: 0.3, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 270, g: [0.9, 1], desc: "Stems scramble." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 60, g: [1, 1], desc: "Scented white flowers." },
    { id: 'fruiting', label: "FRUITING", from: 60, to: 150, g: [1, 1], desc: "Orange-red berries." },
  ],
  beds: [{ plantedDay: -1200 }],
});
