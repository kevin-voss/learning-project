// Reads content/ and joins it into one course object for the app.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

export const ROOT = resolve(import.meta.dirname, '..')

export function readCourse(semester = 'semester-1') {
  const base = join(ROOT, 'content', semester)
  const course = JSON.parse(readFileSync(join(base, 'semester.json'), 'utf8'))
  const problems = []
  for (const subject of course.subjects) {
    for (const topic of subject.topics) topic.tasks = []
    const folder = join(base, subject.id)
    const files = existsSync(folder) ? readdirSync(folder).filter((name) => name.endsWith('.json')).sort() : []
    if (files.length > 5) problems.push(`${subject.id}: more than 5 files`)
    for (const file of files) {
      let data
      try { data = JSON.parse(readFileSync(join(folder, file), 'utf8')) } catch (error) { problems.push(`${subject.id}/${file}: ${error.message}`); continue }
      for (const [id, tasks] of Object.entries(data.topics ?? {})) {
        const topic = subject.topics.find((item) => item.id === id)
        if (topic) topic.tasks.push(...tasks)
        else problems.push(`${subject.id}/${file}: unknown topic ${id}`)
      }
    }
  }
  return { course, problems }
}
