# Research: GRFP v2.0.0

Checked on 2026-12-29 with Claude Code 2.1.358 and Node 26.15.1 on macOS. "Tested" means a live run with
a throwaway plugin. "Documented" means read in the Claude Code docs, partly through a fetch summary.

## R1. The style check can start with the writing phase

- **Decision**: declare the `PostToolUse` hook in `skills/pen-wielding/SKILL.md`, matcher `Write|Edit`.
- **Rationale**: Tested. A file written before the skill was used did not reach the hook. The draft and
  a file written after it did. `decision: block` with a `reason` reached Claude as feedback. The event
  gives an absolute `tool_input.file_path`, and `CLAUDE_PROJECT_DIR` is set.
- **Consequences**:
  - Documented: `/clear` and `/resume` drop the hook. Every run or resume of phase 5 must therefore go
    through the `pen-wielding` skill, never continue from the conversation alone.
  - The hook also sees edits after phase 5 ends in the same session. The script therefore filters by path, and
    checks `README.md` only while `5-record.md` is a draft.
- **Alternatives**: `hooks/hooks.json` runs in every session, which FR-032 forbids.

## R2. The hook stays quiet when Node.js is missing

- **Decision**: use shell form, not the handoff's `command: node` with `args`:
  `command -v node >/dev/null 2>&1 && node "${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs" --hook 2>/dev/null || true`
- **Rationale**: Documented: a missing executable shows a "hook failed" notice on every edit. Tested: the
  guarded form with a missing binary showed none, and with a real one it passed stdin through.
- **Limit**: needs a POSIX shell. Windows without Git Bash is untested.

## R3. The critic can be continued, and needs no file tools

- **Decision**: `agents/voice-critic.md` has `tools: []`. The main session puts the briefing in the prompt
  and continues the agent with `SendMessage`. Fallback: a new critic with the transcript.
- **Rationale**: Tested. A plugin agent with `tools: []` reported no tools, and recalled a codeword after
  `SendMessage`. `SendMessage` was a deferred tool, so the skill must say to load it with `ToolSearch` if
  it is not listed. With no file access, the critic cannot open private files or unmarked roadmap items.
- **Alternatives**: the handoff's `Read, Grep, Glob` leaves FR-018 and FR-019 to the critic's goodwill.

## R4. The security audit runs in its own agent

- **Decision**: add `agents/security-auditor.md` with `Read, Grep, Glob, Write`. It writes
  `.grfp/private-findings.new.md`, whose first line is `findings: N`, and replies only `AUDIT DONE`, or `AUDIT PARTIAL` if it could not check every file.
  `crystal-ball` extracts only the digits on line 1, never opens the file, and renames it to
  `private-findings.md` only when the audit finished, completely or in part. A failed re-run therefore cannot pass off an old count as new.
- **Rationale**: Tested. The planted key was found and recorded by location and type. Its value appeared
  once in the stream, inside the agent's own read, and not in the main conversation or the file.
- **Limit**: the agent's reply is still model output. FR-046's release runs check it.
- **Alternatives**: `context: fork` on a skill would add a seventh entry point (FR-001). A second Claude
  process needs shell access and credentials.

## R5. Non-public roadmap items leave the shared file at approval

- **Decision**: the draft `2-roadmap.md` lists every item with a public mark. On approval, first write the
  unmarked items to `.grfp/private-roadmap.md` (replacing it), then write `2-roadmap.md` once with only public items and
  `status: approved`. Later phases may not open `private-roadmap.md`.
- **Rationale**: `brain-jam`, `think-tank` and `pen-wielding` often start in a new session. An item that is
  not in a file they read cannot leak from it. In the same conversation, FR-019 still depends on
  instructions.
- **Alternatives**: a mark on each item in one file puts private items in every later context.

## R6. Permission prompts

- **Finding**: Tested. Claude calling a skill that declares `hooks` or `allowed-tools` asks for permission,
  and is refused in non-interactive runs. A skill with neither runs without asking.
- **Decision**: no skill declares `allowed-tools`. Only `pen-wielding` declares hooks, so authors see one
  extra prompt there; the plugin README says so. In evals, listing `Skill` in a case's `allowed_tools` is
  enough: a skill with a hook ran without a `Skill(...)` grant (tested).

## R7. Detecting README edits

- **Decision**: keep a byte copy, `.grfp/README.baseline.md`, and compare with `cmp -s`. A run that has not
  saved a draft keeps its copy in `README.baseline.new.md`, renamed from `README.baseline.tmp.md` once complete, or
  an empty `README.baseline.absent` if there was no file. Restarting such a run reuses it. It is deleted only after the draft and record are saved.
- **Rationale**: works without Git or a hash tool, catches uncommitted edits, creation and deletion, and lets
  the author see what changed. Reusing the copy means that a quit or crash can cause an extra question, but cannot
  hide an edit (FR-011).
- **Alternatives**: modification time gives false alarms; hash commands differ by platform. While publishing, `cksum`
  (POSIX, the same everywhere) only notices edits made during an answer or a read. It does not replace the byte copy.

