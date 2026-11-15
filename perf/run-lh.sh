#!/bin/bash
# Usage: perf/run-lh.sh <label>   (production server must be running on :3002)
export CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"
LABEL=$1
declare -A PAGES=( [home]="/" [collection]="/collections/all" [product]="/products/play-and-learn-intelligence-book-ekt3217" )
for name in home collection product; do
  for form in mobile desktop; do
    PRESET=""; [ "$form" = "desktop" ] && PRESET="--preset=desktop"
    npx --yes lighthouse "http://localhost:3002${PAGES[$name]}" $PRESET --only-categories=performance \
      --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="perf/lh-raw/${LABEL}-${name}-${form}.json" --quiet
    echo "done $name $form"
  done
done
