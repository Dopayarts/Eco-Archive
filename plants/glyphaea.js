EA.addSpecies('glyphaea', {
  name: "GLYPHAEA", latin: "Glyphaea brevis", family: "Malvaceae (mallow family)",
  origin: "Tropical Africa; native in Nigeria, gathered at Nsukka",
  local: "ATORI (YORUBA)",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A shrub or tree of tropical African forest regrowth, marshy places and rocky savanna, with branchlets carrying scattered star-shaped hairs. Its leaves are oval to oblong, and its flowers are lemon-yellow.",
  facts: ["SHRUB OR TREE", "STAR HAIRS", "OBLONG LEAVES", "LEMON FLOWERS", "REGROWTH PLANT"],
  uses: [
    ["MEDICINE", "In West Africa it has long been used for ulcers, swelling, indigestion and worms; a root decoction is taken for chest pain."],
    ["FODDER", "Its leaves were tested as a less common animal feed at Ibadan."],
  ],
  treats: ['STOMACH UPSET', 'ULCERS', 'WORMS', 'INFLAMMATION & SWELLING'],
  preparation: [
    { for: ['STOMACH UPSET', 'ULCERS', 'WORMS', 'INFLAMMATION & SWELLING'], part: '', method: '', note: 'In West Africa it has long been used for ulcers, swelling, indigestion and worms' },
  ],
  properties: ['DIGESTIVE', 'ULCER-HEALING', 'ANTHELMINTIC (EXPELS WORMS)', 'ANTI-INFLAMMATORY'],
  history: "Igbo call it aloanyansi and Hausa call it dorina. It is also known as masquerade stick.",
  leaf: { shape: 'oval', len: 1, wid: 0.5, note: 'OVATE-OBLONG' },
  form: { type: 'shrub', height: 1.0, branches: 7, nodes: 5, trunk: 0.3, spread: 0.45, arrange: 'alternate', leafSize: 0.8, flower: { type: 'single', size: 0.6, color: 'yellow' }, fruit: { type: 'berry', size: 0.5, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.8, 1], desc: "New leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Lemon-yellow flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 360, g: [1, 1], desc: "Small fruits." },
    { id: 'rest', label: "DRY REST", from: 0, to: 150, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -1500 }],
});
