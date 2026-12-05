// `npm run validate` — checks all content (rules in CLAUDE.md §7, checks in scripts/lib/validateCore.ts).
// Exits 1 if any ERROR is found; warnings don't fail. `npm run validate -- --verbose` adds per-ECO-task counts.
import { join } from 'node:path';
import { formatReport, validateAll } from './lib/validateCore.ts';

const result = validateAll(join(import.meta.dirname, '..'));
console.log(formatReport(result, process.argv.includes('--verbose')));
process.exit(result.errors.length ? 1 : 0);
