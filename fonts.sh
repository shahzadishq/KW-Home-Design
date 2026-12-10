#!/bin/sh
# Schaltet die Schrift in ALLEN Designs um und veröffentlicht die Änderung.
#   ./fonts.sh ci         -> Outfit + Inter (laut CI)
#   ./fonts.sh original   -> ursprüngliche Schriften der Designs
set -e
cd "$(dirname "$0")"
case "$1" in
  ci|original) ;;
  *) echo "Benutzung: ./fonts.sh ci | ./fonts.sh original"; exit 1 ;;
esac
cp "assets/fonts-$1.css" assets/fonts.css
git add assets/fonts.css
if git diff --cached --quiet; then echo "Schrift ist schon auf '$1'."; exit 0; fi
git commit -q -m "Schriften: $1"
git push -q
echo "Fertig: Schrift ist jetzt '$1' (online in 1–2 Minuten)."
