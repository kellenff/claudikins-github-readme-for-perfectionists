# Findings: tests

## 1
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:84
- claim: No test case edits `README.md` a second time while publishing waits for the answer about the first edit, so a regression could overwrite text the author never saw in the difference.
- evidence: `skills/grfp/references/state.md:241` requires step 2 again if `README.md` changed "since step 2, including while waiting for an answer". The cases at quickstart lines 84 and 104 make one edit before the question, and line 133 only deletes the file. None makes a new edit between the question and a "yes". The item 5 case at line 95 tests a change after the write, not this one. If the rule failed, the second edit would be lost, because `README.baseline.md` holds only the copy from the start of the run. Suggested case: edit after drafting, approve, edit again while the question is open, then agree; expect the new difference to be shown and a second question. Criticality 7.

## 2
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:127
- claim: The cases that "lock" a file or make it "unwritable" do not say how, so a tester can use a method that does not cause the failure under test.
- evidence: Lines 107, 116, 127 and 128 give no command, while line 108 gives `chmod -R a-w .grfp`. For line 127 the failing operation is a delete, and removing write permission from a file does not prevent its deletion when the folder is writable. The case then approves normally and looks like a skill failure, or is retried with another method that the results do not record. Naming one method that blocks both writing and deleting (for example `chflags uchg` on macOS, `chattr +i` on Linux) would make the cases repeatable. Criticality 4.

## 3
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:101
- claim: `--restart` has only a success case; declining it, and a second restart that must keep the earlier archive, are not tested.
- evidence: `skills/grfp/references/state.md:232` says "ask first; move everything except `.gitignore` and `archive/`". The only case expects "asks; old state is in `.grfp/archive/`". It would still pass if state were moved before the answer, or if a second restart moved or replaced the older archive. Suggested additions: decline and confirm that `.grfp/` is unchanged; restart twice and confirm that both archives and `.gitignore` remain. Criticality 4.

## Earlier findings
- J6: resolved - quickstart line 128 locks only an existing `private-roadmap.md`, marks one of three items public, and expects the error and a `2-roadmap.md` that is still a `draft` with all three. Finding 2 covers only how to lock the file.
- J7: resolved - quickstart line 129 starts with an old private item, makes every item public, and expects an approved roadmap with all of them and a `private-roadmap.md` that exists with no items.
