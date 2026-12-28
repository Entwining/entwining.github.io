---
title: Rexume
description: Ask Claude Code to split a gallery bug between Codex and Pi in Rex. Get the fix and test results back in the chat where you started.
lead: Stay in one chat while other agents do the work. Rexume gives each agent its own pane in the Rex terminal and brings the answers back to you.
---

Next opens an empty page, but the tests pass. [Try the bug yourself](/rexume/first-task/), then hand it to two agents.

## Install

You’ll need the [Rex terminal](https://www.superlogical.com/rex/docs/what-is-rex). On an Apple silicon Mac, run these where your Rex server runs. For Linux or older versions, [check the requirements](https://github.com/Entwining/rexume/blob/main/docs/setup.md#requirements) first.

```sh
brew install entwining/tap/rexume
rexume install
```

The second command adds hooks, plugins, a skill and a background job. Its Claude Code plugin can [treat a message from another session as a prompt from you](https://github.com/Entwining/rexume/blob/main/docs/usage.md#claude-code-messages).

If you use Codex, [trust the hook and turn off the shared app-server](https://github.com/Entwining/rexume/blob/main/docs/setup.md#codex). Restart your agents, then try a small job in Claude Code.

> Have Codex review my changes without editing them. Show me its pane.

## Panes

You can watch any agent work. Before you type in its pane, ask Claude to [keep it open](https://github.com/Entwining/rexume/blob/main/docs/usage.md#hand-work-to-other-agents).

After a Rex server restart, Rexume can [reopen conversations in their panes](https://github.com/Entwining/rexume/blob/main/docs/usage.md#after-a-restart). A shutdown or logout can stop some agents too early for that to work.
