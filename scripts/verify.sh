#!/usr/bin/env bash
set -e
npm install
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/vite build
./node_modules/.bin/eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0
mkdir -p .agentsphere/reports
./node_modules/.bin/vitest run --reporter=junit --outputFile=.agentsphere/reports/junit.xml
