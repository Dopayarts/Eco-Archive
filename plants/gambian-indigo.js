EA.addSpecies('gambian-indigo', {
  name: "GAMBIAN INDIGO", short: "GAMBINDIGO", latin: "Philenoptera laxiflora", family: "Fabaceae (pea family)",
  origin: "Savanna Africa; used in Senegal, Gambia and northern Nigeria",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A deciduous tree 4-12 m with grey-brown flaking bark and red resin. Leaves are pinnate with 2-3 pairs of leaflets 5-18 cm. Long sprays up to 60 cm carry pinkish-mauve to deep lilac pea flowers, followed by flat papery pods 6-14 cm with 1-4 seeds.",
  facts: ["DECIDUOUS TREE", "PINNATE LEAVES", "LILAC SPRAYS", "PAPERY PODS", "INDIGO DYE"],
  uses: [
    ["DYE", "In northern Nigeria, Senegal and Gambia the leaves are a source of indigo."],
    ["MEDICINE", "In Nigeria the leaves are a poultice for ulcers, and leaves and bark treat scabies and ringworm."],
    ["FODDER", "Goats eat it."],
  ],
  treats: ['ULCERS', 'WORMS', 'SKIN PROBLEMS'],
  preparation: [
    { for: ['ULCERS'], part: 'LEAF', method: 'POULTICE', note: 'In Nigeria the leaves are a poultice for ulcers, and leaves and bark treat scabies and ringworm.' },
    { for: ['WORMS', 'SKIN PROBLEMS'], part: 'LEAF / BARK', method: '', note: 'In Nigeria the leaves are a poultice for ulcers, and leaves and bark treat scabies and ringworm.' },
  ],
  properties: ['ULCER-HEALING', 'ANTHELMINTIC (EXPELS WORMS)', 'SKIN-HEALING'],
  history: "Also known as Lonchocarpus laxiflorus. It flowers before or with its new leaves at the start of the rains.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, compound: 'pinnate', note: '2-3 PAIRS' },
  form: { type: 'tree', height: 1.2, trunk: 0.5, branches: 8, nodes: 5, spread: 0.35, stemW: 0.08, leafSize: 1.1, arrange: 'alternate', droop: 0.2, flower: { type: 'plume', size: 1.0, color: 3 }, fruit: { type: 'pod', size: 0.8, color: 2 } },
  seasons: [
    { id: 'dormant', label: "LEAFLESS", from: 60, to: 150, g: [1, 0.6], desc: "Dry season, bare branches." },
    { id: 'bloom', label: "IN FLOWER", from: 150, to: 190, g: [0.6, 0.8], desc: "Lilac sprays with new leaves." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 190, to: 330, g: [0.8, 1], desc: "Full crown, pods hang." },
    { id: 'rest', label: "DRY REST", from: 330, to: 60, g: [1, 1], desc: "Leaves age." },
  ],
  beds: [{ plantedDay: -3000 }],
});
