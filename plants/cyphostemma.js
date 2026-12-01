EA.addSpecies('cyphostemma', {
  name: "CYPHOSTEMMA", short: "CYPHOSTEM", latin: "Cyphostemma adenocaule", family: "Vitaceae (grape family)",
  origin: "West tropical Africa to Eritrea and Angola, including Nigeria",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A climbing herb with tendrils that grows from a tuber up to 20 cm across, sending up stems 1.5-3 m long, sometimes 7.5 m. Leaves are divided like a foot into 5-7 toothed leaflets up to 10 cm. Small greenish-yellow flowers in flat clusters give small red to purple-black berries.",
  facts: ["TUBEROUS CLIMBER", "TENDRILS", "5-7 LEAFLETS", "SMALL FLOWERS", "DARK BERRIES"],
  uses: [
    ["FOOD", "Leaves and fruit are eaten in soups in Ghana and Kenya, and the fruit raw in Cote d'Ivoire."],
    ["FOOD", "In Uganda dried pounded roots are stored for famine."],
    ["FODDER", "Livestock eat it."],
  ],
  history: "Its leaves and fruit taste acid and slightly sharp.",
  leaf: { shape: 'oval', len: 1, wid: 0.5, compound: 'palmate', note: '5-7 TOOTHED LEAFLETS' },
  form: { type: 'vine', height: 1.1, nodes: 10, leafSize: 1.0, droop: 0.3, flower: { type: 'umbel', size: 0.5, color: 'yellow' }, fruit: { type: 'berry', size: 0.5, color: 3 } },
  seasons: [
    { id: 'regrowth', label: "REGROWTH", from: 180, to: 210, g: [0.3, 0.6], desc: "Stems rise from the tuber." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 210, to: 260, g: [0.6, 1], desc: "Tendrils climb." },
    { id: 'bloom', label: "IN FLOWER", from: 260, to: 300, g: [1, 1], desc: "Small yellow flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 340, g: [1, 1], desc: "Dark berries." },
    { id: 'dormant', label: "DRY REST", from: 340, to: 180, g: [1, 0.2], desc: "Stems die back to the tuber." },
  ],
  beds: [{ plantedDay: -500 }],
});
