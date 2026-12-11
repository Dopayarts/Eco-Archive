// Write the remedy fields (treats, preparation, properties) into plant records.
//   node tools/remedies.cjs            fill in plants that have none yet
//   node tools/remedies.cjs --refresh  rewrite them all from the uses text
//   node tools/remedies.cjs <id> ...   only these plants
// The fields are read from each plant's `uses` by js/remedies.js (the same code the
// page uses for a record without them). Edit a plant's fields by hand afterwards if
// a reading is wrong; this tool leaves existing fields alone unless --refresh is given.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2), refresh = args.includes('--refresh'), only = args.filter(a => !a.startsWith('--'));
const ctx = vm.createContext({ EA: { species: {} } });
vm.runInContext(fs.readFileSync(path.join(root, 'js/remedies.js'), 'utf8'), ctx);
const EA = ctx.EA;
EA.addSpecies = (id, rec) => { EA.species[id] = rec; };
EA.addPhotos = () => {};

const ids = JSON.parse(fs.readFileSync(path.join(root, 'plants/index.js'), 'utf8').match(/loadPlants\((\[.*?\])/s)[1]);
const q = s => JSON.stringify(s).replace(/^"|"$/g, '').replace(/\\"/g, '"').replace(/'/g, "\\'");
const list = a => '[' + a.map(x => `'${q(x)}'`).join(', ') + ']';
let wrote = 0, none = 0;
for (const id of only.length ? only : ids) {
  const f = path.join(root, 'plants', id + '.js');
  let src = fs.readFileSync(f, 'utf8');
  const has = /\n  treats: \[/.test(src);
  if (has && !refresh) continue;
  if (has) src = src.replace(/\n  treats: \[.*?\],\n(  preparation: \[\n[\s\S]*?\n  \],\n)?(  properties: \[.*?\],\n)?/, '\n');
  EA.species = {};
  vm.runInContext(src, ctx);
  const r = EA.remedies.derive(EA.species[id]);
  if (!r.treats.length) { none++; if (has) fs.writeFileSync(f, src); continue; }
  const block = `  treats: ${list(r.treats)},\n  preparation: [\n` +
    r.preparation.map(x => `    { for: ${list(x.for)}, part: '${q(x.part)}', method: '${q(x.method)}', note: '${q(x.note)}' },\n`).join('') +
    `  ],\n  properties: ${list(r.properties)},\n`;
  src = src.replace(/(\n  uses: \[\n[\s\S]*?\n  \],\n)/, `$1${block}`);
  // check the record still loads and reads back the same
  EA.species = {};
  vm.runInContext(src, ctx);
  if (JSON.stringify(EA.species[id].treats) !== JSON.stringify(r.treats)) throw new Error('could not write ' + id);
  fs.writeFileSync(f, src);
  wrote++;
}
console.log(`wrote remedy fields for ${wrote} plants; ${none} have no medicinal use recorded`);
