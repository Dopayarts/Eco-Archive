EA.addSpecies('water-clover', {
  name: "WATER CLOVER", short: "WATCLOVER", latin: "Marsilea minuta", family: "Marsileaceae (water-clover family)",
  origin: "Throughout Africa, Madagascar and the Comoros, including Nigeria, and across tropical Asia",
  added: '2026-12-21',
  kind: 'perennial',
  summary: "A small creeping water fern with a thin rhizome that roots at the nodes. Each leaf stands on a slender stalk 2-8 cm long, or longer in water, and ends in four wedge-shaped leaflets 0.4-2.5 cm across, like a four-leaf clover. Instead of flowers it bears small dark brown to almost black spore cases 3-4 mm long near the base of the leaf stalks.",
  facts: ["WATER FERN", "FOUR LEAFLETS", "CREEPING RHIZOME", "SPORE CASES", "NO FLOWERS"],
  uses: [
    ["MEDICINE", "In Nigeria an extract of whole Marsilea plants is used as an aphrodisiac and for fertility, and it is grown near the house for that use. In India the leaf juice is used to stop nosebleeds."],
    ["FOOD", "Its tender bright green leaves are eaten as a pot herb in Senegal, Gambia and India."],
    ["GARDEN", "It is grown as an ornamental in pots and ponds."],
    ["CAUTION", "It can form large, dense colonies and become a weed of wet rice fields."],
  ],
  treats: ['MEN\'S HEALTH', 'BLEEDING'],
  preparation: [
    { for: ['MEN\'S HEALTH'], part: 'WHOLE PLANT', method: '', note: 'In Nigeria an extract of whole Marsilea plants is used as an aphrodisiac and for fertility, and it is grown near the house for that use.' },
    { for: ['BLEEDING'], part: 'LEAF', method: 'JUICE', note: 'In India the leaf juice is used to stop nosebleeds.' },
  ],
  properties: ['APHRODISIAC', 'STOPS BLEEDING'],
  history: "It grows in swamps, stagnant water, river edges, seasonally flooded land and rice fields. On land it can grow as a low cushion. In Bangladesh it is called shushni shak and is eaten as a green.",
  leaf: { shape: 'round', len: 0.5, wid: 0.5, compound: 'palmate', leaflets: 4, note: 'FOUR LEAFLETS' },
  form: { type: 'rosette', height: 0.6, count: 10, leafSize: 1.2, pitch: [0.5, 0.8], droop: 0.1, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "SPREADING", from: 150, to: 330, g: [1, 1], desc: "Rhizomes creep and root." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.8], desc: "Spore cases ripen as water dries." },
  ],
  beds: [{ plantedDay: -300 }],
});
