#!/usr/bin/env bash
set -e
if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi
mkdir -p .agentsphere/reports
node_modules/.bin/vitest run --reporter=junit --outputFile=.agentsphere/reports/junit.xml
