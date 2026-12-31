# GRFP workflow state

How every phase chooses, saves, approves and publishes its result. `grfp` and all five phase skills follow this file.

## Paths

- Every `SKILL.md` starts with the project root and the plugin root. In this file and all other guides, `<project>` and
  `<plugin>` mean those two folders.
- State is in `<project>/.grfp/`. Always use absolute paths, because the shell's current directory can change. Agents get
  the absolute project path in their prompt.

## Files

| File | Entity | Written by | Read by |
| --- | --- | --- | --- |
| `.gitignore` | Contains `*` | the running skill, before any other file in `.grfp/` | Git |
| `1-facts.md` | Facts | `deep-dive` | phases 2 to 5 |
| `2-roadmap.md` | Roadmap; public items only once approved | `crystal-ball` | phases 3 and 5 |
| `private-roadmap.md` | Items not marked public | `crystal-ball` | `crystal-ball` only |
| `private-findings.md` | Private findings | `crystal-ball`, by renaming the file below | the author |
| `private-findings.new.md` | Findings of an audit in progress | `security-auditor` | `crystal-ball` reads the count line only |
| `3-angle.md` | Angle | `brain-jam` | phases 4 and 5 |
| `4-blueprint.md` | Blueprint | `think-tank` | phase 5 |
| `5-record.md` | Phase 5 record | `pen-wielding` | `grfp`, `pen-wielding` |
| `README.draft.md` | Draft, README text only | `pen-wielding` | `pen-wielding`, linter |
| `<name>.unreadable-<YYYYMMDD-HHMMSS>` | A result, draft or baseline that could not be read, set aside when its phase saved again | any phase | the author |
| `README.baseline.md` | `README.md` as it was when the run started | `pen-wielding` | `pen-wielding` |
| `README.baseline.new.md` | Same, for a run with no saved draft yet | `pen-wielding` | `pen-wielding` |
| `README.baseline.tmp.md` | Unfinished copy of `README.md`; never compared or reused | `pen-wielding` | nobody |
| `README.baseline.absent` | Empty; used instead when there was no `README.md` | `pen-wielding` | `pen-wielding` |
| `declined-commits` | Commits for which a refresh was declined, one per line | any phase, `grfp` | any phase, `grfp` |
| `archive/<YYYYMMDD-HHMMSS>/` | State moved by `--restart` | `grfp` | nobody |

## Frontmatter

Every numbered file starts with this frontmatter. The style checker's hook also reads `status` from `5-record.md`.

| Field | Values | Validation |
| --- | --- | --- |
| `phase` | the skill name | must match the file |
| `status` | `draft`, `approved`, `outdated` | any other value is damage |
| `commit` | full commit hash, `none`, or `unknown` (Git failed, or the commit at the start of the run is not known) | must be present |
| `updated` | `YYYY-MM-DD` | must be a date |

```yaml
---
phase: deep-dive
status: draft
commit: <full commit hash, none, or unknown>
updated: <YYYY-MM-DD>
---
```

`5-record.md` adds:

| Field | Values |
| --- | --- |
| `checked` | `yes`, `no`, or `no-agreed` (the author agreed to continue unchecked); always about the current draft text |
| `baseline` | `file` or `absent` |

A result that exists but cannot be read is damaged, never missing. So is one with a missing or invalid field, a record
without a draft, or a draft without a record. An unreadable `README.draft.md` makes the phase 5 result damaged too.

### Lists in `5-record.md`

- *Evidence*: claim, source, and where it came from. Holds figures the author supplied while drafting.
- *Commands*: command, `passed`, `failed` (not decided yet), `failed-kept`, `not-run` (the author declined) or
  `not-asked`. None is `failed` or `not-asked` when approval is requested.
- *Exemptions*: each allowed word or disabled region, and that the author agreed.
- *Omitted claims*: each claim left out for lack of a source, and what source would support it.

## Status transitions

| From | Event | To |
| --- | --- | --- |
| missing, damaged, outdated | phase saves its result | `draft` |
| `draft` | author asks for changes | `draft`, shown again |
| `draft` | author approves (phase 5: and `README.md` is written) | `approved` |
| `draft`, `approved` | phase is run again and saves | `draft` |
| `approved` | author asks for changes | a re-run, so `outdated`, then `draft` |
| `draft`, `approved` | an earlier phase saves a new draft | `outdated` |
| `draft`, `approved` | its own re-run starts saving | `outdated`, then `draft` in the next step |

