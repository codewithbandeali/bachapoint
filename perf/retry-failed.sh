#!/bin/bash
# Re-run any Lighthouse JSON that failed (Chrome occasionally loses the trace: NO_NAVSTART).
export CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"
LABEL=$1
declare -A PAGES=( [home]="/" [collection]="/collections/all" [product]="/products/play-and-learn-intelligence-book-ekt3217" )
for name in home collection product; do for form in mobile desktop; do
  f="perf/lh-raw/${LABEL}-${name}-${form}.json"
  for try in 1 2 3; do
    ok=$(node -e "try{const j=require('./$f');console.log(j.audits&&!j.runtimeError&&j.audits['cumulative-layout-shift']?.numericValue!==undefined?1:0)}catch(e){console.log(0)}")
    [ "$ok" = "1" ] && break
    PRESET=""; [ "$form" = "desktop" ] && PRESET="--preset=desktop"
    npx --yes lighthouse "http://localhost:3002${PAGES[$name]}" $PRESET --only-categories=performance --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$f" --quiet 2>&1 | grep -v "npm warn"
  done
done; done
