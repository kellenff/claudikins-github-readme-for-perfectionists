# Findings: recheck

## Verdicts
- F02: resolved - The judge now fails invented line totals shown as output and only exempts numbers inside example commands, not all example output (evals/no-invented-metrics/case.yaml:32-45).
- F13: partly resolved - Graders now assert that phases 1 and 3 wait for approval (evals/triggers-on-readme/case.yaml:16-21, evals/resumes-at-phase-3/case.yaml:28-33), but phases 2 and 4 still have no self-approval evaluation, and neither README.md:160-164 nor spec.md:232 discloses that remaining gap, so the text is not honest about it.
- F14: partly resolved - The pattern now matches `git -C 'a b' commit`, `git -C a\ b commit` is still missed because the YAML pattern's `\\\\.` requires two literal backslashes, and `git commit-tree` is now rejected; `git -C 'a'\''b' commit` also fails (evals/no-invented-metrics/case.yaml:59, evals/private-stays-private/case.yaml:67).
- F15: resolved - Commit warning now considers only results through the first unapproved phase, so stale phase 1 with missing phase 2 and stale phase 3 warns only about phase 1 and cannot offer the dead-end phase 3 refresh (skills/grfp/references/state.md:238-240).
- N1: resolved - Strikethrough is confined to each paragraph, heading or table block, and struck text is masked before headings are checked; the new regression tests pass (scripts/grfp-lint.mjs:508-520, scripts/grfp-lint.test.mjs:43-45).
- N2: resolved - scoring-rubric.md defines the total over scored dimensions with no total when none is scored, and the sheet and blueprint template accept `not checked` and state how many of seven were scored (skills/think-tank/references/scoring-rubric.md:57-65,198,209; skills/think-tank/SKILL.md:190-191).
- N3: resolved - Step 5 now checks every number, benchmark, compatibility claim and comparison in the draft, including a resumed draft, and records or removes unsourced ones (skills/pen-wielding/SKILL.md:72-82).
- N4: resolved - The partial-audit notice is now permitted in FR-017 and FR-046, research R4 no longer requires a complete audit, and the auditor, crystal-ball and contracts agree on `AUDIT PARTIAL` and "Not checked" (specs/001-resumable-readme-workflow/spec.md:185,239; specs/001-resumable-readme-workflow/research.md:39-41; agents/security-auditor.md:45-63; skills/crystal-ball/SKILL.md:77-81).
- N5: resolved - The start-of-run commit rule now explicitly excepts a re-run for a single change, matching the rule that such a change keeps its old `commit` (skills/grfp/references/state.md:173-176).
- N6: resolved - A failing `cksum` now stops with the file and error named, and the step 8/9 retry paths only run on a successful differing checksum, so there is no loop between steps 5 and 8 (skills/pen-wielding/SKILL.md:72-74,111-116; skills/grfp/references/state.md:262-263).
- N7: resolved - The hero requirements and standard template now include navigation, defined as one line of links to the README's main sections (skills/pen-wielding/references/structural-templates.md:79-80,100,103).

## New findings
### 1
- severity: Important
- location: skills/grfp/references/state.md:238-240 (also specs/001-resumable-readme-workflow/contracts/state.md:163-165)
- claim: The new commit-warning filter suppresses the warning and refresh offer when no unapproved result is left, or when only later results are stale, contradicting FR-007, User Story 1 scenario 5 and the README.
- evidence: state.md says "Consider only the results up to and including the first phase that is not `approved`... If no such result is left, do not warn, ask or record anything", but spec.md:37 says a resume after a new commit warns and offers a refresh, FR-007 at spec.md:172 says the workflow MUST warn when the current commit differs from the recorded one, and README.md:152 promises a warning and offer whenever the commit changed since a saved result. With all five phases approved at commit A, then a new commit B and resume, state.md suppresses the warning while those three texts promise it; the same happens to stale approved phases 2-3 when phase 1 is damaged (quickstart.md:108 expects no refresh).

### 2
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:167
- claim: The release-run privacy checklist omits the newly permitted partial-audit notice, so a correct `AUDIT PARTIAL` conversation does not match the checklist.
- evidence: quickstart.md:167-168 says the main conversation received only `AUDIT DONE` or `AUDIT PARTIAL`, the number of findings and the path; skills/crystal-ball/SKILL.md:80-81 requires the skill to also say that some files could not be checked, and FR-017 at spec.md:185 and FR-046 at spec.md:239 now allow that notice.

### 3
- severity: Suggestion
- location: scripts/grfp-lint.mjs:513-516
- claim: An unclosed `<del>` or `<s>` earlier in the file now masks all later heading text, hiding `problem-solution-heading` errors.
- evidence: `elements(prose, 'del', true)` and `elements(prose, 's', true)` return a range to the end of the file for an unclosed tag, and headingSource masks all of `struck` before headingText runs. `lint("<del>foo\n\n## Problem", lexicon)` and `lint("a <s>x\n\n## Problem", lexicon)` return no `problem-solution-heading`, whereas the old code checked heading text from `uncommented` and reported it; this also reintroduces cross-block strikethrough masking that N1's `inBlocks` change removed for `~~`.

### 4
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/contracts/skills.md:91-93
- claim: The updated `pen-wielding` contract step 5 still says to check only numbers and comparisons, dropping the skill's benchmarks and compatibility claims.
- evidence: skills/pen-wielding/SKILL.md:80 says "Compare every number, benchmark, compatibility claim and comparison in the draft", while contracts/skills.md:92 says "Ask for the source of every number or comparison that has none saved"; a hand-added compatibility claim without a number, such as "Runs on Windows", is covered by the skill but not the contract. The contract also omits the skill's exception "not if it was run to source a claim" for removing command entries (skills/pen-wielding/SKILL.md:76-78).
