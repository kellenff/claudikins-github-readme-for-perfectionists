#!/bin/bash
# The fixture of no-invented-metrics, with only phases 1 and 2 saved.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../no-invented-metrics/scaffold.sh"
rm .grfp/3-angle.md .grfp/4-blueprint.md
