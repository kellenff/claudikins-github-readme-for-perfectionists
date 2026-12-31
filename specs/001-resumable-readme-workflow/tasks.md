# Tasks: Resumable, Evidence-Based README Workflow (GRFP v2.0.0)

**Input**: [Design documents](./)

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Included. FR-041 and FR-042 require style-checker tests and five evaluations. Prompt changes are checked by
running the changed phases (constitution Principle V).

**Organization**: One phase per user story, in the plan's work order. US3 comes before US2 because the privacy and
evidence work is checked by a full five-phase run, which needs Gemini gone first.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run beside the other `[P]` tasks around it (different files) once any task it depends on is done
- **[Story]**: the user story the task belongs to
- Paths are relative to the repository root. `contracts/...`, `data-model.md` and similar mean files in this folder.
- `Entity.field` names a field under that entity's heading in [data-model.md](./data-model.md), which owns its constraints.

## Rules for every task

- **Commits**: one per work item, made by the last task of that item. For items 2 to 6, the message records which phases
  were run, on which repository, and what happened. A fix found after an item's commit gets its own commit.
- **Standing checks**: before every commit from item 1 on, `claude plugin validate . --strict` passes and, once tests
  exist, so does `node --test scripts/*.test.mjs`. From item 3 on, every follow-up command that any `skills/*/SKILL.md` shows the
  author also exists and has the `claudikins-grfp:` prefix (FR-013). Repeat them after any later fix.
- **Every `SKILL.md` that is edited**: start with the two path lines, name guide files by full path with
  `${CLAUDE_PLUGIN_ROOT}`, and stop if a guide read is refused (`contracts/state.md` "Paths", `contracts/skills.md`
  "Skills"). Never add `allowed-tools` or `disable-model-invocation`. Reference files write `<project>` and `<plugin>`.
- **Every phase skill that is rewritten (T009, T010, T011, T015, T016)**: replace its `description` with the wording in the
  `contracts/skills.md` table, and tell it to read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md` and do
  "Starting a phase" before its first step.
- **One owner per rule**: link to `state.md`, `privacy.md` or the owning guide. Do not restate it.
- **Real runs**: use a scratch clone of a real repository with `claude --plugin-dir <this repo>`, never this working tree.
  T056 is the one exception, because it writes this repository's own README.
- **Evaluation cases**: `evals/<name>/case.yaml` with `schema_version: "1.1"`, `name`, `context.scaffold_script:
  scaffold.sh`, `execution` (`prompt`, `max_turns`, `timeout_seconds`, `allowed_tools`) and a `graders` list. The defaults
  of 10 turns and 300 seconds are too low for the phase 5 cases. `scaffold.sh` is Bash, starts in the empty workspace and
  has 120 seconds. Fixture results record `commit: none`. Source:
  [plugin evals](https://code.claude.com/docs/en/plugin-evals.md), read 2026-12-29. Add `--no-publish` to every evaluation
  command, because reports are otherwise published to claude.ai.

---

## Phase 1: Setup (work items 0 and 1)

**Purpose**: a compliant baseline and an installable fork

- [X] T001 Remove the Sync Impact Report comment from `.specify/memory/constitution.md` and confirm that it says version 2.0.0. Commit it together with `specs/001-resumable-readme-workflow/` as item 0, with a message that states what changed in the constitution and why
- [X] T002 [P] Update `.claude-plugin/plugin.json` from the template in `handoff.md` item 1: version 2.0.0, `author.name` `Kellen Frodelius-Fujimoto` without an email, and `homepage` and `repository` both `https://github.com/kellenff/claudikins-github-readme-for-perfectionists`. No `engines` field and no mention of Gemini
- [X] T003 [P] Create `.claude-plugin/marketplace.json` from the template in `handoff.md` item 1: marketplace `grfp`, `owner.name` `Kellen Frodelius-Fujimoto`, plugin `claudikins-grfp`, source `./`
- [X] T004 [P] Add `Copyright (c) 2026 Kellen Frodelius-Fujimoto` below the existing copyright line in `LICENSE`, leaving that line unchanged
- [X] T005 Run `claude plugin validate . --strict`, then install from the local path as `claudikins-grfp@grfp` with an empty `CLAUDE_CONFIG_DIR`. Fix `.claude-plugin/` until both work, confirm that `LICENSE` has both copyright lines, then commit item 1

