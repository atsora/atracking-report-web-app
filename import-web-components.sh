#!/bin/bash
# import-web-components.sh — import the exports of the web components (x-*) into
# the web app, adapted to it.
#
# The exports are built in atracking-web by build-exports.sh, into
# pomamo-web-components/about/exports/. This script copies them into
# atrackingreporting/src/main/webapp:
#   scripts/pulse.exports.light.js            -> js/
#   scripts/translation_component_default.js  -> js/
#   styles/pulse.exports.light.css            -> css/, without the rules of the dialogs
#                                                themselves (customDialog*): the reports have
#                                                their own dialogs (css/customwidgets.css)
#   images/                                   -> images/, only the images of this style sheet
#                                                that the web app does not have yet
#
# The characters that are not ASCII are escaped (é in the scripts, \e9 in the
# style sheet): the web app serves its files as ISO-8859-1 (EncodingFilter of web.xml).
#
#   ./import-web-components.sh [<exports directory>]
#
# Requires node.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
DEFAULT_EXPORTS="$ROOT/../../atracking-web/pomamo-web-components/about/exports"

usage () {
  cat <<'EOF'
Usage: ./import-web-components.sh [<exports directory>] [-h|--help]

Import the exports of the web components into atrackingreporting/src/main/webapp.

<exports directory>  default: ../../atracking-web/pomamo-web-components/about/exports
                     (build it in atracking-web with ./build-exports.sh)
EOF
}

EXPORTS="$DEFAULT_EXPORTS"
case "${1:-}" in
  -h|--help) usage; exit 0 ;;
  -*) echo "Unknown option: $1" >&2; echo >&2; usage >&2; exit 1 ;;
  "") ;;
  *) EXPORTS="$1" ;;
esac

for f in scripts/pulse.exports.light.js scripts/translation_component_default.js styles/pulse.exports.light.css; do
  if [ ! -f "$EXPORTS/$f" ]; then
    echo "Missing $EXPORTS/$f: build the exports in atracking-web with ./build-exports.sh" >&2
    exit 1
  fi
done

node - "$EXPORTS" "$ROOT/atrackingreporting/src/main/webapp" <<'EOF'
const fs = require('fs')
const path = require('path')
const [exportsDir, webapp] = process.argv.slice(2)

// Escape the characters that are not ASCII
const escapeScript = (text) => text.replace(/[^\x00-\x7f]/g,
  (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
const escapeStyle = (text) => text.replace(/[^\x00-\x7f]/gu,
  (c) => '\\' + c.codePointAt(0).toString(16) + ' ')

// Remove the rules that lay out the dialogs themselves: a selector is removed when it
// contains customDialog and its last compound is a customDialog class or a bare element
// (div, button, svg...). The other selectors of a rule are kept.
let removed = 0
function isDialogSelector (selector) {
  const s = selector.trim()
  if (!s.includes('customDialog')) return false
  const compounds = s.replace(/::?[a-z-]+(\([^)]*\))?/g, '').trim().split(/\s*[>+~]\s*|\s+/)
  const last = compounds[compounds.length - 1]
  return last.includes('customDialog') || /^([a-z0-9]+|\*)$/.test(last)
}
function stripDialogs (block) {
  const out = []
  let i = 0
  while (i < block.length) {
    const j = block.indexOf('{', i)
    if (j < 0) { out.push(block.slice(i)); break }
    const [, pre, selectors] = block.slice(i, j).match(/^(\s*(?:\/\*[\s\S]*?\*\/\s*)*)([\s\S]*)$/)
    if (selectors.trim().startsWith('@')) { // at-rule: process its content
      let depth = 1
      let k = j + 1
      while (depth) {
        if (block[k] === '{') depth++
        else if (block[k] === '}') depth--
        k++
      }
      const inner = stripDialogs(block.slice(j + 1, k - 1))
      out.push(pre)
      if (inner.includes('{')) out.push(selectors + '{' + inner + '}')
      i = k
      continue
    }
    const k = block.indexOf('}', j)
    const keep = selectors.split(',').filter((s) => !isDialogSelector(s))
    removed += selectors.split(',').length - keep.length
    out.push(pre)
    if (keep.length) out.push(keep.join(',') + block.slice(j, k + 1))
    i = k + 1
  }
  return out.join('')
}

const read = (f) => fs.readFileSync(path.join(exportsDir, f), 'utf8')
const write = (f, text) => fs.writeFileSync(path.join(webapp, f), text)

for (const name of ['pulse.exports.light.js', 'translation_component_default.js']) {
  write('js/' + name, escapeScript(read('scripts/' + name)))
  console.log('js/' + name)
}

const css = stripDialogs(read('styles/pulse.exports.light.css'))
write('css/pulse.exports.light.css', escapeStyle(css))
console.log('css/pulse.exports.light.css (' + removed + ' selectors of the dialogs removed)')

// Images of the style sheet
const images = new Set()
for (const [, url] of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
  if (url.startsWith('../images/')) images.add(url.slice('../images/'.length))
}
let copied = 0
for (const image of [...images].sort()) {
  const source = path.join(exportsDir, 'images', image)
  const target = path.join(webapp, 'images', image)
  if (!fs.existsSync(source)) {
    console.log('  images/' + image + ' not copied: not in the exports')
  } else if (!fs.existsSync(target)) {
    fs.copyFileSync(source, target)
    copied++
  } else if (!fs.readFileSync(source).equals(fs.readFileSync(target))) {
    console.log('  images/' + image + ' kept: the one of the web app differs from the exports')
  }
}
console.log('images: ' + copied + ' new of ' + images.size)
EOF

echo "Done. Check the pages (listreport, viewer) in both themes before committing."
