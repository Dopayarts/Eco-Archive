EA.addSpecies('cussonia', {
  name: "CUSSONIA", latin: "Cussonia arborea", family: "Araliaceae (ivy family)",
  origin: "Tropical Africa; native in Nigeria",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A deciduous, many-branched small to medium tree up to 15 m with thick, corky, deeply furrowed grey bark. Hand-shaped leaves carry 3-9 leathery leaflets 6-30 cm. Small flowers grow on long spikes gathered into umbrella clusters, followed by tiny round dark purple fruits about 5 mm.",
  facts: ["SAVANNA TREE", "CORKY BARK", "HAND LEAVES", "FLOWER SPIKES", "PURPLE FRUIT"],
  uses: [
    ["MEDICINE", "In Nigeria a bark decoction treats malaria; leaves are boiled for rheumatism and swelling."],
    ["MEDICINE", "In Ghana, Malawi and Zimbabwe its extracts are used for mental health problems."],
  ],
  treats: ['MALARIA', 'RHEUMATISM & ARTHRITIS', 'INFLAMMATION & SWELLING', 'SLEEP & NERVES'],
  preparation: [
    { for: ['MALARIA'], part: 'BARK', method: 'DECOCTION', note: 'In Nigeria a bark decoction treats malaria' },
    { for: ['RHEUMATISM & ARTHRITIS', 'INFLAMMATION & SWELLING'], part: 'LEAF', method: 'DECOCTION', note: 'leaves are boiled for rheumatism and swelling.' },
    { for: ['SLEEP & NERVES'], part: '', method: '', note: 'In Ghana, Malawi and Zimbabwe its extracts are used for mental health problems.' },
  ],
  properties: ['ANTIMALARIAL', 'ANTI-INFLAMMATORY', 'CALMING'],
  history: "Also called octopus cabbage tree. It contains rutin and saponins called cussonosides.",
  leaf: { shape: 'lance', len: 1.2, wid: 0.4, compound: 'palmate', note: '3-9 LEAFLETS' },
  form: { type: 'tree', height: 1.1, trunk: 0.5, branches: 7, nodes: 4, spread: 0.4, stemW: 0.1, leafSize: 1.2, arrange: 'spiral', droop: 0.1, flower: { type: 'spike', size: 0.9, color: 1 }, fruit: { type: 'berry', size: 0.3, color: 3 } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 60, to: 120, g: [1, 0.6], desc: "Leaves drop." },
    { id: 'bloom', label: "IN FLOWER", from: 120, to: 180, g: [0.6, 0.9], desc: "Flower spikes." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.9, 1], desc: "Hand-shaped leaves." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 60, g: [1, 1], desc: "Tiny purple fruits." },
  ],
  beds: [{ plantedDay: -3000 }],
});
