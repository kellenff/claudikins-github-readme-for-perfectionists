---
name: grfp
description: "Use when the user asks to write, rewrite or resume a project README. Not for other documentation. Runs the five GRFP phases in order, one approved result at a time, and resumes from saved progress."
argument-hint: "[--status | --resume | --restart]"
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# GRFP

**Goal:** find the phase that comes next and start it. The phases do the work, and the author approves each result.

| Phase | Skill | Result |
| --- | --- | --- |
| 1 | `claudikins-grfp:deep-dive` | facts |
| 2 | `claudikins-grfp:crystal-ball` | roadmap |
| 3 | `claudikins-grfp:brain-jam` | angle |
| 4 | `claudikins-grfp:think-tank` | section plan |
| 5 | `claudikins-grfp:pen-wielding` | README |

## Every time this skill runs

1. Read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md` and `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md`. If a read is refused, name that
   file and stop.
2. Handle the argument as its section "Arguments to `grfp`" says. `--status` ends here.
3. Read the saved results from disk, even if this conversation already mentions them.
4. Do the check in its section "Commit warning". If it asks something, stop and wait for the answer. If the author
   accepts a refresh or asks to re-run a phase, that phase is the choice: skip step 5.
5. Otherwise choose the phase with "Choosing the next phase". Tell the author in one line which phase starts and why. If its result
   is damaged, name the file and the read error, or the missing or invalid field.
6. Call that phase's skill with the Skill tool and `--from-grfp`, plus `--rerun` or `--rerun <commit>` where `state.md`
   says so. Do this for a waiting draft too.

The phase then talks to the author. When its result is approved, it calls this skill again, which starts at step 1.

This skill never shows a phase's result, asks its approval question or changes a status.
