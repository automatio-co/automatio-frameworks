#!/usr/bin/env bash
# e2e/run.sh <astro|vite|gatsby|hexo|nuxt>: builds a small real site with the packed plugin.
# With AUTOMATIO_AGAINST=live it calls automatio.ai with AUTOMATIO_API_KEY; otherwise a fake answers.
set -euo pipefail
name=$1
root=$(cd "$(dirname "$0")/.." && pwd)
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
(cd "$root/packages/$name" && npm pack --silent --pack-destination "$dir" >/dev/null)
cp -r "$root/e2e/$name/." "$dir/"
cd "$dir"
npm install --silent --no-audit --no-fund ./*.tgz
if [ "${AUTOMATIO_AGAINST:-fake}" != live ]; then
  export AUTOMATIO_API_KEY=not-a-key NODE_OPTIONS="--import $root/e2e/fake.mjs"
fi
npm run build
grep -rhqE "Example Domain|This domain is for use" $([ -d public ] && [ "$name" != nuxt ] && echo public || echo dist) || { echo "the page text is not in the built site"; [ ! -d public/2026 ] || sed "s/<[^>]*>/ /g" public/2026/*/*/*/index.html | tr -s " \n" | head -60; exit 1; }
echo "OK: $name built a site with the page in it"
