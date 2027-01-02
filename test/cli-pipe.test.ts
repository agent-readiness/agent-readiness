import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, expect, test } from 'bun:test';

import { startFixtureServer } from '../testdata/fixture-server';

// The published CLI runs on Node, where process.exit() drops what a pipe hasn't read, so test a Node build.
const dir = mkdtempSync(join(tmpdir(), 'agent-readiness-cli-'));
let fixture: Awaited<ReturnType<typeof startFixtureServer>>;
beforeAll(async () => {
  const built = await Bun.build({ entrypoints: [join(import.meta.dir, '../src/cli.ts')], target: 'node', outdir: dir, naming: 'cli.mjs' });
  if (!built.success) throw new Error('build failed');
  fixture = await startFixtureServer('all-fail-spa');
});
afterAll(async () => {
  await fixture.close();
  rmSync(dir, { recursive: true, force: true });
});

const run = (reader: string) => new Promise<{ out: string; code: number | null }>((resolve) => {
  const child = spawn('bash', ['-c', `set -o pipefail; node "$0" "$1" --format json 2>/dev/null | ${reader}`, join(dir, 'cli.mjs'), fixture.url]);
  let out = '';
  child.stdout.on('data', (d) => { out += d; });
  child.on('close', (code) => resolve({ out, code }));
});

test('a slow reader gets the whole report', async () => {
  const { out, code } = await run('(sleep 2; cat)');
  expect(out.length).toBeGreaterThan(65_536);
  expect(JSON.parse(out).checks.length).toBeGreaterThan(90);
  expect(code).toBe(0);
}, 20_000);

test('a reader that stops early is not an error', async () => {
  const { code } = await run('head -c 10 >/dev/null');
  expect(code).toBe(0);
}, 20_000);
