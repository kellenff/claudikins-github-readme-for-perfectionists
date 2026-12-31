# Findings: types

## 1
- severity: Suggestion
- location: skills/grfp/references/state.md:40
- claim: `commit` is checked only for presence, although its allowed values are a full hash or `none`.
- evidence: The Validation column says "must be present", so a short or garbled hash is not damage. The commit warning (state.md, "Commit warning") compares it as text with the full `%H` hash, so a short form of the current commit would warn as a change.

## 2
- severity: Suggestion
- location: skills/grfp/references/state.md:192
- claim: The rule that an approved roadmap holds only public items is enforced when writing, not when the file is read.
- evidence: "An approved `2-roadmap.md` never contains an item that is not public", but damage is defined only by frontmatter fields and the draft/record pair (lines 36-60). A hand-edited approved file with a `Public: no` item counts as approved and is read by phases 3 and 5.

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:59
- claim: A phase 5 record can say `approved` with `checked: no` and still count as a valid approved result.
- evidence: Publishing step 1 requires `checked: yes` or `no-agreed`, but each field is validated alone, so this combination is not damage and "Choosing the next phase" reports the README as done.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:174
- claim: The `checked` table has no row for a linter that runs and exits non-zero.
- evidence: The rows cover "not checked yet", "exits 0" and "cannot run" (with or without agreement). A run that reports errors matches none of them, so the value to keep or write is left to inference.
