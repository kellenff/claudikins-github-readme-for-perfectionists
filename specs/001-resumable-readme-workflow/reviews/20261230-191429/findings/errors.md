# Findings: errors

## 1
- severity: Important
- location: skills/pen-wielding/SKILL.md:77
- claim: Step 10 always ends by saying that `README.md` is written, even when the write failed or the author declined to replace a changed file.
- evidence: Lines 77-78 say "Follow "Publishing (phase 5)" ... Then show the lists ... and say that `README.md` is written but not committed", with no condition. `skills/grfp/references/state.md:218` ("If declined, leave the file and the status alone") and `:223` ("If the write failed, say so and keep the draft") both return to this step without a written file. The author can be told of a success that did not happen.

## 2
- severity: Important
- location: skills/grfp/references/state.md:221
- claim: A publish that fails after `README.md` was already changed is reported as a failed write, and nobody tells the author that the file changed or where the original is.
- evidence: Line 219 writes `README.md` first. Lines 221-222 then treat a remaining difference, or a linter error on the written file, as "a failed write", and line 223 only says "say so and keep the draft". `README.md` can then be partly or fully overwritten while the message says that the write failed. No step mentions restoring it or names `.grfp/README.baseline.md`, which holds the copy from the start of the run.

## 3
- severity: Important
- location: skills/grfp/references/state.md:126
- claim: There is no rule for a failed write, copy, delete or move inside `.grfp/`, so a phase can go on to its gate question, or start phase 1, after its state was not saved.
- evidence: "Saving a new draft" (lines 126-140) covers only interruption ("If this is interrupted, the same phase runs again"). Approval (lines 177-188), `--restart` (line 211) and setting `5-record.md` to `approved` (line 223) have no failure branch either. The only write failure handled anywhere is `README.md`. On a full disk or a read-only `.grfp/`, nothing tells the skill to stop, name the file and say that the result or approval was not saved.

## 4
- severity: Important
- location: skills/grfp/references/state.md:192
- claim: Every Git failure becomes `none`, which turns off the commit warning without telling the author.
- evidence: "Current commit: `git -C <project> rev-parse --verify -q HEAD`. Any failure means `none`", and lines 193-194 warn only when neither commit is `none`. The expected cases are no repository and no commits yet. The same rule hides Git not being installed, a "dubious ownership" refusal, a denied command and a damaged repository. A result saved then records `commit: none`, so it never causes a warning later, even after Git works again.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:59
- claim: The definition of damage leaves out a file that exists but cannot be read, and that case has no message.
- evidence: Lines 59-60 list only "A missing or invalid field" and a record or draft without its partner. The Damaged state edge case in `spec.md` also counts "a result that cannot be read" and requires telling the author which result. Under this text, a permission or read error can be taken for "missing", so the phase runs again without explaining why.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:217
- claim: Publishing does not say what to do when the baseline that it compares with is missing.
- evidence: Line 217 asks before overwriting only if `README.md` "differs from the baseline and from the draft, or was created or deleted". With `baseline: file` in the record but no `README.baseline.md`, that test cannot be made, and lines 59-60 do not count this as damage. The check that protects the author's later edits has no defined result, such as asking.

## 7
- severity: Suggestion
- location: skills/grfp/references/state.md:174
- claim: A linter that passes the start check but fails when it runs has no path to the author.
- evidence: Lines 171-172 depend on whether the author agreed to continue unchecked, but lines 174-175 ask that only when `pen-wielding` starts, "before drafting or showing anything". `skills/pen-wielding/SKILL.md:23` tests only the Node.js version and that the file exists. If the script then crashes or exits 2, the question was never asked, and no rule says to show the error and ask now.

## 8
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:82
- claim: The GitHub issues check is skipped without a word when the issues cannot be reached.
- evidence: The line says "User-requested features (check GitHub issues if accessible)". Neither the workflow nor the output template (lines 85-101) has a place to say that a source was not checked. The author cannot tell "no requests found" from a missing `gh`, an expired login or a network error.
