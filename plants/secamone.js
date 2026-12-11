EA.addSpecies('secamone', {
  name: "SECAMONE", latin: "Secamone afzelii", family: "Apocynaceae (dogbane family)",
  origin: "Senegal to southern Nigeria; collected in Benin City",
  local: "ARILU (YORUBA), UTUNTA (IGBO), EWUONKWONEGIE (BINI)",
  added: '2026-11-30',
  kind: 'perennial',
  summary: "A woody climbing shrub with stems up to 12 m. Its lance-shaped leaves, about 4.4 cm long, are dark green above and pale beneath, and cut leaves ooze a white gummy latex.",
  facts: ["WOODY CLIMBER", "SMALL LEAVES", "WHITE LATEX", "TO 12 M", "MEDICINE VINE"],
  uses: [
    ["MEDICINE", "In Nigerian herbal medicine it is used for stomach trouble, colic, dysentery, cough and catarrh, and to increase breast milk."],
    ["MEDICINE", "The whole plant is boiled with rice as a purgative for children."],
    ["CAUTION", "It is reported to be poisonous: a leaf infusion can cause vomiting, convulsions and sometimes death."],
  ],
  treats: ['DYSENTERY', 'STOMACH UPSET', 'COUGH & COLDS', 'BREAST MILK', 'CONSTIPATION'],
  preparation: [
    { for: ['DYSENTERY', 'STOMACH UPSET', 'COUGH & COLDS', 'BREAST MILK'], part: '', method: '', note: 'In Nigerian herbal medicine it is used for stomach trouble, colic, dysentery, cough and catarrh, and to increase breast milk.' },
    { for: ['CONSTIPATION'], part: 'WHOLE PLANT', method: 'DECOCTION', note: 'The whole plant is boiled with rice as a purgative for children.' },
  ],
  properties: ['ANTI-DIARRHOEAL', 'DIGESTIVE', 'COUGH-EASING', 'INCREASES MILK', 'LAXATIVE'],
  history: "In Cote d'Ivoire its thin, flexible stems give it a name meaning cord of the tortoise.",
  leaf: { shape: 'lance', len: 0.8, wid: 0.3, note: 'WHITE LATEX' },
  form: { type: 'vine', height: 1.3, nodes: 12, leafSize: 0.7, droop: 0.3, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 300, g: [0.8, 1], desc: "New shoots climb." },
    { id: 'rest', label: "DRY REST", from: 300, to: 180, g: [1, 0.85], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -900 }],
});
