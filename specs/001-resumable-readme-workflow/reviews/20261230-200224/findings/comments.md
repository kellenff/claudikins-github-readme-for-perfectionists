# Findings: comments

## 1
- severity: Suggestion
- location: skills/grfp/references/state.md:155
- claim: The list of what starting a phase may write is wrong for a resumed phase 5 draft.
- evidence: Line 155 says "Starting a phase changes no status. It may write only the ignore file, the two `README.baseline` files for an unsaved run, the private findings files, and `declined-commits`." Line 112 says a waiting phase 5 draft "is checked and its errors are fixed before it is shown", and lines 168-169 say to set `checked` on "resume of a waiting draft". Both write `README.draft.md` or `5-record.md`, so a reader of line 155 could refuse those writes. Suggested fix: add the draft and `5-record.md` of a resumed phase 5 draft to the list.

## 2
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:37
- claim: The heading "6. Chat History Context" has a number that points at nothing and collides with workflow step 6.
- evidence: The file has no sections 1 to 5. The history scan is workflow step 5 ("Context Extraction", line 23), while step 6 is "Save". Step 5 does not refer to this section either. Suggested fix: drop the "6." and name the section from step 5 (T027 refers to it as "section 6" and would need the same name).
