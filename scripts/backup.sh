#!/usr/bin/env bash
# Refresh this repository's copy of https://rajpreet.dev.
# Run from the repository root: bash scripts/backup.sh
# Needs wget and python3. Review `git status` afterwards, then commit.
set -euo pipefail

SITE="https://rajpreet.dev"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# Pages and files the crawler cannot find by following links alone
# (they are referenced only from inside script.js).
EXTRA=(
  / /blog/ /notes/ /study/
  /research/frustration/ /research/wrongful-trading/
  /downloads/hide-gemini-reveal.zip
)
for f in $(curl -fsS "$SITE/script.js" | grep -oE '/assets/[A-Za-z0-9._-]+' | sort -u); do
  EXTRA+=("$f")
done

cd "$TMP"
wget -q -r -l inf -p -E -nH --no-parent -e robots=off \
  --restrict-file-names=unix -D rajpreet.dev \
  "${EXTRA[@]/#/$SITE}" || true   # exit 8 is expected: /work/ has no index page

# Refuse to replace the backup with something that is not the real site
# (for example a Cloudflare challenge page served to an automated client).
pages=$(find . -name '*.html' | wc -l)
if [ ! -f index.html ] || ! grep -q 'Rajpreet Singh' index.html \
   || grep -qi 'just a moment\|cf-challenge\|challenge-platform/h/' index.html \
   || [ "$pages" -lt 10 ] || [ ! -f style.css ] || [ ! -f script.js ]; then
  echo "Download does not look like the real site ($pages pages); backup left unchanged." >&2
  exit 1
fi

# Strip the bot-check script Cloudflare injects into every page.
python3 -I - "$TMP" <<'EOF'
import sys, re, pathlib
pat = re.compile(r"<script>\(function\(\)\{function c\(\).*?__CF\$cv\$params.*?</script>", re.S)
for p in pathlib.Path(sys.argv[1]).rglob("*.html"):
    t = p.read_text()
    p.write_text(pat.sub("", t))
EOF

# Replace the site files in the repo, keeping repo-only files.
cd "$ROOT"
find . -mindepth 1 -maxdepth 1 \
  ! -name .git ! -name .github ! -name .nojekyll ! -name README.md ! -name scripts \
  ! -name vercel.json ! -name .vercelignore \
  -exec rm -rf {} +
cp -r "$TMP"/. "$ROOT"/
echo "Backup refreshed from $SITE. Check 'git status', then commit."
