EA.addSpecies('ancistroclad', {
  name: "ANCISTROCLAD", short: "ANCISTRO", latin: "Ancistrocladus abbreviatus", family: "Ancistrocladaceae (ancistrocladus family)",
  origin: "West Africa from Sierra Leone and Liberia to Nigeria; swamp and riverside forest",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A large liana up to 30 m that climbs with curved woody hooks. Its hairless leaves reach 34 cm long and 9 cm wide. Small green, white, yellow or pinkish flowers with cream-tipped petals grow in crowded clusters up to 5 cm, and the fruit is a 5-ridged nut about 1.5 cm held by stiff, woody sepal wings.",
  facts: ["GIANT LIANA", "WOODY HOOKS", "LONG LEAVES", "SMALL FLOWERS", "WINGED NUT"],
  uses: [
    ["MEDICINE", "It is recorded as a medicinal plant."],
  ],
  history: "Described by the botanist Airy Shaw in 1949. It grows in forest that floods from time to time.",
  leaf: { shape: 'lance', len: 1.4, wid: 0.3, note: 'HAIRLESS' },
  form: { type: 'vine', height: 1.4, nodes: 12, leafSize: 1.3, droop: 0.35, flower: { type: 'cluster', size: 0.5, color: 'white' }, fruit: { type: 'berry', size: 0.5, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 330, g: [0.8, 1], desc: "Hooks grip and climb." },
    { id: 'bloom', label: "IN FLOWER", from: 330, to: 60, g: [1, 1], desc: "Small pale flowers." },
    { id: 'fruiting', label: "FRUITING", from: 60, to: 180, g: [1, 1], desc: "Winged nuts." },
  ],
  beds: [{ plantedDay: -1500 }],
});
