# Security

## Credentials

Never commit a Wagglet MCP token. The plugin declares `WAGGLET_MCP_TOKEN` as a
Cursor configuration variable and references it only through the
`${WAGGLET_MCP_TOKEN}` placeholder.

Every Wagglet MCP request rechecks the connection, Team setting, membership,
roles, and permissions. Revoke an exposed or unused token from **Profile → MCP**
in Wagglet.

## Reporting a vulnerability

Please use this repository's private GitHub security-advisory reporting flow.
Do not disclose credentials, private task contents, or an unpatched
vulnerability in a public issue.
