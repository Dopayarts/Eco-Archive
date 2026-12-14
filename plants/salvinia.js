EA.addSpecies('salvinia', {
  name: "SALVINIA", latin: "Salvinia molesta", family: "Salviniaceae (floating fern family)",
  origin: "Recorded as present in Nigeria and its neighbours Benin and Cameroon",
  added: '2026-12-14',
  kind: 'perennial',
  summary: "A free-floating water fern that forms dense green mats, usually 10-20 cm thick. Its fronds grow in threes: two round to oblong floating fronds up to 6 cm wide, folded down the middle, and one root-like frond hanging in the water. The upper surface is covered in tiny hairs joined at the tips like an egg-beater. It makes no flowers, and its spores are infertile.",
  facts: ["FLOATING FERN", "FRONDS IN THREES", "EGG-BEATER HAIRS", "NO FLOWERS", "DENSE MATS"],
  uses: [
    ["FARM", "Dried plants can be used as mulch, compost and fodder."],
    ["CAUTION", "It is a highly invasive water weed. Its thick mats block light and oxygen, harm fish and plants, get in the way of boats, and breed mosquitoes."],
  ],
  history: "Also called giant salvinia, and Kariba weed in southern Africa. It is sterile and reproduces only without seeds or fertile spores.",
  leaf: { shape: 'round', len: 0.5, wid: 0.45, note: 'FOLDED, HAIRY' },
  form: { type: 'rosette', height: 0.3, count: 14, leafSize: 1.2, pitch: [0.3, 0.7], droop: 0.05, flower: { type: 'none' } },
  seasons: [
    { id: 'vegetative', label: "SPREADING", from: 150, to: 330, g: [1, 1], desc: "Mats spread fast." },
    { id: 'rest', label: "DRY REST", from: 330, to: 150, g: [1, 0.8], desc: "Mats shrink." },
  ],
  beds: [{ plantedDay: -300 }],
});
