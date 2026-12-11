EA.addSpecies('cryptolepis', {
  name: "CRYPTOLEPIS", short: "CRYPTO", latin: "Cryptolepis sanguinolenta", family: "Apocynaceae (dogbane family)",
  origin: "West and Central Africa, from Senegal east to Nigeria",
  added: '2026-11-30',
  kind: 'perennial',
  summary: "A twining, scrambling shrub with thin branches up to 8 m and yellow-orange sap that turns red as it dries. Opposite, hairless oval leaves are 2.5-10 cm long. Small greenish-yellow star-shaped flowers about 1.5 cm grow in clusters, followed by pairs of slim pods up to 18 cm holding seeds with tufts of silky hair.",
  facts: ["CLIMBING SHRUB", "ORANGE SAP", "OPPOSITE LEAVES", "YELLOW STARS", "BITTER ROOTS"],
  uses: [
    ["DYE", "In Nigeria and Cote d'Ivoire the roots give a yellow dye for tanned goat skins."],
    ["MEDICINE", "In Nigeria the root bark is used for high blood pressure, infections, colic, dysentery and rheumatism, and as a tonic."],
    ["FOOD", "In Burkina Faso the leaves are eaten as a vegetable."],
    ["CAUTION", "Its main compound, cryptolepine, damages cells and DNA in lab tests; its safety in local medicine is not yet known."],
  ],
  treats: ['DYSENTERY', 'STOMACH UPSET', 'RHEUMATISM & ARTHRITIS', 'HIGH BLOOD PRESSURE', 'INFECTIONS'],
  preparation: [
    { for: ['DYSENTERY', 'STOMACH UPSET', 'RHEUMATISM & ARTHRITIS', 'HIGH BLOOD PRESSURE', 'INFECTIONS'], part: 'BARK / ROOT', method: '', note: 'In Nigeria the root bark is used for high blood pressure, infections, colic, dysentery and rheumatism, and as a tonic.' },
  ],
  properties: ['TONIC', 'ANTI-DIARRHOEAL', 'DIGESTIVE', 'ANTI-INFLAMMATORY', 'BLOOD-PRESSURE LOWERING', 'ANTIMICROBIAL'],
  history: "In Uganda the stems are used as rope in house building. The roots are bitter.",
  leaf: { shape: 'oval', len: 1, wid: 0.55, note: 'OPPOSITE' },
  form: { type: 'vine', height: 1.3, nodes: 12, leafSize: 1, droop: 0.3, arrange: 'opposite', flower: { type: 'cluster', size: 0.6, color: 'yellow' }, fruit: { type: 'pod', size: 0.8, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 240, g: [0.7, 1], desc: "New shoots twine." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Yellow star flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 360, g: [1, 1], desc: "Paired slim pods." },
    { id: 'rest', label: "DRY REST", from: 0, to: 180, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -600 }],
});
