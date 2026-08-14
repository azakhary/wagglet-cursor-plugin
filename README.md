# Wagglet for Cursor

**Hit your AI subscription limit? Delegate the exact task to a coworker.**

Wagglet lets Cursor package your prompt as a team task, reserve it for one
coworker, and track it from claim through delivery. Each person uses their own
AI subscription. Wagglet does not share provider accounts, credentials, API
keys, or subscription access.

## The thirty-second workflow

Ask Cursor:

> I have hit my Codex subscription limit. Use Wagglet to delegate the prompt
> below to Artur in the Token Sharing project:
>
> _your exact prompt_

Cursor resolves the coworker and project, then publishes a Wagglet task
reserved for that person. The coworker claims it, copies the prepared LLM
instructions into their own agent session, and delivers the result through
Wagglet.

## Requirements

- A [Wagglet](https://wagglet.com) account and Team membership.
- MCP Access enabled for the Team.
- A personal MCP Connection token from **Profile → MCP** in Wagglet.

The token begins with `tkp_mcp_`, acts as you in one Team, and is reauthorized
against current membership, roles, permissions, and Team settings on every
request.

## Install for local testing

Until the Marketplace listing is approved, clone this repository and link it
into Cursor's local plugin directory:

```bash
git clone https://github.com/azakhary/wagglet-cursor-plugin.git
mkdir -p ~/.cursor/plugins/local
ln -s "$(pwd)/wagglet-cursor-plugin" ~/.cursor/plugins/local/wagglet
```

Reload Cursor, open **Customize → Plugins → Wagglet → Configure**, and enter
the MCP token copied from Wagglet. The secret is stored in Cursor's plugin
configuration; it is never committed to this repository.

Verify the connection with:

> Use Wagglet to tell me who I am. Read-only.

Then try:

> I have hit my subscription limit. Use Wagglet to delegate this prompt to
> _coworker_ in _project_: _prompt_.

## What the plugin contains

- A remote Streamable HTTP MCP connection to `https://wagglet.com/api/mcp`.
- A focused skill for delegating an exact prompt to a coworker.
- The broader Wagglet MCP safety and workspace workflow.

This repository contains only public plugin configuration, documentation, and
skills. The hosted Wagglet service is maintained separately.

## Security and privacy

Never commit an MCP token. Revoke a token from **Profile → MCP** in Wagglet if
it is exposed or no longer needed. See [SECURITY.md](SECURITY.md), the
[Wagglet Privacy Policy](https://wagglet.com/privacy), and
[Wagglet Terms](https://wagglet.com/terms).

## License

The files in this plugin repository are available under the [MIT License](LICENSE).
