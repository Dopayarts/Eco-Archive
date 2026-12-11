EA.addSpecies('running-pop', {
  name: "RUNNING POP", short: "RUNPOP", latin: "Passiflora foetida", family: "Passifloraceae (passion flower family)",
  origin: "A weed in most of Nigeria's southern Guinea and Sudan savanna",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "A creeping, hairy vine 1.5-6 m long whose older stems turn woody. Leaves are heart-shaped to three- or five-lobed and smell unpleasant when crushed. White to lilac flowers 3-6 cm wide give round fruits 2-3 cm wrapped in lacy bracts.",
  facts: ["HAIRY VINE", "LOBED LEAVES", "LACY BRACTS", "WHITE-LILAC FLOWERS", "ROUND FRUIT"],
  uses: [
    ["MEDICINE", "A leaf and fruit decoction is used for asthma, and a leaf paste for headache and skin disease."],
    ["FOOD", "The ripe fruit and young leaves are eaten."],
    ["CAUTION", "It is listed as toxic: goats in Brazil have been poisoned by high levels of cyanide in it."],
  ],
  treats: ['SKIN PROBLEMS', 'HEADACHE', 'ASTHMA'],
  preparation: [
    { for: ['SKIN PROBLEMS', 'HEADACHE'], part: 'LEAF', method: 'POULTICE', note: 'A leaf and fruit decoction is used for asthma, and a leaf paste for headache and skin disease.' },
    { for: ['ASTHMA'], part: 'LEAF / FRUIT', method: 'DECOCTION', note: 'A leaf and fruit decoction is used for asthma, and a leaf paste for headache and skin disease.' },
  ],
  properties: ['SKIN-HEALING', 'PAIN-RELIEVING', 'COUGH-EASING'],
  history: "Also called stinking passion flower and wild passion fruit. The flowers open in the morning and close before noon.",
  leaf: { shape: 'tri', len: 1, wid: 0.9, note: 'SMELLY WHEN CRUSHED' },
  form: { type: 'vine', height: 1.2, nodes: 12, leafSize: 1.1, droop: 0.3, flower: { type: 'single', size: 0.9, color: 'white' }, fruit: { type: 'berry', size: 0.8, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 240, g: [0.6, 1], desc: "Vines spread." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "White lacy flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 360, g: [1, 1], desc: "Fruits in lacy bracts." },
    { id: 'rest', label: "DRY REST", from: 0, to: 180, g: [1, 0.6], desc: "Vines thin out." },
  ],
  beds: [{ plantedDay: -200 }],
});
