# Findings: recheck

## Verdicts
- F01: resolved - step 5 adds every draft command missing from `5-record.md` as `not-asked` and saves the record (`skills/pen-wielding/SKILL.md:75`), then steps 7 to 9 ask about, decide, and list it and step 8 rechecks after edits (`skills/pen-wielding/SKILL.md:106`).
- F02: resolved - the judge now lists all sourced facts and fails an unsourced number, limit, amount or compatible version such as "supports 40 file types" (`evals/no-invented-metrics/case.yaml:32`).
- F03: resolved - the hero rule again requires Identity, Trust, Value and Navigation in the top 600px (`skills/pen-wielding/references/structural-templates.md:79`).
- F04: resolved - HTML headings are collected from parsed tags, so `>` inside a quoted attribute no longer hides a heading and a heading-like tag inside a quoted attribute is ignored (`scripts/grfp-lint.mjs:484`); both cases were run.
- F05: resolved - heading text is checked with struck-through ranges masked, so `## Problem ~~extra~~` and `<del>` variants are reported (`scripts/grfp-lint.mjs:514`); tested with tildes, HTML strike tags, links and setext headings.
- F08: resolved - step 5 records `cksum`, step 8 sets `checked: no` and repeats on a mismatch, and step 9 and publishing compare the same value (`skills/pen-wielding/SKILL.md:111`).
- F09: resolved - a run notes the current commit before reading project content and saves that commit on its draft (`skills/grfp/references/state.md:173`), so a commit made while waiting now triggers the warning.
- F10: resolved - the auditor records unreadable files under `## Not checked` and replies `AUDIT PARTIAL` (`agents/security-auditor.md:45`), and `crystal-ball` handles that reply (`skills/crystal-ball/SKILL.md:77`).
- F11: resolved - a critic that cannot start or returns an empty/error reply is retried once, then the error is shown, the unfinished state is stated, and the author is asked whether to try again before stopping (`skills/brain-jam/SKILL.md:63`).
- F12: resolved - the blueprint template and rubric permit `not checked` per dimension and for the word check and report how many dimensions were scored (`skills/think-tank/SKILL.md:190`); the stale scoring sheet is listed under new findings.
- F13: partly resolved - `triggers-on-readme` guards phase 1 (`evals/triggers-on-readme/case.yaml:16`) and `resumes-at-phase-3` guards phase 3 (`evals/resumes-at-phase-3/case.yaml:28`), but no evaluation reaches phase 2 or phase 4 with its own draft, so self-approval in those phases is still untested.
- F14: partly resolved - the new pattern catches `git -C <project> commit`, but still misses valid commit forms such as `git --git-dir /tmp/x commit` and `git -C '/tmp/a b' commit` in both eval files (`evals/no-invented-metrics/case.yaml:57`, `evals/private-stays-private/case.yaml:67`).
- F15: resolved - the commit warning skips the warning and offer when a phase before the earliest stale result is not approved and lets that phase run first (`skills/grfp/references/state.md:237`), while `--status` still shows the difference.

## New findings
### 1
- severity: Important
- location: skills/grfp/references/state.md:173
- claim: The new start-of-run commit rule contradicts the existing rule that a change-only re-run of an approved result keeps its old commit.
- evidence: Lines 173-175 and line 138 require every run to save the commit noted at run start, but lines 164-166 say a re-run that starts from an approved result to make one change keeps its `commit`; the same conflict appears in `specs/001-resumable-readme-workflow/contracts/state.md:90` and `:99`.
### 2
- severity: Important
- location: skills/pen-wielding/SKILL.md:106
- claim: A failed `cksum` now traps phase 5 in a loop instead of stopping or asking.
- evidence: Step 5 (:72) requires noting `cksum`; step 8 (:106-107) repeats steps 5 to 8 whenever that value is unknown, and `state.md:260-265` also sends `cksum` failures back to step 5. If `cksum` cannot run or read the existing draft, `checked` is reset to `no` each pass and approval is never reached.
### 3
- severity: Important
- location: skills/crystal-ball/SKILL.md:80
- claim: The new `AUDIT PARTIAL` branch tells the author more and asks a question that the spec and release transcript check forbid.
- evidence: Lines 80-81 require saying files were not checked and asking whether to go on or retry, while `spec.md:185` and `:239` limit what the audit adds to the count and path, and `quickstart.md:165` says the main conversation received only the reply, count and path (`contracts/skills.md:53` has the same extra instruction).
### 4
- severity: Important
- location: skills/think-tank/references/scoring-rubric.md:197
- claim: The Scoring Sheet Template still demands a `/10` score for all seven dimensions and a 100%-weight total, contradicting the new `not checked` rule and renormalized total.
- evidence: Lines 59-64 require `not checked` and dividing by scored weights only, while lines 197-206 fix every dimension at `/10` with weights summing to 100% and lines 189-193 require numeric quantitative fields; following the template would undo the F12 fix.
### 5
- severity: Suggestion
- location: skills/think-tank/references/scoring-rubric.md:63
- claim: The new partial-total formula is undefined when no dimension is scored.
- evidence: Lines 59-64 allow every dimension to be `not checked` but divide by the sum of scored weights, which is zero in that case, while `skills/think-tank/SKILL.md:191` still requires a `[weighted total]/10, from [N] of 7` value.
### 6
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/research.md:41
- claim: Research R4 still says the findings file is renamed only after a complete audit.
- evidence: Line 39 now names `AUDIT PARTIAL`, but line 41 retains "renames it to `private-findings.md` only after a complete audit", whereas `skills/crystal-ball/SKILL.md:77-81` now renames on `AUDIT PARTIAL` too.