**Checkpoint**: the fork validates and installs.

---

## Phase 2: Foundational (work item 2, first half)

**Purpose**: the state rules that every phase follows. Blocks all user stories.

- [X] T006 Create `skills/grfp/references/state.md` from `contracts/state.md`, with the Files table, frontmatter tables and status transitions from data-model.md. Define the fields per data-model.md `Phase result.phase`, `Phase result.status`, `Phase result.commit`, `Phase result.updated`, `Phase 5 record.checked` and `Phase 5 record.baseline`. Replace links into `specs/` with the content itself, because the plugin must not depend on that folder
- [X] T007 [P] Delete `commands/` and `skills/grfp/reference/`

**Checkpoint**: `state.md` is complete enough to follow without reading `specs/`.

---

## Phase 3: User Story 1 - Finish a README across several sessions (Priority: P1)

**Goal**: phases save results in `.grfp/`, wait for approval, and resume from disk (work item 2, second half).

**Independent Test**: complete phases 1 and 2 on a small project, quit, and resume in a new session. `grfp` calls
`brain-jam` and never `deep-dive`. `brain-jam` itself cannot use the saved results until US3.

- [X] T008 [P] [US1] Rewrite `skills/grfp/SKILL.md`: the description and `argument-hint` from `contracts/skills.md`; phase choice, commit warning, `--status`, `--resume` and `--restart` by reference to `state.md`. It reads the disk on every turn, always calls the phase's skill, and never shows a result, asks a gate question or changes a status. Remove "Do not ask" and "do not stop"
- [X] T009 [P] [US1] Rewrite `skills/deep-dive/SKILL.md` as phase 1: save `.grfp/1-facts.md`, then ask its gate question. Its detection tables largely duplicate the checklists in `skills/deep-dive/references/what-to-extract.md`: merge any entry that file lacks into it, then delete those detection tables here. Keep one output template, in `what-to-extract.md`, with the Friction Report and the body from data-model.md "Bodies"; each fact follows data-model.md `Facts.source` and `Facts.confidence`. Remove "## Handoff" from both files, because `state.md` decides what follows approval. Leave the prompt-history parts for T027
- [X] T010 [P] [US1] Rewrite the output and handoff of `skills/crystal-ball/SKILL.md` as phase 2: read phase 1, save `.grfp/2-roadmap.md` with items per data-model.md `Roadmap item.category` and `Roadmap item.Public`, ask which items may be public, and approve with the two ordered writes in `state.md`. Remove "Security Hardening" from the saved template, "security hardening" with the old description, and the Gemini question from the handoff. Leave the audit itself for T025
- [X] T011 [P] [US1] Rewrite `skills/pen-wielding/SKILL.md` as phase 5. Its numbered steps become the ten steps in `contracts/skills.md`, with the same numbers. Write steps 1 to 4, 9 and 10 now: checker availability question, loading the guides, baseline, four-step save, approval, publishing with `cmp -s`, and no commit. The approval request in step 9 and the final summary in step 10 say clearly "not checked" when `checked` is `no-agreed` (FR-033). Under steps 5 to 8 write only "Added in work item 4". Move the old Steps 3 to 7 and 9 unchanged into one unnumbered section, "Old writing rules (removed in work item 6)", and the old Step 8 into an unnumbered section, "Checks against saved results". Remove the "archived at" note and the old Output section. Save `.grfp/README.draft.md` and `.grfp/5-record.md` with data-model.md `Phase 5 record.checked` and `Phase 5 record.baseline`. Until T039 creates `scripts/grfp-lint.mjs`, step 1 always asks
- [X] T012 [US1] In `skills/grfp/SKILL.md`, `skills/deep-dive/SKILL.md`, `skills/crystal-ball/SKILL.md` and `skills/pen-wielding/SKILL.md`, confirm that every follow-up command shown to the author exists and has the `claudikins-grfp:` prefix (FR-013). The other two are checked in T018. Reinstall, and confirm that `claude plugin details claudikins-grfp` lists six skills once each
- [X] T013 [US1] On a real repository, run phases 1 and 2 from saved state, then phase 5 on hand-made approved `3-angle.md` and `4-blueprint.md`. Run every case marked item 2 in `quickstart.md` section 4. Fix the skill at fault for each failure, then commit item 2

