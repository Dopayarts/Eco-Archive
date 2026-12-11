EA.addSpecies('tsauri-grass', {
  name: "TSAURI GRASS", short: "TSAURI", latin: "Cymbopogon giganteus", family: "Poaceae (grass family)",
  origin: "Tropical Africa from west to south; recorded in Nigeria and Benin",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A tall perennial grass growing in loose clumps, with erect stems 1-3 m and sometimes prop roots. Its aromatic, dark green leaf blades are 15-60 cm long and up to 3 cm wide. A narrow flowering head 20-70 cm is made of short paired sprays of small awned spikelets.",
  facts: ["TALL GRASS", "LOOSE CLUMPS", "AROMATIC LEAVES", "LONG HEADS", "AWNED SPIKELETS"],
  uses: [
    ["MEDICINE", "In Cameroon its leaves and flowers are boiled for cough and high blood pressure."],
    ["REPELLENT", "Its essential oil killed malaria mosquitoes in a study in Benin."],
  ],
  treats: ['COUGH & COLDS', 'HIGH BLOOD PRESSURE'],
  preparation: [
    { for: ['COUGH & COLDS', 'HIGH BLOOD PRESSURE'], part: 'LEAF / FLOWER', method: 'DECOCTION', note: 'In Cameroon its leaves and flowers are boiled for cough and high blood pressure.' },
  ],
  properties: ['COUGH-EASING', 'BLOOD-PRESSURE LOWERING'],
  history: "A Nigerian sample of its oil was about a quarter neral.",
  leaf: { shape: 'blade', len: 1.4, wid: 0.15, note: 'AROMATIC' },
  form: { type: 'grass', height: 1.2, branches: 9, nodes: 3, leafSize: 1.2, droop: 0.35, flower: { type: 'plume', size: 0.8, color: 2 }, fruit: { type: 'berry', size: 0.2, color: 2 } },
  seasons: [
    { id: 'regrowth', label: "RAINY GROWTH", from: 150, to: 240, g: [0.6, 1], desc: "New blades." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Tall flowering heads." },
    { id: 'fruiting', label: "SEEDING", from: 300, to: 360, g: [1, 1], desc: "Awned spikelets." },
    { id: 'rest', label: "DRY REST", from: 0, to: 150, g: [1, 0.6], desc: "Clumps dry back." },
  ],
  beds: [{ plantedDay: -800 }],
});
