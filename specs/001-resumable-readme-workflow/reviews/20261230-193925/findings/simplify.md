# Findings: simplify

## 1
- severity: Important
- location: skills/deep-dive/references/what-to-extract.md:204
- claim: A second template ("Research Parameters") and a README-section mapping compete with the single phase 1 output template; remove both.
- evidence: Lines 204-230 say "Before writing, capture context" with their own `### Research Parameters` block and map findings to README sections. The "Output template" (from line 254) has no place for either, `skills/deep-dive/SKILL.md` says to work through every section that applies, and phase 1 writes no README. T009 asks for one output template.

## 2
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:20
- claim: Workflow steps 2-4 repeat the checklist that step 1 already tells the model to work through; drop them.
- evidence: "Scout Structure", "Identify Configuration" and "Extract Entry Points" are covered by sections 1 and 2 of `what-to-extract.md`, with fuller file lists than the three short ones here.

## 3
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:37
- claim: "6. Chat History Context" is a stray second copy of section 8 of the checklist; merge it there when T027 rewrites both.
- evidence: The heading is numbered 6 in a file with no sections 1-5, and its "README Implications" table (lines 58-66) matches the one at `what-to-extract.md:242-250` almost row for row. T027 makes the history opt-in but does not ask for the two copies to be merged.

## 4
- severity: Suggestion
- location: skills/grfp/SKILL.md:36
- claim: `grfp` restates rules that `state.md` owns; delete the copies.
- evidence: "Do this for a waiting draft too" and "This skill never shows a phase's result, asks its approval question or changes a status" (line 41) repeat `state.md` "Choosing the next phase" ("even for a waiting draft"; "`grfp` never shows a result, asks a gate question or changes a status itself"). The skill already reads `state.md` at step 1, and tasks.md says "One owner per rule".

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:104
- claim: The file states some of its own rules twice.
- evidence: "Revising a saved draft changes no other result's status and not the baseline" (line 146) covers the same ground as "Revising a waiting draft in reply to the author is not a new run..." (line 104) and, for the baseline, "Revising or resuming never changes it" (the last line of "Publishing"). In "Commit warning", "It starts at once without checking again" is repeated by the last bullet, which says a phase checks only when run without `--from-grfp` and `--rerun`.

## 6
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:18
- claim: Two sentences add nothing and can go.
- evidence: "State rules are in `state.md`, under the section named in each step" follows the instruction at line 13 to read `state.md`, and several steps name no section. In step 10 (line 72), "Never commit" repeats item 5 of "Publishing (phase 5)", which the same step says to follow.
