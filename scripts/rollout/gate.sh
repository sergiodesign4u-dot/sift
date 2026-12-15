#!/bin/bash
# scripts/rollout/gate.sh - the contract gate of Stage 12 (rollout.md section 4, "forbidden in a
# screen file"), run on every page of a batch before the browser half (accept.js).
# Usage (repo root): bash scripts/rollout/gate.sh 404.html 500.html ...
# Per page: forbidden signs (motion, @media, style, fonts), px and hex outside <svg>, classes not
# defined by a rule anywhere in design/system/ (comments stripped first since Stage 12 Step 5: a class
# named only in a comment, .bc-sep, passed as declared), href into wireframes/, the em dash character, and relative
# links whose design/ target does not exist (mailto: and absolute URLs are skipped). A clean page prints 0 0 0 0 0 [] [].
for P in "$@"; do F=design/$P
a=$(grep -cE '@media|@keyframes|@starting-style|@view-transition|transition|animation|<style|style=|font-family|fonts\.googleapis|preconnect|Inter\b|IBM Plex' "$F")
b=$(sed -E 's/<svg[^>]*>//g' "$F" | grep -cE '[0-9]px')
c=$(sed -E 's/<svg[^>]*>//g; s/<symbol[^>]*>.*<\/symbol>//g; s/<path[^>]*>//g' "$F" | grep -cE '(^|[^"&A-Za-z0-9])#[0-9a-fA-F]{3,8}\b')
d=$(comm -23 <(grep -oE 'class="[^"]*"' "$F" | sed 's/class="//;s/"$//' | tr ' ' '\n' | grep . | sort -u) <(cat design/system/*.css design/system/components/*.css design/system/patterns/*.css | perl -0777 -pe 's{/\*.*?\*/}{}gs' | grep -oE '\.[A-Za-z][A-Za-z0-9_-]*' | sed 's/^\.//' | sort -u) | grep -vxE 'ds-(shell|stage|canvas)' | tr '\n' ' ')
e=$(grep -c 'href="[^"]*wireframes/' "$F"); g=$(grep -c "$(printf '\342\200\224')" "$F")
h=$(grep -oE 'href="[^"#]+"' "$F" | sed 's/href="//;s/"//' | grep -vE '^(mailto:|https?:)' | sort -u | while read L; do [ -f "design/$L" ] || echo -n "$L "; done)
echo "$P  forbidden:$a px:$b hex:$c wf-href:$e emdash:$g  extra-classes:[$d]  missing-targets:[$h]"
done
