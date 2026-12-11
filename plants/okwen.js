EA.addSpecies('okwen', {
  name: "OKWEN", latin: "Brachystegia nigerica", family: "Fabaceae (pea family)",
  origin: "Wetter forests of southern Nigeria, where it is said to be endemic; also reported from Cameroon",
  local: "OKWEN (EDO), AGUNRI, EKU (YORUBA), ACHI (IGBO)",
  added: '2026-12-02',
  kind: 'perennial',
  summary: "An evergreen forest tree up to 45 m with a straight bole and brown bark with reddish patches that flakes off in large scales. Pinnate leaves carry 5-9 pairs of small leaflets. Small fragrant flowers without petals crowd short sprays, and flat pods 9-17 cm ripen dark purplish-brown to black, bursting open to fling out about 4 flat dark brown seeds.",
  facts: ["SOUTHERN NIGERIA", "TO 45 M", "FLAKING BARK", "PINNATE LEAVES", "BURSTING PODS"],
  uses: [
    ["FOOD", "Flour from the seeds thickens and flavours soups."],
    ["MEDICINE", "Leaf and bark extracts treat stomach upsets, fever and urinary infections."],
    ["WOOD", "Its wood is traded as okwen for furniture and tool handles."],
  ],
  treats: ['FEVER', 'STOMACH UPSET', 'URINARY & KIDNEY', 'INFECTIONS'],
  preparation: [
    { for: ['FEVER', 'STOMACH UPSET', 'URINARY & KIDNEY', 'INFECTIONS'], part: 'LEAF / BARK', method: '', note: 'Leaf and bark extracts treat stomach upsets, fever and urinary infections.' },
  ],
  properties: ['FEVER-REDUCING', 'DIGESTIVE', 'DIURETIC', 'ANTIMICROBIAL'],
  history: "Listed as Vulnerable. Trees usually flower in December, and pods ripen from October to December.",
  leaf: { shape: 'oval', len: 1, wid: 0.45, compound: 'pinnate', note: '5-9 PAIRS' },
  form: { type: 'tree', height: 1.6, trunk: 0.6, branches: 9, nodes: 5, spread: 0.4, stemW: 0.1, leafSize: 1.0, arrange: 'alternate', droop: 0.15, flower: { type: 'cluster', size: 0.5, color: 'white' }, fruit: { type: 'pod', size: 0.9, color: 3 } },
  seasons: [
    { id: 'fruiting', label: "PODDING", from: 330, to: 30, g: [1, 1], desc: "Dark pods ripen." },
    { id: 'bloom', label: "IN FLOWER", from: 30, to: 60, g: [1, 1], desc: "Small fragrant flowers." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 60, to: 330, g: [1, 1], desc: "Evergreen crown." },
  ],
  beds: [{ plantedDay: -5000 }],
});
