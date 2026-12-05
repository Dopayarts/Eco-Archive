EA.addSpecies('amorphophallus', {
  name: "AMORPHOPHALLUS", short: "AMORPHO", latin: "Amorphophallus abyssinicus", family: "Araceae (arum family)",
  origin: "Tropical Africa from Benin and Nigeria to Ethiopia, Tanzania and Zambia",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "A tuberous plant that grows from a flattened round tuber up to 20 cm across, sending out long offsets. A single leaf rises on a spotted stalk up to 1 m and spreads up to 80 cm, split into narrow leaflets. Just before the leaf, a dark purple spathe up to 40 cm opens on a tall stalk around a spadix that smells of cow dung.",
  facts: ["BIG TUBER", "ONE GIANT LEAF", "SPOTTED STALK", "PURPLE SPATHE", "DUNG SMELL"],
  uses: [
    ["FOOD", "In Ethiopia, Uganda and Zambia the tuber is eaten after long cooking."],
    ["CAUTION", "The tuber is only eaten after prolonged boiling."],
  ],
  history: "In Ethiopia it is called bagana (Sidamo). The flower appears before the leaf.",
  leaf: { shape: 'lance', len: 1, wid: 0.25, compound: 'palmate', note: 'SPLIT LEAF' },
  form: { type: 'herb', height: 0.9, branches: 1, nodes: 2, arrange: 'spiral', leafSize: 1.3, droop: 0.2, flower: { type: 'single', size: 1.0, color: 3 }, fruit: { type: 'berry', size: 0.3, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 150, to: 180, g: [0.3, 0.6], desc: "Purple spathe before the leaf." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.6, 1], desc: "One giant leaf." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 330, g: [1, 0.9], desc: "Berries form." },
    { id: 'dormant', label: "DORMANT TUBER", from: 330, to: 150, g: [0.9, 0.1], desc: "Tuber rests underground." },
  ],
  beds: [{ plantedDay: -800 }],
});
