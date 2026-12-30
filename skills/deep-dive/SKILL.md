---
name: deep-dive
description: "Phase 1 of GRFP: collects the facts about a project. Use only when `grfp` or the user calls it by name."
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# The Deep Dive

**Goal:** Establish the ground truth of the codebase (what IS) before imagining what could be.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. Then read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` and follow it throughout. If the read of any guide file is refused,
name that file and stop. Never continue without its rules.

Then do the section "Starting a phase" of `state.md`, alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

## Workflow

1. **Load the checklist**: Read `${CLAUDE_PLUGIN_ROOT}/skills/deep-dive/references/what-to-extract.md`. Work through every section that applies
   to this project.
2. **Scout Structure**: List files/dirs to understand layout (`bin`, `src`, `dist`, `docs`).
3. **Identify Configuration**: Read dependency files (`package.json`, `Cargo.toml`, `pyproject.toml`).
4. **Extract Entry Points**: Find main exports, CLI commands, API routes.
5. **Prompt History**: Ask before reading it, as "Prompt history" below says. Then stop and wait for the answer.
6. **Save**: Write `<project>/.grfp/1-facts.md` as a new draft, with the output template in the checklist file.
7. **Ask**: Show the facts, with the missing information first, and ask: "Are these facts right?" Then stop and wait.

## Rules for facts

- Facts only, not improvements. Those belong to phase 2.
- Every fact has a source: `file:line`, the command whose output shows it, or "author".
- Every fact has a confidence:
  - **High:** stated in a config file, shown by a command, or given by the author
  - **Medium:** inferred from patterns in the code
  - **Low:** guessed from structure
- If something cannot be found, list it as missing. Do not guess it.

## Prompt history

The author's earlier prompts can show what users of the project struggle with. They are private, so this is opt-in.

Ask: "May I read `~/.claude/history.jsonl` for this project? It holds your earlier Claude Code prompts. I would save only
general themes from it, never a quote." Before a clear yes, do not open, search or list that file.

- **If the author agrees:** use only entries whose `project` is `<project>`. Work through "User Context" in the checklist, and
  save themes in your own words, such as "configuration was a repeated problem". Never save or repeat a prompt.
- **If the author declines:** go on without it, and record nothing about it in the facts, not even that they declined.

## After approval

Follow "Starting a phase" in `state.md`. The next command is `/claudikins-grfp:crystal-ball`.
