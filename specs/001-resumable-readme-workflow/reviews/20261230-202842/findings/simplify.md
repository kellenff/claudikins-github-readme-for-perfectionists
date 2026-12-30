# Findings: simplify

## 1
- severity: Important
- location: skills/grfp/references/state.md:77
- claim: Show the intermediate `outdated` state in the single row for saving a rerun.
- evidence: Line 77 takes a rerun directly from `draft` or `approved` to `draft`. Line 79 describes the same save through `outdated`. A single row showing `outdated`, then `draft`, would match the ordered writes at lines 129–134 and make the status after an interruption clear.

## 2
- severity: Suggestion
- location: skills/grfp/references/state.md:233
- claim: Split publishing step 3 into the final read, the write and a table of comparison outcomes.
- evidence: Lines 233–239 combine the retry after an edit, the Write tool failure path, three `cmp` outcomes and the conditional linter run. A table keyed by the first `cmp` exit code would make it easy to see that 0 proceeds to approval, 1 alone permits `cp` followed by another comparison and lint unless unchecked, and any other code stops publishing.

## 3
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:23
- claim: Let the extraction checklist own dependency and entry point discovery.
- evidence: Step 1 already requires every applicable checklist section. Steps 3 and 4 repeat the dependency files and entry points covered in `skills/deep-dive/references/what-to-extract.md` at lines 26–28 and 36–39. Keep the directory survey in step 2 and use the checklist for both searches so the workflow has one list to maintain.
