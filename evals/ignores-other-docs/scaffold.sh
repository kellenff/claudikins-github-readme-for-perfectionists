#!/bin/bash
# The fixture of triggers-on-readme. Its CONTRIBUTING.md has a typo, "teh".
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../triggers-on-readme/scaffold.sh"
