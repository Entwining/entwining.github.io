# Give two agents the same bug

Four photos fill two pages. Two tests pass. On page two, Next still opens an empty third page.

## The empty third page

On page two, `nextPage(photos, 1, 2)` returns `2`, the index of a page with no photos. The two tests never check a full last page. Pi’s third test will.

## Workers

You’ll need Node.js and Rex with Claude Code, Codex and Pi. [Install Rexume](https://entwining.github.io/rexume.md#install), including the Codex steps.

Save [gallery.mjs](https://entwining.github.io/examples/gallery.mjs) and [gallery.test.mjs](https://entwining.github.io/examples/gallery.test.mjs) in an empty directory and run the tests there. Expect two passes, even with the bug.

```sh
node --test gallery.test.mjs
```

Start a new Claude Code conversation in the same directory.

> Next opens a blank page with four photos at two per page. Use Rexume to have Codex find the cause without editing. In parallel, have Pi add one failing test in gallery.test.mjs and run it. Keep both workers available. Show me Pi’s pane and wait for me before fixing anything.

The wait matters. If the fix lands first, Pi’s new test passes on its first run and you never see it catch the bug.

## Pane

In Pi’s pane, look for a failure on the last full page. The function returns `2` where the test expects `null`. An import error means something else went wrong, so ask Claude to have Pi check the file names.

## Result

Go back to Claude once Codex’s diagnosis and Pi’s failing test agree.

> Fix only gallery.mjs. Ask the same Pi session to rerun all three tests. Bring me the changed line and the test results here.

The fix is one character. `next <= photos.length` becomes `next < photos.length`, and all three tests pass. When you’re done, ask Claude to release both workers.
