# Thorough Review

- tier: COMPLEX (12781 tokens, 8 modules)
- rung: paseo
- families: openai (Sol Latest for every reviewer and verifier, at the user's request)
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation and commit trailers
- labels: single-family, same-family pair
- failed: none
- scope: 9 plugin files against `1787804`, including uncommitted changes; 89 tooling files under `.specify/` left out

Every finding was raised and verified by openai (Sol Latest), each time by a fresh agent.

## Confirmed

- **03** `errors:skills/grfp/references/state.md:166` (**Critical**): an interrupted copy of `README.md` can leave a partial `README.baseline.new.md`, which the next run keeps and trusts. If the author has since shortened `README.md` to exactly that text, publishing replaces it without asking. Both verifiers confirmed.
- **08** `tests:specs/001-resumable-readme-workflow/quickstart.md:123` (Important): no case accepts the refresh when a phase is run directly, so a direct run that goes on with stale facts would pass. One verifier confirmed.

## Disputed

- **01** `code:skills/grfp/references/state.md:59` (**Critical**): a waiting draft can reach publishing although `README.baseline.md` is missing or unreadable. Raised by code, the second code pass and errors.
  - Confirmed: step 2 gives no instruction to stop when the comparison is impossible, so step 3 can overwrite edits without the question FR-011 requires.
  - Refuted: step 5 covers the failure of any step, including step 2, so publishing stops before the write.
- **04** `errors:skills/grfp/references/state.md:231` (**Critical**): step 2 has no outcome for a comparison that fails before the write.
  - Confirmed: `README.md` can be readable while the baseline is not, and nothing says to stop before the write.
  - Refuted: step 5 covers "any step above", including step 2.
- **02** `errors:skills/grfp/references/state.md:131` (**Critical**): rebuilding an unreadable result can leave old approvals in force if the first write fails. Both verifiers refuted it: the promise to run again does fail, but no new draft was saved, so the old approvals still match the saved results (FR-006). Listed here because a refuted Critical is never dropped.
- **06** `errors:skills/grfp/references/state.md:240` (Important): if deleting a leftover baseline fails after approval, the instructions contradict each other.
  - Confirmed: the record already says `approved` while publishing counts as unfinished, and a later run can reuse the old baseline.
  - Refuted: the conflict is real but minor. The files are normally gone before approval.
- **09** `tests:specs/001-resumable-readme-workflow/quickstart.md:107` (Important): the interrupted phase 2 approval case does not check the private items.
  - Confirmed: an empty first write would still pass, and the second write could then remove the only copies.
  - Refuted: line 94 already checks both private items after a mixed approval.

## Refuted

- **05** `code:skills/grfp/references/state.md:132` (Important): a commit made while a phase runs hides stale research. The spec measures changes from the time of saving (US1 scenario 5, FR-007).
- **07** `errors:skills/grfp/references/state.md:237` (Important): a failed `cp` can go unreported. Step 5 covers any failed publishing step.

## Unverified

None.

## Earlier findings

Judged by the reviewers, not by the one who made the changes. Every reviewer that judged a finding marked it resolved.

| Finding | Judged by | Result |
| --- | --- | --- |
| G1 existing files not read before Write | code, code-2 | resolved |
| G2 a `cmp` error looks like a mismatch | code, code-2, errors | resolved |
| G3 deleted branch or damaged parent repository looks normal | code, code-2, errors | resolved |
| G4 unreadable result has no state | code, code-2, errors | resolved |
| G5 no test for fact sources and confidence | tests, code-2 | resolved |
| G6 no test for the commit warning on a direct run | tests, code-2 | resolved |
| G7 refused README write followed by `cp` (Critical) | code, code-2, errors | resolved |

## Advisory

Not verified. None of these affects the gate. Alignment and comments reported no findings.

types:

- `skills/grfp/references/state.md:59` (Important): an approved roadmap that still holds private items is not treated as damaged.
- `skills/grfp/references/state.md:56` (Important): `approved` with `checked: no` counts as valid.
- `skills/grfp/references/state.md:57` (Important): same as 01.

simplify:

- `skills/grfp/references/state.md:77` (Important): the rows at lines 77 and 79 describe the same save. Merge them.
- `skills/grfp/references/state.md:233` (Suggestion): split publishing step 3, with a table for the `cmp` results.
- `skills/deep-dive/SKILL.md:23` (Suggestion): steps 3 and 4 repeat the checklist.

## Tasks

T001 to T013 are marked done: 12 found, 1 partial. T011 is partial because it still says `cmp -s`, while the shared rule and its contract now use plain `cmp`.

Gate: blocked by 1 confirmed Critical
