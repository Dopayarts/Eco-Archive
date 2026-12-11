EA.addSpecies('rhaphiostylis', {
  name: "RHAPHIOSTYLIS", short: "RHAPHIOSTY", latin: "Rhaphiostylis beninensis", family: "Metteniusaceae",
  origin: "Tropical Africa from Senegal to Angola and Zimbabwe; recorded in Nigeria",
  added: '2026-12-05',
  kind: 'perennial',
  summary: "A woody, smooth, evergreen scrambling shrub or liana that climbs 10-15 m, rarely a free-standing tree 5-8 m. Its bark is smooth and dark grey, and young branches are reddish-brown to purple. Alternate, narrow oval leaves end in a long point. Fragrant white flowers grow in clusters at the leaf bases, and flattened, kidney-shaped wrinkled fruits ripen from bright red to black.",
  facts: ["WOODY CLIMBER", "GREY BARK", "PURPLE TWIGS", "FRAGRANT FLOWERS", "RED TO BLACK FRUIT"],
  uses: [
    ["MEDICINE", "Bantu peoples of Africa use it as an anti-inflammatory."],
  ],
  treats: ['INFLAMMATION & SWELLING'],
  preparation: [
    { for: ['INFLAMMATION & SWELLING'], part: '', method: '', note: 'Bantu peoples of Africa use it as an anti-inflammatory.' },
  ],
  properties: ['ANTI-INFLAMMATORY'],
  history: "It is usually a climber and only rarely a free-standing tree.",
  leaf: { shape: 'lance', len: 1, wid: 0.35, note: 'LONG TIP' },
  form: { type: 'vine', height: 1.3, nodes: 11, leafSize: 0.9, droop: 0.35, arrange: 'alternate', flower: { type: 'cluster', size: 0.5, color: 'white' }, fruit: { type: 'berry', size: 0.5, color: 3 } },
  seasons: [
    { id: 'vegetative', label: "LEAFY GROWTH", from: 150, to: 240, g: [1, 1], desc: "Stems scramble." },
    { id: 'bloom', label: "IN FLOWER", from: 240, to: 300, g: [1, 1], desc: "Fragrant white flowers." },
    { id: 'fruiting', label: "FRUITING", from: 300, to: 30, g: [1, 1], desc: "Red fruits turn black." },
    { id: 'rest', label: "DRY REST", from: 30, to: 150, g: [1, 1], desc: "Evergreen." },
  ],
  beds: [{ plantedDay: -1500 }],
});
