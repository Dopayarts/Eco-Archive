EA.addSpecies('chlorophytum', {
  name: "CHLOROPHYTUM", short: "CHLORO", latin: "Chlorophytum macrophyllum", family: "Asparagaceae (asparagus family)",
  origin: "North Central Nigeria, recorded at Samaru, Kufena, Shikadam, Malufashi and Sabi",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "A herb whose hairless, lance-shaped leaves have wavy edges and reach 33-51 cm long and 3-6.5 cm wide. A central flower stalk 10-17 cm long holds a raceme, and the capsules are 7-10 mm.",
  facts: ["LONG LEAVES", "WAVY EDGES", "HAIRLESS", "CENTRAL RACEME", "SMALL CAPSULES"],
  uses: [
    ["STUDY", "Nigerian botanists compare it with two related Chlorophytum species that grow in the same area."],
  ],
  history: "Chlorophytum species are perennial herbs. This one shares North Central Nigeria with C. sabiense and C. stenopetalum.",
  leaf: { shape: 'lance', len: 1.4, wid: 0.25, note: 'WAVY EDGE' },
  form: { type: 'rosette', height: 0.6, count: 9, leafSize: 1.5, pitch: [0.9, 1.4], droop: 0.25, flower: { type: 'spike', size: 0.9, color: 'white' } },
  seasons: [
    { id: 'regrowth', label: "REGROWTH", from: 180, to: 210, g: [0.4, 0.7], desc: "New leaves with the rains." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 210, to: 270, g: [0.7, 1], desc: "Long wavy leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 300, g: [1, 1], desc: "Central raceme." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 330, g: [1, 1], desc: "Small capsules." },
    { id: 'dormant', label: "DRY REST", from: 330, to: 180, g: [1, 0.4], desc: "Leaves die back." },
  ],
  beds: [{ plantedDay: -300 }],
});
