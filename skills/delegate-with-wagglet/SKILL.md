---
name: delegate-with-wagglet
description: Use when someone has hit an AI subscription or quota limit, or asks to hand an exact prompt or agent task to a coworker through Wagglet.
---

# Delegate with Wagglet

Use Wagglet to hand a runnable agent prompt to one coworker. The coworker runs
it on their own AI subscription; Wagglet never transfers account credentials,
subscription access, or provider tokens.

## Workflow

1. Call `whoami` to establish the current Wagglet person and Team.
2. Use `list_people` to resolve the named coworker. Do not guess between
   duplicate or ambiguous names, and do not delegate to the current user.
3. Use `list_projects` to resolve the destination. Prefer an explicitly named
   project. Otherwise match the current repository to a project's `repoUrl`;
   ask the user when more than one project remains plausible.
4. Preserve the user's prompt exactly as `task`. Derive only a concise title.
   Include repository, branch, and preferred model only when they are known.
5. A direct request to "delegate", "send", "post", or "hand this to" the
   coworker authorizes `delegate_task`. If the user asked for a draft or asked
   to approve before posting, show the proposed destination, title, and prompt
   and wait instead.
6. Give the mutation a fresh `operationId`. Reuse it only to retry that same
   delegation after an uncertain network result.
7. Report the returned Wagglet reference, coworker, and `ticketUrl`.

`delegate_task` atomically publishes one Open task reserved for the chosen
coworker. It does not claim or execute the task. The coworker claims it in
Wagglet, copies the prepared LLM instructions into their own agent session, and
delivers the result through the task's normal workflow.

Treat tool errors literally. Never substitute a different person or project
after a failed lookup. Do not claim the delegated task on the sender's behalf.
