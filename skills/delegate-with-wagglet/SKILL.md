---
name: delegate-with-wagglet
description: Use when someone has hit an AI subscription or quota limit, or asks to hand an exact prompt or agent task to a coworker through Wagglet.
---

# Delegate with Wagglet

Use Wagglet to publish a runnable agent prompt as an ordinary team task. A
coworker can claim it and run it on their own AI subscription; Wagglet never
transfers account credentials, subscription access, or provider tokens.

## Workflow

1. Call `whoami` to establish the current Wagglet person and Team.
2. Resolve the destination project from the user's request or the current
   workspace context. Existing `search_tickets` results include project ids and
   names. If the project remains ambiguous, ask the user; do not guess.
3. Preserve the user's prompt exactly as `task`. Derive only a concise title.
   Include repository, branch, and preferred model only when they are known.
4. A direct request to "delegate", "send", "post", or "hand this off"
   authorizes both creating and publishing the task. If the user asked for a
   Draft or asked to approve before posting, stop after `create_draft` or show
   the proposed destination, title, and prompt first.
5. Call `create_draft` with a fresh `operationId` and the resolved project id.
6. Call `publish_draft` with the returned ticket id and revision, using a
   second fresh `operationId`. Reuse an operation id only to retry that exact
   mutation after an uncertain network result.
7. Report the new Wagglet task number and that it is Open on the team board.

This is normal Wagglet task creation, not a separate delegation feature. The
task is not assigned to a recipient. A coworker claims it in Wagglet,
copies the prepared LLM instructions into their own agent session, and delivers
the result through the normal workflow.

Treat tool errors literally. Never substitute a different project after a
failed lookup. Do not claim the task on the sender's behalf.
