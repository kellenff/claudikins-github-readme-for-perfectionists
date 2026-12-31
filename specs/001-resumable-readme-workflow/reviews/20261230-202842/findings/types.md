# Findings: types

## 1
- severity: Important
- location: skills/grfp/references/state.md:59
- claim: An approved roadmap can pass the resume checks with private items still in its body.
- evidence: Lines 193–198 require every approved item to have `Public: yes`, but the damage rules check frontmatter and the phase 5 file pair. A draft with `Public: no` whose status alone changes to `approved` passes those checks. Lines 85–91 then skip phase 2, and `skills/pen-wielding/SKILL.md:41` reads the roadmap as approved input. Check each item's public flag before accepting an approved roadmap.

## 2
- severity: Important
- location: skills/grfp/references/state.md:56
- claim: The phase 5 record accepts `status: approved` with `checked: no` even though publishing requires a completed check or explicit consent.
- evidence: Lines 39 and 56 allow both values independently. Line 179 defines `no` as unchecked, and line 230 permits only `yes` or `no-agreed` for publishing. If a saved unchecked draft has its status changed to `approved`, lines 85–91 allow the workflow to report completion. Treat this combination as damaged when reading the record.

## 3
- severity: Important
- location: skills/grfp/references/state.md:57
- claim: A resumed draft can claim `baseline: file` without the saved copy needed to detect edits before publishing.
- evidence: Lines 59–60 and 85–86 require the record and draft to exist together but never require a readable `README.baseline.md` when `baseline` is `file`. If that copy is deleted, the draft still qualifies for resumption. `skills/pen-wielding/SKILL.md:19` skips baseline creation on resume, leaving the comparison at `skills/grfp/references/state.md:231` without its original input. Require the saved copy for this variant and stop if it cannot be read.
