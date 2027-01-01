# Wagglet for Cursor

[Wagglet](https://wagglet.com) is a shared task tracker for people and AI
agents. This plugin connects Cursor to Wagglet’s hosted MCP server. Ask Cursor
to find a decision in your team’s meeting transcripts, draft a ticket from it,
or pick up a fix that came back from review.

The included [handoff skill](skills/delegate-with-wagglet/SKILL.md) also lets
you give a teammate the exact prompt you were working on. They can claim the
task and continue in Cursor, Claude Code or Codex using their own account.

## Try a task that failed review

In the [interactive example](https://wagglet.com/how-it-works#example), a
player reconnects and sees a reward twice. The balance only changed once.
The first fix passes the reconnect test but fails when the player reopens
the screen.

Try this in a fresh Cursor chat with a ticket **from your own team**.
Replace `#123` with its number.

> Read Wagglet ticket #123 and its review history. What did the reviewer
> see that the original tests missed? Find the decision in our notes or
> meeting transcripts and link the source. Tell me how to reproduce the
> failure. Flag anything you couldn’t verify. Leave the ticket unchanged.

## Hand off an exact prompt

For a draft you can check before publishing, replace the project name and
example prompt below.

> Use Wagglet to create a private draft in the Mobile project. Keep the
> following prompt verbatim and give me the draft link. Do not publish it.
>
> Reproduce the repeated reward animation after reconnecting. Leave payout
> logic unchanged. Test reopening the screen and earning a second, distinct
> reward. Attach the test output and a recording for QA.

When you’re ready, ask Cursor to publish that draft. The task opens on the
team board for a teammate to claim. You can follow the delivery and review
on the same ticket.

[Compare task trackers for coding agents](https://wagglet.com/compare) or
[explore the MCP tools and setup guide](https://wagglet.com/docs/mcp).

## Requirements

- A [Wagglet](https://wagglet.com) account and team membership.
- MCP access enabled in team settings.
- A personal token from **Profile → Connections → LLM tools over MCP** in Wagglet.

The token begins with `tkp_mcp_` and acts as you in one team. Wagglet checks
your current permissions on every request.

## Install for local testing

Clone this repository and link it into Cursor’s local plugin directory.

```bash
git clone https://github.com/azakhary/wagglet-cursor-plugin.git
mkdir -p ~/.cursor/plugins/local
ln -s "$(pwd)/wagglet-cursor-plugin" ~/.cursor/plugins/local/wagglet
```

Reload Cursor, open **Customize → Plugins → Wagglet → Configure**, and enter
the MCP token copied from Wagglet. Keep the token out of chat and project files.
Check that Cursor is connected to the right team before creating any tasks.

> Call Wagglet’s `whoami` tool. Show me the account and team. Make no changes.

## What the plugin contains

- A remote Streamable HTTP MCP connection to `https://wagglet.com/api/mcp`.
- A focused skill for publishing an exact prompt as an ordinary coworker task.

This repository contains only public plugin configuration, documentation, and
skills. The hosted Wagglet service is maintained separately.

## Security and privacy

Never commit an MCP token. Revoke it from **Profile → Connections → LLM tools over MCP** if
it is exposed or no longer needed. See [SECURITY.md](SECURITY.md), the
[Wagglet Privacy Policy](https://wagglet.com/privacy), and
[Wagglet Terms](https://wagglet.com/terms).

## License

The files in this plugin repository are available under the [MIT License](LICENSE).
