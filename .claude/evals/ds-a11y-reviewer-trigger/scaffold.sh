#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
root=$(git -C "$here" rev-parse --show-toplevel)
exec node "$root/scripts/eval-scaffold.mjs" "$here" "$root"
