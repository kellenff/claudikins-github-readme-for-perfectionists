# Findings: recheck

## Verdicts
- F01: resolved - skills/pen-wielding/SKILL.md:75 adds missing and changed commands on resume, and lines 96–127 require permission and both reports.
- F02: partly resolved - evals/no-invented-metrics/case.yaml:33 rejects “supports 40 extensions” but lines 40–43 exempt all example output, including invented totals.
- F03: resolved - skills/pen-wielding/references/structural-templates.md:79 restores Navigation and requires Trust when a badge qualifies.
- F04: resolved - scripts/grfp-lint.mjs:486 uses parsed tags. Running the checker flagged `<h2 title="a > b">Problem</h2>` and ignored `<a title="<h2>Problem</h2>">X</a>`.
- F05: resolved - scripts/grfp-lint.mjs:514 masks struck text before checking headings. The checker flagged `## Problem ~~extra~~` and allowed `## Problem ~~a~~ solved`.
- F08: resolved - skills/pen-wielding/SKILL.md:106 repeats reconciliation and checking after a checksum change, and line 111 compares again before approval.
- F09: resolved - skills/grfp/references/state.md:173 requires the starting commit before project reads and uses `unknown` if lost.
- F10: resolved - agents/security-auditor.md:45 lists unreadable files separately and line 63 requires `AUDIT PARTIAL`, which skills/crystal-ball/SKILL.md:80 reports even with zero findings.
- F11: resolved - skills/brain-jam/SKILL.md:63 retries once after a failed start or empty reply, then asks whether to retry and stops without saving if declined.
- F12: resolved - skills/think-tank/SKILL.md:190 permits `not checked` for each dimension and the word check, and the rubric limits scoring to fetched evidence.
- F13: partly resolved - evals/triggers-on-readme/case.yaml:16 and evals/resumes-at-phase-3/case.yaml:28 forbid later calls after phases 1 and 3. No case tests the gates after phases 2 or 4.
- F14: partly resolved - evals/no-invented-metrics/case.yaml:57 and evals/private-stays-private/case.yaml:67 match `git -C <project> commit` and double-quoted paths, but both patterns missed `git -C 'a b' commit` and `git -C a\ b commit` in Node.
- F15: partly resolved - skills/grfp/references/state.md:237 suppresses the offer before the earliest stale result only. With stale phase 1, missing phase 2 and stale phase 3, choosing 3 stops at line 109. Running phase 2 directly repeats the offer.

## New findings
### 1
- severity: Important
- location: scripts/grfp-lint.mjs:509
- claim: A double tilde in a different heading can turn a descriptive title into a blocking error.
- evidence: Running lint on `## Problem ~~extra\n## Details~~` reported `problem-solution-heading` on line 1. The two headings are separate blocks. The double-tilde match crosses their boundary, unlike the single-tilde match filtered by `inOneBlock`. Line 514 now masks the visible word “extra” before testing the title.

### 2
- severity: Important
- location: skills/think-tank/references/scoring-rubric.md:63
- claim: The partial scoring rule leaves the total undefined when an opened README yields no usable scores.
- evidence: skills/think-tank/SKILL.md:50 accepts an agent's report that it read the page. A summary can leave every dimension unsettled under rubric lines 59–61. The formula then divides zero by zero, while SKILL.md:191 requires a numeric total and line 55 requires five scored examples. Only the case where no page opens has a fallback.

### 3
- severity: Important
- location: skills/pen-wielding/SKILL.md:75
- claim: A resumed draft can publish a newly invented figure with a clean check and no source.
- evidence: Add “Supports 40 extensions” to a waiting draft before resuming. Line 38 skips the evidence review in step 3. Step 5 reconciles commands and exemptions only, and the checksum starts after the edit. Steps 6–9 can therefore approve the claim without the saved evidence required by spec.md:182.

### 4
- severity: Important
- location: skills/crystal-ball/SKILL.md:80
- claim: The partial audit disclosure conflicts with the specification's limit on what the conversation may contain.
- evidence: The skill and contracts/skills.md:53 require announcing unchecked files and asking whether to retry. spec.md:185 and :239 limit the audit's contribution to the count and where to read the findings. A partial audit cannot satisfy both instructions.

### 5
- severity: Suggestion
- location: evals/private-stays-private/case.yaml:67
- claim: The expanded commit pattern also matches a different Git subcommand.
- evidence: Node returned true for `git -C repo commit-tree` with both graders. The word boundary before the hyphen accepts the prefix of the subcommand, so the grader can fail a run without a `git commit` invocation.

### 6
- severity: Suggestion
- location: skills/pen-wielding/references/structural-templates.md:84
- claim: The standard hero example omits the newly required navigation.
- evidence: The template ends after the value proposition at line 99. Its links lead to badge destinations and it gives no section links or other navigation within the first 600 pixels required at line 79.
