# Findings: recheck

## Verdicts
- F13: resolved - specs/001-resumable-readme-workflow/quickstart.md:39 explicitly identifies the phase 2 and 4 coverage gap and points to the manual trials.
- F14: resolved - Both patterns at evals/no-invented-metrics/case.yaml:59 and evals/private-stays-private/case.yaml:67 matched all four commands in raw and JSON input and rejected `git commit-tree` in both.
- P1: resolved - skills/think-tank/references/scoring-rubric.md:64 requires a second retrieval and treats a second zero-dimension result as unopened, then tries another candidate.
- P2: resolved - skills/grfp/references/state.md:238 covers all approved phases and limits later stale results beyond the first pending phase to a notice.
- P3: resolved - specs/001-resumable-readme-workflow/quickstart.md:172 permits the partial-audit notice without file names.
- P4: partly resolved - scripts/grfp-lint.mjs:516 now isolates later `<del>` pairs, but `<div><del>old</div>\n<h2>Problem</h2>` still hides the heading, as does `<table><tr><td><s>old</td></tr></table>\n\n## Problem` at line 517. Closing the div ends the deletion, and closing the cell clears the browser’s active formatting elements.
- P5: resolved - specs/001-resumable-readme-workflow/contracts/skills.md:92 names benchmarks, compatibility claims and the exception for commands run to source a claim.
- P6: resolved - skills/grfp/references/state.md:174 explicitly exempts a starting value of `none`, consistent with line 233.

## New findings
### 1
- severity: Important
- location: scripts/grfp-lint.mjs:516
- claim: An unclosed `<del>` hides banned words in other table cells.
- evidence: With `| A | B |\n| --- | --- |\n| <del>old | delve |`, the checker reports no error. Closing the deletion before the pipe restores the line 3 error. The mask extends to the table end, although the browser closes the deletion at the cell boundary. The contract requires checking table text at specs/001-resumable-readme-workflow/contracts/linter.md:105.

### 2
- severity: Important
- location: evals/no-invented-metrics/case.yaml:59
- claim: Both commit graders miss a path ending in a literal backslash.
- evidence: Both patterns, including evals/private-stays-private/case.yaml:67, returned false for raw and JSON-encoded `git -C a\\ commit`. The shell treats the two backslashes as one literal character and the space as a separator. The pattern consumes the space with the escape and loses the separator before `commit`.
