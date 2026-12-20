EA.addSpecies('water-hyssop', {
  name: "WATER HYSSOP", short: "WATERHYSOP", latin: "Bacopa monnieri", family: "Plantaginaceae (plantain family)",
  origin: "Wetlands of the tropics and subtropics; listed as native in Nigeria",
  added: '2026-12-20',
  kind: 'perennial',
  summary: "A creeping perennial herb of marshes and wet ground that can grow in slightly brackish water. Its thick, semi-succulent leaves are oblong to oval, 1-1.5 cm long, set in opposite pairs straight on the stem, and are not fragrant when crushed. Small white to light blue or purple flowers with five petals grow singly in the leaf joints.",
  facts: ["CREEPING HERB", "SUCCULENT LEAVES", "OPPOSITE PAIRS", "SMALL WHITE FLOWERS", "MARSH PLANT"],
  uses: [
    ["MEDICINE", "In Indian Ayurvedic medicine it is used in the belief it may improve memory and to treat epilepsy and mental disorders; in Cuban traditional medicine it is used for rheumatism. There is no good evidence that it improves memory."],
    ["GARDEN", "It is grown as an ornamental in ponds and bogs."],
    ["CAUTION", "Reported side effects include nausea and stomach upset, and no product made from it is approved as a medicine. It can spread and become invasive."],
  ],
  treats: ['EPILEPSY & CONVULSIONS', 'SLEEP & NERVES', 'RHEUMATISM & ARTHRITIS'],
  preparation: [
    { for: ['EPILEPSY & CONVULSIONS', 'SLEEP & NERVES'], part: '', method: '', note: 'In Indian Ayurvedic medicine it is used in the belief it may improve memory and to treat epilepsy and mental disorders' },
    { for: ['RHEUMATISM & ARTHRITIS'], part: '', method: '', note: 'in Cuban traditional medicine it is used for rheumatism.' },
  ],
  properties: [],
  history: "Also called brahmi, herb of grace and Indian pennywort. In 2019 the US Food and Drug Administration sent warning letters to sellers making unproven health claims for it.",
  leaf: { shape: 'oval', len: 0.35, wid: 0.15, note: 'SUCCULENT' },
  form: { type: 'herb', height: 0.25, branches: 7, nodes: 8, arrange: 'opposite', leafSize: 0.4, droop: 0.5, flower: { type: 'single', size: 0.3, color: 'white' }, fruit: { type: 'berry', size: 0.1, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.9, 1], desc: "Stems creep and root." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 330, g: [1, 1], desc: "Small white flowers." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -400 }],
});
