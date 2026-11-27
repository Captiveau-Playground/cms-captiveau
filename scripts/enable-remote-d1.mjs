#!/usr/bin/env node
/**
 * CI-only helper: mark every D1 binding in wrangler.jsonc as `remote: true`.
 *
 * `npx payload run <script>` talks to D1 through the wrangler binding. Without
 * `remote: true` wrangler silently uses the local D1 file in `.wrangler/state`,
 * so a content script appears to succeed while production is untouched.
 *
 * This deliberately edits the file in place *inside the CI checkout only* — it
 * is never committed, so developers keep the safe local default.
 */
import fs from 'node:fs'

const file = 'wrangler.jsonc'
const source = fs.readFileSync(file, 'utf8')

if (/"remote"\s*:\s*true/.test(source)) {
  console.log('wrangler.jsonc sudah memakai remote D1, tidak ada perubahan')
  process.exit(0)
}

// Indentation in wrangler.jsonc is tab-based; keep the same shape.
const patched = source.replace(/("binding"\s*:\s*"D1",)/g, '$1\n\t\t\t"remote": true,')

const count = (patched.match(/"remote"\s*:\s*true/g) || []).length
if (count === 0) {
  console.error('✗ Tidak menemukan blok "binding": "D1" di wrangler.jsonc')
  process.exit(1)
}

fs.writeFileSync(file, patched)
console.log(`✓ ${count} binding D1 di-set remote: true`)
