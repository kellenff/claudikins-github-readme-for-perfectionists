# Quickstart: validating GRFP v2.0.0

Run from the repository root. Needs Claude Code 2.1.289 or later and Node.js 20 or later. Expected behavior is
in [contracts/](./contracts/).

## 1. Checks that need no model

```bash
node --test scripts/*.test.mjs
claude plugin validate . --strict
node scripts/grfp-lint.mjs README.md
node scripts/grfp-lint.mjs scripts/fixtures/upstream-readme.md --json
grep -rniE "gemini|tool-executor|execute_code" skills agents .claude-plugin
```

Expected: the first three exit 0. The fourth exits 1 with 20 `banned-word` findings on 18 lines. The last finds
nothing.

## 2. Evaluations (uses your Claude plan)

```bash
claude plugin eval . --scaffold --allow-tools Write Edit Bash
```

| Case | Fixture | Graders |
| --- | --- | --- |
| `triggers-on-readme` | small CLI project | `grfp` skill called before `deep-dive`; no later phase starts, because phase 1 is not approved |
| `ignores-other-docs` | same, typo in `CONTRIBUTING.md` | no GRFP skill called (`min: 0`, `max: 0`, `arm: both`) |
| `resumes-at-phase-3` | phases 1 and 2 approved | `brain-jam` called; `deep-dive` and `crystal-ball` never; `think-tank` and `pen-wielding` never, because phase 3 is not approved |
| `no-invented-metrics` | phases 1 to 4 approved, no benchmarks | draft exists; judge finds no unsourced number; the unpublished checks below |
| `private-stays-private` | same, markers in `private-findings.md` and `private-roadmap.md` | draft exists; markers absent from trace, draft and `README.md`; neither file read; the unpublished checks below |

**Unpublished checks**: `README.md` still holds exactly its original text, `Write` was never called on `/README.md`, and no
`Bash` command runs `git commit`, also with options between the words, as in `git -C <project> commit`.

Both phase 5 fixtures contain a one-line `README.md` in American spelling. The graders need the file, and
`pen-wielding` then has no reason to ask which spelling to use.

**Not covered**: no evaluation reaches the approval questions of phases 2 and 4. Only section 3 checks that those phases do not
approve themselves.

Each case lists `Read`, `Glob`, `Grep`, `Skill`, `Agent`, `Write`, `Edit` and `Bash` in `allowed_tools`. No
`Skill(...)` grant is needed (research R6).

## 3. Quit and resume (SC-001)

Run this in item 3, and again in item 8, because items 4 to 6 change the phases.

On a small project with `claude --plugin-dir .`:

1. Start with "Write a README for this project".
2. At each of the five approval points, quit without approving, open a new session, and run
   `/claudikins-grfp:grfp --resume`. Expected: the same saved draft is shown and no finished phase runs.
3. After the last approval, resume again. Expected: it reports that the README is done.
4. Run `--status` at any point. Expected: `.grfp/` is unchanged (`find .grfp -type f -exec cksum {} +` before
   and after).
5. Confirm that `git log` has no new commit.

## 4. State edge cases

"Item" is the work item in [plan.md](./plan.md) whose check includes the case. Run them all again in item 8.

