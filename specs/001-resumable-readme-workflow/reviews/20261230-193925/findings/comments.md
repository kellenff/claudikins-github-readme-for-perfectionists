# Findings: comments

## 1
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:37
- claim: The heading "6. Chat History Context" is numbered as part of a list that no longer exists in this file.
- evidence: There are no sections 1 to 5 here. In `what-to-extract.md`, which step 1 loads, section 6 is "Friction Analysis" and chat history is section 8 (line 232). Step 5 (line 23) does not name the section either. Drop the number, and have step 5 point to it.

## 2
- severity: Suggestion
- location: skills/deep-dive/references/what-to-extract.md:204
- claim: "Research Parameters Template" and "Insight-to-Action Linking" (lines 204-228) ask for output that phase 1 has nowhere to save.
- evidence: The text says "Before writing, capture context" and "Map findings to README sections", but the output template (lines 259-304) has no field for either, and `deep-dive` writes only facts, not a README. `SKILL.md:18` says to work through every section that applies.

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:208
- claim: "run without `--from-grfp` and `--rerun`" can mean without both or without either.
- evidence: It does not settle whether a phase that the author runs with only `--rerun` checks the commit at its start. State the condition as "with neither" or "without one of", whichever is meant.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:205
- claim: "adds exactly that commit" does not say what it is added to.
- evidence: The destination, `declined-commits`, is named only in the previous bullet. Write "adds exactly that commit to `declined-commits`".

## 5
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:113
- claim: The "After approval" pointer names a section whose title says it is about starting a phase (also `skills/deep-dive/SKILL.md:70`).
- evidence: Both say: After approval, follow "Starting a phase". The after-approval rule is the fourth paragraph below that section's table (`state.md:114-115`). A reader can take it as an instruction to start the next phase. Give the rule its own heading, such as "After approval", and point to that.

## 6
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:17
- claim: "State rules are in `state.md`, under the section named in each step" is not true for every step with state rules.
- evidence: Step 1 handles the unchecked-draft question and names no section. Its rules (ask once on each start, also for a resumed draft, before showing anything) are under "Check status of the draft" (`state.md:178-179`). Name that section in step 1.