Revising a waiting draft in reply to the author is not a new run. Later results are already outdated by then.

## Choosing the next phase

On every turn that chooses a phase, `grfp` reads the five numbered files from disk, and checks that `5-record.md` and
`README.draft.md` either both exist and can be read, or are both missing. It takes the first phase that is not `approved`:

| Its state | Action |
| --- | --- |
| `draft`, missing, `outdated` or damaged | call that phase's skill |
| none left | say the README is done; offer to re-run a phase or restart |

Never use the conversation to decide. **`grfp` never shows a result, asks a gate question or changes a status itself.** It
always calls the phase's skill with the Skill tool, even for a waiting draft. The skill holds the approval steps, and
calling `pen-wielding` is what starts the automatic style check.

`grfp` passes `--from-grfp`, and adds `--rerun` when the author chose to re-run or refresh. If they accepted a refresh from a
later phase than the earliest, the commit that the warning named follows it: `--rerun <commit>`.

## Starting a phase

| Own result | Without `--rerun` | With `--rerun` |
| --- | --- | --- |
| `draft` | show it for approval and offer to run again; do not run | run |
| `approved`, missing, `outdated` or damaged | run | run |

First, if an earlier result is not `approved`, name it and its state, show the command that fixes it, and stop.

Whenever a result is damaged, an earlier one or the phase's own, also name the file and the read error, or the missing or
invalid field. For a phase 5 record without its draft, or the reverse, name the missing file. For the phase's own result, then run.

Next, when run without `--from-grfp` and `--rerun`, do the check in "Commit warning" below. If it asks something, stop
and wait for the answer. Until then, read nothing outside `.grfp/` and do no other step.

For phase 5, never show a waiting draft in this section. Go on with step 1 of `pen-wielding`, which asks about a missing
checker. The draft is then checked and its errors are fixed, and only step 9 shows it.

After approval, a phase called with `--from-grfp` hands back to `grfp`, which chooses again. Otherwise it stops and shows
the next command. After phase 5, both show the final summary.

Whenever a command is shown to the author, write it in full with its prefix, for example
`/claudikins-grfp:grfp --restart`, never only `grfp`.

## Saving a new draft

Before anything else is written to `.grfp/`, by a skill or an agent, create the folder and
`.grfp/.gitignore` containing `*`. The skill does this, and `crystal-ball` does it before it starts the
auditor.

When a run saves its first draft, do these in order, without stopping between them:

1. Set this phase's own result to `outdated`, and then every later result. If one of them, `README.draft.md`, or in
   phase 5 `README.baseline.md`, exists but cannot be read, rename it to `<name>.unreadable-<YYYYMMDD-HHMMSS>` instead, so
   that an old approval cannot come back when it is readable again. Tell the author the new name.
2. Write the result with `status: draft`, the commit noted when this run started, and today's date.

If this is interrupted, the same phase runs again. At worst that repeats work; stale work never stays approved.

The Write tool rejects an existing file that was not read in this session, or that changed since. So read an existing file
with the Read tool just before Write replaces it.

Where this file gives steps an order, start each step only after the one before it succeeded, never in the same message.
If a write, copy, delete or move in `.grfp/` fails, at any time, stop there. Name the file, show the error, and say what was
not saved. Do not ask for approval, report success or go on to another phase.

Phase 5 replaces step 2 with this:

1. Copy `README.baseline.new.md` over `README.baseline.md`. If `README.baseline.absent` exists instead, delete the
   old baseline if there is one.
2. Write `README.draft.md`.
3. Write `5-record.md` with all the usual fields and `status: draft`, plus the `baseline` value and `checked: no`. Fill all four
   lists now: evidence, every command in the draft without a recorded result as `not-asked`, exemptions and omitted claims.
4. Delete `README.baseline.new.md` or `README.baseline.absent`.

Step 2 can trigger style feedback from the hook. Finish steps 3 and 4 before acting on it.

Revising or approving a result keeps its `commit`, because the content still comes from that commit, and sets `updated`
to today. Revising a saved draft changes no other result's status and not the baseline. In phase 5, set `checked: no`
before the change, then check again as below.

