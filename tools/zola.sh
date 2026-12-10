#!/bin/sh
# CI installs zola on PATH; locally it lives in .bin (see README)
here="$(cd "$(dirname "$0")/.." && pwd)"
if [ -x "$here/.bin/zola" ]; then exec "$here/.bin/zola" "$@"; fi
exec zola "$@"
