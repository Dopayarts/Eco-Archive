EA.addSpecies('connarus', {
  name: "CONNARUS", latin: "Connarus africanus", family: "Connaraceae (connarus family)",
  origin: "Forest zone of West Africa from southern Senegal east to Central Africa, including Nigeria",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A liana or scrambling shrub with branches dotted with breathing pores. Alternate leaves carry 3 hairless, papery leaflets 6.5-25 cm on stalks up to 14 cm. Brown-haired sprays up to 35 cm hold up to 50 small flowers. The fruit is a red pod up to 6 cm holding one shining black seed with a yellowish fleshy base.",
  facts: ["FOREST LIANA", "3 LEAFLETS", "BROWN SPRAYS", "RED POD", "BLACK SEED"],
  uses: [
    ["MEDICINE", "In West Africa the bark treats ulcers and wounds, and the root bark and seeds are used against tapeworm."],
    ["FISHING", "Its seeds are sometimes used to bait hooks."],
    ["HEDGE", "It is occasionally planted as a hedge."],
  ],
  treats: ['ULCERS', 'WORMS', 'WOUNDS'],
  preparation: [
    { for: ['ULCERS', 'WOUNDS'], part: 'BARK', method: '', note: 'In West Africa the bark treats ulcers and wounds, and the root bark and seeds are used against tapeworm.' },
    { for: ['WORMS'], part: 'BARK / ROOT / SEED', method: '', note: 'In West Africa the bark treats ulcers and wounds, and the root bark and seeds are used against tapeworm.' },
  ],
  properties: ['ULCER-HEALING', 'ANTHELMINTIC (EXPELS WORMS)', 'WOUND-HEALING'],
  history: "Its flowers come in two forms with different style lengths. Seeds sprout with the seed leaves kept underground.",
  leaf: { shape: 'oval', len: 1.2, wid: 0.5, compound: 'trifoliate', note: 'PAPERY' },
  form: { type: 'vine', height: 1.3, nodes: 11, leafSize: 1.2, droop: 0.3, flower: { type: 'plume', size: 0.7, color: 2 }, fruit: { type: 'pod', size: 0.6, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.8, 1], desc: "Shoots scramble." },
    { id: 'bloom', label: "IN FLOWER", from: 300, to: 360, g: [1, 1], desc: "Brown-haired sprays." },
    { id: 'fruiting', label: "FRUITING", from: 0, to: 90, g: [1, 1], desc: "Red pods, black seeds." },
    { id: 'rest', label: "DRY REST", from: 90, to: 180, g: [1, 0.9], desc: "Dry season." },
  ],
  beds: [{ plantedDay: -1200 }],
});
