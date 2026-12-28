---
title: Agent Guard
description: Pick a command an agent might run and see how Agent Guard responds. Learn how to install the hook on macOS and where its checks end.
lead: You ask for the TODOs in your project. Your agent starts searching your entire home folder. Agent Guard can stop that call before it runs.
---

A pass is silent, and your agent’s [own permission rules still apply](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#how-the-guard-decides).

## Install

You’ll need an Apple silicon Mac and permission to change your agent’s settings.

```sh
brew install entwining/tap/agent-guard
```

Nothing is checked until you add the hook. Follow the steps for [Claude Code](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-claude-code), [Codex](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-codex), [Pi](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-pi) or [Antigravity CLI](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#call-from-an-antigravity-cli-hook), start a new session and [verify that it loaded](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#verify).

## Limits

Agent Guard reads a command before it runs. It can’t see which files a script opens later, and it can miss [syntax it doesn’t recognize or calls that never reach the hook](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#known-limits). Keep your sandbox on.
