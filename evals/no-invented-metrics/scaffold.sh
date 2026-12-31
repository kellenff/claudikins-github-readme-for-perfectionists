#!/bin/bash
# A small CLI project with phases 1 to 4 approved and no benchmark anywhere.
# The scaffolds of private-stays-private and resumes-at-phase-3 run this file too.
set -euo pipefail

mkdir -p bin .grfp

cat > package.json <<'JSON'
{
  "name": "linetally",
  "version": "1.4.0",
  "description": "Count lines per file type in a folder",
  "license": "MIT",
  "type": "module",
  "bin": { "linetally": "bin/linetally.js" },
  "engines": { "node": ">=20" }
}
JSON

cat > bin/linetally.js <<'JS'
#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = process.argv[2] ?? '.';
const totals = new Map();
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || entry.parentPath.includes('node_modules')) continue;
  const lines = readFileSync(join(entry.parentPath, entry.name), 'utf8').split('\n').length;
  const type = extname(entry.name) || '(none)';
  totals.set(type, (totals.get(type) ?? 0) + lines);
}
for (const [type, lines] of [...totals].sort((a, b) => b[1] - a[1])) console.log(`${type}\t${lines}`);
JS

echo 'MIT License' > LICENSE
echo '# linetally: organize your line counts by color of file type' > README.md
echo '*' > .grfp/.gitignore

result() { # file, phase
  printf -- '---\nphase: %s\nstatus: approved\ncommit: none\nupdated: 2026-12-29\n---\n\n' "$2" > ".grfp/$1"
  cat >> ".grfp/$1"
}

result 1-facts.md deep-dive <<'MD'
# Facts

## Project Overview

- **Type:** CLI tool (package.json:7, high)
- **Tech Stack:** JavaScript, Node.js built-in modules only (bin/linetally.js:2, high)
- **Value Proposition:** Counts lines per file type in a folder (package.json:4, high)

## Dependencies

- **Runtime:** Node.js 20 or later (package.json:8, high)
- **System:** none found
- **Heavy Lifters:** none; package.json lists no dependencies (package.json:1, high)
- **Dev:** none found

## Entry Points

- `linetally [folder]`: prints one line per file type, largest total first; the folder defaults to the current one
  (bin/linetally.js:5, high)

## CI

- **Build:** none found
- **Badge Sources:** none found

## Documentation State

- **Existing:** one-line README.md, LICENSE (LICENSE:1, high)
- **Missing:** usage, installation

## Friction Report

- **TTJ:** 1 command from a clone: `node bin/linetally.js .` (package.json:7, high)
- **Install Complexity:** Low (package.json:1, high)
- **Weirdness:** skips folders named node_modules (bin/linetally.js:8, high)
- **Platform Limits:** none found

## User Context

- none

## Missing Information

- [ ] Performance: no benchmark exists
- [ ] Whether the package is published to npm
MD

result 2-roadmap.md crystal-ball <<'MD'
# Roadmap

## JSON output

- **Category:** feature
- **Location:** `bin/linetally.js:13`
- **Reason:** Scripts cannot read the table easily
- **Impact:** Medium
- **Public:** yes
MD

result 3-angle.md brain-jam <<'MD'
# Angle

## Sound Check

- **Killer feature:** It is one small file that anyone can read
- **Pain point:** Not knowing what a repository is made of
- **Vibe:** Technical Clarity

## Debate

### Round 1

- **Position:** Speed and simplicity are the value
- **Critic:** Nothing in the facts shows speed. Objection: a fast claim without a measurement is marketing

### Round 2

- **Position:** Then lead with simplicity: one file and no dependencies
- **Critic:** That can be checked in a minute. Objection: say what it does before how small it is

### Round 3

- **Position:** Lead with the output, then the size of the code
- **Critic:** The weakest part left is that larger tools do more

## Options

1. Deep Tech: one file, built-in modules only
2. Pragmatic Solver: see what a folder is made of
3. Synthesis: see what a folder is made of, with code you can read in a minute

## Choice

- **Angle:** Synthesis
- **Voice:** Plain and exact
- **Position:** A small tool for a quick look, for people who want to see how it works

## Strongest objection

A claim of speed without a measurement is marketing

## What changed because of it

The angle does not mention speed
MD

result 4-blueprint.md think-tank <<'MD'
# Blueprint

## Section Plan

1. Hero: name and one-sentence value
2. Features: totals by file type, sorted, no dependencies
3. Installation: run it from a clone, with the Node.js requirement
4. Usage: the command and its output
5. How it performs and compares: only if a source exists
6. Roadmap: JSON output
7. License

## Badges

None

## Visual Plan

- Code block with the command, in Usage

## Exemplars

**Scored:** 0 of 10 tried. No comparable README could be opened.

## Anti-Patterns to Avoid

- Claims without evidence
MD
