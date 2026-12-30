# Findings: code-2

Reviewed both plugin manifests, LICENSE, the four named skills, the extraction checklist and the shared state guide against `1787804014348f04fb24ce4908a3dfd61d0d7fd6`. Checked the project constitution, completed tasks and manual cases.

## 1
- severity: Critical
- location: skills/grfp/references/state.md:242
- claim: Phase 5 can publish and approve draft text the author never saw.
- evidence: Confidence 96. Step 9 in `skills/pen-wielding/SKILL.md:67` shows the draft and waits. If someone edits `README.draft.md` during that wait, publishing checks only the saved `checked` value and the reply at line 237. With an unchanged root README, step 3 can write the edited draft and compare it against that same edited file. A match lets step 4 record approval. This violates FR-005 and FR-011 even with the author's agreement to continue unchecked. Keep the exact text shown, compare the saved draft against it before publishing and use the approved text for both write paths. If the draft changed, reset `checked`, check again and ask for approval of the new text.

## 2
- severity: Important
- location: skills/grfp/references/state.md:117
- claim: A resumed draft can reach the approval question before the author agrees to continue without the checker.
- evidence: Confidence 89. The draft row at line 106 directs the phase to show the draft for approval. Line 117 requires checking first, but `skills/pen-wielding/SKILL.md:16` runs all of “Starting a phase” before step 1 and stops if it asks a question. Step 1 is where the missing checker triggers the consent question. This conflicts with line 189 and FR-033. With the checker still absent under T011, a saved `no-agreed` draft exposes the conflict on every resume. Have the start table select the resume path only. Run step 1 before showing the draft and reserve the approval question for step 9.

## Earlier findings
- J1: resolved - Lines 245–248 require showing the difference and obtaining consent before the fallback copy, with renewed consent if the file changes again.
- J2: resolved - Lines 241–242 send a disappearance back to step 2, which requires asking about deletion. Quickstart line 133 covers this timing.
- J3: resolved - Lines 133–135 move the unreadable result aside before updating later results. Quickstart line 130 checks recovery after the next write fails.
- J4: resolved - Lines 61–62 and 87–88 treat an unreadable draft as damage even with an approved record. Quickstart line 131 checks the status report.
- J5: resolved - Lines 214–215 require reporting the read error and stopping when the file determines whether to warn. Status reports the error without stopping.
- J6: resolved - Quickstart line 128 locks only the existing private roadmap and requires the full public-facing draft to remain pending.
- J7: resolved - Quickstart line 129 starts with an old private item and requires an empty private roadmap after all items become public.
