EA.addSpecies('harmattan-lily', {
  name: "HARMATTAN LILY", short: "HARMATTAN", latin: "Crinum jagus", family: "Amaryllidaceae (amaryllis family)",
  origin: "Tropics and subtropics; used in southwestern and southeastern Nigeria",
  local: "BUSH ONIONS (NAME USED IN NIGERIA)",
  added: '2026-11-29',
  kind: 'perennial',
  summary: "A perennial bulb with a clump of strap-shaped green leaves. In the dry season leafless stalks up to about 1 m carry clusters of large, white, fragrant, tulip-like flowers.",
  facts: ["PERENNIAL BULB", "STRAP LEAVES", "WHITE FLOWERS", "FRAGRANT", "DRY SEASON BLOOM"],
  uses: [
    ["MEDICINE", "In southeastern Nigeria a decoction or poultice is used on skin sores, wounds and boils; in the southwest it is used for cough and rheumatism."],
    ["ORNAMENT", "It is grown as an ornamental."],
    ["CAUTION", "It is also called poison bulb, and its extracts tested toxic in a lab brine-shrimp test."],
  ],
  history: "Also called St Christopher's lily.",
  leaf: { shape: 'blade', len: 1.4, wid: 0.25, note: 'STRAP-SHAPED' },
  form: { type: 'rosette', height: 0.6, count: 8, leafSize: 1.7, pitch: [0.9, 1.4], droop: 0.25, flower: { type: 'umbel', size: 1.6, color: 'white' } },
  seasons: [
    { id: 'bloom', label: "IN FLOWER", from: 30, to: 120, g: [1, 1], desc: "White flowers on bare stalks." },
    { id: 'rest', label: "REST", from: 120, to: 180, g: [1, 0.8], desc: "Flowers fade." },
    { id: 'vegetative', label: "LEAFY GROWTH", from: 180, to: 360, g: [0.8, 1], desc: "Strap leaves grow." },
    { id: 'regrowth', label: "REGROWTH", from: 0, to: 30, g: [1, 1], desc: "Flower stalks rise." },
  ],
  beds: [{ plantedDay: -500 }],
});
