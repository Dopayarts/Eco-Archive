EA.addSpecies('african-caper', {
  name: "AFRICAN CAPER", short: "CAPER", latin: "Capparis tomentosa", family: "Capparaceae (caper family)",
  origin: "Mauritania to Ethiopia and south to South Africa; native in Nigeria",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "An evergreen, spiny shrub or small tree up to 5 m, often scrambling to 8 m, with paired hooked spines. Oval leaves 2-6.5 cm are hairy at first. Flowers with greenish-white petals 1.5-2.5 cm and long whitish to pink stamens give round orange-red berries 1.5-4.5 cm on long stalks.",
  facts: ["SPINY SCRAMBLER", "HOOKED SPINES", "WHITE FLOWERS", "PINK STAMENS", "ORANGE-RED BERRIES"],
  uses: [
    ["FOOD", "In Kano State it is eaten; elsewhere the leaves are eaten in hunger times."],
    ["FODDER", "A favourite browse of zebu cattle in Tanzania."],
    ["MEDICINE", "The roots are used for rheumatism, cough and snakebite."],
    ["CAUTION", "The roots are toxic, and fatal cases follow root medicines; it has poisoned livestock in Kenya and Sudan."],
  ],
  treats: ['RHEUMATISM & ARTHRITIS', 'COUGH & COLDS', 'SNAKEBITE & STINGS'],
  preparation: [
    { for: ['RHEUMATISM & ARTHRITIS', 'COUGH & COLDS', 'SNAKEBITE & STINGS'], part: 'ROOT', method: '', note: 'The roots are used for rheumatism, cough and snakebite.' },
  ],
  properties: ['ANTI-INFLAMMATORY', 'COUGH-EASING', 'ANTIDOTE'],
  history: "Also called woolly caper-bush. In West Africa it flowers in the second half of the dry season, and fruit ripens about 4 months later.",
  leaf: { shape: 'oval', len: 1, wid: 0.6, note: 'HAIRY WHEN YOUNG' },
  form: { type: 'shrub', height: 1.1, branches: 6, nodes: 4, trunk: 0.3, spread: 0.4, arrange: 'spiral', leafSize: 0.8, flower: { type: 'single', size: 1.0, color: 'white' }, fruit: { type: 'berry', size: 0.9, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 90, to: 150, g: [1, 1], desc: "White flowers with pink stamens." },
    { id: 'fruiting', label: "FRUITING", from: 150, to: 270, g: [1, 1], desc: "Orange-red berries." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 270, to: 90, g: [1, 1], desc: "Evergreen." },
  ],
  beds: [{ plantedDay: -2000 }],
});
