import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { test } from 'node:test'

const ROOT = resolve(import.meta.dirname, '..')
const files = ['src', 'api', 'server', 'scripts', 'public'].flatMap((dir) =>
  readdirSync(join(ROOT, dir), { recursive: true }).map((name) => join(ROOT, dir, name)))

test('every relative import points to a file', () => {
  const broken = []
  for (const file of files.filter((name) => /\.m?js$/.test(name))) {
    for (const [, path] of readFileSync(file, 'utf8').matchAll(/(?:from|import)\s*\(?\s*'(\.[^']+)'/g)) {
      if (!existsSync(resolve(dirname(file), path))) broken.push(`${file.slice(ROOT.length + 1)}: ${path}`)
    }
  }
  assert.deepEqual(broken, [])
})

test('every file the page asks for exists', () => {
  const page = readFileSync(join(ROOT, 'public/index.html'), 'utf8')
  const own = [...page.matchAll(/(?:href|src)="\/((?:src|icons)\/[^"]+|icon\.svg|manifest\.webmanifest)"/g)].map(([, path]) => path)
  assert.ok(own.length > 5)
  assert.deepEqual(own.filter((path) => !existsSync(join(ROOT, path)) && !existsSync(join(ROOT, 'public', path))), [])
})
