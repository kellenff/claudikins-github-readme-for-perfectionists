# Structural Templates

Complete templates for each README section, informed by analysis of 10k+ star repositories (2024-2025).

---

## The Conversion Funnel

Users progress through three cognitive stages:

1. **Verification** - "Is this project alive and safe?" (Hero Section)
2. **Value Assessment** - "Why should I use this?" (Description/Features)
3. **Activation** - "How do I start?" (Install/Quick Start)

**Key metric:** Time-to-First-Success (TTFS) - commands from clone to working result.

---

## Heading Names

- **Navigation sections keep their standard names**: Installation, Usage, Configuration, Contributing, License. Readers and
  search look for them.
- **Feature sections get specific headings**: "Skips unchanged files", not "Features".

---

## Section Ordering by Project Type

The project type decides the order, because each type has a different friction point. Leave out a section that has nothing
sourced to say. A table of contents, when one is needed, goes after the features or introduction. For any other type, use
the list whose primary friction is closest, and name that choice in the section plan.

### CLI Tools (ripgrep, fzf, bat)

**Primary friction:** Installation (binaries, OS-specific packages)

1. Hero (Identity + Visual Preview)
2. Features/Highlights
3. **Installation** (multiple OS methods)
4. Usage/Key Bindings
5. Configuration
6. Integration (Vim, Shell, other tools)
7. Benchmarks
8. Contributing
9. License

### Libraries (zod, TanStack Query)

**Primary friction:** Understanding the paradigm (install is trivial)

1. Hero (Identity, and badges if any)
2. Introduction/Philosophy
3. Features
4. Installation
5. **Basic Usage** (code-first)
6. Advanced Usage/API
7. Ecosystem/Integrations
8. Contributing
9. License

### Frameworks (fastify, hono)

**Primary friction:** Proving scalability and ecosystem

1. Hero (Identity, and badges if any)
2. **Quick Start / Scaffold**
3. Core Features
4. Benchmarks
5. Ecosystem/Plugins
6. Documentation Links
7. Team
8. Sponsors
9. License

---

## 1. Hero Section

The top 600px (above the fold) must contain Identity, Trust, Value and Navigation. Trust comes from the badges: leave it out when none
qualifies.

### Standard Template

```markdown
<p align="center">
  <img src="banner.png" alt="Project Name" width="600">
</p>

<p align="center">
  <a href="..."><img src="badge1" alt="Build"></a>
  <a href="..."><img src="badge2" alt="Coverage"></a>
  <a href="..."><img src="badge3" alt="Version"></a>
  <a href="..."><img src="badge4" alt="License"></a>
</p>

# Project Name

> One sentence value proposition that filters your audience

[Installation](#installation) | [Usage](#usage) | [Configuration](#configuration)
```

Navigation is that one line of links to the main sections the README has. It is not the table of contents.

### Badges

Which badges, and how many: [badge-ecosystem.md](../../think-tank/references/badge-ecosystem.md). Put status first, then
version, then license.

### Value Proposition Examples

**Effective (filters audience, states differentiator):**

- "TypeScript-first schema validation with static type inference"
- "A cat(1) clone with syntax highlighting and Git integration"
- "Like grep, but skips files listed in .gitignore"

**Ineffective (says nothing):**

- "A powerful tool for developers"
- "The best solution for your needs"

### Visual Proof (CLI Tools)

For CLI/visual tools, include a GIF or screenshot in the hero:

```markdown
<p align="center">
  <img src="demo.gif" alt="Terminal demo showing project usage" width="600">
</p>
```

---

## 2. Description

### The "Comparative Definition" Pattern

Anchor to known tools, then differentiate:

```markdown
## What is [Project]?

[Project] does X for Y. Instead of [tedious manual approach], you [simple action] and get [result].

- [Feature 1]: [Benefit]
- [Feature 2]: [Benefit]
- [Feature 3]: [Benefit]
```

**Pattern:** Show value through contrast. For "Problem" and "Solution" labels, see section 4 of [style-guide.md](style-guide.md).

