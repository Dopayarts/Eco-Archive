EA.addSpecies('cadaba', {
  name: "CADABA", latin: "Cadaba farinosa", family: "Capparaceae (caper family)",
  origin: "Dry Africa, including northern Nigeria",
  local: "BAGAYI (HAUSA), BAGGAHI (FULA)",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "An evergreen shrub or small tree 2-8 m with smooth reddish-brown bark and deep roots. Small greyish leaves are 0.5-5 cm. Flowers have four creamy yellow to pale pink petals about 1.2 cm, and cylindrical pods 2-5 cm open to show orange-red pulp with small dark brown seeds.",
  facts: ["EVERGREEN SHRUB", "GREY LEAVES", "CREAMY FLOWERS", "ORANGE-RED PULP", "DEEP ROOTS"],
  uses: [
    ["FOOD", "In northern Nigeria pounded leaves are mixed with cereals and dried into a chocolate-brown cake."],
    ["FODDER", "Livestock browse it, but not horses or donkeys."],
    ["MEDICINE", "Crushed leaves with millet flour are used for coughs."],
    ["SOIL", "It helps hold sand dunes."],
  ],
  treats: ['COUGH & COLDS'],
  preparation: [
    { for: ['COUGH & COLDS'], part: 'LEAF', method: 'POULTICE', note: 'Crushed leaves with millet flour are used for coughs.' },
  ],
  properties: ['COUGH-EASING'],
  history: "Also called cadaba bush and herd-boy's fruit. It flowers at the end of the dry season or as the rains begin.",
  leaf: { shape: 'oval', len: 0.6, wid: 0.45, note: 'GREYISH' },
  form: { type: 'shrub', height: 1.0, branches: 6, nodes: 4, trunk: 0.3, spread: 0.35, arrange: 'alternate', leafSize: 0.6, flower: { type: 'cluster', size: 0.7, color: 'white' }, fruit: { type: 'pod', size: 0.5, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [1, 1], desc: "Creamy flowers." },
    { id: 'fruiting', label: "FRUITING", from: 180, to: 240, g: [1, 1], desc: "Pods split, orange-red pulp." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 240, to: 120, g: [1, 1], desc: "Evergreen grey leaves." },
  ],
  beds: [{ plantedDay: -2000 }],
});
