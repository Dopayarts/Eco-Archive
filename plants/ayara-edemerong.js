EA.addSpecies('ayara-edemerong', {
  name: "MELANTHERA", latin: "Melanthera scandens", family: "Asteraceae (daisy family)",
  origin: "East, West and South Africa; collected at Ikono, Akwa Ibom State",
  local: "AYARA EDEMERONG (IBIBIO)",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "A perennial scrambling herb 1-4 m high with four-angled, rough-surfaced branches.",
  facts: ["SCRAMBLING HERB", "SQUARE STEMS", "ROUGH BRANCHES", "DAISY FAMILY", "AKWA IBOM HERB"],
  uses: [
    ["MEDICINE", "In Nigeria its leaves are used for period pain, diabetes and malaria; in Ghana for stomach ulcers and sores."],
    ["CAUTION", "A leaf extract was lethal to mice at high doses in a laboratory test."],
  ],
  treats: ['MALARIA', 'DIABETES', 'WOMEN\'S HEALTH', 'STOMACH UPSET', 'ULCERS', 'WOUNDS'],
  preparation: [
    { for: ['MALARIA', 'DIABETES', 'WOMEN\'S HEALTH'], part: 'LEAF', method: '', note: 'In Nigeria its leaves are used for period pain, diabetes and malaria' },
    { for: ['STOMACH UPSET', 'ULCERS', 'WOUNDS'], part: '', method: '', note: 'in Ghana for stomach ulcers and sores.' },
  ],
  properties: ['ANTIMALARIAL', 'BLOOD-SUGAR LOWERING', 'DIGESTIVE', 'ULCER-HEALING', 'WOUND-HEALING'],
  history: "The Ibibio of Akwa Ibom State call it ayara edemerong.",
  leaf: { shape: 'oval', len: 0.9, wid: 0.5, note: 'ROUGH' },
  form: { type: 'herb', height: 1.0, branches: 6, nodes: 7, arrange: 'opposite', leafSize: 0.7, droop: 0.4, flower: { type: 'head', size: 0.5, color: 'yellow' }, fruit: { type: 'berry', size: 0.2, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [0.8, 1], desc: "Stems scramble." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Flower heads." },
    { id: 'fruiting', label: "SEEDING", from: 300, to: 360, g: [1, 1], desc: "Seeds form." },
    { id: 'rest', label: "DRY REST", from: 0, to: 150, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -600 }],
});
