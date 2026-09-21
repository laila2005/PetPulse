#!/usr/bin/env node
/**
 * Turns maintenance mode on or off.
 *
 *   npm run maintenance:on
 *   npm run maintenance:off
 *   npm run maintenance -- status
 *
 * Edits the one flag in maintenance/config.js and then prints the commit to
 * run. It deliberately stops short of committing and pushing on your behalf:
 * pushing is what takes the live site down or brings it back, and that should
 * be a thing you type.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const configPath = join(root, 'maintenance', 'config.js');

const FLAG = /(\benabled:\s*)(true|false)/;

const action = (process.argv[2] || '').toLowerCase();
const src = readFileSync(configPath, 'utf8');
const found = src.match(FLAG);

if (!found) {
  console.error(`Could not find the "enabled" flag in ${configPath}. Edit it by hand.`);
  process.exit(1);
}

const current = found[2] === 'true';

if (action === 'status' || action === '') {
  console.log(`\nMaintenance mode is currently ${current ? 'ON' : 'OFF'}.\n`);
  console.log('  npm run maintenance:on    take the site down');
  console.log('  npm run maintenance:off   bring it back\n');
  process.exit(0);
}

if (action !== 'on' && action !== 'off') {
  console.error(`Unknown option "${action}". Use on, off, or status.`);
  process.exit(1);
}

const next = action === 'on';

if (next === current) {
  console.log(`\nMaintenance mode is already ${current ? 'ON' : 'OFF'} — nothing changed.\n`);
  process.exit(0);
}

writeFileSync(configPath, src.replace(FLAG, `$1${next}`), 'utf8');

console.log(`\nMaintenance mode: ${current ? 'ON' : 'OFF'} -> ${next ? 'ON' : 'OFF'}`);
console.log(
  next
    ? '\nThe site will show the maintenance page once this is deployed.'
    : '\nThe site will come back once this is deployed.'
);
console.log('\nPush to deploy:\n');
console.log(`  git commit -am "chore: maintenance mode ${next ? 'on' : 'off'}" && git push\n`);
