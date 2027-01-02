import { expect, test } from 'bun:test';

import mcpServerCard from '../../src/checks/mcp-server-card';
import { client, response, target } from './_helpers';

const CARD = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'com.example/docs',
  version: '1.0.0',
  description: 'Search the docs.',
  remotes: [{ type: 'streamable-http', url: 'https://example.com/mcp' }],
};
const CARD_TYPE = 'application/mcp-server-card+json';
const catalog = (url: string) => ({ specVersion: '1.0', entries: [{ identifier: 'urn:air:example.com:mcp:docs', type: CARD_TYPE, url }] });

/** Serves JSON files by path and records what was requested. */
async function run(files: Record<string, unknown>) {
  const seen: string[] = [];
  const http = client((url) => {
    seen.push(url);
    const file = files[new URL(url).pathname];
    return file ? response(200, JSON.stringify(file), 'application/json') : response(404, '');
  });
  return { ...(await mcpServerCard.run(target, http)), seen };
}

test('passes for a SEP-2127 card at the default address', async () => {
  expect(await run({ '/mcp/server-card': CARD })).toMatchObject({ status: 'pass', message: 'com.example/docs v1.0.0 at /mcp/server-card' });
});

test('finds the card through the AI Catalog', async () => {
  const r = await run({ '/.well-known/ai-catalog.json': catalog('https://example.com/tools/card'), '/tools/card': CARD });
  expect(r).toMatchObject({ status: 'pass', message: 'com.example/docs v1.0.0 at /tools/card' });
});

test('does not follow a catalog entry to another host', async () => {
  const r = await run({ '/.well-known/ai-catalog.json': catalog('https://elsewhere.test/card') });
  expect(r.status).toBe('fail');
  expect(r.seen.every((url) => url.startsWith('https://example.com/'))).toBe(true);
});

test('says what a SEP-2127 card is missing', async () => {
  const r = await run({ '/mcp/server-card': { ...CARD, name: 'docs', description: 'x'.repeat(101) } });
  expect(r).toMatchObject({ status: 'fail', message: 'Server Card at /mcp/server-card needs name as "namespace/server", description of 1 to 100 characters' });
});

test('accepts the final format at the draft address', async () => {
  expect((await run({ '/.well-known/mcp/server-card.json': CARD })).status).toBe('pass');
});
