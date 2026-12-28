---
title: Trace a commit back to the decision
description: Work out what to do with each kind of Sessidx result, open the exact record and check whether the original reason still applies.
lead: A commit moved your sessions from Redis to SQLite. You’re about to add a second server. Was that choice made with one server in mind?
---

This follows the [sample conversation](https://github.com/Entwining/sessidx/tree/main/tests/fixtures/readme/claude) from the Sessidx guide. For your own history, [build the index](/sessidx/#install) and use two names you remember.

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
