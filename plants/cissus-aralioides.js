EA.addSpecies('cissus-aralioides', {
  name: "CISSUS VINE", short: "CISSUS 2", latin: "Cissus aralioides", family: "Vitaceae (grape family)",
  origin: "Tropical Africa; recorded in Rivers State, Nigeria",
  added: '2026-12-07',
  kind: 'perennial',
  summary: "A tall woody climber, sometimes a small tree, with succulent striped stems that reach 25 m and coiled tendrils. Each leaf has 5 leathery, smooth leaflets, the end one up to 10 cm. Branched clusters of yellow, greenish or whitish flowers turn reddish, and give fruits about 2.5 cm that ripen from yellow or red to blue-purple.",
  facts: ["WOODY CLIMBER", "COILED TENDRILS", "5 LEAFLETS", "SMALL FLOWERS", "BLUE-PURPLE FRUIT"],
  uses: [
    ["FOOD", "Its olive-sized blue-purple fruit is eaten locally."],
  ],
  history: "A 2021 study of Cissus species found it in Obio/Akpor in Rivers State.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, compound: 'palmate', leaflets: 5, note: 'LEATHERY, 5 LEAFLETS' },
  form: { type: 'vine', height: 1.4, nodes: 12, leafSize: 1.0, droop: 0.3, flower: { type: 'cluster', size: 0.4, color: 'yellow' }, fruit: { type: 'berry', size: 0.5, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 270, g: [0.9, 1], desc: "Tendrils climb." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 330, g: [1, 1], desc: "Small flower clusters." },
    { id: 'fruiting', label: "FRUITING", from: 330, to: 90, g: [1, 1], desc: "Fruits turn blue-purple." },
    { id: 'rest', label: "DRY REST", from: 90, to: 150, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -1500 }],
});
