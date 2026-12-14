import { fileURLToPath } from 'node:url';
import { loadCatalogue, validateCatalogue } from './lib/catalogue.mjs';

const dir = fileURLToPath(new URL('../catalogue', import.meta.url));
const errs = validateCatalogue(loadCatalogue(dir), { minTotal: 150 });
if (errs.length) {
  console.error(errs.join('\n'));
  process.exit(1);
}
console.log('catalogue valid');
