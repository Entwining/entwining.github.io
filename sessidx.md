# Sessidx

You settled it with Claude Code. Now you’re in Codex and can’t remember why. Sessidx lets either agent search the conversations on your Mac.

## Which result says why?

You remember two names. The search finds three lines in one conversation. Open them.

```text
sessidx search 'Redis SQLite'
```

### Line 6 · [main 9f3e2a1] Replace Redis session cache with SQLite

**Line 5 · Call of Bash**

```text
git commit -m 'Replace Redis session cache with SQLite'
```

**Line 6 · Result of Bash**

```text
[main 9f3e2a1] Replace Redis session cache with SQLite
```

The commit went through. It doesn’t say why.

### Line 5 · git commit -m 'Replace Redis session cache with SQLite'

**Line 4 · Result of Bash**

```text
src/cache/store.ts:12: import Redis from 'ioredis'
```

**Line 5 · Call of Bash**

```text
git commit -m 'Replace Redis session cache with SQLite'
```

**Line 6 · Result of Bash**

```text
[main 9f3e2a1] Replace Redis session cache with SQLite
```

This is the command that made the commit. Still no reason.

### Line 2 · Decision: switch the session cache from Redis to SQLite…

**Line 1 · User:** The cache layer keeps timing out under load. Should we keep Redis?

**Line 2 · Assistant:** Decision: switch the session cache from Redis to SQLite with WAL, because the deployment is single-host and Redis adds an extra failure point.

**Line 3 · Call of Bash**

```text
rg -n redis src/cache
```

Here it is. The app ran on one host.

[Sample](https://github.com/Entwining/sessidx#find-the-conversation)

What if you add a second server? [Check whether the reason still holds](https://entwining.github.io/sessidx/find-a-decision.md).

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
