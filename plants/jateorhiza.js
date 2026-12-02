EA.addSpecies('jateorhiza', {
  name: "JATEORHIZA", latin: "Jateorhiza macrantha", family: "Menispermaceae (moonseed family)",
  origin: "Forests from southern Nigeria to Cameroon, Gabon, Congo and Angola",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A sprawling twining climber or rough-stemmed woody herb with blackish hairs on its stems. Leaves are 3-5-lobed and up to 25 cm across. Yellow-green flowers grow in branched sprays, and the fruits are orange drupes bristling with brown hairs, up to 2 cm long.",
  facts: ["FOREST CLIMBER", "HAIRY STEMS", "LOBED LEAVES", "YELLOW-GREEN FLOWERS", "BRISTLY FRUIT"],
  uses: [
    ["MEDICINE", "It is recorded as a medicinal plant."],
  ],
  history: "Its male flowers are white and grow in sprays with small bracts.",
  leaf: { shape: 'heart', len: 1.2, wid: 1.1, note: '3-5 LOBES' },
  form: { type: 'vine', height: 1.3, nodes: 11, leafSize: 1.3, droop: 0.3, flower: { type: 'cluster', size: 0.5, color: 1 }, fruit: { type: 'berry', size: 0.6, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 330, g: [0.8, 1], desc: "Stems twine." },
    { id: 'bloom', label: "IN FLOWER", from: 330, to: 60, g: [1, 1], desc: "Yellow-green sprays." },
    { id: 'fruiting', label: "FRUITING", from: 60, to: 180, g: [1, 1], desc: "Orange bristly fruits." },
  ],
  beds: [{ plantedDay: -800 }],
});
