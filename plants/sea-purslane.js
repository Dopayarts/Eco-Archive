EA.addSpecies('sea-purslane', {
  name: "SEA PURSLANE", short: "SEAPURSLAN", latin: "Sesuvium portulacastrum", family: "Aizoaceae (ice plant family)",
  origin: "Along all coasts of Africa and other tropical shores",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A creeping, succulent perennial herb up to 30 cm tall with thick stems up to 1 m long that root at the nodes. Fleshy, narrow leaves 1-6.5 cm grow in pairs. Single small flowers, pink to red-purple inside and green outside, open for only a few hours a day and give capsules of smooth black seeds.",
  facts: ["BEACH SUCCULENT", "CREEPING STEMS", "FLESHY LEAVES", "PINK FLOWERS", "SALTY TASTE"],
  uses: [
    ["FOOD", "Its salty, sorrel-tasting leaves are eaten after repeated boiling."],
    ["FUEL", "In Ghana it is burnt to smoke fish."],
    ["MEDICINE", "In Senegal it is used to stop bleeding and as an antidote for venomous fish stings."],
    ["FARM", "Sheep and goats graze it, and it holds dunes against erosion."],
  ],
  treats: ['SNAKEBITE & STINGS', 'BLEEDING'],
  preparation: [
    { for: ['SNAKEBITE & STINGS', 'BLEEDING'], part: '', method: '', note: 'In Senegal it is used to stop bleeding and as an antidote for venomous fish stings.' },
  ],
  properties: ['ANTIDOTE', 'STOPS BLEEDING'],
  history: "Also called seaside purslane. It flowers and fruits all year round.",
  leaf: { shape: 'lance', len: 0.8, wid: 0.2, note: 'FLESHY' },
  form: { type: 'herb', height: 0.35, branches: 6, nodes: 7, arrange: 'opposite', leafSize: 0.6, droop: 0.6, flower: { type: 'single', size: 0.5, color: 3 }, fruit: { type: 'pod', size: 0.3, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 0, to: 180, g: [1, 1], desc: "Pink flowers all year." },
    { id: 'fruiting', label: "FRUITING", from: 180, to: 360, g: [1, 1], desc: "Capsules and flowers." },
  ],
  beds: [{ plantedDay: -600 }],
});
