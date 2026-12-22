EA.addSpecies('ladder-brake', {
  name: "LADDER BRAKE", short: "LADDERBRK", latin: "Pteris vittata", family: "Pteridaceae (brake-fern family)",
  origin: "Tropical and subtropical Old World to the SW Pacific; surveyed at Ile-Ife, Nigeria",
  added: '2026-12-22',
  kind: 'perennial',
  summary: "A short, evergreen fern growing on soil, rocks and old walls. Its short creeping rhizome is covered in narrow light brown scales. Clustered fronds about 30-35 cm long carry stalkless, narrow leaflets up to 15 cm long with a heart-shaped base, the longest at the tip, so each frond looks like a ladder. Long lines of spores run along the edges of the leaflets underneath.",
  facts: ["LADDER FRONDS", "NARROW LEAFLETS", "HAIRY RHIZOME", "EDGE SPORES", "ARSENIC SPONGE"],
  uses: [
    ["WATER", "It draws arsenic out of soil and stores it in its fronds at about 100 times the soil level, so it is studied for cleaning arsenic-polluted soil and water."],
    ["GARDEN", "It is grown as an ornamental fern, and its roots help hold soil firmly against erosion."],
    ["CAUTION", "It is also recorded as used as a poison, and fronds grown on polluted ground can hold high levels of arsenic."],
  ],
  history: "Also called Chinese brake fern or Chinese ladder brake, for the step-ladder look of its fronds. It grows along shady rivers and in open disturbed places, including cracks in concrete in cities. A 2012 survey of ornamental ferns at Obafemi Awolowo University, Ile-Ife, described it.",
  leaf: { shape: 'lance', len: 1, wid: 0.15, compound: 'pinnate', leaflets: 14, note: 'LADDER FROND, SPORES ALONG EDGES' },
  form: { type: 'fern', height: 0.5, count: 12, leafSize: 1.6, droop: 0.4 },
  seasons: [
    { id: 'vegetative', label: "NEW FRONDS", from: 150, to: 330, g: [0.9, 1], desc: "New fronds unroll." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.85], desc: "Evergreen fronds wait for rain." },
  ],
  beds: [{ plantedDay: -500 }],
});
