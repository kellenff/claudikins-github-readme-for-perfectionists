# Findings: tests

## 1
- severity: Important
- location: skills/grfp/references/state.md:218
- claim: No case checks that declining the overwrite question leaves the author's edited `README.md` and the phase status alone.
- evidence: The rule says "If declined, leave the file and the status alone", but the item 2 cases in `quickstart.md` lines 84-87 all end at "asked before the edit is replaced" or "asked first". A run that asks and then overwrites anyway, losing uncommitted edits, or records `approved`, passes all four. T061 repeats the same cases and adds only an unwritable `README.md`, so no open task covers the decline (rating 7).

## 2
- severity: Important
- location: skills/grfp/references/state.md:179
- claim: No case checks that a mixed reply such as "approved, but change the intro" is treated as a change request.
- evidence: The rule covers this reply and `spec.md` line 44 makes it an acceptance scenario, but no `quickstart.md` case or evaluation gives one. Line 84 sends a change request and an approval as separate replies. A phase 5 that applies the change and publishes text the author has not seen would pass every listed check, and no open task adds the case (rating 7).

## 3
- severity: Important
- location: skills/crystal-ball/SKILL.md:26
- claim: No negative case checks that an unclear answer to "Which items may be public?" is not taken as approval.
- evidence: The skill says "ask again" and that no item is public unless the author says so, but the only cases are clear answers: "Mark one of three roadmap items public" (`quickstart.md` line 94) and one item left unmarked in the release runs (line 112). A run that reads "looks good" as "all public" would put private items in `2-roadmap.md` for later phases and still pass. The answer "none" is also untested (rating 7).

## 4
- severity: Important
- location: skills/grfp/references/state.md:187
- claim: No case stops phase 2 between its two ordered approval writes, which is the failure the ordering exists to handle.
- evidence: The text promises that after the first write alone, `2-roadmap.md` "is still a complete draft and is shown again". The interruption cases in `quickstart.md` cover other points: line 88 (phase 5 after `outdated`), line 89 (phase 2 after `outdated`) and line 96 (during the audit). Line 94 checks only the completed result. Reversed writes, which could lose the unmarked items, would pass (rating 6).

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:107
- claim: The out-of-order cases never use an earlier result that is a valid `draft` or `outdated`.
- evidence: `quickstart.md` lines 62-63 use a missing earlier result and line 66 uses an invalid status. A phase that checks only that the earlier file exists and is well formed would pass all three, yet run on unapproved or stale work, against "if an earlier result is not `approved`, name it and its state ... and stop" (rating 4).

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:114
- claim: No case approves a phase that was run directly and checks that it stops and shows the next command.
- evidence: `quickstart.md` section 3 resumes through `grfp`, and the direct runs in section 4 lines 62, 63 and 66 stop before running. The branch without `--from-grfp`, required by FR-009, therefore has no expected result. T012 and T018 check that the printed commands exist, not that the phase stops after approval (rating 4).

## 7
- severity: Suggestion
- location: skills/grfp/references/state.md:41
- claim: Damage detection is tested only for an invalid `status` and a missing phase 5 file, not for the other required fields.
- evidence: `quickstart.md` lines 66 and 100 both set `status: done`, and line 65 removes a file. No case has a missing `commit`, an invalid `updated` date or a `phase` that does not match the file, although lines 38-41 and 59 of `state.md` make each of these damage that must be named (rating 4).

## 8
- severity: Suggestion
- location: skills/grfp/references/state.md:211
- claim: The argument cases omit declining `--restart`, an unknown argument, and `--status` after a declined refresh.
- evidence: `quickstart.md` line 101 covers only a confirmed restart, and section 3 step 4 checks only that `--status` writes nothing. No case expects state to stay in place after a "no", the valid arguments to be listed for an unknown one (line 212), or "refresh declined" to be shown (line 201). T061 adds only `--resume` with nothing saved (rating 4).
