---
name: pen-wielding
description: "Phase 5 of GRFP: writes the README from the approved results and publishes it. Use only when `grfp` or the user calls it by name."
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# Pen-Wielding Protocol

**Goal:** Write a production-ready GitHub README that feels authentically human.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. If the read of any guide file is refused, name that file and stop. Never continue without its rules.

Then do its section "Starting a phase", alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

The draft is `<project>/.grfp/README.draft.md`, and its record is `<project>/.grfp/5-record.md`. A waiting draft that is
resumed skips steps 3 and 4. State rules are in `state.md`, under the section named in each step.

## Steps

### 1. Check that the style checker can run

It needs Node.js 20 or later (`node --version`) and the file `${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs`. If either is
missing, say which one, and ask whether to go on with a draft that is not checked. Then stop and wait. If the author does
not agree, stop without writing anything.

### 2. Load the guides

Read all four, also for a resumed draft:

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

### 5. Compare the exemptions

Added in work item 4.

### 6. Check the draft

Added in work item 4.

### 7. Ask about the commands

Added in work item 4.

### 8. Repeat after a change

Added in work item 4.

### 9. Ask for approval

First run `cksum` on the draft and note the result for publishing. Then make sure that `checked` describes the current text, as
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

- [ ] Roadmap section included (if opportunities identified)
- [ ] Future features mentioned align with crystal-ball analysis
- [ ] Technical debt items acknowledged where relevant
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

### Always enforced

#### Style

- Clear and concise, active voice
- Important information first
- **No M dash (—) EVER** - use hyphens or restructure
- Technical only - no marketing fluff
- No paragraph > 4 sentences

#### The "Anti-Slop" Filter

- **Check every sentence** against the Banned Words list (No "Delve", "Seamless", "Unleash")
- **Never use "The Problem / The Solution" framing** - it's lazy and cliched
- **Enforce Patterns:**
  - Use **"The Hook"** (Pattern A) in the _Description_
  - Use **"The Hammer"** (Pattern B) in the _Features_ list
  - Use **"The Trust Builder"** (Pattern C) in _Usage/Configuration_

#### Spelling Consistency

Pick one and stick to it:

- **British:** colour, optimise, analyse, behaviour, centre, finalising
- **American:** color, optimize, analyze, behavior, center, finalizing

---

### Section Templates

Write sections in this order:

#### 1. Hero Section

```markdown
<p align="center"><img src="banner.png" alt="Project Name" width="600"></p>
<p align="center">
  <a href="..."><img src="badge1" alt="Build"></a>
  <!-- 5-7 badges max: build, coverage, version, license, downloads -->
</p>

# Project Name - Core Function Description

> One sentence value proposition (what it does, why you'd use it)
```

#### 2. Description

```markdown
## What is [Project]?

[Project] does X for Y. Instead of [tedious manual approach], you [simple action] and get [result].

**Key Features:**

- [Feature 1]: [Benefit]
- [Feature 2]: [Benefit]
```

#### 3. Installation

```markdown
## Installation

### Prerequisites

- Node.js 18+ (LTS recommended)

### Package Manager

\`\`\`bash
npm install project-name
\`\`\`

### Docker (if Time-to-Joy > 3 commands)

\`\`\`bash
docker run -it project-name
\`\`\`
```

#### 4. Quick Start

```markdown
## Quick Start

\`\`\`typescript
import { thing } from 'project-name';
const result = thing.doSomething();
\`\`\`

**Output:**
\`\`\`
Expected output here
\`\`\`
```

#### 5. Usage (with collapsible advanced)

```markdown
## Usage

### Basic Usage

[Code example with explanation]

<details>
<summary>Advanced Usage</summary>

[Advanced configuration, options, edge cases]

</details>
```

#### 6. Configuration (table format)

```markdown
| Option    | Type   | Default     | Description  |
| --------- | ------ | ----------- | ------------ |
| `option1` | string | `"default"` | What it does |
```

---

### Visual Engineering

#### When to Use What

| Visual Type  | Use Case                | Tool          |
| ------------ | ----------------------- | ------------- |
| Terminal GIF | CLI tools, workflows    | VHS           |
| Diagram      | Architecture, data flow | Mermaid       |
| Screenshot   | UI apps, dashboards     | With alt text |

#### Visual Density

**Target:** 1 visual per 300 words. If exceeded, add code block, diagram, or break into subsections.

#### Mermaid Diagrams (GitHub-native)

```markdown
\`\`\`mermaid
flowchart LR
A[Input] --> B[Process] --> C[Output]
\`\`\`
```

#### Visual Placeholders

Insert specific placeholders for visuals identified in `think-tank`:

```markdown
> **Visual:** [Description from think-tank] (Use tool: VHS/Mermaid)
```

#### Accessibility Requirements

- **Alt text:** Always descriptive, never empty
- Bad: `![](image.png)`
- Good: `![Architecture diagram showing client-server flow](arch.png)`

---

### Anti-Patterns (Never Do)

| Anti-Pattern                 | Problem            | Fix                                                 |
| ---------------------------- | ------------------ | --------------------------------------------------- |
| Wall of text                 | Unreadable         | Max 4 sentences per paragraph                       |
| Badge overload               | Cluttered          | Max 5-7 essential badges                            |
| Generic headers              | Poor SEO           | Semantic: "High-Performance Parsing" not "Features" |
| Missing prerequisites        | Broken installs    | Explicit versions: "Node.js 18+"                    |
| No output shown              | Confusing          | Always show expected result                         |
| M dash (—)                   | Rendering issues   | Use hyphens or restructure                          |
| Buried quick start           | User abandonment   | Within first screen view                            |
| Copy-paste friction          | User errors        | Working defaults, note what to change               |
| Click here links             | Poor accessibility | Descriptive link text                               |
| H1 just project name         | Poor SEO           | Include core function                               |
| "The Problem / The Solution" | Cliched, lazy      | Show value directly                                 |

---

### Quality Metrics

| Metric                 | Target          | Action if Violated     |
| ---------------------- | --------------- | ---------------------- |
| Flesch-Kincaid         | Grade 8-10      | Simplify sentences     |
| Time to Joy            | <=3 commands    | Add Docker/Makefile    |
| Visual density         | 1 per 300 words | Add code block/diagram |
| Badge count            | 5-7             | Curate to essentials   |
| Quick start visibility | < 30 seconds    | Move above the fold    |
| Delve Index            | 0               | Remove banned words    |

### The Final Audit

Before outputting, review against `references/anti-patterns.md`:

- [ ] Are paragraphs < 4 sentences?
- [ ] Are M-dashes (—) removed?
- [ ] Is the "Delve" index 0?
- [ ] Are headers semantic (e.g., "Zero-Config Build" vs "Features")?
- [ ] Does the Quick Start work in < 30 seconds?
- [ ] No "The Problem / The Solution" framing used?
