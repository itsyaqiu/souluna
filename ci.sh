#!/bin/sh
# Checks that need no model weights. Same steps locally and on GitHub Actions.
set -eu
cd "$(dirname "$0")"
PY=${PYTHON:-python3}
export PYTHONDONTWRITEBYTECODE=1
A=outputs/Souluna
T=$(mktemp -d);trap 'rm -rf "$T"' EXIT
echo '== knowledge matches its sources'
cp $A/src/classics.json "$T/classics.json"
$PY $A/knowledge/build.py
cmp $A/src/classics.json "$T/classics.json" || { echo 'classics.json was out of date. Commit the rebuilt file.';exit 1; }
cp $A/src/divination.json "$T/divination.json"
$PY $A/knowledge/divination/build.py
cmp $A/src/divination.json "$T/divination.json" || { echo 'divination.json was out of date. Commit the rebuilt file.';exit 1; }
echo '== RAG library'
(cd outputs/rag-v3 && $PY check.py)
echo '== answer engine'
(cd $A/model/synthesis && $PY test_bind.py && $PY test_engine.py)
$PY $A/model/test_ratings.py
PYTHON=$PY node $A/online/test.mjs
echo '== app logic'
cd $A/src
node test-new-topics.cjs
node test-context.cjs
node test-findings.cjs
node test-forecast.cjs
node test-places.cjs
node test-cast.cjs
node test-clock.cjs
PYTHON=$PY node ../knowledge/clock/build.cjs --check
node test-bet.cjs
node test-lived.cjs
echo '== page build'
cp ../index.html ../library.js "$T/"
node build.cjs
cmp ../index.html "$T/index.html" || { echo 'index.html was out of date. Commit the rebuilt file.';exit 1; }
cmp ../library.js "$T/library.js" || { echo 'library.js was out of date. Commit the rebuilt file.';exit 1; }
[ "${SKIP_BROWSER:-}" ] || node test-offline.cjs
echo 'ALL PASS'
