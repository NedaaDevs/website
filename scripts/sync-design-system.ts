// The site ships this copy so CI and Docker build without the sibling repo.
// NEDAA_DESIGN_SYSTEM=../design-system bun run ds:sync
import { cp, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const from = resolve(process.env.NEDAA_DESIGN_SYSTEM ?? '../design-system');
const to = resolve('src/design-system');

const FILES: [string, string][] = [
  ['dist/tokens.css', 'tokens.css'],
  ['css/components.css', 'components.css'],
];

await mkdir(to, { recursive: true });
for (const [src, dest] of FILES) {
  await cp(resolve(from, src), resolve(to, dest));
  console.log(`ds: ${dest}`);
}
