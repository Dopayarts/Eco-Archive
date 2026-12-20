EA.addSpecies('giant-duckweed', {
  name: "GIANT DUCKWEED", short: "GIANTDUCK", latin: "Spirodela polyrhiza", family: "Araceae (arum family)",
  origin: "Freshwater nearly worldwide in tropical and temperate climates; fed to goats in Nigerian trials",
  added: '2026-12-20',
  kind: 'perennial',
  summary: "A floating freshwater plant. Each plant is a smooth, round, flat disc 0.5-1 cm wide, green on top and sometimes red, and dark red underneath, with several tiny roots hanging below. It rarely flowers; new daughter fronds bud from pouches on the side of the old frond, and in cool weather it sinks to the bottom as a starchy resting bud.",
  facts: ["FLOATING DISC", "RED UNDERSIDE", "MANY TINY ROOTS", "RARELY FLOWERS", "RESTING BUDS"],
  uses: [
    ["FODDER", "In small-scale farming it is fed to fish and poultry. In Nigeria West African Dwarf goats ate it fresh or dried, and replacing 30% of the fishmeal in tilapia feed with it was cost-effective."],
    ["WATER", "It can clean water, taking up nitrate, phosphate and metals such as arsenic and mercury in lab tests."],
    ["CAUTION", "It is not eaten by people. It can carry heavy metals and germs from dirty water, and its oxalate crystals limit how much livestock can eat."],
  ],
  history: "Also called greater duckweed or duckmeat. Its resting buds hold more than half their weight as starch, so it is being studied for making bioethanol.",
  leaf: { shape: 'round', len: 0.6, wid: 0.55, note: 'RED UNDERSIDE' },
  form: { type: 'rosette', height: 0.3, count: 12, leafSize: 1.2, pitch: [0.3, 0.7], droop: 0.05, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "SPREADING", from: 150, to: 330, g: [1, 1], desc: "Daughter fronds bud off." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.8], desc: "Mats shrink." },
  ],
  beds: [{ plantedDay: -200 }],
});
