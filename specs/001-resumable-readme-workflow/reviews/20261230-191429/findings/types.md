# Findings: types

## 1
- severity: Important
- location: skills/grfp/references/state.md:144
- claim: Nothing says whether `commit` and `updated` are kept or rewritten when a saved result is revised or approved.
- evidence: Line 129 sets both only for a new draft. The revision rule (line 144) and the approval rules, including the whole-file rewrite of `2-roadmap.md` (line 185), do not mention them. A resumed draft approved after new commits could be stamped with the current commit, so the commit warning would never fire for facts taken from older code.

## 2
- severity: Suggestion
- location: skills/grfp/references/state.md:40
- claim: The `commit` validation is weaker than its declared values, so a malformed value is not treated as damage.
- evidence: Values are "full commit hash, or `none`" but Validation is only "must be present". `commit: abc` or an abbreviated hash passes, then differs from `git rev-parse` output and raises a false commit warning.

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:62
- claim: The four lists in `5-record.md` have fields but no written format, although later sessions read them back.
- evidence: Lines 64 to 69 name the contents only. There is no template or heading syntax, unlike `1-facts.md` and `2-roadmap.md`. "source, and where it came from" also does not say how the two fields differ.

## 4
- severity: Suggestion
- location: skills/deep-dive/references/what-to-extract.md:264
- claim: The `Type` values in the facts template do not match the type detection checklist.
- evidence: The checklist can conclude **Container** (line 16), which `[CLI/library/framework/plugin/app/API]` does not allow. `framework` is allowed but no detection rule produces it.
