---
name: pen-wielding
description: "Phase 5 of GRFP: writes the README from the approved results and publishes it. Use only when `grfp` or the user calls it by name."
hooks:
  PostToolUse:
    - matcher: "Write|Edit"
      hooks:
        - type: command
          command: 'command -v node >/dev/null 2>&1 && node "${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs" --hook 2>/dev/null || true'
          timeout: 10
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# Pen-Wielding Protocol

**Goal:** Write a production-ready GitHub README that feels authentically human.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. Then read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` and follow it throughout. If the read of any guide file is refused,
name that file and stop. Never continue without its rules.

Then do the section "Starting a phase" of `state.md`, alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

## The evidence rule

**Every number, benchmark, compatibility claim and comparison in the README traces to a saved entry** that cites a file and
line, command output, a web address or the author's own statement. The entry is in one of the four approved results or under
*Evidence* in `5-record.md`. Without a source, ask the author or leave the claim out. Never estimate, round up or fill in a
plausible value, and never add "fast", "small" or "popular" as a substitute.

- A source found or given while writing goes under *Evidence* in `5-record.md`. The approved results of other phases never
  change here. A figure from the author is saved with "author" as its source.
- A claim that is left out goes under *Omitted claims*, with the source it would need.
- Example output counts as a claim: show only real output.

The draft is `<project>/.grfp/README.draft.md`, and its record is `<project>/.grfp/5-record.md`. A waiting draft that is
resumed skips steps 3 and 4. State rules are in `state.md`, under the section named in each step.

## Steps

### 1. Check that the style checker can run

It needs Node.js 20 or later (`node --version`) and the file `${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs`. Use only
the `node` on `PATH`, as the plugin's hook does; do not look for another one. If either is missing, say which one, and ask whether
to go on with a draft that is not checked. Then stop and wait. If the author does
not agree, stop without writing anything.

### 2. Load the guides

Read the evidence rule above again, and all four guides, also for a resumed draft:

- `${CLAUDE_PLUGIN_ROOT}/skills/pen-wielding/references/style-guide.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/pen-wielding/references/structural-templates.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/pen-wielding/references/visual-engineering.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/pen-wielding/references/anti-patterns.md`

### 3. Start the run and draft

Save the baseline as "Starting a phase 5 run" says. Read the approved `1-facts.md`, `2-roadmap.md`, `3-angle.md` and
`4-blueprint.md` in `<project>/.grfp/`, and draft the README from them. Leave out any claim that has no source in them,
and note it for *Omitted claims*. Then work through "Checks against saved results" below, and correct the draft.

### 4. Save the draft

Save the draft and its record with all the steps under "Saving a new draft", including the ones for phase 5.

### 5. Compare the draft with its record

The author can edit the draft at any time, so do this for a resumed draft too. First run `cksum` on the draft and note the result:
step 8 uses it to find later edits, whoever made them. If `cksum` fails here or in a later step, name the file, show the error and
stop: the draft stays saved, and nothing is published.

**Commands.** Find every command in the draft that a reader is told to run, and compare them with *Commands* in `5-record.md`. Add
each one that is not listed there as `not-asked`; a command whose text changed is a new one. Remove an
entry only if its command was taken out of the draft, not if it was run to source a claim. Save the record before going on.

**Claims.** Compare every number, benchmark, compatibility claim and comparison in the draft with the evidence rule above. For one
without a saved source, ask the author for it, and save the answer under *Evidence*. If there is none, take the claim out and list it
under *Omitted claims*.

**Exemptions.** These are the comments `<!-- grfp-allow: word -->`, which permits a word in the whole file, and
`<!-- grfp-lint-disable -->` with `<!-- grfp-lint-enable -->`, which switch checking off for a region.

Find them all in the draft, and compare them with *Exemptions* in `5-record.md`. Ask the author about each one that is not
recorded there. If they agree, record it. If they decline, remove the comment. Never add an exemption yourself: change the
text instead. If a word or region really needs one, ask first, and record the answer before adding it.

### 6. Check the draft

Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs" "<project>/.grfp/README.draft.md"`. Fix every error in the text, and run it again,
until it exits 0. Consider each warning, but it does not block approval. Then set `checked` as "Check status of the draft"
says.

If the author agreed to go on without the checker, leave out only this run, and set `checked: no-agreed`.

### 7. Ask about the commands

List every command that `5-record.md` marks `not-asked`, say what each one would do and change, and ask which may run. Then
stop and wait. Run only those the author allows, in a way that leaves the project's files unchanged where possible.

- Save each result in *Commands* before going on: `passed`, or `failed` with the error. Mark a declined command `not-run`.
- If a command failed, correct it and, with permission, run it again. Otherwise remove it from the draft, unless the author
  chooses to keep it: then it is `failed-kept`.
- If its output is shown in the README, use the real output, and save it under *Evidence*.

### 8. Repeat after a change

Run `cksum` on the draft. If the result is not the one noted at the start of step 5, or that one is no longer known, set `checked: no`,
and do steps 5 to 8 again. Never rely on remembering whether the draft changed: the author may have edited it while you waited.

### 9. Ask for approval

First run `cksum` on the draft. If the result is not the one from step 5, go back to step 8. It is also the one that publishing
compares with. Then make sure that `checked` describes the current text, as
"Check status of the draft" says. If that changes the draft, start this step again. Then read the draft from disk, show it,
and list from `5-record.md`:

- the check result. If `checked` is `no-agreed`, say clearly that the draft was **not checked**
- exemptions
- commands that were not run, and failed commands that were kept
- omitted claims, with the source each one needs, so that the author can supply it

Ask: "Publish this draft?" Then stop and wait. Treat a request for changes as "Saving a new draft" says for a revision, and
ask again.

### 10. Publish

Follow "Publishing (phase 5)". Never commit. Then show the lists from step 9 again as the final summary, including
**not checked** where it applies.

Say that `README.md` is written but not committed only if `5-record.md` is now `approved`. Otherwise say that publishing is not
finished, that the draft is still saved, and whether `README.md` was changed.

## Checks against saved results

**Part of step 3. Cross-check the draft against each preparatory step:**

#### Deep Dive Verification

- [ ] Tech stack mentioned matches deep-dive findings
- [ ] Prerequisites include all system dependencies identified
- [ ] Entry points documented match identified entry points
- [ ] Installation steps work for the detected ecosystem

#### Crystal Ball Verification

- [ ] Roadmap and future features come only from the approved `2-roadmap.md`. With no items there, there is no roadmap section
- [ ] Technical debt is mentioned only if it is an item there
- [ ] Version/maturity signals match project state

#### Brain-Jam Verification

- [ ] Tone matches the chosen angle (Deep Tech vs Pragmatic vs etc.)
- [ ] Voice is consistent throughout
- [ ] Marketing angle applied to hero section and description
- [ ] Target audience language used appropriately

#### Think-Tank Verification

- [ ] Badge selection matches think-tank recommendations
- [ ] Section order follows the researched blueprint
- [ ] Visual strategy implemented as planned
- [ ] Patterns borrowed from exemplars applied correctly
- [ ] Anti-patterns from research avoided

## Writing rules

They are in the four guides from step 2, and each rule is stated in one guide only. Use all three sentence patterns of
`style-guide.md`: **The Hook** in the description, **The Hammer** in the features, and **The Trust Builder** in usage or
configuration. Badges are chosen in `4-blueprint.md`; add none here.
