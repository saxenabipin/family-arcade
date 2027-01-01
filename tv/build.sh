#!/usr/bin/env bash
# Builds the LG (.ipk) and Samsung (.wgt, unsigned) packages into tv/dist.
# The Android / Google TV / Fire TV app is built by Gradle (see tv/README.md) and by the GitHub Actions workflow.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/webos dist/tizen
cp common/index.html dist/webos/ && cp common/index.html dist/tizen/
cp ../logo.webp dist/webos/ && cp ../logo.webp dist/tizen/
cp common/icon80.png common/icon130.png dist/webos/ && cp webos/appinfo.json dist/webos/
cp common/icon117.png dist/tizen/icon.png && cp tizen/config.xml dist/tizen/
# Samsung: a .wgt is a zip with config.xml at the top. It must still be signed with your Samsung certificate before a TV accepts it.
(cd dist/tizen && zip -qr ../FamilyArcade-Samsung-unsigned.wgt .)
# LG: needs the webOS CLI (npm i -g @webosose/ares-cli)
if command -v ares-package >/dev/null 2>&1; then ares-package dist/webos -o dist >/dev/null; else echo "ares-package not found, skipped the LG .ipk (npm i -g @webosose/ares-cli)"; fi
ls -1 dist/*.ipk dist/*.wgt 2>/dev/null
