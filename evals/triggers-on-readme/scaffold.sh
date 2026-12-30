#!/bin/bash
# A small CLI project with no saved GRFP state. evals/ignores-other-docs/scaffold.sh runs this file too.
set -euo pipefail

mkdir -p bin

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
  if (!entry.isFile()) continue;
  const lines = readFileSync(join(entry.parentPath, entry.name), 'utf8').split('\n').length;
  totals.set(extname(entry.name), (totals.get(extname(entry.name)) ?? 0) + lines);
}
for (const [type, lines] of totals) console.log(`${type}\t${lines}`);
JS

cat > CONTRIBUTING.md <<'MD'
# Contributing

Open an issue before you send a large change. Please run teh command on this folder before you open a pull request.
MD
