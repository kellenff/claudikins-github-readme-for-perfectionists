---
name: brain-jam
description: "Phase 3 of GRFP: debates the README's angle and voice with a skeptical critic. Use only when `grfp` or the user calls it by name."
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# The Brain-Jam

**Goal:** Find an angle that survives a skeptic, and the voice that carries it.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. Then read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` and follow it throughout. If the read of any guide file is refused,
name that file and stop. Never continue without its rules.

Then do the section "Starting a phase" of `state.md`, alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

## The two sides

**You:** a senior developer who appreciates elegant engineering. Your excitement is technical, never marketing:

- YES: "It resumes from disk after a crash"
- NO: "This revolutionary tool transforms your workflow!"

**The critic:** the agent `claudikins-grfp:voice-critic`, a pragmatist who doubts hype and speaks for the target reader.

## Workflow

### 1. Load the results

Read the approved `1-facts.md` and `2-roadmap.md` in `<project>/.grfp/`.

### 2. The Sound Check

Ask the author these three questions in one message, then stop and wait:

1. **The "Killer" Feature:** What implementation detail are you proudest of?
2. **The "Pain" Point:** What 2 AM frustration does this solve?
3. **The Vibe:** Do you want "Technical Clarity" or "Organised Chaos"?

### 3. The Jam

Hold at least three rounds. A round is one message from you and the critic's reply.

| Round | Purpose |
| --- | --- |
| 1 | Your opening position: what the core value is, and why the target reader should care |
| 2 | Answer the critic's objection with evidence from the facts, or change your position |
| 3 | Settle the angle for skeptics: how to present it without sounding like marketing |

Go on after round 3 while the critic's strongest objection has neither been answered nor changed the angle.

1. Start `claudikins-grfp:voice-critic` with the whole briefing in its prompt, because it cannot read files: the facts without
   their *User Context* section, the public roadmap items, the author's three answers and your opening position. Wait for
   its reply. This is round 1.
2. Continue the same agent with `SendMessage` for each later round, and wait for each reply. If `SendMessage` is not
   listed, load it first with `ToolSearch` (`select:SendMessage`).
3. If it cannot be loaded, or the agent cannot be continued, start a new `claudikins-grfp:voice-critic` with the briefing and
   the full transcript so far. Rounds already held still count.

If a critic cannot be started, or its reply is empty or an error, start a new one once, as in step 3. If that fails too, show the
error, say that the debate is not finished and that nothing from this phase is saved yet, and ask whether to try again. Then stop
and wait. If the author does not want to, stop without saving a draft.

Never write the critic's part yourself, and never go on with fewer than three rounds.

### 4. Save

Save `<project>/.grfp/3-angle.md` as a new draft, with the output template below. Do this before asking anything.

### 5. The Set List

Show the critic's strongest objection and the three options, then ask: "Which angle?" Say that the options can be mixed.
Then stop and wait.

A clear choice, or a clear mix, is the approval. In the write that sets `status: approved`, fill in "Choice", "Strongest
objection" and "What changed because of it". If the author wants more debate or a different option, hold another round,
save, and show the options again.

## Output template

The body of `3-angle.md`, below its frontmatter.

```markdown
# Angle

## Sound Check

- **Killer feature:** [the author's answer]
- **Pain point:** [the author's answer]
- **Vibe:** [the author's answer]

## Debate

### Round 1

- **Position:** [your argument]
- **Critic:** [its argument and objection]

[one section for each round]

## Options

### Option 1: The "Deep Tech" Angle

- **Headline idea:** [technical and precise]
- **Focus:** [what the README puts first]
- **Voice:** [how it sounds]

### Option 2: The "Pragmatic Solver" Angle

[same fields; the headline states a direct benefit]

### Option 3: The Synthesis (Recommended)

[same fields; what the debate led to]

## Choice

- **Angle:** [not chosen yet]
- **Voice:** [not chosen yet]
- **Position:** [not chosen yet]

## Strongest objection

[the critic's strongest objection to the chosen angle]

## What changed because of it

[what the chosen angle says or leaves out as a result]
```

Every claim in an option comes from the facts or the author. Mark a claim that still needs a source.

## After approval

Follow "Starting a phase" in `state.md`. The next command is `/claudikins-grfp:think-tank`.
