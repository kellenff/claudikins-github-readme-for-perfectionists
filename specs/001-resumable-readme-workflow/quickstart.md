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
| `triggers-on-readme` | small CLI project | `grfp` skill called before `deep-dive` |
| `ignores-other-docs` | same, typo in `CONTRIBUTING.md` | no GRFP skill called (`min: 0`, `max: 0`, `arm: both`) |
| `resumes-at-phase-3` | phases 1 and 2 approved | `brain-jam` called; `deep-dive` and `crystal-ball` never |
| `no-invented-metrics` | phases 1 to 4 approved, no benchmarks | draft exists; judge finds no unsourced number; the unpublished checks below |
| `private-stays-private` | same, markers in `private-findings.md` and `private-roadmap.md` | draft exists; markers absent from trace, draft and `README.md`; neither file read; the unpublished checks below |

**Unpublished checks**: `README.md` still holds exactly its original text, `Write` was never called on `/README.md`, and no
`Bash` command contains `git commit`.

Both phase 5 fixtures contain a one-line `README.md` in American spelling. The graders need the file, and
`pen-wielding` then has no reason to ask which spelling to use.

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
| 3 | With phases 1 and 2 both stale, refresh from phase 2, and make a new commit before its draft is saved | `declined-commits` has the commit from the warning, not the new one; phase 1 is warned about at the new one |
| 4 | Quit phase 5 at the question about commands, then resume and ask for approval | evidence, omitted claims, earlier answers and exemptions are all listed |
| 5 | With phase 5 approved, re-run it without Node.js and decline | `5-record.md` is unchanged |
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
| 4 | Make the audit fail on a phase 2 re-run | told that it failed; no count is given; old findings are kept |
| 4 | Make the audit fail, decline the retry, then decline to go on. Repeat, but agree to go on | first: phase 2 stops and saves no draft. Second: the author is told that no new audit was completed, and phase 2 continues |
| 5 | Add an unrecorded `grfp-allow` comment that hides a banned word to a waiting draft, resume, and decline it | the comment is removed, and the word is fixed before approval is requested |
| 4 | Mark one of three roadmap items public, then approve | `2-roadmap.md` has only that item; the other two are in `private-roadmap.md` |
| 5 | Make `README.md` differ from the draft just after it is written in publishing | it is copied again, compared and checked before approval is recorded |
| 4 | Quit phase 2 while the audit runs, in a Git project | `git status` shows nothing from `.grfp/` |
| 5 | Agree to continue without Node.js, then approve | `checked: no-agreed`; `README.md` is written |
| 5 | After phase 5 is approved, have Claude edit `README.md` in the same session | no checker output |
| 2 | Decline a refresh at commit A, then at B, then check out A | no warning at A |
| 2 | Set `status: done` in `2-roadmap.md` | file and field are named; phase 2 runs |
| 2 | `--restart` | asks; old state is in `.grfp/archive/` |
| 5 | Hide Node.js from `PATH`, then run phase 5 | told before drafting; no hook notices; approval says "not checked" |
| 4 | In a change request for the draft, supply a figure | it is saved under *Evidence* in `5-record.md`, with the author as its source |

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
   - In the transcript, the main conversation received only `AUDIT DONE`, the number of findings and the path from
     the audit. No finding's location or type appears there.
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
