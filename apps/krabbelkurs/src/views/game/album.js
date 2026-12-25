// The album: one bug per topic. It gets colour, an accessory and gold only through answers she knows.
import { app, store } from '../../app/app.js'
import { creature } from '../../app/draw/creature.js'
import { $, openDialog, play } from '../../app/ui.js'
import { levelOf, LEVELS, missingFor } from '../../core/progress.js'
import { esc } from '../../tasks/shared.js'

// 0 = never met, 1 = met, 2 = practised, 3 = exam level
export function stageOf(state, topic) {
  const level = levelOf(state, topic)
  return level >= 2 ? level : level === 1 || topic.tasks.some((task) => state.answers[task.id]) ? 1 : 0
}
export function openAlbum() {
  const state = store.read()
  const topics = app.course.subjects.flatMap((subject) => subject.topics)
  const stages = topics.map((topic) => stageOf(state, topic))
  const many = (stage) => stages.filter((own) => own >= stage).length
  const pages = app.course.subjects.map((subject) => `<h3>${esc(subject.name)}</h3><ul class="album">${subject.topics.map((topic) => {
    const stage = stageOf(state, topic)
    const level = levelOf(state, topic)
    const left = missingFor(state, topic)
    const text = !stage ? 'Noch nie getroffen' : level === 3 ? 'Vergoldet' : `Noch ${left} bis „${LEVELS[level]}“`
    return `<li><button class="sticker s${stage}" data-topic="${subject.id}" aria-label="${esc(`${stage ? topic.bug : 'Unbekannt'}, ${topic.title}, ${text}`)}">${creature(topic.id, stage)}<b>${stage ? esc(topic.bug) : '???'}</b><small>${esc(topic.title)}</small><small class="next">${text}</small></button></li>`
  }).join('')}</ul>`).join('')
  openDialog('Bug-Album', `<p>In jedem Thema wohnt ein Bug. Beantworte dort etwas, dann zeigt er sich. Mit jeder Stufe wird er schicker, auf Klausurniveau golden.</p>
    <p class="tally"><span><b>${many(1)}</b> von ${topics.length} getroffen</span><span><b>${many(2)}</b> herausgeputzt</span><span><b>${many(3)}</b> golden</span></p>${pages}`, 'roomy')
  $('#dialog .dlg').onclick = (event) => {
    const button = event.target.closest('[data-topic]')
    if (!button) return
    play('tap')
    app.go(`#/fach/${button.dataset.topic}`)
  }
}