### The "Code-First" Pattern

For libraries, show the API immediately:

```markdown
## What is [Project]?

\`\`\`typescript
import { schema } from 'project-name';

const User = schema.object({
name: schema.string(),
age: schema.number().positive(),
});

type User = schema.infer<typeof User>;
\`\`\`

[Two or three sourced facts, such as the number of dependencies]
```

---

## 3. Table of Contents

### When to Include

Only when the README has more than 200 lines.

### Template

```markdown
## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage](#usage)
  - [Basic Usage](#basic-usage)
  - [Advanced Usage](#advanced-usage)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)
```

### Back-to-Top Links (Long Documents)

```markdown
<p align="right"><a href="#table-of-contents">Back to top</a></p>
```

---

## 4. Installation

### Multi-Method Pattern (CLI Tools)

```markdown
## Installation

### Prerequisites

- [Requirement 1] (version X+)
- [Requirement 2]

### Package Managers

\`\`\`bash

# macOS

brew install project-name

# Ubuntu/Debian

sudo apt install project-name

# Windows

choco install project-name
\`\`\`

### From Source

\`\`\`bash
cargo install project-name
\`\`\`

### Pre-built Binaries

Download from [Releases](https://github.com/user/project/releases).
```

### Single-Command Pattern (Libraries)

```markdown
## Installation

\`\`\`bash
npm install project-name
\`\`\`
```

### Scaffold Pattern (Frameworks)

```markdown
## Quick Start

\`\`\`bash
npm create project-name@latest my-app
cd my-app
npm run dev
\`\`\`

Open http://localhost:3000 to see your app.
```

---

## 5. Quick Start

### The "Copy-Paste Ready" Rule

Every code example must:

1. Work when copy-pasted (no `...` or `[your-thing-here]`, except a secret, marked with a comment)
2. Show its real output, if it was run
3. Use realistic values, not `foo` and `bar`

```markdown
## Quick Start

\`\`\`typescript
import { createApp } from 'project-name';

const app = createApp({
port: 3000,
logger: true,
});

app.get('/', () => ({ message: 'Hello World' }));

app.listen();
\`\`\`

**Output:**
\`\`\`
Server running at http://localhost:3000
\`\`\`
```

---

## 6. Usage

### Progressive Disclosure Pattern

```markdown
## Usage

### Basic Usage

\`\`\`typescript
// Simple example covering 80% of use cases
\`\`\`

<details>
<summary><strong>Advanced Configuration</strong></summary>

### Custom Options

\`\`\`typescript
// Complex example for power users
\`\`\`

### Environment Variables

| Variable | Default | Description          |
| -------- | ------- | -------------------- |
| `DEBUG`  | `false` | Enable debug logging |

</details>
```

### What to Collapse

- Large configuration objects
- Migration guides (v3 to v4)
- Benchmark data tables
- Platform-specific instructions

### What to Never Collapse

- Installation
- Basic Usage
- Critical warnings
- Prerequisites

---

## 7. Configuration

### Table Format

```markdown
## Configuration

| Option    | Type      | Default | Description            |
| --------- | --------- | ------- | ---------------------- |
| `port`    | `number`  | `3000`  | Server port            |
| `logger`  | `boolean` | `false` | Enable request logging |
| `timeout` | `number`  | `30000` | Request timeout in ms  |
```

### Collapsible Full Config

```markdown
Basic configuration:

\`\`\`json
{ "port": 3000, "logger": true }
\`\`\`

<details>
<summary><strong>Full configuration reference</strong></summary>

\`\`\`json
{
"port": 3000,
"host": "0.0.0.0",
"logger": { "level": "info", "prettyPrint": true }
}
\`\`\`

</details>
```

---

## 8. Ecosystem / Integrations

### Plugin List Pattern (Frameworks)

```markdown
## Ecosystem

### Official Plugins

| Plugin                 | Description               |
| ---------------------- | ------------------------- |
| [@project/auth](link)  | Authentication middleware |
| [@project/cache](link) | Redis caching layer       |

### Community Plugins

See [awesome-project](link) for community extensions.
```

