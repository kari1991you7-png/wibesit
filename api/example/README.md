# Example API

This is a minimal Express example that reads MCP context from `.mcp/context.yaml` and exposes two endpoints:

- `GET /health` — returns `{ status: 'ok' }`.
- `GET /mcp-info` — queries the MCP server at `{server}/api/status` using the token from context (or `MCP_TOKEN` env var).

Quick start:

```powershell
cd api/example
npm install
# set MCP_TOKEN or edit ../../.mcp/context.yaml with your token (not recommended)
$env:MCP_TOKEN = "your_token_here"
npm start
```

Security note: Do NOT commit real tokens into version control. Use environment variables or a secrets store in CI.
