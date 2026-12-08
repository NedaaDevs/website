#!/usr/bin/env sh
# Subsets the full IBM Plex files into the .woff2 the site ships.
# Needs fonttools and brotli: pip install fonttools brotli
# The Arabic files keep Arabic, Persian and Urdu letters and ASCII; add a range
# here before using a character outside them.
# Usage: scripts/subset-fonts.sh <dir with IBMPlexSans*_<weight>.woff2>
set -eu
SRC="${1:?directory holding the full .woff2 files}"
OUT="$(dirname "$0")/../src/assets/fonts"
LATIN="U+0020-007E,U+00A0-00FF,U+0100-0101,U+011E-011F,U+012A-012B,U+0130-0131,U+015E-015F,U+016A-016B,U+02BB-02BF,U+1E0C-1E0D,U+1E24-1E25,U+1E62-1E63,U+1E6C-1E6D,U+2010-2026,U+2190-2194,U+2212,U+2260"
ARABIC="U+0020-007E,U+00A0,U+00AB,U+00B7,U+00BB,U+00D7,U+060C,U+061B,U+061F,U+0621-063A,U+0640-0655,U+0660-066D,U+0670-0671,U+0679,U+067E,U+0686,U+0688,U+0691,U+0698,U+06A9,U+06AF,U+06BA,U+06BE,U+06C1-06C3,U+06CC,U+06D2-06D4,U+200C-200F,U+2010-2026,U+2212"
mkdir -p "$OUT"
for w in 400Regular 500Medium 600SemiBold 700Bold; do
  n="${w%%[A-Z]*}"
  pyftsubset "$SRC/IBMPlexSans_$w.woff2" --unicodes="$LATIN" --layout-features='kern,liga,locl,ccmp,mark,mkmk,tnum,case' \
    --flavor=woff2 --output-file="$OUT/plex-sans-$n.woff2"
  pyftsubset "$SRC/IBMPlexSansArabic_$w.woff2" --unicodes="$ARABIC" --layout-features='init,medi,fina,isol,rlig,liga,calt,ccmp,mark,mkmk,kern,locl,curs' \
    --flavor=woff2 --output-file="$OUT/plex-sans-arabic-$n.woff2"
done
