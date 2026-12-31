# Findings: tests

## 1
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:123
- claim: The direct phase warning case leaves the acceptance path untested.
- evidence: Line 123 declines the refresh. Line 82 accepts through resume, which uses the `grfp` entry point. Under `skills/grfp/references/state.md:112` and :210, accepting a refresh when starting phase 2 directly must run the chosen phase with `--rerun` without another warning. Repeat line 123 and accept a refresh from phase 1. Check that phase 1 starts once and phase 2 does no work before approval. This catches a direct call that continues with stale facts despite the author's choice.

## 2
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:107
- claim: The interrupted approval case can pass even if the first write loses private roadmap items.
- evidence: Line 107 checks only that the complete draft reappears. Line 114 covers an all-private answer, and line 119 checks replacement of an old file. Neither checks the first write for a mixed answer. Under `skills/grfp/references/state.md:193`, mark one of three items public and interrupt after the first write. Check that `private-roadmap.md` contains exactly the other two and that `2-roadmap.md` still holds all three as a draft. This catches a partial private file while the intact draft still passes the resume check.

## Earlier findings
- G5: resolved - Quickstart line 122 checks every fact for a source and confidence and requires the unstated minimum runtime version to be listed as missing.
- G6: resolved - Quickstart line 123 starts phase 2 directly after a commit and checks for one warning before work, the recorded decline, and continuation.
