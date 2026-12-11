EA.addSpecies('buffalo-thorn', {
  name: "BUFFALO THORN", short: "BUFFALO", latin: "Ziziphus mucronata", family: "Rhamnaceae (buckthorn family)",
  origin: "Africa; studied as a fodder tree in North-eastern Nigeria",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A deciduous tree 3-10 m tall, sometimes more, with grey-brown bark. Each node carries a pair of thorns up to 2 cm, one straight and one hooked. Simple oval leaves 3-9 cm sit alternately. Small greenish-yellow flowers cluster at the leaf bases and give round shiny fruits 1-2 cm that ripen from green to dark brown, each with one seed in a hard stone.",
  facts: ["DECIDUOUS TREE", "PAIRED THORNS", "ONE HOOKED", "GREEN-YELLOW FLOWERS", "BROWN FRUIT"],
  uses: [
    ["FODDER", "In North-eastern Nigeria its fodder was found to have a high energy content."],
    ["FOOD", "The fruit is eaten fresh, dried or as porridge; the leaves are cooked like spinach."],
    ["MEDICINE", "In East Africa the roots are used for snakebite."],
    ["CAUTION", "Its hooked thorns snag skin and clothing."],
  ],
  treats: ['SNAKEBITE & STINGS'],
  preparation: [
    { for: ['SNAKEBITE & STINGS'], part: 'ROOT', method: '', note: 'In East Africa the roots are used for snakebite.' },
  ],
  properties: ['ANTIDOTE'],
  history: "Also called Cape thorn. Its bark holds 12-15% tannin, and the wood is used for fuel and fences.",
  leaf: { shape: 'oval', len: 1, wid: 0.6, note: 'SIMPLE' },
  form: { type: 'tree', height: 1.3, trunk: 0.45, branches: 9, nodes: 5, spread: 0.4, stemW: 0.08, leafSize: 1.0, arrange: 'alternate', droop: 0.2, flower: { type: 'cluster', size: 0.6, color: 'yellow' }, fruit: { type: 'berry', size: 0.8, color: 3 } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 90, to: 150, g: [1, 0.6], desc: "Leaves drop in the dry season." },
    { id: 'regrowth', label: "NEW LEAVES", from: 150, to: 210, g: [0.6, 1], desc: "Fresh leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 210, to: 270, g: [1, 1], desc: "Small yellow flowers." },
    { id: 'fruiting', label: "FRUITING", from: 270, to: 90, g: [1, 1], desc: "Glossy fruits ripen." },
  ],
  beds: [{ plantedDay: -3000 }],
});