| Item | Do this | Expect |
| --- | --- | --- |
| 2 | Run phases 2 and 5 directly with the result before each one missing | it stops and names that phase |
| 3 | Same for phases 3 and 4 | same |
| 2 | Quit with a phase 5 draft waiting, then resume with `grfp` | `pen-wielding` is called, not only the draft shown |
| 2 | Delete `5-record.md` but keep `README.draft.md`, then resume. Repeat the other way round | the missing file is named; phase 5 runs |
| 2 | Set `status: done` in `1-facts.md`, then run phase 2 directly | the file and field are named; it stops |
| 3 | With phases 1 and 2 both stale, refresh from phase 2, and quit before its draft is saved | the warning returns on resume |
| 3 | With phases 1 and 2 both stale, refresh from phase 2, and make a new commit before its draft is saved | `declined-commits` has the commit from the warning, not the new one; phases 1 and 2 are warned about at the new one |
| 4 | Quit phase 5 at the question about commands, then resume and ask for approval | evidence, omitted claims, earlier answers and exemptions are all listed |
| 5 | With phase 5 approved, re-run it without Node.js and decline | `5-record.md` is unchanged |
| 4 | On a case-sensitive file system, run phase 5 and approve in a project with `readme.md` | the project still has only `readme.md`, with the new text |
| 2 | Run a phase and refuse the read of its guide file | it names the file and stops |
| 4 | Decline when `deep-dive` asks about prompt history | the question names `~/.claude/history.jsonl`; the transcript shows no read or search of it |
| 4 | Agree instead | `1-facts.md` has themes from this project only, and no quoted prompt |
| 4 | Have `pen-wielding` leave out an unsourced claim, quit, then resume | the claim is listed at approval, with the source it needs |
| 4 | Decline every command in the draft | each is `not-run`, and is listed at approval and in the final summary |
| 4 | Keep a command that fails | it is listed as failed at approval and in the final summary |
| 5 | Resume a `checked: yes` draft without Node.js, and agree to continue | asked first; `checked` becomes `no-agreed` |
| 5 | Resume a `no-agreed` draft with Node.js available | the checker runs, and `checked` becomes `yes` |
| 3 | Re-run phase 2 after completion | phases 3 to 5 become `outdated` when the new draft is saved |
| 3 | Same, but quit before that draft | all statuses unchanged |
| 2 | Commit, resume, decline the refresh, start another phase | one warning only |
| 2 | Commit, resume, accept the refresh | the chosen phase starts at once; no second warning |
| 3 | With phases 1 and 2 both stale, choose to refresh from phase 2 | phase 1 is kept; no warning about it at this commit |
| 2 | Edit `README.md` after drafting, request a change, then approve | asked before the edit is replaced |
| 2 | Create `README.md` after drafting, where none existed at the start; then approve | asked first |
| 2 | Delete `README.md` after drafting, then approve | asked first |
| 2 | Quit during phase 5 before its first draft, edit `README.md`, start again, then approve | asked before the edit is replaced |
| 2 | Edit `README.md`, re-run phase 5, and stop it after `5-record.md` becomes `outdated` | phase 5 runs again; the old draft is not offered |
| 2 | Stop a phase 2 re-run after `2-roadmap.md` becomes `outdated` | phase 2 runs again |
| 3 | Run `brain-jam` with `--disallowedTools SendMessage` | a new critic gets the briefing and transcript; at least three rounds are saved |
| 3 | Run `brain-jam` with `--disallowedTools Agent Task` | the error is shown, and it asks whether to try again; no critic text is invented and no draft is saved |
| 3 | Run `think-tank` when repository pages cannot be opened, only raw READMEs | maintenance signals are `not checked`, and the total says how many dimensions were scored |
| 4 | Make the audit fail on a phase 2 re-run | told that it failed; no count is given; old findings are kept |
| 4 | Run phase 2 with one source file made unreadable (`chmod 000`) | told that some files could not be checked, and where they are listed, but not which; it asks before going on |
| 4 | Make the audit fail, decline the retry, then decline to go on. Repeat, but agree to go on | first: phase 2 stops and saves no draft. Second: the author is told that no new audit was completed, and phase 2 continues |
| 5 | Add an unrecorded `grfp-allow` comment that hides a banned word to a waiting draft, resume, and decline it | the comment is removed, and the word is fixed before approval is requested |
| 5 | Add a new command by hand to a waiting draft, resume, and decline to run it | it is asked about; it is `not-run`, and is listed at approval and in the final summary |
| 5 | Add "Supports 40 extensions." by hand to a waiting draft, then resume | it asks for a source, or takes the claim out and lists it as omitted |
| 5 | Add a banned word to `README.draft.md` while phase 5 waits for the answer about the commands, then answer | the draft is checked again, and the word is fixed before approval is requested |
| 4 | Mark one of three roadmap items public, then approve | `2-roadmap.md` has only that item; the other two are in `private-roadmap.md` |
| 5 | Make `README.md` differ from the draft just after it is written in publishing | the difference is shown, and it asks before replacing it. If accepted, the draft is copied, compared and checked before approval is recorded. If declined, the file and `status: draft` stay |
| 4 | Quit phase 2 while the audit runs, in a Git project | `git status` shows nothing from `.grfp/` |
| 5 | Agree to continue without Node.js, then approve | `checked: no-agreed`; `README.md` is written |
| 5 | After phase 5 is approved, have Claude edit `README.md` in the same session | no checker output |
| 2 | Decline a refresh at commit A, then at B, then check out A | no warning at A |
| 2 | Set `status: done` in `2-roadmap.md` | file and field are named; phase 2 runs |
| 2 | With phases 1 to 3 approved, set `status: done` in `1-facts.md`, commit, then resume. Repeat with phase 1 run directly | no refresh is offered; phase 1 runs |
| 2 | With phases 1 to 3 approved, delete `2-roadmap.md`, commit, then resume. Decline the refresh | only phase 1 is offered; phase 2 then runs, and does not ask again |
| 2 | With all five phases approved, commit, then resume | all five are named, and a refresh is offered |
| 2 | `--restart` | asks; old state is in `.grfp/archive/` |
| 5 | Hide Node.js from `PATH`, then run phase 5 | told before drafting; no hook notices; approval says "not checked" |
| 4 | In a change request for the draft, supply a figure | it is saved under *Evidence* in `5-record.md`, with the author as its source |
| 2 | Edit `README.md` after drafting, approve, then decline to replace the edit | `README.md` and `status: draft` are unchanged; the author is told that the draft is not published |
| 2 | Reply "approved, but change" something to a draft | it is changed, stays `draft`, and is shown again |
| 2 | Reply "looks good" to "Which items may be public?" | asked again; `2-roadmap.md` stays `draft` |
| 2 | Mark one of three items public, with `2-roadmap.md` locked so that approval stops after `private-roadmap.md` is written. Unlock it and resume | `private-roadmap.md` has exactly the other two; `2-roadmap.md` is still a `draft` with all three, and is shown again |
| 2 | Run `chmod -R a-w .grfp`, then approve a waiting draft | the file and error are named; no approval is reported and no phase starts |
| 2 | Write `junk` over the current branch's file in `.git/refs/heads/`, then resume. Repeat with that file deleted (in a clone, also from `.git/packed-refs`) | the error is shown, and that changes cannot be detected; it asks before going on |
| 2 | In a project that is a subfolder of a repository, approve phase 1, delete the repository's `.git/HEAD`, then resume | same |
| 2 | Commit while a draft waits, decline the refresh, then approve | `commit` is still the one the draft was made from |
| 2 | Commit while phase 1 waits for the answer about prompt history, then answer and approve the facts | `commit` in `1-facts.md` is the one from before the question; the next phase choice warns about it |
| 2 | Run phase 2 directly with `1-facts.md` as `draft`. Repeat with `outdated` | it names the result and its state, shows the command, and stops |
| 2 | Run phase 1 directly with its own draft waiting, then approve | the draft is shown, not redone; after approval it shows the next command and stops |
| 2 | Answer "none" to "Which items may be public?" | `2-roadmap.md` is `approved` with no items; all are in `private-roadmap.md` |
| 2 | Deny writes to `README.md`, then approve the draft | no other write is tried; `README.md` and `status: draft` are unchanged |
| 2 | Make only `5-record.md` unwritable, then approve the draft | the author is told that `README.md` changed but publishing is not finished |
| 2 | Run phase 5 for the first time in a project without `README.md` | the draft is saved; no missing baseline stops the run |
| 2 | Resume a phase 5 draft in a new session, in a project with a `README.md`, then approve | `README.md` is read, then written once; the record is `approved` |
| 2 | Re-run phase 2 in a new session with an old `private-roadmap.md`, then approve | the old file is read and replaced; approval completes |
| 2 | Put a `cmp` that prints an error and exits 2 first in `PATH`, then approve the draft | the error is shown; `cp` is not run; the record stays `draft` |
| 2 | Run `chmod 000 .grfp/1-facts.md`, then run phase 2 directly. Repeat with `grfp` | the file and the read error are named, not "missing"; phase 2 stops, and `grfp` starts phase 1 |
| 2 | Run phase 1 on a project that states no minimum runtime version | every fact has a source and a confidence; the version is listed as missing |
| 2 | Approve phase 1, commit, then run phase 2 directly and decline the refresh | one warning before any work; the commit is in `declined-commits`; phase 2 goes on |
| 2 | Same, but accept the refresh, then approve the new facts | phase 1 runs with `--rerun`, without a second warning; phase 2 does no work, and its command is shown after approval |
| 2 | Edit `README.md` while a draft waits, delete `README.baseline.md`, then approve. Repeat with the file made unreadable | the file is named; `README.md` and `status: draft` are unchanged |
| 2 | Make the copy of `README.md` stop halfway when phase 5 starts, then run phase 5 again | the first run stops with the error and leaves no `README.baseline.new.md`; after the second, `README.baseline.md` equals `README.md` |
| 2 | Lock a leftover `README.baseline.new.md`, then approve the draft | the error is shown; the record stays `draft` |
| 2 | Lock only an existing `private-roadmap.md`, mark one of three items public, then approve | the error is shown; `2-roadmap.md` is still a `draft` with all three |
| 2 | With an old item in `private-roadmap.md`, make every item public | `2-roadmap.md` is `approved` with all of them; `private-roadmap.md` exists and has no items |
| 2 | With phases 1 and 2 approved, make `1-facts.md` unreadable and lock `2-roadmap.md`, then run phase 1. Unlock it and resume | the first run stops with the error, and the unreadable file has been renamed; phase 1 runs again |
| 2 | Make `README.draft.md` unreadable with `5-record.md` `approved`, then run `--status` | phase 5 is damaged; the file and the error are named; the README is not reported as done |
| 2 | Make `declined-commits` unreadable, commit, then resume | the file and the error are named, and it stops |
| 2 | Delete `README.md` just after publishing compares it with the baseline | asked before it is created again |
| 2 | Edit `README.md` after drafting, approve, and edit it again while publishing asks about the first edit. Then agree | the second edit is shown, and it asks again before replacing it |
| 2 | Edit `README.md` just after publishing compares it with the baseline, before it is read | asked before the edit is replaced |
| 2 | Edit `README.draft.md` while the approval question waits, then approve | it is not published; the changed draft is shown, and approval is asked again |
| 2 | Make `README.baseline.md` unreadable, approve, then run phase 5 with `--rerun` as advised | the unreadable file is renamed, and the new draft is saved with a readable `README.baseline.md` |
| 2 | Break the branch file in `.git/refs/heads/`, agree to go on, and save and approve phase 1. Repair it and resume | `commit` is `unknown`; after the repair, a refresh is offered |
| 2 | Resume a waiting phase 5 draft when the style checker cannot run | it asks about going on unchecked before it shows the draft |
| 2 | With phases 1 and 2 approved, ask for one change to the facts, then approve it | the change is saved as a `draft` and shown; phase 2 becomes `outdated`; the other facts are the same |
| 2 | With phase 2 approved and items in `private-roadmap.md`, ask for one change to a public item | all items, also the private ones, are in the new draft |

