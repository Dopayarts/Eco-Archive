EA.addSpecies('dalechampia', {
  name: "DALECHAMPIA", short: "DALECHAMP", latin: "Dalechampia ipomoeifolia", family: "Euphorbiaceae (spurge family)",
  origin: "Tropical Africa, from Sierra Leone east to Ethiopia, Uganda and Tanzania; recorded in Nigeria",
  added: '2026-12-19',
  kind: 'perennial',
  summary: "A twining climber up to 7 m with thinly hairy stems. Alternate triangular-ovate leaves 4-12 cm long with a heart-shaped base are sometimes 3-lobed, with almost smooth to glandular-toothed edges. Its small flowers have no petals and sit between pale green to yellowish bracts 2-3.5 cm long, followed by small 3-lobed hairy capsules with three seeds.",
  facts: ["TWINING CLIMBER", "HEART-BASED LEAVES", "YELLOWISH BRACTS", "NO PETALS", "STINGING HAIRS"],
  uses: [
    ["MEDICINE", "In Cote d’Ivoire the flowering aerial parts are applied to the skin to calm rib and rheumatic pain."],
    ["CAUTION", "The sepals of its female flowers carry stiff white stinging hairs."],
  ],
  treats: ['RHEUMATISM & ARTHRITIS', 'PAIN'],
  preparation: [
    { for: ['RHEUMATISM & ARTHRITIS', 'PAIN'], part: '', method: '', note: 'In Cote d’Ivoire the flowering aerial parts are applied to the skin to calm rib and rheumatic pain.' },
  ],
  properties: ['PAIN-RELIEVING'],
  history: "It grows at forest margins and in secondary and lowland forest up to 1200 m, including seasonally flooded areas. It was first described in Hooker’s Niger Flora in 1849. Nothing is yet known about its active compounds.",
  leaf: { shape: 'heart', len: 0.9, wid: 0.6, note: 'SOMETIMES 3-LOBED' },
  form: { type: 'vine', height: 1.4, nodes: 12, leafSize: 0.8, droop: 0.3, flower: { type: 'cluster', size: 0.4, color: 'yellow' }, fruit: { type: 'berry', size: 0.2, color: 2 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 270, g: [0.9, 1], desc: "Stems twine upward." },
    { id: 'bloom', label: "IN FLOWER", from: 270, to: 330, g: [1, 1], desc: "Yellowish bracts open." },
    { id: 'fruiting', label: "FRUITING", from: 330, to: 90, g: [1, 1], desc: "Small 3-lobed capsules." },
    { id: 'rest', label: "DRY REST", from: 90, to: 150, g: [1, 0.8], desc: "Growth slows." },
  ],
  beds: [{ plantedDay: -1200 }],
});
