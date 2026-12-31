# Findings: errors

## 1
- severity: Important
- location: skills/pen-wielding/SKILL.md:81
- claim: Step 6 has no path for a checker that fails to run (exit 2 or a refused command); it only says to fix the text until it exits 0.
- evidence: Step 1 (lines 46-49) checks only the Node.js version and that the script file exists. The script also exits 2 on a damaged or missing `lexicon.json` or an unreadable draft (`scripts/grfp-lint.mjs:620-628`; exit 2 confirmed with a missing path). `state.md:200-203` has rows for "the linter cannot run" but puts the question before drafting, so nothing says to show the error and ask when it first fails in step 6. Say: on any exit other than 0 or 1, show the error, say that the draft is not checked, and ask whether to go on.

## 2
- severity: Important
- location: skills/pen-wielding/SKILL.md:89
- claim: A command saved as `failed` before the author decided is not raised again on resume, and the approval request has no line for it.
- evidence: Line 92 saves `failed` before the correct, remove or keep decision, so quitting there leaves it in the record. After a resume, step 7 lists only `not-asked` commands, and step 9 (line 109) lists only commands not run and failed commands that were kept. `state.md:67-68` says none is `failed` when approval is requested, but no step checks it. FR-016 requires the failure to be settled or reported. Step 7 should list `failed` commands too.

## 3
- severity: Important
- location: skills/pen-wielding/SKILL.md:89
- claim: A command that is in the draft but not in `5-record.md` is neither run nor reported as not run.
- evidence: Steps 7 and 9 take commands only from the record. Step 5 compares the draft with the record for exemptions only. A resumed draft skips steps 3 and 4 (lines 39-40), so an interruption between a revision and its list update (`state.md:171`) leaves the new command unlisted. The same happens when the author edits `README.draft.md`: `state.md:257-260` sends it back to step 5, which does not update the command list. The "not run" report required by FR-016 is then silently incomplete.

## 4
- severity: Important
- location: skills/pen-wielding/SKILL.md:103
- claim: An edit to `README.draft.md` between the check in step 6 and step 9 is not detected, so unchecked text can be reported as checked.
- evidence: No `cksum` is noted when the checker passes. Step 7 waits for the author, step 8 depends on "if the draft changed" with no way to notice an outside edit, and step 9 takes the first `cksum` from the already edited text. Publishing compares only with that value (`state.md:257-260`). Step 9 says that `checked` must describe the current text but gives no means to tell. `checked: yes` can therefore be stale, against FR-033. Note the `cksum` with each check and compare it in step 9, or always run the checker there.

## 5
- severity: Important
- location: skills/grfp/references/state.md:138
- claim: A result records the commit that is current when it is saved, not when its content was read, so a commit made in between suppresses the commit warning.
- evidence: Line 138 writes "the current commit", and no step notes the commit at the start. `skills/deep-dive/SKILL.md:22-28` reads the code, stops at the prompt-history question, and only then saves. `crystal-ball` can also wait after a failed audit before it saves. After a commit during that wait, the recorded and current commits are equal, so line 228 never warns although the facts are older. Note the commit before the first read outside `.grfp/`, and save that one.

## 6
- severity: Important
- location: agents/security-auditor.md:51
- claim: A partial audit cannot be reported, so files that the auditor could not read can be presented as audited.
- evidence: The only replies are `AUDIT DONE` and `AUDIT FAILED`, and the file format (lines 28-43) has no place for files that were not checked. No line says what a refused or failed read means. With a rule that denies reading `.env`, the auditor can write `findings: 0` and reply `AUDIT DONE`. `skills/crystal-ball/SKILL.md:77-78` then reports success with only the count and path.

## 7
- severity: Important
- location: skills/brain-jam/SKILL.md:55
- claim: There is no failure path when the critic cannot be started, its replacement cannot be started, or its reply is empty.
- evidence: Lines 60-61 cover only a critic that cannot be continued, and the remedy is to start a new one. Line 63 forbids writing the critic's part, and line 45 requires three rounds, so the phase has no defined next step. Nothing is saved before line 67, so the author's three answers and earlier rounds are lost if the session ends there. `crystal-ball` defines report, retry and decline for its agent (`skills/crystal-ball/SKILL.md:79-83`); this skill has no equivalent.

## 8
- severity: Important
- location: skills/think-tank/SKILL.md:189
- claim: Scores and the word check are required even when their data was not fetched, and there is no "not checked" value, so a check that did not happen can be recorded as a pass.
- evidence: Lines 47-48 fetch the raw README and ask only for structure, badges, visuals, commands and wording. The rubric also needs every banned word in all its forms, repository topics, and maintenance data such as commits and issue responses, which a raw README does not show. Lines 188-189 still require all seven scores and allow only "passed, or points deducted". No line says to fetch the rest or to mark a dimension as unknown.

## 9
- severity: Suggestion
- location: skills/grfp/references/state.md:280
- claim: The advice for a lost baseline does not warn that edits already in `README.md` will no longer be detected.
- evidence: Lines 261-262 refuse to publish without a baseline, and lines 280-281 advise `--rerun`. That run copies the current `README.md`, including an edit made while the draft waited, as the new baseline (lines 185-187). `README.md` then equals the baseline, so line 262 asks nothing and the edit is replaced. The message should say so, or show the difference between `README.md` and the draft first.

