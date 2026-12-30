# Findings: tests

## 1
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:108
- claim: No test case makes the write of `README.md` itself fail during publishing (rating 7).
- evidence: `skills/grfp/references/state.md:229-231` and `skills/pen-wielding/SKILL.md:80-81` define this branch: keep the draft and status, show the error, say whether `README.md` was changed and where the baseline copy is, and say that the draft is not published. Line 108 only makes `.grfp/` read-only, line 95 covers a mismatch that a second copy repairs, and line 104 covers a declined overwrite. A regression that records `approved` or reports success after a failed or partial write would pass every case. A case could make `README.md` unwritable, approve, and expect `status: draft` plus the error and "not published".

## 2
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:62
- claim: Running a phase directly is tested only with a missing or damaged earlier result, not with one that is `draft` or `outdated` (rating 6).
- evidence: `skills/grfp/references/state.md:107` stops the phase whenever an earlier result "is not `approved`", and FR-009 says "missing or not approved". Lines 62 and 63 use a missing result, and line 66 uses `status: done`. A phase that only checks that the earlier file exists and is valid would pass these, yet build on facts or a roadmap the author never approved. For phase 2 to a later phase, that draft still contains items not marked public.

## 3
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:64
- claim: No test case runs a phase directly when its own draft is waiting, or checks that a direct run stops after approval (rating 5).
- evidence: `skills/grfp/references/state.md:104` says to show the draft and offer to run again without running, and lines 114-115 say that a phase without `--from-grfp` stops and shows the next command. Section 3 and line 64 resume only through `grfp`. A direct call that redoes the phase and replaces the waiting draft, or that continues to the next phase by itself, would break FR-009 without failing any case.

## 4
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:106
- claim: No test case answers "none" to "Which items may be public?" (rating 6).
- evidence: `skills/crystal-ball/SKILL.md:26-27` says that "none" is a valid answer, while an unclear answer is asked again. Line 106 tests only the unclear answer, and line 94 tests one public item of three. Asking forever after "none", or approving a roadmap that still lists private items, would go unnoticed. Expected: all items are in `private-roadmap.md`, and `2-roadmap.md` is `approved` with no items.

## 5
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:108
- claim: The setup "Make `.grfp/` read-only" may not cause the write failure that the case is meant to test (rating 4).
- evidence: The case does not say whether the folder, its files or both become read-only. On macOS and Linux, removing write permission from only the folder blocks creating, renaming and deleting files, but not overwriting an existing writable file in place. Approving phase 1 only changes the existing `1-facts.md`, so it can succeed. The case should name the exact command and phase, for example `chmod -R a-w .grfp`, and how to undo it.

## 6
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:101
- claim: The argument cases skip declining `--restart`, a second `--restart`, runs without state, an unknown argument, and the content of `--status` (rating 4).
- evidence: `skills/grfp/references/state.md:215-218` defines each of these. Line 101 covers only a confirmed restart, and lines 52-53 check only that `--status` changes no file. Moving state before the author confirms, nesting `archive/` inside a new archive, or omitting the next phase or "refresh declined" from the status would not be caught.

## 7
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:109
- claim: The Git failure case does not say how to cause the failure, and the normal "no repository" and "no commits" paths have no manual case (rating 3).
- evidence: Line 109 says only "Git fails for a reason other than no repository or no commits". `skills/grfp/references/state.md:196-198` names two such failures, Git missing and Git refusing the folder, but the case picks neither, so two testers may test different things. The same rule makes the two normal conditions `none` without an error, and no row in section 4 checks that they stay quiet.

## 8
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:48
- claim: No check confirms that each saved fact has a source and a confidence, or that missing information is shown first (rating 4).
- evidence: `skills/deep-dive/SKILL.md:25` and `:30-35` require this. The section 3 and 4 cases check status and resuming, and the release check at line 129 covers only numbers and comparisons that reach `README.md`. A phase 1 result with unsourced facts would pass every item 2 case.

## Earlier findings

- E6: resolved - `quickstart.md:104` declines the overwrite and expects `README.md` and `status: draft` unchanged, with a message that the draft is not published.
- E7: resolved - `quickstart.md:105` replies "approved, but change" something and expects the change, `draft` status and the result shown again.
- E8: resolved - `quickstart.md:106` replies "looks good" to the question and expects it to be asked again with `2-roadmap.md` still `draft`.
- E9: resolved - `quickstart.md:107` stops after `private-roadmap.md` is written and expects the complete draft roadmap to be shown on resume.
