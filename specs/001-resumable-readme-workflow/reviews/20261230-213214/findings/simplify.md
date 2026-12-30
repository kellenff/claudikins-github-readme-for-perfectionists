# Findings: simplify

## 1
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:40
- claim: Delete section "6. Chat History Context" after moving anything unique into section 8 of `what-to-extract.md`, and point workflow step 5 there.
- evidence: Its patterns and "README Implications" table repeat `what-to-extract.md:206-224`. The heading is numbered "6" although sections 1 to 5 were removed, and it sits between "Rules for facts" and "After approval". T027 edits both copies for opt-in but does not ask to merge them.

## 2
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:21
- claim: Reduce workflow steps 1 to 5 to "load the checklist and work through it", with the history step kept separate.
- evidence: Step 1 already says to work through every section that applies, then steps 2 to 4 restate parts of checklist sections 1 and 2 as further steps. Step 3 names three dependency files while the checklist lists many more (`what-to-extract.md:36-43`).

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:119
- claim: Move the after-approval handover rules out of "Starting a phase" into their own "After approval" section, and point the phase skills to it.
- evidence: Lines 119-120 (hand back to `grfp`, show the next command, final summary) are not about starting, yet `deep-dive/SKILL.md:73` and `crystal-ball/SKILL.md:116` say "After approval: Follow 'Starting a phase'".

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:146
- claim: Label the phase 5 substeps differently (for example 2a to 2d) instead of starting a second list numbered 1 to 4.
- evidence: "Phase 5 replaces step 2 with this" is followed by a new steps 1 to 4, so "Step 2 can trigger style feedback" (line 155) can be read as the general step 2 at line 136 or the phase 5 one at line 150.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:219
- claim: State each rule once within `state.md`: the `--rerun <commit>` rule and when `grfp` or a phase runs the commit check.
- evidence: Lines 99-100 and 219-221 both give the `--rerun <commit>` rule. Lines 223-224 repeat when a phase checks at start (lines 114-115) and when `grfp` checks (step 4 of `grfp/SKILL.md`).

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:14
- claim: Rename the "Entity" column of the Files table to "Contents".
- evidence: The cells hold descriptions such as "Contains `*`" and "Empty; used instead when there was no `README.md`"; "Entity" is a data-model term the file never defines.

## 7
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:106
- claim: Drop the "Important" bullets that the output template already covers.
- evidence: "Be specific with file:line references", "Explain WHY" and "Prioritise by impact (High/Medium/Low)" repeat the template's Location, Reason and Impact fields (lines 98-100).