## R8. Publishing the approved draft

- **Decision**: copy the draft with the Write tool, then require `cmp` to match. On mismatch, show the
  difference and ask, because the author may have edited the file. If they agree, use `cp` and run the linter's
  command-line form.
- **Rationale**: Write triggers the automatic check that FR-032 asks for on `README.md`; `cmp` proves that the
  approved text was not changed while being written.

## R9. State is handled by instructions, not a script

- **Decision**: skills read and write frontmatter directly, following `skills/grfp/references/state.md`.
- **Rationale**: the spec limits the Node.js requirement to the style checker.
- **Write order**: status changes that make state less approved happen first (contract in
  [contracts/state.md](./contracts/state.md)), so an interruption can cost repeated work but never leaves
  stale work approved.

## R10. Banned-word forms

- **Decision**: `lexicon.json` lists every form explicitly. Verbs take -s, -ed and -ing. Adjectives also take
  -ly and -ness where those are common. "Navigation" and "elevation" are separate nouns and are not banned.
- **Rationale**: Tested. A prototype gives exactly 20 matches on 18 lines for the README at `1787804`.
- **Alternatives**: stemming would also catch "navigation", which FR-035 itself uses.

## R11. Text analysis without dependencies

- **Decision**: masking, sentence splitting, syllables and badge hosts are defined in
  [contracts/linter.md](./contracts/linter.md) and use regular expressions only.
- **Rationale**: `Intl.Segmenter` results depend on the ICU version in each Node build, which would break
  FR-027. A Markdown parser would be a dependency (Principle IV).

## R12. Scoring a README without badges

- **Decision**: it scores 10 for Badge Quality. Weights stay as they are (FR-037, FR-045).
- **Alternatives**: spreading the 10% over other dimensions changes the weights.

## R13. Automated checks

- **Decision**: one GitHub Actions workflow on every push: `node --test scripts/*.test.mjs` on Node 20, and
  `claude plugin validate . --strict` with Claude Code pinned to 2.1.358.
- **Rationale**: Tested. Validation passed with an empty `HOME`, so it needs no credentials.
- **Finding**: the changelog says that 2.1.289 fixed validation skipping the plugin when the folder also has a marketplace
  file. Local checks therefore need 2.1.289 or later. Authors who only install the plugin do not.

## R14. Evaluations

- **Decision**: `claude plugin eval` with `context.scaffold_script` fixtures.
- **Graders used**, all tested except `tool_order`, which is documented:
  - `tool_used` with `input_match`: which skill ran; `min: 0`, `max: 0` for "never", including reads of a file.
  - `tool_order` with `{ tool, input_match }`: `grfp` before `deep-dive`.
  - `regex` with `target: trace` and `match: not_contains`: a marker never appeared in the session.
  - `regex` with `target: { source: file, path }`: contents of a workspace file.
  - `llm` with `focus` on a file: no unsourced number in the draft.
- **Constraints**: one prompt per case and no script graders. `file_exists` ignores scaffolded files. A
  `regex` on a missing file fails the case, even with `not_contains` (tested). Every file a grader reads must therefore
  exist: the fixture supplies `README.md`, and `file_exists` proves that the draft was written.
- **Consequence**: `pen-wielding` saves its draft before asking to run commands. Otherwise the metric and
  privacy cases would stop with no draft to grade.
- **Gates**: use plain replies, so no case depends on `AskUserQuestion`.

## R15. Install forms

- **Decision**: document `/plugin install claudikins-grfp --marketplace kellenff/claudikins-github-readme-for-perfectionists`
  (2.1.275 or later). For older versions: `/plugin marketplace add` with the same repository, then
  `/plugin install claudikins-grfp@grfp`.
- **Finding**: Documented: the shell form `claude plugin install ... --marketplace` needs 2.1.292, so the README
  must show the in-session form if it states 2.1.275.
- **Finding**: both forms fetch the default branch, which lacks `marketplace.json` until this branch is merged. Before
  the merge, test with `/plugin marketplace add kellenff/claudikins-github-readme-for-perfectionists#feat/modernization`
  (the `#ref` form is documented). Test the README's exact commands after the merge and before the tag.

## R16. Plugin paths and guide files

- **Finding**: Tested. `${CLAUDE_PROJECT_DIR}` and `${CLAUDE_PLUGIN_ROOT}` are filled in inside a `SKILL.md`. In a reference
  file opened with Read, both stay as written.
- **Finding**: Tested. Reading a guide file asks for permission, because plugins are outside the project. This is true of
  a skill's own folder, another skill's folder and an installed plugin. Non-interactive runs refuse it, but evals that list
  `Read` in `allowed_tools` allow it.
- **Decision**: each `SKILL.md` states both paths; reference files use `<project>` and `<plugin>`. Authors see a read prompt
  the first time, and the plugin README says so. A skill stops if the read is refused.
- **Alternatives**: loading guides with `` !`cat ...` `` was blocked for files outside the project, and stopped the skill from
  loading. `allowed-tools: Read` makes every skill call ask for permission instead (R6), and ends at the next reply.
