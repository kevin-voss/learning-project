// Builds dist/: app files, fonts, one content file, and the offline list in sw.js.
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkCourse } from './check-content.mjs'
import { readCourse, ROOT } from './course.mjs'

export const OUT = join(ROOT, 'dist')
const FONTS = ['lilita-one/files/lilita-one-latin-400-normal', 'atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal', 'atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal', 'jetbrains-mono/files/jetbrains-mono-latin-500-normal', 'jetbrains-mono/files/jetbrains-mono-latin-700-normal']

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name)
  return entry.isDirectory() ? walk(path) : entry.name.startsWith('.') ? [] : [path]
})

export async function build({ strict = true } = {}) {
  if (strict) {
    const { problems } = await checkCourse()
    if (problems.length) throw new Error(`Content has ${problems.length} problems, see npm run check\n${problems.slice(0, 10).join('\n')}`)
  }
  rmSync(OUT, { recursive: true, force: true })
  mkdirSync(join(OUT, 'fonts'), { recursive: true })
  mkdirSync(join(OUT, 'content'), { recursive: true })
  cpSync(join(ROOT, 'public'), OUT, { recursive: true })
  cpSync(join(ROOT, 'src'), join(OUT, 'src'), { recursive: true })
  for (const font of FONTS) cpSync(join(ROOT, 'node_modules/@fontsource', `${font}.woff2`), join(OUT, 'fonts', `${font.split('/').at(-1)}.woff2`))
  writeFileSync(join(OUT, 'content/semester-1.json'), JSON.stringify(readCourse().course))

  const files = walk(OUT).filter((path) => !path.endsWith(`${sep}sw.js`)).sort()
  const hash = createHash('sha256')
  for (const path of files) hash.update(relative(OUT, path)).update(readFileSync(path))
  const list = files.map((path) => `/${relative(OUT, path).split(sep).join('/')}`).filter((path) => path !== '/index.html')
  const worker = readFileSync(join(OUT, 'sw.js'), 'utf8')
    .replace("'__VERSION__'", JSON.stringify(hash.update(readFileSync(join(OUT, 'sw.js'))).digest('hex').slice(0, 12)))
    .replace("['__FILES__']", JSON.stringify(['/', ...list]))
  if (worker.includes('__FILES__') || worker.includes('__VERSION__')) throw new Error('sw.js was not filled in')
  writeFileSync(join(OUT, 'sw.js'), worker)
  return { files: files.length, bytes: files.reduce((sum, path) => sum + readFileSync(path).length, 0) }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { files, bytes } = await build({ strict: !process.argv.includes('--draft') })
  console.log(`dist/: ${files} files, ${Math.round(bytes / 1024)} KB`)
}
