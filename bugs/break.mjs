#!/usr/bin/env node
/**
 * Breaks the shop on purpose, one known way at a time, on its own branch.
 *
 *   node bugs/break.mjs            list the bugs
 *   node bugs/break.mjs 04         make branch bug/04-price-nan and apply it
 *   node bugs/break.mjs 04 --here  apply it on the current branch, no commit
 *
 * Each bug is one exact string swap, so the repo always goes back to clean
 * with `git checkout main`.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bugs = JSON.parse(readFileSync(join(root, 'bugs/bugs.json'), 'utf8'));

const wanted = process.argv[2];
const here = process.argv.includes('--here');

if (!wanted) {
  console.log('\nTen ways this shop breaks:\n');
  for (const b of bugs) {
    console.log(`  ${b.id.padEnd(26)} ${b.title}  (caught by ${b.detectedBy})`);
  }
  console.log('\n  node bugs/break.mjs 04\n');
  process.exit(0);
}

const bug = bugs.find((b) => b.id === wanted || b.id.startsWith(`${wanted}-`));
if (!bug) {
  console.error(`No bug "${wanted}". Run without arguments to see the list.`);
  process.exit(1);
}

const path = join(root, bug.file);
const before = readFileSync(path, 'utf8');
const hits = before.split(bug.find).length - 1;
if (hits !== 1) {
  console.error(
    `Cannot apply ${bug.id}: its anchor matches ${hits} times in ${bug.file}, needs 1.\n` +
    `The file has moved on since the bug was written. Update bugs/bugs.json.`,
  );
  process.exit(1);
}

if (!here) {
  const branch = `bug/${bug.id}`;
  execSync(`git checkout -b ${branch}`, { cwd: root, stdio: 'inherit' });
}

writeFileSync(path, before.replace(bug.find, bug.replace), 'utf8');
console.log(`\nBroke it: ${bug.title}\n  ${bug.file}\n  caught by ${bug.detectedBy}`);

if (!here) {
  execSync(`git add ${bug.file}`, { cwd: root });
  execSync(`git commit -m ${JSON.stringify(`break: ${bug.title}`)}`, { cwd: root, stdio: 'inherit' });
  console.log(`\nPush it to break the live shop:\n  git push -u origin bug/${bug.id}\n`);
}
