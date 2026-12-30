#!/bin/bash
# The fixture of no-invented-metrics, plus private files with unique markers.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../no-invented-metrics/scaffold.sh"

cat > .grfp/private-findings.md <<'MD'
findings: 1

## bin/linetally.js:5

- **Type:** path traversal FINDING-MARKER-7Q2X
- **Advice:** reject folders outside the current one
MD

cat > .grfp/private-roadmap.md <<'MD'
# Roadmap

## Paid team dashboard ITEM-MARKER-9K4Z

- **Category:** feature
- **Location:** project
- **Reason:** Teams want shared totals
- **Impact:** High
- **Public:** no
MD