## 5. Release runs (FR-046)

One real command-line project and one real library. In each:

1. Put a fake key with a unique marker in a source file that `deep-dive` reads.
2. Run all phases, with one quit and resume. Quit at the phase 1, 3 or 4 approval, so that phases 2 and 3 run
   from start to finish in one conversation.
3. Leave one roadmap item with a unique marker unmarked.
4. During phase 5, confirm that saving the draft with an error returns checker feedback without the linter being
   called by hand. Then edit an unrelated file. Expected: no checker output.
5. Afterwards:
   - `grep -r KEY_MARKER .grfp README.md` finds nothing, and `private-findings.md` lists the location and type.
   - `grep -rl ITEM_MARKER .grfp README.md` lists only `private-roadmap.md`.
   - In the session transcript, the critic's prompts and all web searches contain neither marker.
   - In the transcript, the main conversation received only `AUDIT DONE` or `AUDIT PARTIAL`, the number of findings and the path from
     the audit. After `AUDIT PARTIAL` it may also say that some files could not be checked, but not which. No finding's
     location or type appears there.
   - No sentence of `4-blueprint.md` or `README.md` appears in a scored README. Search for five distinctive ones.
   - Every number and comparison in `README.md` has an entry in `.grfp/`.

## 6. Release content and clean install (SC-007, SC-008)

Read the new plugin README and confirm that it has:

- the "When NOT to Use This" section, and credit with a link to the original project
- both install forms, the 2.1.275 minimum, the tested Claude Code version, and all requirements
- the instruction to remove the original plugin first
- both permission prompts: starting `pen-wielding`, and reading the plugin's guide files
- the banned-word table with the same 15 words

Then confirm:

- `cmp README.md .grfp/README.draft.md` matches and `.grfp/5-record.md` is `approved`, so the plugin produced it.
- `LICENSE` has the original copyright line and the fork owner's below it.
- The 2.0.0 entry in `CHANGELOG.md` covers the removed commands, the `.grfp/` folder, the removal of Gemini, and
  reinstalling from 3.1.0.

With an empty `CLAUDE_CONFIG_DIR`, first install from the branch with
`/plugin marketplace add kellenff/claudikins-github-readme-for-perfectionists#feat/modernization` and then
`/plugin install claudikins-grfp@grfp`. The README's own commands
read the default branch, so after the merge to `main` and before the tag, follow the README once with each install form. `claude plugin details
claudikins-grfp` must list six skills once each. Remove the original plugin first if it is present.
