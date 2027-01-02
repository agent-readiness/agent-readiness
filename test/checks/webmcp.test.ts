import { expect, test } from 'bun:test';

import webmcp from '../../src/checks/webmcp';
import { client, response, target } from './_helpers';

test.each([
  ['<script>document.modelContext.registerTool({})</script>', 'pass'],
  ['<script>navigator.modelContext.registerTool({})</script>', 'pass'],
  ['<p>nothing here</p>', 'warn'],
])('webmcp: %s', async (html, status) => {
  const http = client((url) => (url.includes('/.well-known/') ? response(404, '') : response(200, html)));
  expect((await webmcp.run(target, http, { verifySkillDigests: false } as never)).status).toBe(status as never);
});