**A change to an approved result is a re-run of its phase**, called with `--rerun`, so later results become outdated and the
result needs approval again. If the author wants only that change, start from the approved text, make the change, and keep
its `commit`. Phase 2 then starts from the items in both `2-roadmap.md` and `private-roadmap.md`. Phase 5 starts from
`README.draft.md`; if `README.md` differs from it, show the difference and ask which text to start from.

**The lists in `5-record.md` are saved as things happen, never collected for later.** Write each of these before asking the
next question or going on: a source the author gives, a claim left out, an answer about a command, a command's result.
Record an agreed exemption before adding it to the draft. After any other revision, update the lists to match the draft.

At the start of a run, before reading anything outside `.grfp/`, note the current commit as "Commit warning" says. Save that
one, even if a commit was made since: the content comes from it, and the warning then appears for the newer one, unless the
noted one is `none`. If it is no longer known when the draft is saved, save `unknown`. The one exception is a re-run for a single change, which keeps the old
`commit` as said above.

Starting a phase changes no status. It may write only the ignore file, the `README.baseline` files for an unsaved
run, the private findings files, and `declined-commits`.

## Starting a phase 5 run

**The name of the README.** `README.md` in this file means the project's root README under the name that it already has, in any
letter case, such as `readme.md`. Look the name up in a listing of `<project>`, because some file systems hide the
difference. If there are two, `README.md` is the one. Use that name for the baseline, every comparison and publishing, and
tell the author the real name. Use `README.md` itself only when there is none.

This applies to a run, not to a resumed draft. If `README.baseline.new.md` or `README.baseline.absent` exists, an
earlier run stopped before saving: keep it, so that edits made since then are still detected. If it cannot be read, name it,
show the error and stop before drafting. If neither exists, copy
`README.md` to `README.baseline.tmp.md`, replacing any old one, and rename that to `README.baseline.new.md` only if the copy
succeeded. If there is no `README.md`, create an empty `README.baseline.absent` instead.

A copy kept from a run abandoned long ago can cause one extra question before publishing. It cannot hide an edit.

## Check status of the draft (phase 5)

`checked` always describes the current text of `README.draft.md`. Set it after every save, revision and resume of a
waiting draft. Never change it in an `approved` record: a new run writes its own when it saves.

| Situation | `checked` |
| --- | --- |
| the text is about to change, or has not been checked yet | `no` |
| the linter exits 0 on the current text | `yes`, whatever it was before |
| the linter cannot run, and the author agreed to continue | `no-agreed` |
| the linter cannot run, and the author did not agree | write nothing; stop |

Ask about continuing unchecked once each time `pen-wielding` starts, including for a resumed draft, before drafting or
showing anything. The answer covers every revision until the skill ends. An older `no-agreed` is not an answer.

## Approval

- Only a reply that accepts the shown result sets `approved`. "Approved, but change X" is a change request:
  revise, save, and show it again.
- Each gate question is the approval. Do not ask a second one.
- An `outdated` or damaged result is never offered for approval.
- **Phase 2 is approved in two writes, in this order.** Never just change `status` in place:
  1. Replace `private-roadmap.md` with every item of this draft that is not marked public. Items from an older run do not
     stay in it. If all are public, write the file with no items.
  2. Write `2-roadmap.md` once, with only the public items, each marked `Public: yes`, and `status: approved`.

  If this stops after the first write, `2-roadmap.md` is still a complete draft and is shown again. An approved
  `2-roadmap.md` never contains an item that is not public.

## Commit warning

- Current commit: `git -C <project> log -1 --no-show-signature --format=%H`. If it fails, the commit is `none`. That is
  normal only when no saved result records a commit hash, and Git says that there are no commits yet, or that this is not a
  repository and `<project>/.git` does not exist. For any other failure, such as Git missing, a broken or deleted branch or a
  refused folder, show the error, say that changes since the saved results cannot be detected, ask whether to go on, and
  wait for the answer. Ask this once in a conversation. `--status` shows the error without asking. A result saved while Git
  fails like this records `commit: unknown`, never `none`.
