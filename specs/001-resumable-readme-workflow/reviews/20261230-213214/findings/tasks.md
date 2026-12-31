# Findings: tasks

13 tasks are marked done (T001 to T013). None is Missing or Partial. 3 are Unverifiable in part.

## Unverifiable

- **T005** (validate, install, commit). `claude plugin validate . --strict` passes on the current tree, `LICENSE:3-4`
  has both lines, and commit `aef0ba6` exists. The install as `claudikins-grfp@grfp` with an empty `CLAUDE_CONFIG_DIR`
  leaves nothing in the repository; only the `aef0ba6` message records it. Searched: that commit, `.claude-plugin/`.
- **T012** (prefix check, reinstall, list six skills). The prefix check holds: `skills/deep-dive/SKILL.md:73`,
  `skills/crystal-ball/SKILL.md:116`, `skills/grfp/references/state.md:122-123`. The reinstall leaves nothing to check.
  `claude --plugin-dir . plugin details claudikins-grfp` lists six skills once each today. Searched: `skills/` for
  command names, commit `4909d53`.
- **T013** (live run of phases 1, 2 and 5, and the item 2 cases). The runs leave no artifact in the repository. Only
  the `4909d53` and `7344f4b` messages record them, and `7344f4b` says that earlier cases were not all repeated after
  later edits. Searched: the tree for run records (not `reviews/`), `quickstart.md` section 4, the git log since the base.

## Found

- **T001**: `.specify/memory/constitution.md:85` (2.0.0, no Sync Impact Report); commit `8976f42`.
- **T002**: `.claude-plugin/plugin.json:1-13`.
- **T003**: `.claude-plugin/marketplace.json:1-14`.
- **T004**: `LICENSE:4`.
- **T006**: `skills/grfp/references/state.md:1-256`.
- **T007**: `commands/` and `skills/grfp/reference/` are gone.
- **T008**: `skills/grfp/SKILL.md:3-4`, `:22-36`.
- **T009**: `skills/deep-dive/SKILL.md:19-38`; `skills/deep-dive/references/what-to-extract.md:228-278`.
- **T010**: `skills/crystal-ball/SKILL.md:19-30`, `:88-104`.
- **T011**: `skills/pen-wielding/SKILL.md:19-117`, `:119-322`.

## Note on present text (not a task-status finding)

- `skills/pen-wielding/SKILL.md:315` still names `references/anti-patterns.md` by relative path. The "Every `SKILL.md`
  that is edited" rule in `tasks.md` asks for the full `${CLAUDE_PLUGIN_ROOT}` path, while T011 says to move the text
  unchanged. Step 2 (`:37`) already loads the file by full path, and T049 deletes the section.

## Counts

| Class | Count |
| --- | --- |
| Missing | 0 |
| Partial | 0 |
| Unverifiable | 3 |
| Found | 10 |
