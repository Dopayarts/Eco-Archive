EA.addSpecies('torpedo-grass', {
  name: "TORPEDO GRASS", short: "TORPEDO", latin: "Panicum repens", family: "Poaceae (grass family)",
  origin: "Tropical and North Africa and the Mediterranean; native in Nigeria",
  added: '2026-12-06',
  kind: 'perennial',
  summary: "A perennial grass 30-125 cm tall with tough erect or leaning stems, spreading from long, knotty rhizomes with sharp, rigid tips. Stiff, narrow leaf blades up to 25 cm are often waxy or whitish. A loose, open flowering head 7-22 cm carries small spikelets 2-3 mm, giving tiny smooth whitish seeds.",
  facts: ["CREEPING GRASS", "SHARP RHIZOMES", "STIFF LEAVES", "OPEN PANICLE", "SOIL BINDER"],
  uses: [
    ["FODDER", "It is planted as forage in many countries."],
    ["FARM", "It binds soil against erosion and has been used to reclaim salty land."],
    ["MEDICINE", "In Indonesia its rhizomes are used for irregular periods."],
    ["CAUTION", "It is an invasive weed that crowds out native plants and becomes too tough for livestock."],
  ],
  treats: ['WOMEN\'S HEALTH'],
  preparation: [
    { for: ['WOMEN\'S HEALTH'], part: 'TUBER', method: '', note: 'In Indonesia its rhizomes are used for irregular periods.' },
  ],
  properties: [],
  history: "Its pointed rhizomes give it the name torpedo grass. In Sierra Leone it sets seed in June.",
  leaf: { shape: 'blade', len: 1.1, wid: 0.12, note: 'STIFF' },
  form: { type: 'grass', height: 0.8, branches: 8, nodes: 3, leafSize: 0.9, droop: 0.2, flower: { type: 'plume', size: 0.6, color: 'white' }, fruit: { type: 'berry', size: 0.15, color: 2 } },
  seasons: [
    { id: 'regrowth', label: "RAINY GROWTH", from: 150, to: 240, g: [0.6, 1], desc: "Rhizomes send up shoots." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Open flower heads." },
    { id: 'fruiting', label: "SEEDING", from: 300, to: 360, g: [1, 1], desc: "Tiny seeds." },
    { id: 'rest', label: "DRY REST", from: 0, to: 150, g: [1, 0.7], desc: "Rhizomes rest." },
  ],
  beds: [{ plantedDay: -800 }],
});