### Integration Pattern (CLI Tools)

```markdown
## Integrations

### Vim/Neovim

\`\`\`vim
Plug 'user/project.vim'
\`\`\`

### Shell Integration

Add to `.bashrc` or `.zshrc`:

\`\`\`bash
eval "$(project --init bash)"
\`\`\`
```

---

## 9. Contributing

```markdown
## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

### Development Setup

\`\`\`bash
git clone https://github.com/user/project
cd project
npm install
npm test
\`\`\`
```

---

## 10. License

```markdown
## License

[MIT](LICENSE)
```

---

## 11. Monorepo Structure

For projects using Turborepo, Nx, or similar:

```markdown
## Packages

| Package          | Description            | Docs                       |
| ---------------- | ---------------------- | -------------------------- |
| `@project/core`  | Core functionality     | [README](./packages/core)  |
| `@project/cli`   | Command line interface | [README](./packages/cli)   |
| `@project/react` | React bindings         | [README](./packages/react) |

## Quick Start

\`\`\`bash

# Clone and install

git clone https://github.com/user/project
cd project
pnpm install

# Run all packages in dev mode

pnpm dev

# Run specific package

pnpm --filter @project/cli dev
\`\`\`
```

**Key differences from single-package:**

- Root README is a "router" to sub-packages
- Each package has its own README
- Installation shows workspace commands (pnpm, yarn workspaces)

---

## 12. Migration Guide Pattern

For major version upgrades:

```markdown
## Migrating from v2 to v3

### Breaking Changes

| v2              | v3            | Migration          |
| --------------- | ------------- | ------------------ |
| `oldMethod()`   | `newMethod()` | Find and replace   |
| `config.legacy` | Removed       | Delete from config |

### Step-by-Step

1. Update dependency: `npm install project@3`
2. Run codemod: `npx project-codemod v2-to-v3`
3. Fix remaining TypeScript errors
4. Test thoroughly

### Before/After

\`\`\`diff
- import { oldThing } from 'project';
+ import { newThing } from 'project';

- oldThing.doStuff();
+ newThing.doStuff({ modern: true });
\`\`\`
```

---

## 13. Comparison Table Pattern

For positioning against alternatives:

```markdown
## Comparison

| Feature     | This Tool | Alternative A | Alternative B |
| ----------- | --------- | ------------- | ------------- |
| Speed       | [sourced] | [sourced]     | [sourced]     |
| Bundle size | [sourced] | [sourced]     | [sourced]     |
| TypeScript  | [sourced] | [sourced]     | [sourced]     |
| Dependencies | [sourced] | [sourced]    | [sourced]     |

_Benchmarks run on [environment]. See `benchmarks/` for methodology._
```

**Rules:**

- Include methodology or link to benchmarks
- Be honest about weaknesses
- Compare only what a saved source supports
- Leave out the speed and bundle-size rows unless both this tool's number and the alternative's are sourced

---

## 14. Accessibility Notes

### Badge Colours

Avoid low-contrast combinations:

- Light grey text on yellow background
- White text on light green

Use shields.io style parameter for consistency:

```
?style=flat-square&labelColor=000000
```

### Image Alt Text

Every image must have descriptive alt text:

```markdown
<!-- Bad -->

![](screenshot.png)

<!-- Good -->

![Terminal showing installation and first command output](screenshot.png)
```

---

## 15. Do/Don't Patterns

Parallel structure for best practices.

### Standard Format

```markdown
### Best Practices

**Do:**

- [Good practice 1]
- [Good practice 2]

**Don't:**

- [Bad practice 1]
- [Bad practice 2]
```

### Table Format (for detailed guidance)

```markdown
| Do                          | Don't                           | Why                        |
| --------------------------- | ------------------------------- | -------------------------- |
| Use specific error messages | Return generic "Error occurred" | Users need actionable info |
| Cache expensive operations  | Recalculate on every request    | Performance matters        |
```
