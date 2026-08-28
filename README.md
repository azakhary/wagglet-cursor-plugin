# Wagglet for Cursor

**Hit your AI subscription limit? Delegate the exact task to a coworker.**

Wagglet lets Cursor publish your prompt as an ordinary team task so a coworker
can claim it and carry it through delivery. Each person uses their own
AI subscription. Wagglet does not share provider accounts, credentials, API
keys, or subscription access.

## The thirty-second workflow

Ask Cursor:

> I have hit my Codex subscription limit. Use Wagglet to publish the prompt
> below as a task in the Token Sharing project so a coworker can claim it:
>
> _your exact prompt_

Cursor creates a normal Wagglet Draft and publishes it to the team board. A
coworker claims it, copies the prepared LLM instructions into their own agent
session, and delivers the result through Wagglet. There is no special
delegation object or reserved recipient.

If that coworker also uses Cursor with this plugin installed, the
`wagglet-task-handoff` skill handles their side: it reads the bounded task
context, keeps the read-only credential out of URLs, stays inside the task's
scope, and waits for the separate **Deliver — copy report prompt** before
reporting the result.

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

> I have hit my subscription limit. Use Wagglet to publish this prompt as a
> task in _project_ so a coworker can claim it: _prompt_.

## What the plugin contains

- A remote Streamable HTTP MCP connection to `https://wagglet.com/api/mcp`.
- `delegate-with-wagglet` — publish an exact prompt as an ordinary coworker task
  when you hit your subscription limit. This is the sending half.
- `wagglet-task-handoff` — run a task you claimed from a coworker and deliver the
  result. This is the receiving half, and it mirrors the canonical skill published
  at <https://wagglet.com/skill.md>.

Both halves matter in Cursor. The person who runs out of quota publishes the task
here; the coworker who claims it also works in Cursor, pastes the copied
instructions, and needs the agent to treat the bounded `tkp_read_` credential
correctly and wait for the separate delivery prompt.

This repository contains only public plugin configuration, documentation, and
skills. The hosted Wagglet service is maintained separately.

## Security and privacy

Never commit an MCP token. Revoke a token from **Profile → MCP** in Wagglet if
it is exposed or no longer needed. See [SECURITY.md](SECURITY.md), the
[Wagglet Privacy Policy](https://wagglet.com/privacy), and
[Wagglet Terms](https://wagglet.com/terms).

## License

The files in this plugin repository are available under the [MIT License](LICENSE).
