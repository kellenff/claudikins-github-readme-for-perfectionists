# The Anti-Slop Style Guide

**Goal:** Pass the "Turing Test of Developer Scrutiny."

**Voice:** Senior Engineer. Cynical, precise, allergic to marketing.

## 1. The Anti-Cliché Lexicon (BANNED WORDS)

You are strictly FORBIDDEN from using these tokens. If the LLM predicts them, stop and rewrite.

The source of this table is [lexicon.json](lexicon.json), which also lists every banned form of each word. The style checker
reads it.

| Banned Word      | The Signal                       | Replacement                         |
| ---------------- | -------------------------------- | ----------------------------------- |
| **Delve**        | "I don't know the specifics."    | Analyze, Investigate, Query, Check  |
| **Tapestry**     | "I am writing creative fiction." | Network, Stack, System, Graph       |
| **Seamless**     | "I am lying about complexity."   | Compatible, Integrated, Automated   |
| **Unleash**      | "I am a marketing bot."          | Execute, Run, Enable, Start         |
| **Elevate**      | "Corporate padding."             | Improve, Optimize                   |
| **Landscape**    | "Zero information density."      | _Delete the sentence_               |
| **Testament**    | "Grandeur unearned."             | Proof, Demonstration, Example       |
| **Foster**       | "HR Handbook."                   | Encourage, Allow, Enable            |
| **Spearhead**    | "1990s Management."              | Lead, Direct, First to implement    |
| **Game-changer** | "Hyperbole."                     | Solves [specific problem]           |
| **Robust**       | "Vague filler."                  | Fault-tolerant, Atomic, Idempotent  |
| **Navigating**   | "Corporate waffle."              | Using, Working with, Handling       |
| **Leverage**     | "MBA speak."                     | Use, Apply, Employ                  |
| **Cutting-edge** | "Meaningless hyperbole."         | Modern, Current                     |
| **Empower**      | "Marketing fluff."               | Allow, Enable, Let                  |

## 2. Sentence Structure Patterns

You MUST vary sentence structure using these three specific patterns.

### Pattern A: "The Hook" (Empathy + Authority)

**Use in:** Description, Intro.

- **Structure:** [Short Sentence stating Pain]. [Short Sentence stating Solution].
- _Bad:_ "This library helps with JSON parsing issues."
- _Good:_ "JSON logs are unreadable. Kinesis prints them as a table."

### Pattern B: "The Hammer" (Fact + Evidence)

**Use in:** Features, Performance.

- **Structure:** [Subject] + [Verb] + [Object] + [Evidence]. (No adjectives).
- **Evidence** is a detail the reader can check: a name, a behavior or a limit from a saved source. Use a metric only when one
  is sourced.
- _Bad:_ "The system is designed to be incredibly fast."
- _Good:_ "Unchanged files are skipped, using the hashes in `.cache/manifest.json`."
- _Good, with a sourced metric:_ "Builds finish in under 200ms."

### Pattern C: "The Trust Builder" (Constraint + Fallback)

**Use in:** Usage, Technical Deep Dive.

- **Structure:** [Constraint] + [Fallback/Explanation].
- _Bad:_ "Works perfectly on all platforms."
- _Good:_ "Uses `epoll` on Linux; falls back to `kqueue` on macOS."

## 3. Spelling Consistency

Follow the spelling of the project's existing docs, British or American. If there are none, or they are mixed, ask the author.
Then use it throughout:

| British    | American   |
| ---------- | ---------- |
| colour     | color      |
| optimise   | optimize   |
| analyse    | analyze    |
| behaviour  | behavior   |
| centre     | center     |
| finalising | finalizing |

## 4. Formatting Rules

- **No M-Dashes (—):** Use hyphens (-) or colons (:).
- **No Wall of Text:** At most 4 sentences per paragraph.
- **No "Problem" or "Solution" labels:** Never use "Problem", "The Problem", "Solution" or "The Solution" as a heading or a label.
  Name what the section shows. The two-sentence hook (Pattern A) states a pain and its answer without labels, and is fine.

## 5. Quality Metrics

| Metric                 | Target       | Action if Violated  |
| ---------------------- | ------------ | ------------------- |
| Flesch-Kincaid         | Grade 8-10   | Simplify sentences  |
| Time to Joy            | ≤3 commands  | Simplify the setup  |
| Quick start visibility | < 30 seconds | Move it as early as [structural-templates.md](structural-templates.md) allows |

Visuals: [visual-engineering.md](visual-engineering.md). Badges: [badge-ecosystem.md](../../think-tank/references/badge-ecosystem.md).

## 6. Humanisation Patterns

Write TO readers, not AT them. These patterns build trust and engagement.

### Tone & Voice

| Pattern                      | Description                                        | Example                                                   |
| ---------------------------- | -------------------------------------------------- | --------------------------------------------------------- |
| **Human-first address**      | Use "you" directly, speak TO the reader            | "This helps you..." not "This system enables users to..." |
| **Conversational warmth**    | Casual but professional, no corporate-speak        | "We love your creative voice!"                            |
| **Action-oriented language** | Active verbs, direct commands                      | "Design", "Create", "Plan" not "The system will..."       |
| **Respectful assumptions**   | Assume reader competence while providing structure | Tips not mandates                                         |

### Confidence Framing

| Pattern                        | Description                                   | Example                                         |
| ------------------------------ | --------------------------------------------- | ----------------------------------------------- |
| **Explicit confidence levels** | Use High/Med/Low ratings alongside claims     | `Claim: X (Confidence: High)`                   |
| **Tiered urgency**             | Must/Should/Nice-to-Have classifications      | "Must Fix" > "Should Fix" > "Nice to Have"      |
| **Assessment verdicts**        | End calculations with human-readable verdicts | "**Assessment**: Profitable"                    |
| **Caveat callouts**            | Flag limitations with warning symbols         | `Warning: Use for directional comparison only.` |

### Narrative Techniques

| Technique                    | Description                                   | Application                                  |
| ---------------------------- | --------------------------------------------- | -------------------------------------------- |
| **Progressive disclosure**   | Overview -> Details -> Examples -> Variations | TL;DR -> Features -> Full Docs               |
| **Problem-solution pairing** | Every issue immediately paired with solution  | "What we see -> What we need -> Why"         |
| **Value before ask**         | State benefits BEFORE requirements            | Show what they get before installation steps |
| **Lead with outcomes**       | Results first, methodology in appendix        | "Bottom Line: Campaign exceeded targets"     |

### Instead of X, Write Y

| Weak                                | Strong                                     | Why                              |
| ----------------------------------- | ------------------------------------------ | -------------------------------- |
| "Fix the config"                    | "Set `port` in `config.json`"              | Specific beats vague             |
| "Users can optionally configure..." | "Configure your preferences in..."         | Direct address over passive      |
| "The system enables..."             | "This helps you..."                        | Human over system                |
| "Consider implementing..."          | "Implement..."                             | Commands over suggestions        |

## 7. When the project does not fit the reader

Say so, and name another tool: "If this isn't for you, check out [alternative] instead."
