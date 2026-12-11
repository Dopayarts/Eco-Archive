EA.addSpecies('alafia', {
  name: "ALAFIA", latin: "Alafia barteri", family: "Apocynaceae (dogbane family)",
  origin: "Forests of West and Central Africa from Guinea-Bissau to Cameroon and Congo; used in Nigeria",
  added: '2026-12-03',
  kind: 'perennial',
  summary: "A forest liana up to 35 m with pale grey-brown bark and clear sap or white latex. Opposite, leathery oval leaves are 4-16.5 cm. Loose clusters of fragrant white flowers with greenish tubes give paired slim pods 15-50 cm long, full of seeds with tufts of silky hair.",
  facts: ["FOREST LIANA", "LEATHERY LEAVES", "FRAGRANT FLOWERS", "LONG PODS", "SILKY SEEDS"],
  uses: [
    ["MEDICINE", "In Nigeria a decoction is taken for rheumatic pains; in Cote d'Ivoire a leaf infusion treats malaria."],
    ["CRAFT", "The roots are used as chew sticks and the stem fibre binds roofs."],
  ],
  treats: ['RHEUMATISM & ARTHRITIS', 'MALARIA'],
  preparation: [
    { for: ['RHEUMATISM & ARTHRITIS'], part: '', method: 'DECOCTION', note: 'In Nigeria a decoction is taken for rheumatic pains' },
    { for: ['MALARIA'], part: 'LEAF', method: 'INFUSION', note: 'in Cote d\'Ivoire a leaf infusion treats malaria.' },
  ],
  properties: ['ANTI-INFLAMMATORY', 'ANTIMALARIAL'],
  history: "Its leaf extracts showed antifungal activity in lab tests.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, note: 'LEATHERY, OPPOSITE' },
  form: { type: 'vine', height: 1.3, nodes: 11, leafSize: 1.0, droop: 0.3, arrange: 'opposite', flower: { type: 'cluster', size: 0.7, color: 'white' }, fruit: { type: 'pod', size: 1.0, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.8, 1], desc: "Stems climb." },
    { id: 'bloom', label: "IN FLOWER", from: 300, to: 360, g: [1, 1], desc: "Fragrant white flowers." },
    { id: 'fruiting', label: "FRUITING", from: 0, to: 120, g: [1, 1], desc: "Long paired pods." },
    { id: 'rest', label: "DRY REST", from: 120, to: 180, g: [1, 0.9], desc: "Dry season." },
  ],
  beds: [{ plantedDay: -1200 }],
});
