#!/usr/bin/env bash
set -e
if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi
node_modules/.bin/eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0
