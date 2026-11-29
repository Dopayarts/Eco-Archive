EA.addSpecies('curculigo', {
  name: "CURCULIGO", latin: "Curculigo pilosa", family: "Hypoxidaceae (star-grass family)",
  origin: "Tropical Africa from Senegal to Sudan and Ethiopia, including Nigeria",
  local: "EPAKUN (YORUBA)",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "An erect perennial herb growing from a short, stout rhizome, with a cluster of grass-like leaves 6-45 cm tall. After the flowers are fertilised, the stalk pulls the seed capsule down to the ground at the base of the plant.",
  facts: ["PERENNIAL HERB", "STOUT RHIZOME", "GRASSY LEAVES", "TO 45 CM", "CAPSULE AT GROUND"],
  uses: [
    ["MEDICINE", "In northern Nigeria it is used as a purgative; Nigerian records also list it for coughs and gonorrhoea."],
    ["FOOD", "In West Africa the rhizome is used to make infant food and sorghum beer, and the seed capsule is eaten."],
    ["MEDICINE", "In Congo it is a hernia remedy."],
  ],
  history: "Rhizomes are sold in Lagos markets. The rootstock is held to be non-poisonous.",
  leaf: { shape: 'blade', len: 1.2, wid: 0.15, note: 'GRASS-LIKE' },
  form: { type: 'rosette', height: 0.4, count: 12, leafSize: 1.2, pitch: [0.3, 1.3], droop: 0.2, flower: { type: 'none' } },
  seasons: [
    { id: 'regrowth', label: "REGROWTH", from: 180, to: 210, g: [0.4, 0.7], desc: "Leaves rise from the rhizome." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 210, to: 280, g: [0.7, 1], desc: "Grassy tuft." },
    { id: 'fruiting', label: "FRUITING", from: 280, to: 330, g: [1, 1], desc: "Capsules pulled to the ground." },
    { id: 'dormant', label: "DRY REST", from: 330, to: 180, g: [1, 0.4], desc: "Rhizome rests." },
  ],
  beds: [{ plantedDay: -350 }],
});
