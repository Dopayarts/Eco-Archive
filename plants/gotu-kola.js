EA.addSpecies('gotu-kola', {
  name: "GOTU KOLA", latin: "Centella asiatica", family: "Apiaceae (carrot family)",
  origin: "Tropical Old World to Australia; native in Nigeria",
  added: '2026-12-06',
  kind: 'perennial',
  summary: "A small creeping perennial herb with stolons up to 2.5 m that root at the nodes. Round to kidney-shaped leaves 1-7 cm with scalloped edges grow in rosettes on long stalks. Tiny greenish, pinkish or crimson flowers sit in small clusters near the ground, followed by flat ribbed fruits about 3 mm.",
  facts: ["CREEPING HERB", "ROUND LEAVES", "ROOTS AT NODES", "TINY RED FLOWERS", "RIBBED FRUITS"],
  uses: [
    ["FOOD", "Its leaves are a popular vegetable in Sri Lanka and Southeast Asia, and a drink in Thailand and Vietnam."],
    ["MEDICINE", "It is widely used for skin problems and minor wounds; in India it is a tonic."],
    ["CAUTION", "Large or long-term doses can be toxic, and supplements have been linked to skin rashes and liver problems."],
  ],
  treats: ['WOUNDS', 'SKIN PROBLEMS'],
  preparation: [
    { for: ['WOUNDS', 'SKIN PROBLEMS'], part: '', method: '', note: 'It is widely used for skin problems and minor wounds' },
  ],
  properties: ['WOUND-HEALING', 'SKIN-HEALING', 'TONIC'],
  history: "Also called Asiatic or Indian pennywort. It grows and flowers all year, and Madagascar exports it for medicine.",
  leaf: { shape: 'round', len: 0.7, wid: 0.75, note: 'SCALLOPED' },
  form: { type: 'rosette', height: 0.25, count: 9, leafSize: 0.8, pitch: [0.4, 1.0], droop: 0.1, flower: { type: 'umbel', size: 0.3, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 300, g: [1, 1], desc: "Runners spread." },
    { id: 'bloom', label: "IN FLOWER", from: 300, to: 60, g: [1, 1], desc: "Tiny flowers all year." },
    { id: 'rest', label: "DRY REST", from: 60, to: 150, g: [1, 0.8], desc: "Leaves smaller." },
  ],
  beds: [{ plantedDay: -500 }],
});
