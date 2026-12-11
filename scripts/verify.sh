#!/usr/bin/env bash
set -e

if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi

npm run build
npm run lint
npm test
