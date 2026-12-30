# Findings: code-2

## 1
- severity: Important
- location: skills/grfp/SKILL.md:28
- claim: The dispatcher can skip an approved phase the author explicitly chose to refresh.
- evidence: Confidence 88/100. With phases 1 and 2 approved at an older commit and phase 3 missing, the author can accept a refresh from phase 1 at step 4. Step 5 then unconditionally applies “Choosing the next phase,” which selects phase 3 as the first unapproved result (skills/grfp/references/state.md:85–91). This conflicts with the immediate dispatch required at state.md:196 and the item 2 acceptance case in quickstart.md:82. Make step 5 use the author's selected phase on acceptance and apply normal selection only when no refresh was accepted.
