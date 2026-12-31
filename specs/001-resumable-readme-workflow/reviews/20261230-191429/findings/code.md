# Findings: code

## 1
- severity: Suggestion
- location: skills/grfp/SKILL.md:28
- claim: The numbered steps do not carry an accepted refresh into the phase choice, so followed literally they start the wrong phase.
- evidence: Step 4 only says to give the commit warning "and wait for the answer". Step 5 then always chooses with "Choosing the next phase", which takes "the first phase that is not `approved`" (skills/grfp/references/state.md:86). With phases 1 and 2 approved but stale and a refresh from phase 1 accepted, that gives phase 3, while state.md:196 says "If they accept, call that phase with `--rerun`". Step 5 has no exception for an accepted refresh. The commit message of 4909d53 reports that the live refresh case worked, so this is a conflict in the text, not an observed failure.

## 2
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:98
- claim: No instruction changes an item's `Public` field to `yes`, so an approved roadmap can hold public items still labelled `Public: no`.
- evidence: The template hardcodes `- **Public:** no` and is the only place in `skills/` that defines the field. Step 6 (line 24) and "Approval" in skills/grfp/references/state.md:185 only say to write "only the public items and `status: approved`"; neither mentions updating the field or that `yes` is a value. data-model.md "Bodies" requires `Public: yes` or `no`. A later phase reading `2-roadmap.md` could then see an approved item marked as not public.

## 3
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:80
- claim: The cross-check against the four earlier results is no longer part of the ordered workflow; no step runs it before approval or publishing.
- evidence: It was "Step 8: Verification Against Previous Steps" at the base commit. It is now the unnumbered section "Checks against saved results", placed after "### 10. Publish", and none of steps 1 to 10 refers to it. Its only timing is "Before finalising" (line 82). T028 and T049 edit or keep the section, but neither adds a step that calls it.
