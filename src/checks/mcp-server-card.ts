import type { Check, CheckResult, Evidence, HttpClient } from '../types';
import { fetchJsonWellKnown, isRecord, makeResult } from './_shared';

const META = {
  id: 'mcp-server-card',
  category: 'capabilities' as const,
  title: 'MCP Server Card',
  spec: { url: 'https://modelcontextprotocol.io/seps/2127-mcp-server-cards', asOf: '2027-01-02' },
};

const DRAFT_PATH = '/.well-known/mcp/server-card.json';
/** Where a server at /mcp publishes its card by default. */
const DEFAULT_PATH = '/mcp/server-card';
const CARD_TYPE = /^application\/mcp-server-card\+json/i;

/** Paths of the cards an AI Catalog lists. Only the target's own origin: a default scan contacts no other host. */
async function catalogCardPaths(origin: URL, http: HttpClient): Promise<string[]> {
  const catalog = await fetchJsonWellKnown(origin, '/.well-known/ai-catalog.json', http);
  if (!catalog.ok || !isRecord(catalog.data) || !Array.isArray(catalog.data.entries)) return [];
  const paths: string[] = [];
  for (const entry of catalog.data.entries) {
    if (!isRecord(entry) || typeof entry.url !== 'string' || !CARD_TYPE.test(String(entry.type ?? entry.mediaType ?? ''))) continue;
    try {
      const url = new URL(entry.url, origin);
      if (url.origin === origin.origin) paths.push(url.pathname + url.search);
    } catch { /* not a URL */ }
  }
  return paths.slice(0, 3);
}

/** What the final format (SEP-2127) requires and this card lacks. */
function finalProblems(card: Record<string, unknown>): string[] {
  const problems: string[] = [];
  if (typeof card.name !== 'string' || !/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/.test(card.name)) problems.push('name as "namespace/server"');
  if (typeof card.version !== 'string' || !card.version) problems.push('version');
  if (typeof card.description !== 'string' || !card.description || card.description.length > 100) problems.push('description of 1 to 100 characters');
  const remotes = Array.isArray(card.remotes) ? card.remotes : [];
  if (!remotes.some((r) => isRecord(r) && typeof r.url === 'string' && typeof r.type === 'string')) problems.push('remotes with a type and url');
  return problems;
}

const isFinal = (data: unknown): data is Record<string, unknown> =>
  isRecord(data) && ('remotes' in data || (typeof data.$schema === 'string' && data.$schema.includes('server-card.schema.json')));

const mcpServerCard: Check = {
  ...META,
  defaultEnabled: true,
  scored: true,

  async run(target, http): Promise<CheckResult> {
    const paths = [...new Set([...await catalogCardPaths(target.origin, http), DEFAULT_PATH])];
    let invalid: { message: string; evidence: Evidence } | undefined;
    for (const path of paths) {
      const r = await fetchJsonWellKnown(target.origin, path, http);
      if (!r.ok || !isFinal(r.data)) continue;
      const problems = finalProblems(r.data);
      if (problems.length === 0) return makeResult(META, 'pass', `${r.data.name} v${r.data.version} at ${path}`, r.evidence);
      invalid ??= { message: `Server Card at ${path} needs ${problems.join(', ')}`, evidence: r.evidence };
    }

    const r = await fetchJsonWellKnown(target.origin, DRAFT_PATH, http);
    if (!r.ok) return makeResult(META, 'fail', invalid?.message ?? r.reason, invalid?.evidence ?? r.evidence);
    const data = r.data as Record<string, unknown>;

    // Some sites serve the final format at the draft's address.
    if (isFinal(data)) {
      const problems = finalProblems(data);
      return problems.length
        ? makeResult(META, 'fail', `Server Card needs ${problems.join(', ')}`, r.evidence)
        : makeResult(META, 'pass', `${data.name} v${data.version} at ${DRAFT_PATH}`, r.evidence);
    }

    if (!data.transport) {
      return makeResult(META, 'fail', 'JSON parses but missing required "transport" field', r.evidence);
    }

    const serverInfo = data.serverInfo as { name?: unknown; version?: unknown } | undefined;
    if (!serverInfo || typeof serverInfo.name !== 'string' || !serverInfo.name) {
      return makeResult(META, 'fail', 'JSON missing required serverInfo.name', r.evidence);
    }

    const hasProtocolVersion = 'protocolVersion' in data && data.protocolVersion != null;
    const versionStr = serverInfo.version != null ? String(serverInfo.version) : '?';
    return makeResult(
      META,
      'pass',
      hasProtocolVersion
        ? `${serverInfo.name} (v1.json, protocol ${String(data.protocolVersion)})`
        : `${serverInfo.name} v${versionStr} (SEP-1649 / server-card-v1)`,
      r.evidence,
    );
  },
};

export default mcpServerCard;
