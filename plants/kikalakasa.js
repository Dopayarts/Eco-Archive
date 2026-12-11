EA.addSpecies('kikalakasa', {
  name: "KIKALAKASA", latin: "Psophocarpus scandens", family: "Fabaceae (pea family)",
  origin: "Tropical Africa, extending to Nigeria in West Africa",
  added: '2026-12-01',
  kind: 'perennial',
  summary: "A perennial climbing herb with twining stems up to 6 m. Leaves have three broad leaflets 2.5-12 cm. Pale blue or mauve pea flowers grow in sprays, followed by oblong pods 3.5-8 cm with four wings and blackish-purple seeds.",
  facts: ["PERENNIAL TWINER", "3 LEAFLETS", "BLUE PEA FLOWERS", "4-WINGED PODS", "PURPLE SEEDS"],
  uses: [
    ["FOOD", "Leaves and young shoots are a potherb; young pods and ripe seeds are eaten."],
    ["MEDICINE", "In DR Congo it is given to nursing mothers to increase milk, and leaf tea is used for stomach ache."],
    ["FARM", "Grown as a cover crop and fodder in Africa and Asia."],
  ],
  treats: ['STOMACH UPSET', 'BREAST MILK'],
  preparation: [
    { for: ['STOMACH UPSET'], part: 'LEAF', method: 'INFUSION', note: 'In DR Congo it is given to nursing mothers to increase milk, and leaf tea is used for stomach ache.' },
    { for: ['BREAST MILK'], part: 'LEAF', method: '', note: 'In DR Congo it is given to nursing mothers to increase milk, and leaf tea is used for stomach ache.' },
  ],
  properties: ['DIGESTIVE', 'INCREASES MILK'],
  history: "Also called African winged bean. Plants long named Psophocarpus palustris in farm literature are mostly this species.",
  leaf: { shape: 'oval', len: 1, wid: 0.8, compound: 'trifoliate', note: 'BROAD LEAFLETS' },
  form: { type: 'vine', height: 1.2, nodes: 11, leafSize: 1.0, droop: 0.3, flower: { type: 'cluster', size: 0.6, color: 3 }, fruit: { type: 'pod', size: 0.6, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 250, g: [0.6, 1], desc: "Stems twine." },
    { id: 'bloom', label: "IN FLOWER", from: 250, to: 300, g: [1, 1], desc: "Blue pea flowers." },
    { id: 'fruiting', label: "PODDING", from: 300, to: 360, g: [1, 1], desc: "Winged pods." },
    { id: 'rest', label: "DRY REST", from: 0, to: 180, g: [1, 0.6], desc: "Vines thin out." },
  ],
  beds: [{ plantedDay: -300 }],
});