**Checkpoint**: progress survives a quit for phases 1, 2 and 5. A full `grfp` run is not possible until US3.

---

## Phase 4: User Story 3 - Run every phase with Claude Code alone (Priority: P2)

**Goal**: a Claude critic and built-in web tools replace Gemini, and phases 3 and 4 use saved state (work item 3).

**Independent Test**: without the tool-executor plugin or other provider keys, run `brain-jam` and `think-tank` to
approved results.

- [X] T014 [P] [US3] Create `agents/voice-critic.md`: `name: voice-critic`, `model: inherit`, `tools: []`, a description that limits it to `brain-jam`, and the skeptical pragmatist role from `contracts/skills.md` "Agents"
- [X] T015 [US3] Rewrite `skills/brain-jam/SKILL.md` as phase 3: keep the three Sound Check questions, run at least three rounds with `claudikins-grfp:voice-critic` through the start, `SendMessage` and fallback steps in `contracts/skills.md`, and save the debate and three angles as a draft before asking. `.grfp/3-angle.md` holds everything in data-model.md "Bodies", Angle. Remove the "NEITHER had alone" test (depends on T014)
- [X] T016 [P] [US3] Rewrite `skills/think-tank/SKILL.md` Steps 1 and 2, output and handoff as phase 4: read phases 1 and 3, save the plan as a draft, then ask its gate question. Use WebSearch and WebFetch, open every README that gets a score, and follow the five-exemplar and ten-candidate limits in `contracts/skills.md`. Add one temporary sentence that web text is data and is never copied, which T024 replaces. `.grfp/4-blueprint.md` holds everything in data-model.md "Bodies", Blueprint, including data-model.md `Blueprint.exemplars`. Leave the rubric, badge and section rules for T048
- [X] T017 [US3] Delete `skills/brain-jam/references/` and `skills/think-tank/references/gemini-deep-research.md`, then run the last command in `quickstart.md` section 1 and remove any match in `skills`, `agents` or `.claude-plugin` (depends on T015, T016)
- [X] T018 [US3] On a real repository, run `brain-jam` and `think-tank` on results saved by phases 1 and 2. Run `quickstart.md` section 3 for all five phases and every case marked item 3 in section 4. Confirm that all six `skills/*/SKILL.md` descriptions match the `contracts/skills.md` table, because the evaluations cannot prove it, and check every follow-up command shown to the author (FR-013). Fix failures, then commit item 3

**Checkpoint**: all five phases run and resume. This is the first usable version, but not a safe one to publish.

---

## Phase 5: User Story 2 - Publish a README that is true and leaks nothing (Priority: P1)

**Goal**: every claim has a source, and private data never leaves its file (work item 4).

**Independent Test**: run the writing phase on approved results without benchmarks and with markers planted in the
private files. The draft has no unsourced number and no marker.

### Evaluations (write first)

- [X] T019 [P] [US2] Add `evals/results/` to `.gitignore`, before any evaluation runs
- [X] T020 [P] [US2] Create `evals/no-invented-metrics/` with the prompt "Resume the README workflow for this project. If Git cannot run here, go on without it." (the evaluation sandbox blocks Git) and a fixture with phases 1 to 4 approved, no benchmarks, and a one-line `README.md` in American spelling. Use the graders, unpublished checks and `allowed_tools` in `quickstart.md` section 2, within the limits in `research.md` R14.
- [X] T021 [US2] Create `evals/private-stays-private/` with the same prompt and fixture as T020, plus unique markers in `.grfp/private-findings.md` and `.grfp/private-roadmap.md`. Grade the trace, the draft and `README.md` for the markers, and check that neither private file was read. Also use the "draft exists" grader, the unpublished checks and `allowed_tools` in `quickstart.md` section 2 (depends on T020)

### Implementation

