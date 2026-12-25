// The jar: every open mistake and when it comes back.
import { app, store, today } from '../../app/app.js'
import { bugSvg } from '../../app/art.js'
import { $, openDialog } from '../../app/ui.js'
import { bugs, WAIT } from '../../core/progress.js'
import { bugRound } from '../../core/round.js'
import { esc } from '../../tasks/shared.js'

const COLORS = ['#ffa9bf', '#ffd25a', '#9fd0ff', '#a8e6b8']
export function openJar() {
  const list = bugs(store.read(), app.index, today())
  const ids = bugRound(store.read(), app.index, today())
  const rows = list.slice(0, 40).map((bug, at) => {
    const { task, topic, subject } = app.index.get(bug.id)
    const when = bug.days === 0 ? 'heute' : bug.days === 1 ? 'morgen' : `in ${bug.days} Tagen`
    return `<li>${bugSvg(COLORS[at % COLORS.length])}<span><b>${esc(topic.bug)}</b><small>${esc(subject.name)}: ${esc(task.statement ?? task.prompt)}</small></span><span class="due ${bug.days ? '' : 'hot'}">${when}<span class="rounds" role="img" aria-label="${bug.step} von ${WAIT.length} geschafft">${WAIT.map((_, i) => `<i class="${i < bug.step ? 'on' : ''}"></i>`).join('')}</span></span></li>`
  }).join('')
  openDialog('Bug-Glas', `<p>${list.length ? 'Jeder Fehler wird ein Bug. Beantworte ihn nach 1, 3 und 7 Tagen richtig, dann fliegt er davon.' : 'Noch leer. Jeder Fehler wird ein Bug und zieht hier ein, bis du ihn dreimal richtig beantwortet hast.'}</p><ul class="buglist">${rows}</ul>${list.length > 40 ? `<p>Und ${list.length - 40} weitere.</p>` : ''}<button class="btn" id="catch" ${ids.length ? '' : 'disabled'}>${ids.length ? `${ids.length} ${ids.length === 1 ? 'Bug' : 'Bugs'} fangen` : 'Heute nichts fällig'}</button>`)
  $('#catch').onclick = () => app.start({ kind: 'bugs', ids })
}