## 10
- severity: Suggestion
- location: skills/grfp/references/state.md:166
- claim: A change to an approved roadmap has no rule for a missing or unreadable `private-roadmap.md`, so the private items can drop out without notice.
- evidence: The change starts from both files, but the rules for damaged results cover only the numbered files and the draft, and lines 135-137 do not name this file. If it is missing, or unreadable at the start and readable again at approval, the draft lacks its items and lines 213-214 replace the file with the shorter list. A file that is still unreadable is protected, because Write needs a Read first (lines 142-147).

## 11
- severity: Suggestion
- location: skills/grfp/references/state.md:266
- claim: Publishing uses Write so that the hook checks `README.md`, but does not say what to do when the hook reports errors.
- evidence: After Write, only the `cmp` result decides, and exit 0 leads to `approved`. The branch "the linter reports an error, go to step 5" (lines 275-276) belongs to the `cp` path. Errors can reach this point through finding 4.

## 12
- severity: Suggestion
- location: skills/grfp/references/state.md:259
- claim: When the noted `cksum` is only no longer known, the author is told that the draft changed, which may be false.
- evidence: Lines 257-260 join "is not the one noted" and "no longer known", and both lead to "Say that the draft changed". Step 9 of `pen-wielding` does not save the value, so a long conversation can lose it. Refusing to publish is right, but the message should say that the draft cannot be confirmed as the one shown.

## 13
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:48
- claim: If the author agrees to prompt history but it cannot be read or has no entry for the project, nothing says to tell them.
- evidence: Only "agrees" and "declines" are defined. The checklist exempts "User Context" from writing "none found" (`skills/deep-dive/references/what-to-extract.md:230-231`) and explains a missing section only as no agreement (line 272), so a failed read looks like a refusal.

## 14
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:82
- claim: Going on without a completed audit is not saved, so a resumed roadmap draft is shown for approval without saying so.
- evidence: The author is told once, in the conversation. The template for `2-roadmap.md` (lines 105-115) has no field for it, and `state.md:107` shows a waiting draft without running the phase again, so a new session cannot repeat the warning.

## 15
- severity: Suggestion
- location: skills/think-tank/SKILL.md:54
- claim: A failed or refused search is not told apart from a search that finds nothing new, so missing research access can be reported as a lack of candidates.
- evidence: Fewer than five is allowed when "searches stop giving new ones", which is also true when WebSearch fails. No line says to show the error or offer a retry. The count and reason are shown to the author, which limits the effect.

## 16
- severity: Suggestion
- location: scripts/grfp-lint.mjs:626
- claim: One catch covers reading the file, reading the word list and the check itself, and prints only `error.message`.
- evidence: A `JSON.parse` error from `lexicon.json` does not name that file, so it looks like a problem in the README. An internal bug gives the same exit 2 with no stack, although the contract reserves 2 for bad arguments, an unreadable file or old Node.js. Name the word list in its own error.

## 17
- severity: Suggestion
- location: scripts/grfp-lint.mjs:621
- claim: A file that is not valid UTF-8 passes as clean instead of failing as unreadable.
- evidence: `readFileSync(file, 'utf8')` replaces invalid bytes without an error. Piping `robust` as UTF-16 to the checker printed `0 errors, 0 warnings, grade -3.4` and exited 0. `new TextDecoder('utf-8', { fatal: true })` would lead to the existing exit 2.

## 18
- severity: Suggestion
- location: .github/workflows/ci.yml:20
- claim: A failed download of the Claude Code installer passes its own step, and the job fails later with a misleading error.
- evidence: The step sets no `shell`, and GitHub's default is `bash -e` without `pipefail` (from general knowledge, not looked up). `bash -ec 'false | bash -s x; echo passed'` prints `passed`. The job then fails in "Validate the plugin" because `claude` is not found. `shell: bash` turns `pipefail` on.

## 19
- severity: Suggestion
- location: evals/ignores-other-docs/case.yaml:11
- claim: The only grader checks that something is absent, so a run that did nothing also passes.
- evidence: `no-grfp-skill` has `min: 0` and `max: 0`, and nothing checks that the typo in `CONTRIBUTING.md` was fixed. The other four cases each have a grader that needs a positive result. The quickstart specifies this grader, so it meets the contract.

## Earlier findings

- K1: resolved - `skills/grfp/references/state.md:265-268` runs `cksum` after the Read and repeats step 2 if the file changed; a later edit makes Write fail, which also returns to step 2.
- K2: resolved - `skills/grfp/references/state.md:135-137` renames an unreadable `README.baseline.md` when phase 5 saves, so the advised `--rerun` can write a new one. Finding 9 is a separate gap in that advice.
- K3: resolved - `skills/grfp/references/state.md:226-230` records `unknown` when Git fails, and `unknown` always differs from a real commit, so the warning appears once Git works.
- K4: resolved - `specs/001-resumable-readme-workflow/quickstart.md:135` edits `README.md` again while publishing asks about the first edit.
- K5: resolved - `skills/pen-wielding/SKILL.md:103` notes the `cksum` before the draft is read and shown, and `skills/grfp/references/state.md:257-260` refuses to publish other text. Finding 4 is about edits before that point.
- K6: resolved - `skills/grfp/references/state.md:118-119` never shows a waiting phase 5 draft at the start, and step 1 of `skills/pen-wielding/SKILL.md:46-49` asks about going on unchecked first.
