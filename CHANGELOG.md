# Changelog

## 0.1.3

- Add the `wagglet-task-handoff` skill so the coworker who claims a task can run
  and deliver it from Cursor, mirroring https://wagglet.com/skill.md.
- Validate both skills, and extend the secret sweep to `tkp_read_` and
  `tkp_live_` credentials as well as `tkp_mcp_` tokens.

## 0.1.2

- Focus the plugin on the Wagglet MCP server and the coworker handoff skill.
- Remove the broad workspace skill from this use-case-specific package.

## 0.1.1

- Clarify that coworker handoff uses ordinary Draft creation and publication.
- Remove the incorrect reserved-recipient and special delegation-action language.

## 0.1.0

- Connect Cursor to Wagglet's hosted MCP server with a per-user token variable.
- Add the focused coworker prompt-delegation workflow.
- Add the general Wagglet MCP workspace and safety workflow.
