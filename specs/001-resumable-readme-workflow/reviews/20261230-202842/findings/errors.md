# Findings: errors

## 1
- severity: Critical
- location: skills/grfp/references/state.md:131
- claim: Rebuilding an unreadable result can leave stale downstream approvals in force.
- evidence: Step 1 skips the current result if it is unreadable. If the first downstream write fails, line 139 stops the save before any status changes. Once permissions are restored, the original approval and all later approvals can be read again. Line 134 promises a rerun, but the next selection can report completion.
- recommendation: Require a durable indication of the rerun before invalidating later results. If the current file cannot be read, stop and ask the author to restore access first.
- example: “Cannot read 1-facts.md. Restore read access and rerun phase 1 before continuing.”

## 2
- severity: Critical
- location: skills/grfp/references/state.md:59
- claim: A phase 5 record can pass validation with a missing or unreadable required baseline.
- evidence: Lines 59–60 and 85–86 check the record and draft for paired existence. A readable approved record with a missing baseline marked `file` can still yield “done.” A waiting draft with a missing baseline also lacks the original text needed for the edit warning in step 2 of publishing.
- recommendation: Check any required baseline for readability. Name the failing file and stop publication until the author restores it or starts a new run.
- example: “5-record.md says baseline: file, but README.baseline.md is missing. Restore the original copy or rerun phase 5.”

## 3
- severity: Critical
- location: skills/grfp/references/state.md:166
- claim: A failed baseline copy can leave partial text that the next run silently trusts.
- evidence: A copy interrupted by a full disk or an I/O error can leave README.baseline.new.md behind. Line 139 stops that attempt, but lines 166–168 reuse any existing copy. If the author subsequently edits README.md to match the truncated copy, publishing sees a match and skips the warning.
- recommendation: Stage the copy under a temporary name and promote it only after a successful copy. Report the failed operation and retry from the source.
- example: “Copy README.md to a temporary file. On success rename it to README.baseline.new.md. On failure report the error and stop.”

## 4
- severity: Critical
- location: skills/grfp/references/state.md:231
- claim: The prepublication check leaves read and comparison failures indistinguishable from a safe overwrite.
- evidence: Step 2 gives a decision for differences but none for an unreadable baseline, a failed comparison or an inaccessible README.md. Step 3 handles a failed Read of an existing README.md and the comparison after Write. Neither establishes that the earlier comparison succeeded before overwriting the file.
- recommendation: Require a conclusive result for every comparison used to authorize publication. Stop on access errors and name the affected path.
- example: “If comparing README.md with README.baseline.md fails, report the error, keep the draft and stop before Write.”

## 5
- severity: Important
- location: skills/grfp/references/state.md:240
- claim: A cleanup failure after approval leaves contradictory publication instructions.
- evidence: Step 4 saves approved status before deleting pending baseline files. If deletion fails, line 139 requires a stop and step 5 says publishing is unfinished. The record is already approved, so the next selection can report completion and a later run can reuse the leftover baseline under line 166.
- recommendation: Complete cleanup before saving approval so the draft remains resumable on failure.
- example: “Remove pending baseline files. If removal fails, name the file and retry cleanup before approval. Otherwise save status: approved.”

## 6
- severity: Important
- location: skills/grfp/references/state.md:237
- claim: The fallback can conceal a failed copy when the destination bytes match.
- evidence: A copy can return an error after transferring the data, for example on close. Step 3 checks the second comparison and linter but gives no branch for a failed cp. The general stop rule at line 139 covers operations in .grfp/, while this copy writes README.md. Step 5 broadly covers failures, but without checking the copy result a matching comparison can lead to approval despite the error.
- recommendation: Check the copy result independently and report the failure before proceeding.
- example: “If cp returns nonzero, report its diagnostic and go to step 5. Only compare again after a successful copy.”

## Earlier findings
- G2: resolved - Lines 235–239 reserve the fallback for exit 1 and send comparison errors to step 5.
- G3: resolved - Lines 202–206 require a warning whenever a saved result records a commit and Git fails, including the deleted branch and damaged parent cases.
- G4: resolved - Lines 59–60 classify an unreadable result as damaged and lines 109–110 require the filename and read error.
- G7: resolved - Lines 234–236 prohibit another write after a refused or failed Read or Write and require a successful Write before comparison.
