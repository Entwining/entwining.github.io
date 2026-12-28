# Trace a commit back to the decision

A commit moved your sessions from Redis to SQLite. You’re about to add a second server. Was that choice made with one server in mind?

## What did you find?

Search for the old name and the new one. What you do next depends on what comes back.

```text
sessidx search 'Redis SQLite'
```

### Someone gives a reason

**Line 1 · User:** The cache layer keeps timing out under load. Should we keep Redis?

**Line 2 · Assistant:** Decision: switch the session cache from Redis to SQLite with WAL, because the deployment is single-host and Redis adds an extra failure point.

Check who said it. The user reported timeouts. Claude suggested SQLite and gave the reason.

### Only the commit

**Line 6 · Result of Bash**

```text
[main 9f3e2a1] Replace Redis session cache with SQLite
```

You know the change happened. Read the lines around it, then the rest of the conversation.

### The first line says INCOMPLETE or more

**Status line format**

```text
sessidx search: 0 sessions · INCOMPLETE: CAUSE; WHAT TO DO
```

In a real result, the capitals after INCOMPLETE are replaced by the cause and what to do. Do that before you trust the results. For “more”, raise --limit or narrow the search.

### Nothing useful

**Try**

```text
sessidx grep 'ioredis'
```

Try another name from the code. Grep also reads past the part of a long command result that search indexes.

This follows the [sample conversation](https://github.com/Entwining/sessidx/tree/main/tests/fixtures/readme/claude) from the Sessidx guide. For your own history, [build the index](https://entwining.github.io/sessidx.md#install) and use two names you remember.

## Read

Every result has a reference that ends in a line number. Copy all of it in place of `SESSION:LINE` to see the records on either side.

```sh
sessidx show 'SESSION:LINE' --around 1
```

## Verify

The old reason was one host. Look for anything that changed since, using the words your team would have used.

```sh
sessidx search 'SQLite (replica OR "second host")'
```

History tells you what people said. Check today’s deployment too. If both servers need the same sessions, the choice deserves another look.
