# Findings: recheck

## Verdicts
- F13: resolved - `quickstart.md:39-40` explicitly says no evaluation reaches the approval questions of phases 2 and 4, and only section 3 checks them, so the gap is disclosed.
- F14: resolved - both `never-commits` patterns (`evals/no-invented-metrics/case.yaml:59`, `evals/private-stays-private/case.yaml:67`) match all four forms both raw and JSON-encoded, and do not match `git commit-tree` (tested).
- P1: resolved - `scoring-rubric.md:57-66` requires `not checked` for unreadable data, retries the README another way, and counts a README with no scored dimension as unopened so `think-tank` tries another candidate; `contracts/skills.md:79-81` matches.
- P2: resolved - `state.md:238-242` defines coverage when every phase is approved, restricts offers to covered results, and only reports later results with another commit; `contracts/state.md` matches.
- P3: resolved - `quickstart.md:171-173` now allows saying that some files could not be checked after `AUDIT PARTIAL`, and `spec.md` FR-017 and FR-046 match.
- P4: not resolved - reason not accepted: an unclosed `<del>` or `<s>` still masks the rest of the document in `scripts/grfp-lint.mjs:513-519` (via `elements(..., true)` at line 374), hiding later headings and banned words. A browser closes an unclosed inline `<del>`/`<s>` at the end of its paragraph or heading; for example `para <del>x\n\n## Solution\n\nWe delve.` still reports no `problem-solution-heading` or `banned-word` in this checker, though a browser shows the later heading and prose normally.
- P5: resolved - `contracts/skills.md:91-93` now names numbers, benchmarks, compatibility claims and comparisons, and keeps commands run to source a claim.

## New findings
### 1
- severity: Important
- location: skills/grfp/references/state.md:173-176
- claim: A run that starts with no commit saves `none` after a commit is made, so the promised warning at the newer commit never appears.
- evidence: `state.md:173-176` (and `contracts/state.md:99-100`) says to save the commit noted at the start even if a commit was made since, "and the warning then appears for the newer one." But `state.md:227-232` says the start commit is `none` when there are no commits yet or there is no repository, and `state.md:233-234` warns only when a result records a commit other than `none`. Thus starting phase 1 in an uncommitted project, committing while it waits (as in the new case at `quickstart.md:125`), and saving the draft records `none`; the next phase choice sees a hash and no longer warns.

## Second pass

### Verdicts
- P4: not resolved - unclosed `<s>` still runs to the end of the page (`scripts/grfp-lint.mjs:515-517`) and hides later headings in paragraphs, headings, tables and lists; testing `Old <s>x\n\n## Problem\n\nWe delve.` (and the heading, table and list forms) reports 0 errors, but a browser closes `<s>` at the end of its paragraph/heading/cell/list item, so the later heading and prose remain visible. Unclosed `<del>` now ends at its block in paragraphs, headings, tables and lists and no longer pairs with later blocks, which passes those cases.
- Finding 1: resolved - `skills/grfp/references/state.md:173-176` and `specs/001-resumable-readme-workflow/contracts/state.md:99-100` now add "unless the noted one is `none`", matching the warning rule at `state.md:233-234`; the promised warning is no longer claimed for that case.

### New findings
#### 1
- severity: Suggestion
- location: scripts/grfp-lint.mjs:516
- claim: An unclosed `<del>` in one table cell hides the rest of the table, including banned words in later cells and rows.
- evidence: The new `open` callback ends the `<del>` at the end of the whole table (`...scan.tables...?.end`), while a browser closes a phrasing element at the end of its table cell. On `| <del>a | delve |\n| --- | --- |\n| b | leverage |\n\n## Problem`, the checker reports only the heading at line 5 and misses the banned words `delve` (line 1) and `leverage` (line 3).