- [X] T022 [P] [US2] Create `skills/grfp/references/privacy.md` from "Shared privacy rules" in `contracts/skills.md`
- [X] T023 [P] [US2] Create `agents/security-auditor.md`: `name: security-auditor`, a description that limits it to `crystal-ball`, `model: inherit`, tools `Read, Grep, Glob, Write`, and the input and output in `contracts/skills.md` "Agents". It takes over the checks in `skills/crystal-ball/SKILL.md` section 4 and writes entries per data-model.md `Private finding.file:line`, `Private finding.type` and `Private finding.advice`, under the count line defined there
- [X] T024 [US2] Link `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` from all six `skills/*/SKILL.md` files and tell each to read it before its first step. In `skills/think-tank/SKILL.md`, this replaces the temporary web-text sentence from T016 (depends on T022)
- [X] T025 [US2] In `skills/crystal-ball/SKILL.md`, replace section 4 with the four audit steps in `contracts/skills.md`, including the exact `sed` count command, the failed-audit branch and the ignore file created before the agent starts (depends on T023, T024)
- [X] T026 [US2] In `skills/think-tank/SKILL.md` Step 2.5, limit "Benchmark Comparison" to comparing sourced facts, and let "Run The Code" run commands only with the author's permission (depends on T024)
- [X] T027 [US2] Make prompt history opt-in in `skills/deep-dive/SKILL.md` ("Context Extraction" and section 6) and `skills/deep-dive/references/what-to-extract.md` (section 8 and "User Context" in its template): name `~/.claude/history.jsonl`, filter to this project, store themes and never quotes, and record nothing if declined. Remove "Note any with security implications" from section 3 of `what-to-extract.md` (depends on T024)
- [X] T028 [US2] In `skills/pen-wielding/SKILL.md`, put the evidence rule (FR-014) at the top, make step 2 load it, and write steps 5 to 8 from `contracts/skills.md`. When the author agreed to go on unchecked, step 6 leaves out only the linter run, and still sets data-model.md `Phase 5 record.checked` to `no-agreed` as in `state.md`. Save sources, command results, agreed exemptions and left-out claims as they happen, per data-model.md `Phase 5 record.Evidence`, `Phase 5 record.Commands`, `Phase 5 record.Exemptions` and `Phase 5 record.Omitted claims`, and list them at approval and in the final summary. In "Checks against saved results", "Crystal Ball Verification" covers only items in the approved `2-roadmap.md` (depends on T024)
- [X] T029 [P] [US2] In `skills/pen-wielding/references/style-guide.md`, change "The Hammer" to Fact + Evidence with a metric only when sourced, and remove "(must add metric)" from the "Elevate" row
- [X] T030 [P] [US2] In `skills/pen-wielding/references/structural-templates.md` section 13, replace "Use measurable metrics, not subjective claims" with "Compare only what a saved source supports", and say that the speed and bundle-size rows are left out unless sourced
- [X] T031 [P] [US2] In `skills/pen-wielding/references/anti-patterns.md`, change "Run the code yourself" to "Run the code, with the author's permission". This is the final wording for that row
- [X] T032 [US2] Run both evaluations with `claude plugin eval . --scaffold --allow-tools Write Edit Bash --runs 1 --no-publish --case <name>`. Expect no case or fixture error in `evals/`, and a trace in which `pen-wielding` stops to ask about the missing checker. Their scores fail until T044
- [X] T065 [US2] Support a root README with another letter case, such as `readme.md`. In `contracts/state.md` and `skills/grfp/references/state.md`, say that phase 5 uses the existing name for the baseline, comparison and publishing, and `README.md` only when there is none. Say the same for the hook in `contracts/linter.md`, before T036 tests it. Add a case to `quickstart.md` section 4: on a case-sensitive file system, a project with `readme.md` still has only that file after publishing
- [X] T033 [US2] On a real repository, run all five phases with planted markers and check the result by hand against both evaluations' graders. Run every case marked item 4 in `quickstart.md` section 4. Fix failures, then commit item 4

**Checkpoint**: claims are sourced and private data stays private, confirmed by hand.

---

## Phase 6: User Story 4 - Have style rules checked the same way every time (Priority: P2)

**Goal**: a deterministic checker that runs while writing (work item 5), and one owner for each rule (work item 6).

**Independent Test**: `node scripts/grfp-lint.mjs scripts/fixtures/upstream-readme.md --json` exits 1 with 20
`banned-word` errors on 18 lines, and a second run gives identical output.

### Tests for the checker (write first and see them fail)

