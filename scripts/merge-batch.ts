// Merge a batch of new content into its category file — only if the result validates.
//
//   npm run merge-batch -- content-batches/micro-q-01.json [--dry-run]
//
// The batch is a JSON array of ONE type (questions | flashcards | cloze | match) for ONE category.
// Type is inferred from the id pattern (…-Q-…, -F-, -C-, -M-) or from the shape when ids are "auto".
// Ids: give real ids, or use "auto" (or omit) to assign the next free numbers in that category.
// The merged file is validated with the full validator (cross-category duplicate checks included);
// on any error nothing is written. On success the file is rewritten sorted by id.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { CATEGORY_BY_ID } from '../src/config.ts';
import type { CategoryId } from '../src/types.ts';
import { formatReport, validateAll, type ContentType, type Obj } from './lib/validateCore.ts';

const ROOT = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const file = args.find((a) => !a.startsWith('--'));
if (!file) {
  console.error('Usage: npm run merge-batch -- <batch.json> [--dry-run]');
  process.exit(2);
}

const batch = JSON.parse(readFileSync(resolve(file), 'utf8')) as Obj[];
if (!Array.isArray(batch) || !batch.length) throw new Error('Batch must be a non-empty JSON array');

const cats = new Set(batch.map((b) => b.category));
if (cats.size !== 1) throw new Error(`Batch mixes categories: ${[...cats].join(', ')}`);
const cat = [...cats][0] as CategoryId;
if (!(cat in CATEGORY_BY_ID)) throw new Error(`Unknown category "${cat}"`);

function typeOf(item: Obj): ContentType {
  const id = String(item.id ?? '');
  if (/-Q-/.test(id) || 'options' in item) return 'questions';
  if (/-F-/.test(id) || 'front' in item) return 'flashcards';
  if (/-C-/.test(id) || 'answers' in item) return 'cloze';
  if (/-M-/.test(id) || 'kind' in item) return 'match';
  throw new Error(`Can't tell the type of item ${JSON.stringify(item).slice(0, 80)}`);
}
const types = new Set(batch.map(typeOf));
if (types.size !== 1) throw new Error(`Batch mixes types: ${[...types].join(', ')}`);
const type = [...types][0];

const target = join(ROOT, 'src', 'data', type, `${cat}.json`);
const existing: Obj[] = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : [];

// Assign ids for "auto"/missing.
const letter = { questions: 'Q', flashcards: 'F', cloze: 'C', match: 'M' }[type];
const width = type === 'match' ? 3 : 4;
const prefix = `${CATEGORY_BY_ID[cat].prefix}-${letter}-`;
let next = Math.max(0, ...[...existing, ...batch].map((x) => String(x.id ?? '')).filter((id) => id.startsWith(prefix)).map((id) => Number(id.slice(prefix.length)) || 0)) + 1;
let assigned = 0;
for (const item of batch) {
  if (!item.id || item.id === 'auto') {
    item.id = prefix + String(next++).padStart(width, '0');
    assigned++;
  }
}
const clash = batch.filter((b) => existing.some((e) => e.id === b.id));
if (clash.length) throw new Error(`Ids already exist in ${type}/${cat}.json: ${clash.map((c) => c.id).join(', ')}`);

const merged = [...existing, ...batch].sort((a, b) => String(a.id).localeCompare(String(b.id)));
const result = validateAll(ROOT, { [`${type}/${cat}`]: merged });

const newIds = new Set(batch.map((b) => String(b.id)));
const relevant = (line: string) => [...newIds].some((id) => line.includes(id)) || line.includes(`${type}/${cat}:`);
const batchErrors = result.errors.filter(relevant);
const otherErrors = result.errors.filter((e) => !relevant(e));

console.log(`Batch: ${batch.length} ${type} for ${cat}${assigned ? ` (${assigned} ids assigned)` : ''} → ${target}`);
for (const w of result.warnings.filter(relevant)) console.log(`WARN  ${w}`);
for (const e of batchErrors) console.log(`ERROR ${e}`);
if (otherErrors.length) console.log(`(${otherErrors.length} pre-existing error(s) elsewhere; run npm run validate)`);

if (batchErrors.length) {
  console.log('\nNothing written. Fix the batch and run again.');
  process.exit(1);
}
const R = result.report[cat];
console.log(`\n${cat}: ${R.questions}/${CATEGORY_BY_ID[cat].bankTarget} questions · keys ${R.keys.join('/')} · difficulty ${R.difficulty.join('/')} · ${R.flashcards} cards · ${R.cloze} cloze · ${R.match} match sets`);
if (dry) {
  console.log('Dry run: nothing written.');
} else {
  writeFileSync(target, JSON.stringify(merged, null, 2) + '\n');
  console.log(`Wrote ${merged.length} items to ${type}/${cat}.json`);
}
if (process.argv.includes('--report')) console.log('\n' + formatReport(result));