- Warn when a `draft` or `approved` result records a commit other than `none` that differs from the current
  one, the current one is not `none`, and `declined-commits` does not list the current one. `unknown` always differs: say
  that the commit of that result is not known, so changes since then cannot be ruled out.
- If `declined-commits` exists but cannot be read, and the answer decides whether to warn, name the file and the error, and
  stop until the author has restored access or deleted it. `--status` shows the error without stopping.
- If every phase is `approved`, this covers all results. Otherwise it covers those up to and including the first phase that is not
  `approved`: that phase runs next, and saving its draft makes the later results `outdated`. If such a later result has
  another commit, only say so, and that it will have to be approved again. Do not offer it or let the author pick it. If no
  covered result differs, ask nothing and record nothing.
- Name each covered result that differs. Offer to re-run from the earliest, or from one the author picks.
- If they accept, call that phase with `--rerun`. It starts at once without checking again.
- If they decline, add the current commit as a line in `declined-commits`.
- If they accept from a later phase than the earliest, they chose to keep the ones before it. That phase is called with
  `--rerun <commit>`, and adds exactly that commit, not the current one, but only after its first draft is saved. Until then nothing is recorded, so quitting
  early brings the warning back.
- `--status` always shows the difference, and adds "refresh declined" where it applies.
- `grfp` checks each time it chooses a phase. A phase checks at its start only when it was run without
  `--from-grfp` and `--rerun`.

## Arguments to `grfp`

| Argument | Behavior |
| --- | --- |
| none, `--resume` | start or resume. With `--resume` and no state, say so and start phase 1 |
| `--status` | status, date and commit warning per phase, and the next phase. Writes nothing |
| `--restart` | ask first; move everything except `.gitignore` and `archive/` to `archive/<timestamp>/`; start phase 1. With no state, say so and start phase 1 |
| other | list the valid arguments and stop |

## Publishing (phase 5)

Use `cksum <file>` to notice edits. A file that appeared or disappeared also counts as changed. If `cksum`
fails on a file that exists, go to step 5.

1. Require `checked: yes`, or `no-agreed`, and an approving reply. The approval is only for the text that was shown: if the
   `cksum` of `README.draft.md` is not the one noted in step 9 of `pen-wielding`, or that one is no longer known, do not
   publish. Say that the draft changed, set `checked: no`, and go back to step 5 of `pen-wielding`, which leads to a new
   request for approval. Check this again after every answer below, and just before each write or copy to `README.md`.
2. Note the `cksum` of `README.md`, or that there is no file. If the record says `baseline: file` and `README.baseline.md` is
   missing or cannot be read, or if a comparison in this step fails, do not write `README.md`: go to step 5. If `README.md`
   differs from the baseline and from the draft, or was created or deleted, show the difference and ask. If declined, leave
   the file and the status alone.
3. If `README.md` exists, read it with the Read tool now. **After that read**, run `cksum` on it again. If it changed since
   step 2, including while waiting for an answer, do step 2 again. Otherwise write it from the draft with the Write tool at
   once, so that the automatic check runs. If Write says that the file changed or was not read, the author just edited or
   created it: do step 2 again. If the read or write is refused or fails in any other way, go to step 5 and never write the
   file another way.

   If the write succeeded, compare the files with `cmp`: exit 0 means that they match, 1 that they differ, and anything else
   that the comparison failed. On exit 1, the author may have just edited the file: note its `cksum`, show the difference
   and ask before replacing it. If it changes again before the copy, show it and ask again. Only if they agree, copy the
   draft with `cp`, compare again, and run the linter's command-line form on `README.md`, because the hook does not see
   `cp`. With `checked: no-agreed`, skip that linter run. If they decline, a comparison failed, the files still differ, or
   the linter reports an error, go to step 5.
4. Only then delete any `README.baseline.new.md` or `README.baseline.absent`, and after that set `5-record.md` to
   `approved`. If either fails, go to step 5.
5. If any step above failed, publishing is not finished. Keep the draft and the status. Tell the author the error, whether
   `README.md` was changed, and that `README.baseline.md` holds the copy from the start of the run, if it does. If
   that copy is lost, say that running phase 5 again makes a new one, and show the command with `--rerun`.
6. Never commit.

The baseline changes only when a new run saves its draft. Revising or resuming never changes it.
