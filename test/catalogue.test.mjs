import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { loadCatalogue, validateCatalogue } from '../scripts/lib/catalogue.mjs';

const fx = (p) => fileURLToPath(new URL(`./fixtures/${p}`, import.meta.url));
const today = new Date('2026-12-13');
const check = (dir, opts = {}) => validateCatalogue(loadCatalogue(fx(dir)), { today, ...opts }).join('\n');

test('good fixture validates', () => {
  assert.deepEqual(validateCatalogue(loadCatalogue(fx('catalogue-good')), { today }), []);
});
test('duplicate id across files is reported', () => assert.match(check('catalogue-bad/duplicate-id'), /duplicate id/));
test('entry without sources is reported', () => assert.match(check('catalogue-bad/no-sources'), /sources/));
test('verified_on older than maxAgeDays is reported', () => assert.match(check('catalogue-bad/stale'), /stale/));
test('atmosphere entry with < 3 intensity levels is reported', () => assert.match(check('catalogue-bad/thin-intensity'), /intensity/));
test('conflict referencing unknown id is reported', () => assert.match(check('catalogue-bad/unknown-conflict'), /unknown id/));
test('category must equal file name', () => assert.match(check('catalogue-bad/wrong-category'), /category/));
test('minTotal enforced', () => assert.match(check('catalogue-good', { minTotal: 999 }), /total/));
test('verified_on in the future is reported', () => assert.match(check('catalogue-good', { today: new Date('2020-01-01') }), /future/));
