import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import ts from 'typescript'

// Run the TypeScript module with the same generated catalog used by the app.
const source = new URL('../src/lib/search.ts', import.meta.url)
const compiled = ts.transpileModule(readFileSync(source, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText
const exports = {}
new Function('require', 'exports', compiled)(createRequire(source), exports)
const { search } = exports
const rows = [
  ['/read/colossians/1', 'v-5', '歌羅西書 1:5', '羅 1:5 相關註釋', 'Related commentary'],
  ['/read/romans/1', 'v-5', '羅馬書 1:5', '以信靠為根基的順服', 'The obedience of faith'],
  ['/read/romans/11', 'v-5', '羅馬書 11:5', '羅 1:5', 'Romans 1:5'],
  ['/read/romans/1', 'v-15', '羅馬書 1:15', '羅 1:5', 'Romans 1:5'],
]

test('Chinese abbreviated, full, compact and full-width references rank exact passage first', () => {
  for (const query of ['羅 1:5', '羅馬書 1:5', '羅1:5', '羅 1：5']) {
    const hits = search(rows, query)
    assert.equal(hits[0].key, '/read/romans/1#v-5', query)
    assert.equal(hits.filter((h) => h.exact).length, 1, query)
  }
})

test('English and numbered book names resolve without matching Chinese titles', () => {
  assert.equal(search(rows, 'Romans 1:5')[0].exact, true)
  const numbered = [['/read/1corinthians/13', 'v-4', '哥林多前書 13:4', '愛是恆久忍耐', 'Love is patient']]
  assert.equal(search(numbered, '1 Corinthians 13:4')[0].exact, true)
})

test('related chapters and verses are retained but never marked exact', () => {
  const hits = search(rows, '羅 1:5')
  assert.equal(hits.length, 4)
  assert.ok(hits.slice(1).every((h) => !h.exact))
})

test('ordinary queries, empty queries and missing references have no exact matches', () => {
  assert.equal(search(rows, '順服')[0].exact, false)
  assert.deepEqual(search(rows, '  '), [])
  assert.ok(search(rows, '羅 2:5').every((h) => !h.exact))
})

test('English display uses English snippets and escapes markup', () => {
  assert.match(search(rows, 'Romans 1:5', 'en')[0].snippet, /obedience/)
  const unsafe = [['/read/romans/1', 'v-5', '羅馬書 1:5', '<script>alert(1)</script>', '']]
  const snippet = search(unsafe, '羅 1:5')[0].snippet
  assert.ok(!snippet.includes('<script>'))
  assert.match(snippet, /&lt;script&gt;/)
})
