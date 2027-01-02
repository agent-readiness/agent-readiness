# Publish an MCP Server Card

Serve a Server Card (SEP-2127) at `<mcp-url>/server-card` as `application/mcp-server-card+json`, with `$schema`, `name` as `namespace/server`, `version`, a `description` of up to 100 characters, and `remotes`. List it in `/.well-known/ai-catalog.json` with the same `type`. Describe only reachable transports and keep credentials out of the card. Verify with `agent-readiness <url> --only mcp-server-card`.
