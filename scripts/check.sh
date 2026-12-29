#!/bin/bash
# scripts/check.sh - every check of the product in one command. Exits 0 when all pass, 1 when one does not.
# Usage: bash scripts/check.sh            all pages, one to two minutes
#        bash scripts/check.sh --static   only what needs no browser, a second
# Needs python3; the browser checks need Node and Playwright (scripts/rollout/lib.js says how to install it).
# No server is needed. Nothing in the repository is written: the logs and the shots go to a folder it names.
#
#   gate       rollout/gate.sh        the contract of a screen file; grey screens linked from design/kit/
#   sync       kit/sync.py --check    the showcase against the code of the system
#   text       rollout/textcheck.js   every line of a screen against voice/docs/microcopy.md
#   browser    rollout/accept.js      360 and 1280, both themes: width, targets, contrast, console errors
#   registry   rollout/cover.js       design/_nav.js against the disk, the panel and the coverage map
#   legal      rollout/lg.js          9.0 to 9.2 against the text they own
#
# What it does NOT cover:
#   - the keyboard walk, focus rings, text at 200%, the width sweep, less motion, names and landmarks:
#     node scripts/handoff/a11y.js [page.html ...]   (about twenty minutes over all pages, so run it by hand);
#   - what a click does: filters, dialogs, forms, the timed screens. No check here presses anything;
#   - Safari and Firefox (Chromium only); how a page looks: open it;
#   - whether handoff/docs/map.md and handoff/handoff.html are fresh (node scripts/handoff/map.js, then
#     python3 scripts/handoff/page.py), the shots of the component states (scripts/shoot-states.js), and
#     whether the other documents say what the product does.
cd "$(dirname "$0")/.." || exit 2
OUT=$(mktemp -d "${TMPDIR:-/tmp}/sift-check.XXXXXX"); export SHOTS="$OUT/shots"
NAMES=(); PIDS=()
run() { local n=$1; shift; "$@" > "$OUT/$n.txt" 2>&1 & NAMES+=("$n"); PIDS+=($!); }
trap 'kill "${PIDS[@]}" 2>/dev/null; exit 130' INT TERM
run gate bash scripts/rollout/gate.sh
run sync python3 scripts/kit/sync.py --check
if [ "$1" != "--static" ]; then
  run text node scripts/rollout/textcheck.js
  run browser node scripts/rollout/accept.js
  run registry node scripts/rollout/cover.js
  run legal node scripts/rollout/lg.js
fi
FAILED=0
for i in "${!NAMES[@]}"; do
  n=${NAMES[$i]}
  if wait "${PIDS[$i]}"; then echo "ok    $n: $(tail -1 "$OUT/$n.txt")"; continue; fi
  FAILED=$((FAILED + 1)); echo "FAIL  $n: $(tail -1 "$OUT/$n.txt" | cut -c1-200)"
  # the findings themselves, without the clean lines and the raw measurements
  grep -vE '^\{"f"|^ok  |: runs [0-9]+, not found verbatim 0|forbidden:0 px:0 hex:0 wf-href:0 emdash:0  extra-classes:\[\]  missing-targets:\[\]$' "$OUT/$n.txt" | sed '$d' | head -30 | cut -c1-300 | sed 's/^/        /'
done
echo "$((${#NAMES[@]} - FAILED)) of ${#NAMES[@]} checks passed. Logs: $OUT"
[ "$FAILED" = 0 ]
