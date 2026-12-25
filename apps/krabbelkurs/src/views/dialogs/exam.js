// Exam date of one subject. It decides how often the subject shows up in mixed rounds.
import { applyExams, store } from '../../app/app.js'
import { $, closeDialog, openDialog } from '../../app/ui.js'
import { esc } from '../../tasks/shared.js'

export function openExam(subject, done) {
  const word = subject.kind === 'talk' ? 'Vortrag' : 'Klausur'
  openDialog(`${word} in ${esc(subject.name)}`, `<p>Je näher der Termin, desto öfter kommt das Fach in den gemischten Runden vor.</p><form id="examform"><div class="field"><label for="examdate">Datum</label><input type="date" id="examdate" required value="${subject.exam?.date ?? ''}"></div><div class="field"><label for="examtime">Uhrzeit (wenn du sie schon weißt)</label><input type="time" id="examtime" value="${subject.exam?.time ?? ''}"></div><button class="btn">Speichern</button></form>`)
  $('#examform').onsubmit = (event) => {
    event.preventDefault()
    const date = $('#examdate').value
    if (!date) return
    store.update((state) => { state.settings.exams[subject.id] = { date, time: $('#examtime').value } })
    applyExams()
    closeDialog()
    done()
  }
}
