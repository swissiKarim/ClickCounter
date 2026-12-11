#!/usr/bin/env bash
set -e
if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi
node_modules/.bin/tsc --noEmit
node_modules/.bin/vite build
