# Findings: simplify

## 1
- severity: Important
- location: skills/deep-dive/SKILL.md:37
- claim: The chat history rules exist twice; keep them in section 8 of `what-to-extract.md` and delete section "6. Chat History Context" from the skill.
- evidence: SKILL.md:37-66 and `what-to-extract.md:206-224` both name `~/.claude/history.jsonl`, the project filter, the question patterns and a near-identical "README Implications" table. The skill's heading is still numbered "6." although sections 1-5 are gone. T027 edits both copies but does not say to merge them. Merge the "Problem categories" list into section 8 so nothing is lost, and leave step 5 as a pointer.

## 2
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:20
- claim: Workflow steps 2-4 repeat the checklist that step 1 already says to work through; delete them.
- evidence: Step 1 says "Work through every section that applies". Steps 2 (layout), 3 (dependency files) and 4 (entry points) are sections 1-2 of `what-to-extract.md`, in shorter and incomplete form (step 3 names three config files, section 2 lists many more).

## 3
- severity: Suggestion
- location: skills/grfp/SKILL.md:36
- claim: The router's "never shows, asks or changes a status" rule is stated in both the skill and `state.md`; keep one.
- evidence: SKILL.md:36 matches `state.md:93-95`, which also repeats "even for a waiting draft" from SKILL.md:32. The skill reads `state.md` on every run, so two copies can only drift.

## 4
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:77
- claim: Step 10 restates publishing rules that `state.md` owns.
- evidence: "Never commit" repeats `state.md:235`, and "whether `README.md` was changed" on lines 80-81 repeats `state.md:233-234`. Keep only the skill-specific part: the final summary and when to say "written but not committed".

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:237
- claim: The closing baseline sentence repeats an earlier rule; delete it.
- evidence: "The baseline changes only when a new run saves its draft. Revising or resuming never changes it." Lines 147-149 already say revising changes "not the baseline", and lines 136-139 define the only step that replaces it.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:155
- claim: The rule on what starting a phase may write sits under "Saving a new draft"; move it to "Starting a phase".
- evidence: Lines 155-156 begin "Starting a phase changes no status", while the section "Starting a phase" is at line 100. A reader looking there does not find the allowed writes.

## 7
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:103
- claim: Three "Important" bullets repeat what the output template already requires; drop them.
- evidence: "Be specific with file:line references", "Explain WHY" and "Prioritise by impact (High/Medium/Low)" correspond to the template's **Location**, **Reason** and **Impact** fields on lines 95-97. Keep the README-worthy and item-limit bullets.

## 8
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:87
- claim: The verification subsections skip a heading level; use `###`.
- evidence: `## Checks against saved results` (line 83) is followed directly by `#### Deep Dive Verification` and three more `####` headings.
