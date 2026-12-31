# Findings: errors

## 1
- severity: Important
- location: skills/grfp/references/state.md:241
- claim: An edit to `README.md` made after the change check but before the Read tool call is overwritten without asking.
- evidence: Step 3 orders the actions as: check whether the file changed since step 2, then "read it with the Read tool now", then Write. The Write tool only rejects changes made after that Read, so an edit that lands between the check and the Read is accepted as the current version and replaced. Nothing says to compare the text just read with what step 2 compared, and the later `cmp` only compares the written file with the draft, so it exits 0. The window is short, but the loss is silent. Reading first and doing the comparison after the Read would close it.

## 2
- severity: Important
- location: skills/grfp/references/state.md:252
- claim: When `README.baseline.md` is unreadable, the recovery that publishing recommends can fail at the same file, after it has already made the waiting draft outdated.
- evidence: Step 2 of publishing sends an unreadable baseline to step 5, which advises running phase 5 again with `--rerun` if the copy is lost. That run first sets `5-record.md` to `outdated` (line 133), then must "Copy `README.baseline.new.md` over `README.baseline.md`" (line 148). A plain copy onto a file without read and write permission (such as the `chmod 000` case) fails, and line 143 then stops the run. The rename rule for unreadable files (lines 133-135) covers only the numbered results and `README.draft.md`, not baseline files. The author followed the advice, still cannot publish, and an `outdated` draft is no longer offered for approval (line 197). Step 5 does not say to restore access or remove the file first.

## 3
- severity: Important
- location: skills/grfp/references/state.md:207
- claim: A result saved while Git was failing records `commit: none`, which silently disables the staleness warning for that result even after Git works again.
- evidence: "If it fails, the commit is `none`" also applies to abnormal failures once the author agrees to go on, and line 136 saves the current commit in the result. Lines 212-213 warn only for a result that "records a commit other than `none`", so this result is never compared again. The author is told only that changes "since the saved results cannot be detected", not that results saved now stay unchecked later. The saved value is the same as for a project without Git, so neither `--status` nor a later session can tell the failure apart from the normal case.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:231
- claim: `--status` has no instruction to name the file and the read error, or the invalid field, for a damaged result.
- evidence: The row lists only "status, date and commit warning per phase, and the next phase". The rule to name the error is in "Starting a phase" (line 111) and in step 5 of `skills/grfp/SKILL.md:29`, but `skills/grfp/SKILL.md:25` says "`--status` ends here" at step 2. The quickstart case for an unreadable `README.draft.md` expects `--status` to name the file and the error.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:143
- claim: The general rule for a failed write, copy, delete or move does not tell the author what to do next.
- evidence: It requires the file, the error and what was not saved, then stops. It does not require saying how to recover, such as restoring access to the named file and which command to run again. A locked `private-roadmap.md` or a kept but unreadable `README.baseline.new.md` (line 171) therefore produces the same stop on every attempt, with no next step.

## 6
- severity: Suggestion
- location: skills/grfp/SKILL.md:24
- claim: The stop rule for guide files covers only a refused read, not a missing file or another read error.
- evidence: It says "If the read is refused, name that file and stop". The phase skills use the same condition (`skills/deep-dive/SKILL.md:14`, `skills/crystal-ball/SKILL.md:14`, `skills/pen-wielding/SKILL.md:14`), although they add "Never continue without its rules". `grfp` has no such sentence, so with an incomplete install nothing explicitly stops it from choosing a phase without the state rules. "Refused or fails" would cover both.

## 7
- severity: Suggestion
- location: skills/grfp/SKILL.md:31
- claim: Nothing says what to do when the call to the phase's skill is refused or fails.
- evidence: Step 6 only says to call the skill with the Skill tool. The quickstart (section 6) lists starting `pen-wielding` as a permission prompt, so a refusal is an expected event. There is no instruction to name the skill, say that the phase did not start, and show the full command to run it.

## 8
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:38
- claim: A source file that exists but cannot be read, or a command that fails, can be recorded as if the information did not exist.
- evidence: The only rule is "If something cannot be found, list it as missing", and `skills/deep-dive/references/what-to-extract.md:231` says to write "none found" for an empty section. Neither separates "not there" from "could not be read" or asks for the error, so a permission error on a config file can become a false "none found" that later phases treat as an approved fact.

## Earlier findings
- J1: resolved - on `cmp` exit 1, step 3 now shows the difference and asks before the `cp`, and asks again if the file changes before the copy (state.md:245-246). Finding 1 is a different window, before the write.
- J2: resolved - step 3 repeats step 2 if `README.md` "changed, appeared or disappeared" (state.md:241), and a failed read goes to step 5.
- J3: resolved - the phase's own result is handled first, and an unreadable one is renamed, so its old approval cannot return if a later write fails (state.md:133-135).
- J4: resolved - an unreadable `README.draft.md` makes the phase 5 result damaged, and choosing a phase now checks that it can be read (state.md:62, 87-88). Finding 4 covers only the missing error detail in `--status`.
- J5: resolved - an unreadable `declined-commits` now names the file and the error and stops, while `--status` shows the error without stopping (state.md:214-215).
