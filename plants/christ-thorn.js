EA.addSpecies('christ-thorn', {
  name: "KURNA", latin: "Ziziphus spina-christi", family: "Rhamnaceae (buckthorn family)",
  origin: "Africa and the Middle East; in Nigeria the fruit is eaten in northern Kano State",
  local: "KURNA (HAUSA)",
  added: '2026-12-07',
  kind: 'perennial',
  summary: "A shrub or tall tree up to 20 m. Its simple leaves, 2.5-8.5 cm, are oval to lance-shaped with almost smooth edges, hairless above and finely downy below. Small flowers sit in short clusters, followed by edible fruits 1-2 cm, sometimes sweet.",
  facts: ["SHRUB OR TREE", "SMALL LEAVES", "SMALL FLOWERS", "EDIBLE FRUIT", "TERMITE-PROOF WOOD"],
  uses: [
    ["FOOD", "The fruit is eaten in Kano State; the dried pulp is milled to flour and the kernels are eaten raw."],
    ["WOOD", "Its termite-resistant timber, firewood and branches for fencing are valued."],
    ["MEDICINE", "Roots are used for headaches and a leaf boil for wounds."],
  ],
  treats: ['WOUNDS', 'SKIN PROBLEMS', 'HEADACHE'],
  preparation: [
    { for: ['WOUNDS', 'SKIN PROBLEMS', 'HEADACHE'], part: 'LEAF / ROOT', method: 'DECOCTION', note: 'Roots are used for headaches and a leaf boil for wounds.' },
  ],
  properties: ['WOUND-HEALING', 'SKIN-HEALING', 'PAIN-RELIEVING'],
  history: "Its name spina-christi means Christ thorn. Its leaves also feed livestock.",
  leaf: { shape: 'oval', len: 0.6, wid: 0.35, note: 'DOWNY BELOW' },
  form: { type: 'tree', height: 1.0, trunk: 0.4, branches: 9, nodes: 6, spread: 0.5, stemW: 0.07, leafSize: 0.6, arrange: 'alternate', droop: 0.4, flower: { type: 'cluster', size: 0.3, color: 2 }, fruit: { type: 'berry', size: 0.45, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 270, g: [1, 1], desc: "Small leaves." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 330, g: [1, 1], desc: "Small flowers." },
    { id: 'fruiting', label: "FRUITING", from: 330, to: 150, g: [1, 1], desc: "Edible fruits." },
  ],
  beds: [{ plantedDay: -3000 }],
});
