# Rexume

Stay in one chat while other agents do the work. Rexume gives each agent its own pane in the Rex terminal and brings the answers back to you.

## One bug, two agents

A photo gallery sometimes opens a blank page. Follow 27 seconds of a recording.

### 0:02 Ask

**You:** Next sometimes opens a blank page. Use Rexume to have Codex find the cause while Pi writes a failing test. Fix the bug, then ask the same Pi session to rerun the test.

**Claude Code:** I'm starting Codex on the diagnosis and Pi on a failing test now.

### 0:12 Split

**Pi**

```text
const next = nextPage(photos, 1, 2);
assert.equal(next, null);
```

**Claude Code:** Codex traced the empty-page bug to the Next check using <= instead of <…

Two agents, two answers. Pi has a test that fails and Codex knows why.

### 0:24 Fix

**Claude Code**

```text
return next < photos.length ? index + 1 : null;
```

**Pi:** The unchanged suite now passes: 3 tests, 3 passed, 0 failed. On the last full page Next returns null instead of an index with no photos, so it no longer opens a blank page.

The Pi session that wrote the test also checks the fix.

### 0:27 Report

**Claude Code:** The same Pi session reran its test after the fix and reports all 3 tests passing. I also ran the tests myself and got the same result. Codex's and Pi's tabs are still open.

You never left the first chat.

[Recording](https://github.com/Entwining/rexume/issues/87)

Next opens an empty page, but the tests pass. [Try the bug yourself](https://entwining.github.io/rexume/first-task.md), then hand it to two agents.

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
