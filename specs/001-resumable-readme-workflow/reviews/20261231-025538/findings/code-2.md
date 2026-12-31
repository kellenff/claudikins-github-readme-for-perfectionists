# Findings: code-2

## 1
- severity: Critical
- location: skills/pen-wielding/SKILL.md:89
- claim: A command added to a waiting draft between sessions can reach publication without a permission decision or a report that it was never run.
- evidence: Confidence 94. Add a runnable command to README.draft.md after quitting at the approval question, then resume. Lines 39–40 skip the initial save that populates Commands. Step 7 reads only existing `not-asked` entries. Step 8 compares against the check just performed on the edited draft, and step 9 lists only recorded outcomes. The checksum in step 9 already covers the new command. The list update in skills/grfp/references/state.md:169–171 covers workflow revisions, with no reconciliation on resume. This breaks FR-016 and constitution principle I. Reconcile the current draft against Commands before step 7 on every resume and revision. Add new commands as `not-asked`, remove obsolete entries and resolve any pending `failed` entries before approval.

## 2
- severity: Important
- location: scripts/grfp-lint.mjs:486
- claim: The HTML heading scan misses prohibited headings and reports headings inside quoted attributes.
- evidence: Confidence 89. In-memory lint calls with the project lexicon returned no findings for `<h2 title="a > b">Problem</h2>` and a `problem-solution-heading` error for `<a title="<h2>Problem</h2>">X</a>`. The plain `<h2>Problem</h2>` control produced the expected error. Lines 486–487 search raw text and stop at the first greater-than sign, ignoring the attribute boundaries already parsed at line 475. This violates FR-028 and FR-030. Pair heading tags from the existing token list and use the opener's end and closer's start as content boundaries. Add both inputs to the heading cases in scripts/grfp-lint.test.mjs:42.

## 3
- severity: Important
- location: scripts/grfp-lint.mjs:491
- claim: Struck-through text can hide a prohibited heading from the checker.
- evidence: Confidence 86. Both `## Problem ~~extra~~` and `<h2>Problem <del>extra</del></h2>` returned zero findings. FR-030 requires wording checks to ignore struck-through text, leaving only the heading banned by FR-028. Line 491 reads text with comments and disabled regions masked. Line 401 removes the tildes but keeps the deleted words. The strike ranges at lines 503–508 are applied only after the heading check. Apply those ranges to heading content before testing the title and add Markdown and HTML regression cases.

## Earlier findings

- K1: resolved - skills/grfp/references/state.md:265–269 repeats the checksum after Read and returns to step 2 on a change or a stale Write.
- K2: resolved - skills/grfp/references/state.md:135–137 and 149–152 set aside the unreadable baseline before installing the new one. The retry is covered in specs/001-resumable-readme-workflow/quickstart.md:138.
- K3: resolved - skills/grfp/references/state.md:222–230 records unexpected Git failures as `unknown` and treats that value as different once Git returns a hash.
- K4: resolved - specs/001-resumable-readme-workflow/quickstart.md:135 edits the README again while the first question waits and expects another question.
- K5: resolved - skills/pen-wielding/SKILL.md:103–104 takes the checksum before reading the draft. skills/grfp/references/state.md:257–260 requires a fresh check and approval if the text changes during review.
- K6: resolved - skills/grfp/references/state.md:118–119 and 203–204 route resumed drafts through the consent step in skills/pen-wielding/SKILL.md:44–49 before showing the draft.
