EA.addSpecies('bush-willow', {
  name: "BUSH WILLOW", short: "BUSHWILLOW", latin: "Combretum collinum", family: "Combretaceae (combretum family)",
  origin: "Tropical Africa, including Nigeria",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A deciduous shrub or tree up to 12 m with grey to black, cracked bark. Simple leaves 6-18 cm are dark green above and silvery beneath. Sweet-scented cream to yellow flowers grow in spikes 5-10 cm, followed by four-winged nuts 2.5-6 cm that turn from rusty red to brown with a metallic sheen.",
  facts: ["SAVANNA TREE", "SILVERY LEAVES", "SCENTED SPIKES", "4-WINGED FRUIT", "METALLIC SHEEN"],
  uses: [
    ["FOOD", "In Nigeria it has been used as famine food."],
    ["MEDICINE", "Nigerian healers use it for epilepsy, haemorrhoids, wounds and fatigue."],
    ["WOOD", "Firewood, charcoal, canoes and tool handles; the roots are woven into baskets."],
    ["CAUTION", "Its fruits are toxic, and extracts may be toxic at high doses."],
  ],
  treats: ['WOUNDS', 'EPILEPSY & CONVULSIONS', 'PILES'],
  preparation: [
    { for: ['WOUNDS', 'EPILEPSY & CONVULSIONS', 'PILES'], part: '', method: '', note: 'Nigerian healers use it for epilepsy, haemorrhoids, wounds and fatigue.' },
  ],
  properties: ['WOUND-HEALING', 'ANTICONVULSANT'],
  history: "Also called variable combretum. In West Africa it flowers in the second half of the dry season or as the rains begin.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, note: 'SILVERY BELOW' },
  form: { type: 'tree', height: 1.2, trunk: 0.45, branches: 8, nodes: 5, spread: 0.35, stemW: 0.08, leafSize: 1.1, arrange: 'opposite', droop: 0.2, flower: { type: 'spike', size: 0.7, color: 'yellow' }, fruit: { type: 'pod', size: 0.7, color: 3 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 90, to: 180, g: [0.8, 1], desc: "Scented yellow spikes." },
    { id: 'fruiting', label: "FRUITING", from: 180, to: 270, g: [1, 1], desc: "Four-winged nuts." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 270, to: 30, g: [1, 1], desc: "Silvery leaves." },
    { id: 'rest', label: "LEAF FALL", from: 30, to: 90, g: [1, 0.8], desc: "Leaves drop." },
  ],
  beds: [{ plantedDay: -2800 }],
});