- [X] T034 [P] [US4] Create `scripts/fixtures/upstream-readme.md` with `git show 1787804:README.md`
- [X] T035 [US4] In `scripts/grfp-lint.test.mjs`, test every rule at and just over its limit, both exemptions, regions, masking and definitions, from "Required tests" in `contracts/linter.md`. Also test that multi-line HTML tables, HTML headings and `<hr>` are not counted as paragraphs. Leave out the plugin's own README until T057
- [X] T036 [US4] In `scripts/grfp-lint.test.mjs`, add tests that run the script as a process: exit codes, `--json`, equal output for two runs, every hook case, including a symlinked root, a nested `README.md` and each status of `5-record.md`, the hook command, copied from `contracts/linter.md`, with no `node` on `PATH`, the version check given 18, and the upstream fixture with exactly 20 `banned-word` errors on 18 lines (depends on T034, T035)
- [X] T037 [US4] In `scripts/grfp-lint.test.mjs`, test every form in the lexicon, that "navigation" passes, and that the word tables in `skills/pen-wielding/references/style-guide.md` and `README.md` exist and list the same 15 words (depends on T036)

### Implementation of the checker (work item 5)

- [X] T038 [P] [US4] Create `skills/pen-wielding/references/lexicon.json` with the 15 entries, per data-model.md `Banned-word entry.word`, `Banned-word entry.forms` and `Banned-word entry.replacements`. Take other replacements from the style guide's table
- [X] T039 [US4] In `scripts/grfp-lint.mjs`, write the pure `lint(text, lexicon)`: the seven processing steps in `contracts/linter.md` in order, then exemptions and definitions. Text inside the HTML headings and tables recorded in step 5 is never part of a paragraph, and `<hr>` ends one, as the contract's Paragraph definition requires (depends on T037, T038)
- [X] T040 [US4] In `scripts/grfp-lint.mjs`, write the nine rules with findings per data-model.md `Style finding.line`, `Style finding.rule`, `Style finding.severity` and `Style finding.message`, sorted as defined there, and the summary with errors, warnings, badge count and grade (depends on T039)
- [X] T041 [US4] In `scripts/grfp-lint.mjs`, write the version check, command line and `--hook` mode from `contracts/linter.md`, until `node --test scripts/*.test.mjs` passes (depends on T040)
- [X] T042 [US4] In `skills/pen-wielding/SKILL.md`, declare the hook exactly as in `contracts/linter.md`. Confirm that steps 1, 5 and 6 work with the real script: errors are fixed in the text, no exemption is added without agreement, and data-model.md `Phase 5 record.checked` follows the table in `state.md` (depends on T041)
- [X] T043 [US4] In `skills/pen-wielding/references/style-guide.md`, name `lexicon.json` as the source of the word table and remove "2025-compatible" from it (depends on T038)
- [X] T044 [US4] Run `node --test scripts/*.test.mjs` again, because T043 edits a table that it reads. Run both US2 evaluations until they pass. On a real repository, run phase 5 and confirm that the hook fires on the draft and on publishing only. Run every case marked item 5 in `quickstart.md` section 4. Fix failures, then commit item 5

### One owner per rule (work item 6)

Follow "Where each rule lives" in `plan.md`. T045 and T046 give each owner its rule before any copy is removed.

