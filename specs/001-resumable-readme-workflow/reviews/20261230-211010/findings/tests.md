# Findings: tests

## 1
- severity: Critical
- location: specs/001-resumable-readme-workflow/quickstart.md:107
- claim: No case checks that a failed private write prevents phase 2 from approving the public roadmap.
- evidence: 8/10. The case blocks the second write after the private items are saved. Line 108 blocks every write, so even an attempt to approve after the first failure could leave the draft intact. Deny only the write to `private-roadmap.md` and leave `2-roadmap.md` writable. Verify that the skill reports the error, keeps all three items in the draft and stops. Otherwise a regression could discard both private items by replacing the draft with the public item alone.

## 2
- severity: Important
- location: specs/001-resumable-readme-workflow/quickstart.md:119
- claim: The rerun case can pass without checking that making every item public clears stale private items.
- evidence: 5/10. Line 119 leaves the public selection unspecified. Line 114 tests the opposite choice, and line 94 leaves two private items. Start with an old private item, mark every new item public and verify that `private-roadmap.md` exists and is empty. This catches a skipped write that leaves obsolete items in place despite the replacement rule in `skills/grfp/references/state.md` under Approval.

## Earlier findings
- H5: resolved - Lines 123–124 run phase 2 directly, accept the refresh and check that phase 1 runs with `--rerun` without another warning. Phase 2 does no work and its command is shown after approval.
- H6: resolved - Line 107 checks that `private-roadmap.md` contains exactly the two private items and that the complete three-item draft is shown again on resume.
