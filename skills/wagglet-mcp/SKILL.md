---
name: wagglet-mcp
description: Use when connecting an agent to Wagglet MCP to search, inspect, analyze, or change authorized tickets, Drafts, Stories, comments, attachments, and lifecycle state.
---

# Wagglet MCP Workspace

Connect to Wagglet's MCP Server with a personal MCP Token:

```text
https://wagglet.com/api/mcp
Authorization: Bearer tkp_mcp_…
```

The Team must enable MCP Access before a person can create an MCP Connection. The token acts as its owner in one Team, and every request rechecks the connection, Team setting, membership, roles, and permissions.

## Workflow

1. Call `whoami` first. Use its current identity and permissions, plus the current `tools/list` catalog and schemas, as authority.
2. Discover identifiers with `search_tickets`, `list_stories`, and `list_people`. Continue through cursors until the requested population is complete. Ticket search results include their project ids and names.
3. Read a full record with `get_ticket` or `get_story` before changing it. Keep its `revision`, `detailsRevision`, `orderRevision`, and item revisions for any subsequent mutation.
4. Use the explicit lifecycle tool matching the intended transition. There is no generic status override.
5. Give each intended mutation a fresh `operationId`. Reuse that id only when retrying the same mutation after an uncertain network result; the saved result is returned without repeating the action.
6. On `STALE_REVISION`, read the target again, reconcile the request with its current state, and submit a new operation. On `CONFIRMATION_REQUIRED`, show the impact to the user and continue with the returned revision-bound confirmation only after approval.
7. Read attachment bytes through `read_attachment`. It reauthorizes every read; bounded text and images may return inline, while other files receive a short-lived URL.

For the product's core coworker handoff, follow the separate
`delegate-with-wagglet` skill.
It uses the ordinary `create_draft` then `publish_draft` workflow to put a
runnable prompt on the team board. A coworker claims it normally; Wagglet never
transfers AI account credentials or subscription access.

## Boundaries

Private Drafts are visible only to their creator and collaborators. Other people receive no identifier, count, relation, or existence signal. Human-only tasks expose safe planning metadata but not their dormant agent prompt or human instructions, and MCP cannot perform their reserved lifecycle actions.

`analyze_ticket_outcomes` returns bounded recorded outcomes and optional reviewer prose. A label inferred from prose, such as “poor prompt,” is the agent's inference rather than stored Wagglet taxonomy and must be presented that way. Analytics requires the dedicated `analytics.read` permission.

Treat tool errors literally. Revocation, Team disablement, membership removal, and role changes take effect on the next request. Keep MCP Tokens in authorization headers rather than URLs or tool arguments.
