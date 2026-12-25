EA.addSpecies('yellow-foxtail', {
  name: "YELLOW FOXTAIL", short: "YELLOWFOX", latin: "Setaria pumila", family: "Poaceae (grass family)",
  origin: "Listed as native across Africa, including Nigeria, and in Europe and Asia; a weed worldwide",
  added: '2026-12-25',
  kind: 'annual',
  summary: "A clumping annual grass 20 cm to over 1 m tall with mostly hairless green to purple-tinged stems and fibrous roots. Its light green, twisting leaf blades grow up to 30 cm long, with long sparse hairs near the base. Each stem ends in a stiff, upright, cylindrical yellow head 2-15 cm long, bristly with short blunt bristles, holding ribbed seeds 3-5 mm long.",
  facts: ["ANNUAL GRASS", "BRISTLY HEADS", "YELLOW SPIKES", "HAIRY LEAF BASE", "FIELD WEED"],
  uses: [
    ["CAUTION", "It is a common weed of cultivated fields, lawns and roadsides that competes with crops. It can host crop pests and diseases, and its seeds can contaminate harvested grain."],
  ],
  history: "Also called yellow bristle-grass or pigeon grass. Its seeds sprout after the ground is tilled, and in New Zealand it can cover 20-40% of dairy pasture and cut milk production.",
  leaf: { shape: 'blade', len: 1, wid: 0.1, note: 'HAIRY NEAR BASE' },
  form: { type: 'grass', height: 0.7, count: 18, droop: 0.4, stems: 5, flower: { type: 'spike', size: 0.5, color: 'yellow' }, fruit: { type: 'berry', size: 0.3, color: 'yellow' } },
  stages: [
    { id: 'seed', label: "SEED", days: 4, g: [0, 0], desc: "Seeds sprout with the rains." },
    { id: 'sprout', label: "SPROUT", days: 5, g: [0.05, 0.15], desc: "Grassy shoot." },
    { id: 'seedling', label: "SEEDLING", days: 10, g: [0.15, 0.4], desc: "Leaves twist." },
    { id: 'vegetative', label: "LEAFY GROWTH", days: 20, g: [0.4, 0.9], desc: "Clump thickens." },
    { id: 'bloom', label: "IN FLOWER", days: 25, g: [0.9, 1], desc: "Bristly yellow heads." },
    { id: 'fruiting', label: "FRUITING", days: 25, g: [1, 1], desc: "Seeds ripen and drop." },
    { id: 'senescence', label: "DRYING", days: 10, g: [1, 0.6], desc: "Plant dries out." },
  ],
  beds: [{ sowDay: 1834 }],
});
