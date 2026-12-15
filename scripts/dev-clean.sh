#!/usr/bin/env bash
set -euo pipefail
export CLEAN=1
exec "$(dirname "$0")/dev.sh" "$@"