// Semester drawers, plus the backup of all progress.
import { app, applyExams, store, today } from '../../app/app.js'
import { $, $$, openDialog, toast } from '../../app/ui.js'
import { fromBackup, merge, toBackup } from '../../core/store.js'
import { esc } from '../../tasks/shared.js'
import { drawDesk } from '../desk.js'

const LATER = [
  ['2. Semester', 'Fächer kommen dazu, sobald sie feststehen', 'Klemmt noch. Erst die Klausuren, dann der Sommer.'],
  ['3. Semester und weiter', 'Leer, aber Platz ist da', 'Leer. Bis auf einen Keks, und der gehört Semi.'],
]
async function save() {
  const file = new File([toBackup(store.read())], `krabbelkurs-${today()}.txt`, { type: 'text/plain' })
  if (/Android|iPhone|iPad/.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }) } catch (error) { if (error.name !== 'AbortError') toast('Teilen hat nicht geklappt.') }
    return
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
async function load(event) {
  const [file] = event.target.files
  event.target.value = ''
  const other = file && file.size < 5_000_000 ? fromBackup(await file.text()) : null
  if (!other) return toast('Das ist keine Krabbelkurs-Sicherung.')
  store.update((state) => merge(state, other))
  applyExams()
  drawDesk()
  toast('Zusammengeführt. Von jeder Aufgabe zählt der neuere Stand.')
}

export function openSemesters() {
  const { subjects, title, term } = app.course
  openDialog('Semester-Schubladen', `<p>Jedes Semester bekommt eine Schublade mit eigenen Fächern. Alte Fächer bleiben offen, damit nichts verstaubt.</p>
    <div class="cabinet"><div class="drw"><b>${esc(title)}</b><small>${esc(term)}, ${subjects.length} Fächer</small><div class="in">${subjects.map((subject) => `<button class="tape" data-open="${subject.id}">${esc(subject.name)}</button>`).join('')}</div></div>
    ${LATER.map(([name, text, joke]) => `<button class="drw shut" data-joke="${esc(joke)}"><b>${name}</b><small>${text}</small></button>`).join('')}</div>
    <h3>Sicherung</h3><p>Dein Fortschritt liegt nur auf diesem Gerät. Speicher ab und zu eine Sicherung. Damit ziehst du auch auf ein anderes Gerät um.${store.saved ? '' : ' <b>Achtung: Dieser Browser speichert gerade nichts, zum Beispiel im privaten Modus.</b>'}</p>
    <div class="row"><button class="btn" id="save">Sicherung speichern</button><label class="btn quiet" for="load">Sicherung laden</label><input class="hidden-file" type="file" id="load" accept=".txt,text/plain"></div>`)
  $$('[data-open]').forEach((button) => { button.onclick = () => app.go(`#/fach/${button.dataset.open}`) })
  $$('.shut').forEach((button) => {
    button.onclick = () => {
      button.classList.remove('jam')
      void button.offsetWidth
      button.classList.add('jam')
      $('small', button).textContent = button.dataset.joke
    }
  })
  $('#save').onclick = save
  $('#load').onchange = load
}
