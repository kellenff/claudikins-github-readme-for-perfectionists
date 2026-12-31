# Findings: code-2

Reviewed both plugin manifests, LICENSE, the grfp, deep-dive, crystal-ball and pen-wielding prompts, and the state and extraction guides against `1787804`. Checked the earlier findings against the current quickstart and the scope of T001–T013.

## 1
- severity: Critical
- location: skills/grfp/references/state.md:225
- claim: A refused README write can trigger a shell copy that replaces the file anyway.
- evidence: Confidence 96/100. Step 3 branches on whether the files differ, without first requiring a successful Write. If the author refuses Write and the existing README differs from the draft, the instruction still calls for `cp`. This bypasses the refusal and conflicts with the unwritable README case in spec.md. Stop on refusal or write failure and reserve the copy for a successful write followed by a confirmed content mismatch.

## 2
- severity: Important
- location: skills/grfp/references/state.md:138
- claim: A first run without a README can stop while deleting a nonexistent baseline.
- evidence: Confidence 89/100. Lines 160–162 create `README.baseline.absent` when the project has no README. On a fresh run there is no `README.baseline.md` to delete. An ordinary delete fails and lines 133–134 require stopping before saving the draft. Make removal conditional on the old baseline existing or use an idempotent deletion. Quickstart line 84 requires this run to reach approval.

## 3
- severity: Important
- location: skills/grfp/references/state.md:229
- claim: A failed approval write can leave the author unaware that the README already changed.
- evidence: Confidence 88/100. After the README matches the draft, writing `5-record.md` can fail. Lines 133–134 then require an immediate stop with the state error and unsaved result. The disclosure at lines 229–231 covers a failed README write, and pen-wielding step 10 puts its summary after publishing. Require the state failure message to report the README outcome and original copy location whenever publishing has already touched the file.

## Earlier findings

- E1: resolved - grfp lines 27–32 skip normal selection for the chosen refresh and pass `--rerun`.
- E2: resolved - pen-wielding lines 79–80 condition the success message on a matching write and cover refusal and failure.
- E3: partly - state lines 229–231 cover failed README writes, but the later state write can still fail without that disclosure. See finding 3.
- E4: resolved - state lines 133–134 require stopping and reporting the file, error and unsaved work for all four operations.
- E5: resolved - state lines 196–198 require reporting unexpected Git failures and the loss of change detection.
- E6: resolved - quickstart line 104 checks the edited README, draft status and unpublished message after refusal.
- E7: resolved - quickstart line 105 checks revision, draft status and redisplay after mixed approval.
- E8: resolved - quickstart line 106 checks that “looks good” prompts another question and leaves the roadmap in draft.
- E9: resolved - quickstart line 107 interrupts approval after the private write and expects the complete draft on resume.
- E10: resolved - state lines 147–148 preserve the commit and set the date to today on revision and approval.
- E11: resolved - pen-wielding step 3 explicitly runs the checks and corrects the draft before saving.
- E12: resolved - crystal-ball step 6 delegates to state line 189, which marks every retained public item `Public: yes`.
