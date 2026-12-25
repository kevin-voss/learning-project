// Checks every task: format, ids, and that its own solution is graded right and a mistake wrong.
// npm run check            all subjects
// npm run check -- java    one subject
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readCourse, ROOT } from './course.mjs'

async function loadTypes() {
  const types = {}
  for (const group of ['text', 'cards', 'law', 'math', 'machine', 'code']) {
    for (const file of readdirSync(join(ROOT, 'src/tasks', group)).filter((name) => name.endsWith('.js'))) {
      const module = await import(pathToFileURL(join(ROOT, 'src/tasks', group, file)))
      if (module.type) types[module.type] = module
    }
  }
  return types
}
const KNOWN = 'choice stamp order match input talk yarn criteria swipe matrix mark fix seats book truth venn hasse tokens hunt circuit tree wave bits parity trace bars'.split(' ')
const NEED = { 1: 5, 2: 4, 3: 3 }

export async function checkCourse(only) {
  const types = await loadTypes()
  const { course, problems } = readCourse()
  const ids = new Set()
  const missing = new Set()
  const counts = {}
  for (const subject of course.subjects.filter((item) => !only || item.id === only)) {
    let own = 0
    let plain = 0
    for (const topic of subject.topics) {
      for (const task of topic.tasks) {
        const say = (text) => problems.push(`${task.id ?? topic.id}: ${text}`)
        if (typeof task.id !== 'string' || !task.id.startsWith(`${topic.id}/`)) say(`id must start with ${topic.id}/`)
        if (ids.has(task.id)) say('id used twice')
        ids.add(task.id)
        if (![1, 2, 3].includes(task.level)) say('level must be 1, 2 or 3')
        for (const field of ['prompt', 'why', 'source']) if (typeof task[field] !== 'string' || !task[field].trim()) say(`${field} is missing`)
        for (const text of [task.prompt, task.why, task.hint]) if (/<\/?[a-z]+[ >]|&[a-z]+;/i.test(text ?? '')) say('plain text only, no HTML')
        if (!KNOWN.includes(task.type)) { say(`unknown type ${task.type}`); continue }
        counts[task.type] = (counts[task.type] ?? 0) + 1
        if (!task.source?.startsWith('Vorlesungsquiz')) { own += 1; if (task.type === 'choice') plain += 1 }
        const module = types[task.type]
        if (!module) { missing.add(task.type); continue }
        try {
          const messages = module.validate(task)
          messages.forEach(say)
          if (!messages.length) {
            if (module.grade(task, module.solution(task)) !== true) say('its own solution is graded wrong')
            if (module.grade(task, module.mistake(task)) !== false) say('the sample mistake is graded right')
          }
        } catch (error) { say(`crashed: ${error.message}`) }
      }
      for (const [level, need] of Object.entries(NEED)) {
        const have = topic.tasks.filter((task) => task.level === Number(level)).length
        if (have < need) problems.push(`${topic.id}: level ${level} has ${have} of ${need} tasks`)
      }
      if (new Set(topic.tasks.map((task) => task.type)).size < 4) problems.push(`${topic.id}: fewer than 4 task types`)
    }
    if (own && plain / own >= 0.4) problems.push(`${subject.id}: ${Math.round((100 * plain) / own)} percent of the new tasks are plain choice`)
  }
  return { course, problems, counts, missing: [...missing], total: ids.size }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { problems, counts, missing, total } = await checkCourse(process.argv[2])
  console.log(`${total} tasks`, counts)
  if (missing.length) console.log('Types without a module yet:', missing.join(', '))
  if (problems.length) { console.error(`${problems.length} problems\n${problems.join('\n')}`); process.exit(1) }
  console.log('Content is fine')
}
