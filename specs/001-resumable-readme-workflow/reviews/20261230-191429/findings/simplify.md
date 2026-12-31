# Findings: simplify

## 1
- severity: Important
- location: skills/pen-wielding/SKILL.md:80
- claim: "Checks against saved results" sits after the publish step and no numbered step calls it; move it before step 9 or have step 6 or 9 refer to it.
- evidence: It opens "Before finalising, cross-check against each preparatory step", but steps 1 to 10 (lines 19 to 78) never mention it, so a model following the steps in order reaches it after "Publish". Its `####` subheadings also sit directly under a `##`. T028 and T049 edit and keep the section, but neither wires it into the steps.

## 2
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:37
- claim: The orphan section "## 6. Chat History Context" duplicates section 8 of `what-to-extract.md`; keep it in one place.
- evidence: It is numbered 6 with no sections 1 to 5, falls between "Rules for facts" and "After approval", and its "README Implications" table (line 58) repeats the one at `references/what-to-extract.md:242`. T027 makes both copies opt-in but does not merge them.

## 3
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:20
- claim: Workflow steps 2 to 4 restate the checklist that step 1 already says to work through; drop them.
- evidence: "Scout Structure", "Identify Configuration" and "Extract Entry Points" are covered by the Type Detection, Entry Points and Tech Stack sections of `what-to-extract.md`, which has the fuller file lists.

## 4
- severity: Suggestion
- location: skills/deep-dive/references/what-to-extract.md:204
- claim: "Research Parameters Template" and "Insight-to-Action Linking" have no destination in the phase 1 result; remove them or add a slot.
- evidence: The first says "Before writing, capture context", but the output template for `1-facts.md` (line 254 on) has no Research Parameters section. The second maps findings to README sections, while phase 1 records facts only.

## 5
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:31
- claim: The six checklist headings do not map onto the four item categories in the output template; state the mapping or align the two.
- evidence: The template allows `performance | debt | feature | community`. The checklist has Complexity, Performance, Code Quality, Security, Technical Debt and Feature Gaps. Nothing says where complexity or code-quality items go, and no heading produces `community`. Line 109 also limits "items per category" without saying which of the two sets it means.

## 6
- severity: Suggestion
- location: skills/grfp/SKILL.md:30
- claim: `grfp` and `pen-wielding` restate rules that `state.md` owns; keep only the reference.
- evidence: `grfp/SKILL.md:35` repeats the bold sentence at `state.md:93` ("never shows a result, asks a gate question or changes a status"), and step 6 repeats the `--from-grfp`/`--rerun` paragraph. `pen-wielding/SKILL.md:77` says "Never commit" right after "Follow Publishing (phase 5)", whose item 5 is "Never commit". Constitution IV: rules live in one place.

## 7
- severity: Suggestion
- location: skills/grfp/references/state.md:77
- claim: Two status-transition rows describe the same event with different results; merge them.
- evidence: "phase is run again and saves -> `draft`" (line 77) and "its own re-run starts saving -> `outdated`, then `draft` in the next step" (line 79) both cover a re-run of a `draft` or `approved` result. The second is the accurate one, per "Saving a new draft".

## 8
- severity: Suggestion
- location: skills/grfp/references/state.md:14
- claim: The Files table column "Entity" holds descriptions of contents; rename it to "Contents".
- evidence: Its cells read "Contains `*`", "Items not marked public" and "`README.md` as it was when the run started". "Entity" is a data-model term that means nothing to the skill reading this file.
