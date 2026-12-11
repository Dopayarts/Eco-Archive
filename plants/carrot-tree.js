EA.addSpecies('carrot-tree', {
  name: "CARROT TREE", short: "CARROTTREE", latin: "Steganotaenia araliacea", family: "Apiaceae (carrot family)",
  origin: "East and West Africa; collected near Jos",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A small tree 2-7 m, sometimes 12 m, with waxy yellow-green to grey bark that peels in papery strips. Its fragrant leaves are pinnate with 2-5 pairs of toothed oval leaflets up to 5 cm. Tiny greenish-white flowers form umbels at the twig tips, followed by flat, heart-shaped winged fruits up to 1.2 cm.",
  facts: ["SMALL TREE", "PAPERY BARK", "FRAGRANT LEAVES", "WHITE UMBELS", "WINGED FRUIT"],
  uses: [
    ["MEDICINE", "Roots are used for snakebite and the bark for fever and stomach ache in East and West Africa."],
    ["FARM", "In Uganda it is left standing in fields for its medicine."],
    ["CAUTION", "Its bark holds cell-damaging compounds, and it is said to cause abortion in goats."],
  ],
  treats: ['FEVER', 'STOMACH UPSET', 'SNAKEBITE & STINGS'],
  preparation: [
    { for: ['FEVER', 'STOMACH UPSET', 'SNAKEBITE & STINGS'], part: 'BARK / ROOT', method: '', note: 'Roots are used for snakebite and the bark for fever and stomach ache in East and West Africa.' },
  ],
  properties: ['FEVER-REDUCING', 'DIGESTIVE', 'ANTIDOTE'],
  history: "Also called cabbage tree. It often flowers and fruits while leafless in the dry season.",
  leaf: { shape: 'oval', len: 1, wid: 0.5, compound: 'pinnate', note: 'TOOTHED, FRAGRANT' },
  form: { type: 'tree', height: 1.1, trunk: 0.5, branches: 7, nodes: 4, spread: 0.3, stemW: 0.08, leafSize: 1.0, arrange: 'alternate', droop: 0.2, flower: { type: 'umbel', size: 0.6, color: 'white' }, fruit: { type: 'pod', size: 0.4, color: 2 } },
  seasons: [
    { id: 'rest', label: "LEAF FALL", from: 0, to: 30, g: [1, 0.6], desc: "Leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 30, to: 100, g: [0.6, 0.6], desc: "White umbels on bare twigs." },
    { id: 'fruiting', label: "FRUITING", from: 100, to: 150, g: [0.6, 0.7], desc: "Winged fruits." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 360, g: [0.7, 1], desc: "Fragrant leaves." },
  ],
  beds: [{ plantedDay: -2500 }],
});
