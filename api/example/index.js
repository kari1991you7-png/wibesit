const express = require('express');
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');
const yaml = require('yaml');

const app = express();
app.use(express.json());

// load MCP context (prefer env vars for secret values)
const ctxPath = path.join(__dirname, '..','..','.mcp','context.yaml');
let mcp = null;
try {
  const content = fs.readFileSync(ctxPath, 'utf8');
  mcp = yaml.parse(content).mcp;
  // allow overriding token from env
  if (process.env.MCP_TOKEN) mcp.token = process.env.MCP_TOKEN;
} catch (e) {
  console.warn('Could not load MCP context:', e.message);
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/mcp-info', async (req, res) => {
  if (!mcp || !mcp.server) return res.status(400).json({ error: 'MCP context not configured' });
  try {
    if (!mcp.token) return res.status(400).json({ error: 'MCP token missing (set MCP_TOKEN)' });
    const r = await fetch(`${mcp.server}/api/status`, {
      headers: { Authorization: `Bearer ${mcp.token}` }
    });
    const data = await r.json();
    res.json({ upstream: data });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Example API listening on ${port}`));
