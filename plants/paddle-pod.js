EA.addSpecies('paddle-pod', {
  name: "PADDLE-POD", latin: "Loeseneriella africana", family: "Celastraceae (staff-tree family)",
  origin: "Very widespread in tropical Africa; used in Kano and Akwa Ibom",
  local: "GWA'DAYI (HAUSA), EBA ENANG ENANG (IBIBIO)",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "A tall liana up to 15 m in forest, or a bushy shrub about 2 m in the open, with smooth dark brown to purplish bark. Opposite, shiny oval leaves are 2-15 cm. Small green, flattened flowers with orange-red anthers grow in short clusters. Each fruit splits into 3 flat paddle-shaped parts 6-12 cm long, holding winged seeds.",
  facts: ["LIANA OR SHRUB", "SHINY LEAVES", "GREEN FLOWERS", "PADDLE PODS", "WINGED SEEDS"],
  uses: [
    ["MEDICINE", "In Nigeria a root extract treats malaria and skin infections, and in Akwa Ibom the roots are used for diabetes."],
    ["FOOD", "In Kano State the leaves are eaten."],
    ["CRAFT", "Its tough, termite-proof stems tie roofs and make baskets and beehives."],
    ["CAUTION", "The fruits are poisonous."],
  ],
  treats: ['MALARIA', 'SKIN PROBLEMS', 'DIABETES', 'INFECTIONS'],
  preparation: [
    { for: ['MALARIA', 'SKIN PROBLEMS', 'DIABETES', 'INFECTIONS'], part: 'ROOT', method: '', note: 'In Nigeria a root extract treats malaria and skin infections, and in Akwa Ibom the roots are used for diabetes.' },
  ],
  properties: ['ANTIMALARIAL', 'SKIN-HEALING', 'BLOOD-SUGAR LOWERING', 'ANTIMICROBIAL'],
  history: "Also known as Hippocratea africana. In West Africa it flowers in the second half of the dry season.",
  leaf: { shape: 'oval', len: 1, wid: 0.5, note: 'SHINY, OPPOSITE' },
  form: { type: 'vine', height: 1.2, nodes: 11, leafSize: 0.9, droop: 0.3, arrange: 'opposite', flower: { type: 'cluster', size: 0.5, color: 1 }, fruit: { type: 'pod', size: 0.8, color: 2 } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 90, to: 150, g: [1, 1], desc: "Small green flowers." },
    { id: 'fruiting', label: "FRUITING", from: 150, to: 240, g: [1, 1], desc: "Paddle-shaped pods." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 240, to: 90, g: [1, 1], desc: "Shiny leaves." },
  ],
  beds: [{ plantedDay: -1500 }],
});
