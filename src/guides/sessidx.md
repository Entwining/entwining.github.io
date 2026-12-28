---
title: Sessidx
description: Search local agent history on your Mac with Sessidx. Pick the search result that explains a switch from Redis to SQLite.
lead: You settled it with Claude Code. Now you’re in Codex and can’t remember why. Sessidx lets either agent search the conversations on your Mac.
---

What if you add a second server? [Check whether the reason still holds](/sessidx/find-a-decision/).

## Install

On the Apple silicon Mac where you worked, install Sessidx, index the history and link the skill for your agents. [The first index takes a few minutes](https://github.com/Entwining/sessidx#install).

```sh
brew install entwining/tap/sessidx
sessidx index
sessidx skill install
```

Open a new session and ask about something you remember.

> Use Sessidx to find when we switched from Redis to SQLite. Show me the original reason and the line that supports it.

## Privacy

Sessidx searches [logs on this Mac](https://github.com/Entwining/sessidx/blob/main/docs/cli.md#sources-and-database) and never goes online. An agent that reads a result adds it to its own conversation. Keep the index as private as the logs, since [redaction can miss sensitive text](https://github.com/Entwining/sessidx#privacy-and-limits).
