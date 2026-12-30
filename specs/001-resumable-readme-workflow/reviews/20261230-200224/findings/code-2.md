# Findings: code-2

Reviewed both plugin manifests, LICENSE, the four listed skills and both references against `1787804014348f04fb24ce4908a3dfd61d0d7fd6`. Checked the workflow against the constitution, the completed tasks and the quickstart cases.

## 1
- severity: Important
- location: skills/grfp/SKILL.md:34
- claim: The final approval sends control back to `grfp` even though phase 5 must end the workflow.
- evidence: Confidence 89. Step 6 passes `--from-grfp` to every phase, and line 34 directs every approved phase to call `grfp` again. After publishing, that call starts at step 1 and can offer another run or restart under `state.md:91`, or issue a new commit warning before reaching that choice. US1 scenario 7 requires the workflow to stop after publication. Limit the return to phases 1–4 and have phase 5 end with its final summary.

## 2
- severity: Important
- location: skills/grfp/references/state.md:227
- claim: The publishing fallback leaves a comparison error indistinguishable from a confirmed byte mismatch.
- evidence: Confidence 84. Step 3 uses silent `cmp -s` to decide whether to overwrite the file again. Exit 1 means the files differ, while an exit above 1 means the comparison failed, for example because the draft could not be read. The prompt gives no error branch for either comparison. Treat exit 0 as equality, allow `cp` only on the first exit 1, and send comparison errors to step 5 with the diagnostic.

## Earlier findings

- F1: resolved - `state.md:226–228` sends a failed or refused Write directly to step 5 and forbids another write.
- F2: resolved - `state.md:138–139` deletes the old baseline only if it exists.
- F3: resolved - `state.md:231–234` routes a failed approval save to an explicit report of whether the README changed.
- F4: resolved - `state.md:196–199` requires an error and a warning about unavailable change detection for a broken branch.
- F5: resolved - `quickstart.md:114` denies the README write and checks for an unchanged file, draft status and no retry.
- F6: resolved - `quickstart.md:111` tests direct phase 2 calls with both earlier statuses.
- F7: resolved - `quickstart.md:112` checks that direct phase 1 shows its waiting draft and stops after approval.
- F8: resolved - `quickstart.md:113` checks that “none” leaves the approved roadmap empty and moves every item to the private file.
- F9: resolved - `pen-wielding/SKILL.md:80–81` conditions the success message on approval, which a linter error prevents under `state.md:230–231`.
- F10: resolved - `what-to-extract.md:251` names the command, export or route before its description.
- F11: resolved - `state.md:65–66` defines `failed` for a pending decision and excludes it at approval.
- F12: resolved - The checklist removed both instructions. The Facts body in `data-model.md:59–61` defines the phase 1 output, and the Blueprint at line 74 owns the section plan.
