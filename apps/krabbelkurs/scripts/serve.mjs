// npm run dev [-- port]       sources as they are, plus the test bench under /lab
// npm run preview [-- port]   the built app from dist/, with offline mode
// /api works in both when the keys from README.md are set in the environment.
import { createServer } from 'node:http'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, normalize, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, OUT } from './build.mjs'
import { readCourse, ROOT } from './course.mjs'

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' }

// The security headers from vercel.json, so the preview behaves like the real site.
const HEADERS = Object.fromEntries(JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')).headers[0].headers.map(({ key, value }) => [key, value]))

function liveFile(path) {
  if (path === '/lab' || path === '/lab/') return join(ROOT, 'test/lab/index.html')
  if (path.startsWith('/src/')) return join(ROOT, path)
  if (path.startsWith('/fonts/')) {
    const base = join(ROOT, 'node_modules/@fontsource')
    return readdirSync(base).map((name) => join(base, name, 'files', path.slice(7))).find(existsSync) ?? ''
  }
  return path === '/sw.js' ? '' : join(ROOT, 'public', path)
}

async function runApi(name, request, url, response) {
  const chunks = []
  for await (const chunk of request) chunks.push(chunk)
  const module = await import(pathToFileURL(join(ROOT, 'api', `${name}.js`)))
  const run = module[request.method]
  const body = ['GET', 'HEAD'].includes(request.method) ? undefined : Buffer.concat(chunks)
  const answer = run ? await run(new Request(url, { method: request.method, headers: request.headers, body })) : new Response(null, { status: 405 })
  response.writeHead(answer.status, Object.fromEntries(answer.headers)).end(Buffer.from(await answer.arrayBuffer()))
}

export async function serve(port = 4173, { live = false } = {}) {
  if (!live) await build({ strict: false })
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, `http://localhost:${port}`)
      const path = normalize(decodeURIComponent(url.pathname))
      const api = path.match(/^\/api\/([a-z]+)$/)
      if (api && existsSync(join(ROOT, 'api', `${api[1]}.js`))) return await runApi(api[1], request, url, response)
      if (live && path === '/content/semester-1.json') return response.writeHead(200, { 'content-type': MIME['.json'] }).end(JSON.stringify(readCourse().course))
      let file = live ? liveFile(path) : join(OUT, path)
      if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
      if (!file.startsWith(ROOT + sep) || !existsSync(file)) return response.writeHead(404).end('Not found')
      response.writeHead(200, { ...(live ? {} : HEADERS), 'content-type': MIME[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(file))
    } catch (error) {
      console.error(error)
      if (!response.headersSent) response.writeHead(500)
      response.end()
    }
  })
  await new Promise((done) => server.listen(port, '127.0.0.1', done))
  return server
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const live = process.argv.includes('--live')
  const port = Number(process.argv.slice(2).find((item) => /^\d+$/.test(item))) || 4173
  await serve(port, { live })
  console.log(`http://localhost:${port}${live ? ' and /lab' : ''}`)
}