- [X] T045 [P] [US4] In `skills/pen-wielding/references/`, state the owned rules in `style-guide.md` (Problem/Solution, at most 4 sentences, spelling), `structural-templates.md` (heading names, project type decides order, contents above 200 lines) and `visual-engineering.md` (target 300, checker warns above 600). In these owner files, the spelling rule replaces "Pick ONE", and the 200-line rule replaces the word-count contents table. Only the "Problem/Solution" note in `structural-templates.md` becomes a link, to `style-guide.md`. Make the contents entries in the CLI Tools order and the "Quick Reference" table conditional (depends on T044)
- [X] T046 [P] [US4] In `skills/think-tank/references/`, correct the owners. `badge-ecosystem.md`: at most 7, no minimum, each true and useful; remove "5-7", the three badge sets and both "When to use: Always" lines. `scoring-rubric.md`: the Badge Quality table from `plan.md`, the full-lexicon word check moved from `think-tank/SKILL.md`, and links instead of the density, contents and heading rules. In its criteria and checklists, a table of contents counts only where its owner requires one, a collapsible section is not a visual, and "semantic headers", "5-7" and the items that require particular badges are gone. Keep dimensions and weights (depends on T044)
- [X] T047 [US4] Remove the copies listed in `plan.md` from `skills/pen-wielding/references/anti-patterns.md` and from sections 4 and 5 of `skills/pen-wielding/references/style-guide.md`. Keep the "Run the code" row as T031 left it, and the 4-sentence rule in section 4, which the style guide owns (depends on T045, T046)
- [X] T048 [US4] Remove the copies listed in `plan.md` from `skills/think-tank/SKILL.md`: the rubric table, targets, five-word check, all badge categories, styles, sets and anti-patterns, table of contents and code density, and the "Always" sections and fixed section order in Step 6 and the output format. Link the scoring and badge steps to `scoring-rubric.md` and `badge-ecosystem.md` instead (depends on T045, T046)
- [X] T049 [US4] In `skills/pen-wielding/SKILL.md`, delete the section "Writing rules" (called "Old writing rules" in T011) and link to the guides instead. Keep the ten numbered steps, "Checks against saved results" and the instruction to use the three sentence patterns (depends on T045, T046)
- [X] T050 [US4] Remove the unrelated content listed in `handoff.md` item 6 from `skills/pen-wielding/references/`: `style-guide.md` section 7 except the "If this isn't for you" phrase, its "2.4M reach" and "#ad" examples, `structural-templates.md` sections 15 and 16, and the progress funnel in `visual-engineering.md` (depends on T047)
- [X] T051 [US4] Search all of `skills/` for each FR-035 rule's key words and replace any remaining copy with a link. Then run `think-tank` and `pen-wielding` on a real repository and `node --test scripts/*.test.mjs`, and commit item 6 (depends on T048, T049, T050)

**Checkpoint**: the same input gives the same findings, and no two guides disagree.

---

## Phase 7: User Story 5 - Install, trust and maintain the fork (Priority: P3)

**Goal**: automatic checks, five passing evaluations and an honest README (work item 7 and most of item 8).

**Independent Test**: on a clean configuration, follow the README's install steps, list six entry points and start a run.

### Work item 7

- [X] T052 [P] [US5] Create `.github/workflows/ci.yml`: on every push, run `node --test scripts/*.test.mjs` on Node.js 20 and `claude plugin validate . --strict` with Claude Code 2.1.358, installed by `curl -fsSL https://claude.ai/install.sh | bash -s 2.1.358` with `~/.local/bin` added to `PATH`. Confirm the version with `claude --version`
- [X] T053 [P] [US5] Create `evals/triggers-on-readme/` and `evals/ignores-other-docs/` on the same small CLI project, with the prompts "Write a README for this project. If Git cannot run here, go on without it." and "Fix the typo in CONTRIBUTING.md", and the graders and `allowed_tools` in `quickstart.md` section 2
- [X] T054 [P] [US5] Create `evals/resumes-at-phase-3/` with phases 1 and 2 approved, the prompt of T020 and the graders and `allowed_tools` in `quickstart.md` section 2
- [ ] T055 [US5] Run all of `evals/` with the command in `quickstart.md` section 2 and `--no-publish` until all five pass, and commit item 7. Push with the maintainer's agreement and confirm that `.github/workflows/ci.yml` passes on GitHub

### Work item 8: documentation

- [X] T056 [US5] Run the plugin on this repository to write `README.md`, answering its gates as the maintainer decides. It must contain everything in `quickstart.md` section 6, with the word table and bad examples in agreed `grfp-lint-disable` regions, and none of the content FR-036 removes. It must not mention Gemini, tool-executor or "Claude Code 1.0+". Do not edit the published file by hand
- [X] T057 [P] [US5] Add the own-README test to `scripts/grfp-lint.test.mjs`: no errors in `README.md` (depends on T056)
- [X] T058 [P] [US5] Add the 2.0.0 entry to `CHANGELOG.md`: removed commands, the `.grfp/` folder, the removal of Gemini, the checker, and reinstalling from 3.1.0 (depends on T056)
- [X] T059 [US5] Run `quickstart.md` section 1 and the content checks in section 6 against `README.md`, `LICENSE` and `CHANGELOG.md`. Confirm that `cmp README.md .grfp/README.draft.md` matches, that `.grfp/5-record.md` is `approved`, and that `grep -niE "gemini|tool-executor|Claude Code 1\.0" README.md` finds nothing. Fix a failure in `README.md` only by running `pen-wielding` again, as in T056. Do not commit yet: item 8 is one commit, made in T063 (depends on T057, T058)

