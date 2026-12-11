EA.addSpecies('adenia', {
  name: "ADENIA", latin: "Adenia lobata", family: "Passifloraceae (passion flower family)",
  origin: "Senegal to Cameroon, south to Angola; used in Nigeria",
  added: '2026-11-30',
  kind: 'perennial',
  summary: "A huge woody climber whose stems reach 45 m long and 12 cm thick, with clear sap that turns red. Alternate leaves 4-25 cm are whole or palm-lobed with a heart-shaped base. Small yellowish flowers grow in clusters, and yellow egg-shaped capsules 3-8 cm hold 20-150 pitted seeds.",
  facts: ["GIANT LIANA", "LOBED LEAVES", "YELLOW FLOWERS", "YELLOW CAPSULES", "RED SAP"],
  uses: [
    ["MEDICINE", "In Nigeria and Cote d'Ivoire the stem pulp is used as an enema and taken for gonorrhoea."],
    ["FOOD", "In DR Congo the cooked leaves are eaten."],
    ["FIBRE", "The stems give rope and fibre, and in Cameroon stem pieces are used as sponges."],
    ["CAUTION", "Its stem and leaves contain cyanide compounds; the sap is used as an arrow and fish poison."],
  ],
  treats: ['CONSTIPATION', 'STIS'],
  preparation: [
    { for: ['CONSTIPATION', 'STIS'], part: 'FRUIT / STEM', method: '', note: 'In Nigeria and Cote d\'Ivoire the stem pulp is used as an enema and taken for gonorrhoea.' },
  ],
  properties: ['LAXATIVE', 'ANTIMICROBIAL'],
  history: "In West Africa it flowers all year, and fruits are mainly seen from July to November.",
  leaf: { shape: 'heart', len: 1, wid: 0.9, note: '3-5 LOBES' },
  form: { type: 'vine', height: 1.4, nodes: 13, leafSize: 1.2, droop: 0.3, flower: { type: 'cluster', size: 0.5, color: 'yellow' }, fruit: { type: 'big', size: 0.7, color: 'yellow' } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 0, to: 240, g: [0.9, 1], desc: "Flowers keep coming." },
    { id: 'fruiting', label: "FRUITING", from: 240, to: 360, g: [1, 1], desc: "Yellow capsules." },
  ],
  beds: [{ plantedDay: -2000 }],
});
