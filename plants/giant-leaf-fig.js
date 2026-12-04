EA.addSpecies('giant-leaf-fig', {
  name: "GIANT LEAF FIG", short: "GIANT FIG", latin: "Ficus lutea", family: "Moraceae (fig family)",
  origin: "Southern Africa into tropical and West Africa; native in Nigeria",
  added: '2026-12-04',
  kind: 'perennial',
  summary: "A large, briefly deciduous fig tree up to 25 m with a crown 30-45 m wide, smooth dark grey to brown bark and big sculpted buttress roots; it can grow as a strangler. Huge glossy leaves 13-43 cm with yellow veins cluster at the branch ends. Round figs 1.5-3 cm crowd the twigs at and below the leaves.",
  facts: ["GIANT FIG TREE", "HUGE LEAVES", "YELLOW VEINS", "BUTTRESS ROOTS", "CROWDED FIGS"],
  uses: [
    ["FOOD", "In West Africa the figs are eaten."],
    ["CRAFT", "Its bark gives twine and, in Mozambique, bark cloth; in Angola the wood is carved into bowls."],
    ["SHADE", "It is a popular street tree and tolerates wind and salt spray."],
    ["CAUTION", "Its aggressive roots can damage foundations, pipes and paving."],
  ],
  history: "Also called Vogel's fig and Lagos rubber tree. Its latex was used for bird lime.",
  leaf: { shape: 'oval', len: 1.5, wid: 0.7, note: 'YELLOW VEINS' },
  form: { type: 'tree', height: 1.5, trunk: 0.65, branches: 9, nodes: 5, spread: 0.65, stemW: 0.11, leafSize: 1.4, arrange: 'spiral', droop: 0.1, flower: { type: 'none' }, fruit: { type: 'berry', size: 0.6, color: 'yellow' } },
  seasons: [
    { id: 'dormant', label: "BRIEF LEAF FALL", from: 60, to: 90, g: [1, 0.8], desc: "Leaves drop briefly." },
    { id: 'regrowth', label: "NEW LEAVES", from: 90, to: 150, g: [0.8, 1], desc: "Bronze buds open." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [1, 1], desc: "Huge glossy leaves." },
    { id: 'fruiting', label: "FIGGING", from: 240, to: 60, g: [1, 1], desc: "Crowded figs." },
  ],
  beds: [{ plantedDay: -4000 }],
});