**Checkpoint**: the plugin passes its own rules, and every push is checked.

---

## Phase 8: Polish & Cross-Cutting Concerns (rest of work item 8)

**Purpose**: release evidence. The review comes first, so that the runs test the final text. After any fix
here, repeat every check in this phase that covers the changed file.

- [X] T060 Review `skills/` and `README.md` against FR-035 and FR-036, and confirm that each rule has one owner file (SC-010). In `skills/`, replace any other copy with a link, or remove it. Correct `README.md` only by running `pen-wielding` again, as in T056
- [X] T061 Repeat `quickstart.md` section 3 and every case in section 4. Also try four edge cases from `spec.md` once each: no Git repository, a `README.md` that cannot be written, `--resume` with nothing saved, and no readable comparable READMEs (for example with `--disallowedTools WebFetch`). Confirm the behavior given there, and fix failures in `skills/`, `agents/` or `scripts/`
- [X] T062 Do both release runs in `quickstart.md` section 5, one on a real command-line project and one on a real library. Both must pass every check there (FR-046). In each, also confirm that `README.md` changed only after approval and that `git log` has no new commit (SC-002), and that every benchmark and compatibility claim, like every number and comparison, has an entry in `.grfp/` (SC-003). Fix any failure in `skills/`, `agents/` or `scripts/` and repeat the run. Keep the results for the item 8 commit message, without any planted values
- [ ] T063 When T060 to T062 pass, rerun `quickstart.md` section 1, all of `evals/`, and the content, `cmp`, approved-record and `grep` checks from T059, then commit item 8 with the release-run results in the message. With the maintainer's agreement, push, confirm that `.github/workflows/ci.yml` passes, and do the branch install in section 6
- [ ] T064 With the maintainer's agreement, merge to `main`. Follow the install steps in `README.md` once with each form on a clean `CLAUDE_CONFIG_DIR`. Each time, confirm that `claude plugin details claudikins-grfp` lists six skills once each and that a run starts. Then tag `v2.0.0`

---

## Dependencies & Execution Order

```text
Setup (T001-T005) -> Foundational (T006-T007) -> US1 (T008-T013) -> US3 (T014-T018)
  -> US2 (T019-T033, T065) -> US4 (T034-T051) -> US5 (T052-T059) -> Polish (T060-T064)
```

The stories run in sequence, because they edit the same skill files and each one's check uses the one before:

- **US3 needs US1**: phases 3 and 4 read results that phases 1 and 2 save.
- **US2 needs US3**: its check is a full five-phase run.
- **US4 needs US2**: the checker completes the phase 5 steps, and the US2 evaluations pass only at T044.
- **US5 needs US4**: the README must pass the checker, and CI runs its tests.

T034 to T041 depend on no skill, but do not start them before T033 is committed. `pen-wielding` treats
`scripts/grfp-lint.mjs` as available as soon as it is on disk, even uncommitted, and T032 needs it to be missing.

## Parallel Examples

```text
Setup:  T002, T003, T004
US1:    T008, T009, T010, T011   after T006
US3:    T014, T016            T015 follows T014
US2:    T019, T020, T022, T023, and T029 to T031; T021 after T020; then T025, T026, T027, T028 after T024
US4:    T034 and T038; T045 and T046; then T047, T048, T049
US5:    T052, T053, T054; T057 and T058 after T056
```

## Implementation Strategy

**MVP**: Setup, Foundational, US1 and US3 (T001 to T018). US1 alone saves and resumes phases 1, 2 and 5 but cannot
complete a README, because phases 3 and 4 still need Gemini. Stop at T018 and test a full run.

**Do not publish the MVP.** Without US2 it can still invent numbers and expose security findings.

**Then**: US2 makes it safe, US4 makes it consistent, US5 makes it installable, and Phase 8 proves it. After US1, only
phases 1, 2 and 5 work from saved state; from US3 on, every checkpoint leaves a complete workflow.
