EA.addSpecies('combretum-glutinosum', {
  name: "KANTAKARA", latin: "Combretum glutinosum", family: "Combretaceae (combretum family)",
  origin: "The Sahel and savanna of West Africa, including Nigeria",
  local: "KANTAKARA (HAUSA)",
  added: '2026-12-07',
  kind: 'perennial',
  summary: "A deciduous bushy shrub or tree up to 12 m with an open crown and drooping low branches. Thick, leathery green leaves are gummy and sticky when young. It flowers in the dry season after bush fires, giving sticky four-winged fruits 2.5-4 cm long that turn from reddish to yellowish.",
  facts: ["BUSHY TREE", "STICKY YOUNG LEAVES", "DRY-SEASON FLOWERS", "FOUR-WINGED FRUIT", "DYE PLANT"],
  uses: [
    ["WOOD", "Its hard, durable wood is used as timber and firewood."],
    ["DYE", "It gives dye for bogolan mud cloth and leather."],
    ["MEDICINE", "Bark, leaves and roots are used, including a tea for stomach problems and a decoction for malaria."],
    ["FODDER", "Its leaves feed livestock; young leaves are sometimes eaten."],
  ],
  treats: ['MALARIA', 'STOMACH UPSET'],
  preparation: [
    { for: ['MALARIA', 'STOMACH UPSET'], part: 'LEAF / BARK / ROOT', method: 'DECOCTION', note: 'Bark, leaves and roots are used, including a tea for stomach problems and a decoction for malaria.' },
  ],
  properties: ['ANTIMALARIAL', 'DIGESTIVE'],
  history: "Its name glutinosum means sticky, after its gummy young leaves. In Burkina Faso and Mali it flowers from December to March.",
  leaf: { shape: 'oval', len: 0.9, wid: 0.5, note: 'LEATHERY, STICKY' },
  form: { type: 'tree', height: 0.9, trunk: 0.35, branches: 8, nodes: 5, spread: 0.5, stemW: 0.07, leafSize: 0.9, droop: 0.5, flower: { type: 'cluster', size: 0.4, color: 2 }, fruit: { type: 'pod', size: 0.5, color: 1 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 30, to: 150, g: [0.7, 1], desc: "Flowers after the fires." },
    { id: 'fruiting', label: "FRUITING", from: 90, to: 300, g: [1, 1], desc: "Winged fruits." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 30, g: [1, 1], desc: "Sticky new leaves." },
  ],
  beds: [{ plantedDay: -2500 }],
});
