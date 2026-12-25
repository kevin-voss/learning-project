import { subjects, paper, resource, dateString, plus, daysUntil, chooseAction, statuses } from './model.mjs'

const key = 'learning-project:becky:lernplan:v1'
const historyKey = 'learning-project:exam:history:v1'
function read(k) {
  try {
    const value = JSON.parse(localStorage.getItem(k) || '{}')
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
  } catch { return {} }
}
const state = read(key)
state.dates ||= {}
state.reviews ||= []
state.ratings ||= {}
state.corrected ||= {}
if (!Object.hasOwn(state.dates,'staatsrecht')) state.dates.staatsrecht = '2027-01-21'
const save = () => { try { localStorage.setItem(key,JSON.stringify(state)) } catch {} }
const today = dateString(new Date())
const byId = id => document.getElementById(id)
function el(tag, text) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  return node
}
function link(text, href, action = false) {
  const node = el('a',text)
  node.href = href
  if (action) node.className = 'action'
  return node
}
function panel() { const p = el('div'); p.className = 'panel'; return p }
function topics(s) {
  const list = el('ul')
  for (const [label,path] of s.links) {
    const item = el('li')
    item.append(link(label,resource(path)))
    list.append(item)
  }
  return list
}
function renderToday() {
  const history = read(historyKey)
  const action = chooseAction(today,state.dates,state.reviews,history,state.ratings)
  const box = byId('today')
  box.replaceChildren()
  const s = action.s
  if (action.type === 'diagnose') {
    box.append(el('h3','Standortprobe · 10 Minuten'),el('p','Beantworte die fünf Fragen unten ohne Hilfe. Prüfe danach deine Antworten und markiere deine Sicherheit.'),link('Zur Standortprobe','#diagnose',true))
  } else if (action.type === 'rest') {
    box.append(el('h3','Ruhetag'),el('p','Optional zehn Minuten eine Fehlerfrage wiederholen.'),link('Fehlerfragen ansehen','#reviews',true))
  } else if (action.type === 'presentation') {
    box.append(el('h3','Präsentation · 20–30 Minuten'),el('p','Vortrag laut halten, Zeit stoppen und Rückfragen beantworten.'),link('Probelauf öffnen','../polizeiliche-it-kompetenzen/praesentation-training/README.html',true))
  } else if (action.type === 'pending') {
    const folder = action.record.folder
    box.append(el('h3',s.name+' · Selbstprüfung'),el('p','Vergleiche offene Antworten mit den Kriterien und trage die Punkte im Bogen ein.'))
    box.append(link('Bogen zur Prüfung öffnen','../'+s.id+'/klausuren/exams/'+folder+'/README.html',true))
  } else if (action.type === 'review') {
    const r = action.review
    const match = s.links.find(([label]) => r.topic.toLowerCase().includes(label.toLowerCase()))
    box.append(el('h3',s.name+' · '+r.topic),el('p','Beantworte eine neue Frage ohne Hilfe. Prüfe deine Antwort und markiere die Wiederholung.'))
    box.append(link(match ? match[0]+' üben' : 'Wiederholung markieren',match ? resource(match[1]) : '#reviews',true))
    if (match) box.append(document.createTextNode(' · '),link('Wiederholung markieren','#reviews'))
  } else if (action.type === 'original' || action.type === 'training') {
    box.append(el('h3',s.name+' · '+(action.type === 'original' ? 'Übungsbogen' : 'Transfertraining')),el('p',s.minutes+' Minuten im Klausurmodus. Danach 20–30 Minuten für die Korrektur einplanen.'),link('Bogen öffnen',paper(s,action.type),true))
  } else if (s) {
    const index = Math.min(action.index || 0,s.links.length-1)
    const [label,path] = s.links[index]
    box.append(el('h3',s.name+' · '+label),el('p',action.type === 'light' ? '10 Minuten leicht wiederholen. Prüfe Termin und erlaubte Hilfsmittel.' : '20–30 Minuten: Eine Aufgabe selbst lösen, prüfen und den Fehler erklären.'),link(label+' öffnen',resource(path),true))
  }
  if (today === '2027-01-21' && state.dates.staatsrecht === today && action.type !== 'pending' && action.type !== 'review') {
    box.replaceChildren(el('h3','Staatsrecht · Prüfungstag laut Kalender'),el('p','13 Uhr laut persönlichem Kalender. Prüfe Termin und Hilfsmittel bei der Hochschule.'),link('Hilfsmittel prüfen',resource('staatsrecht/klausur-guide.html'),true))
  }
  if (s && ['practice','light','review'].includes(action.type)) {
    const details = el('details')
    details.append(el('summary','Weitere passende Lernhilfen'),topics(s))
    box.append(details)
  }
}
function renderCorrections() {
  const box = byId('corrections'); box.replaceChildren()
  for (const {s,graded} of statuses(read(historyKey))) {
    if (!graded?.id || state.corrected[graded.id]) continue
    const completed = dateString(new Date(graded.completedAt))
    const age = daysUntil(today,completed)
    if (age < 1 || age > 7) continue
    const card = panel()
    card.append(el('h3',s.name+' · Korrektur'))
    card.append(el('p','20–30 Minuten: Antworten vergleichen, Fehler erklären und ein Thema zur Wiederholung eintragen.'))
    const l = el('label'), c = el('input'); c.type = 'checkbox'
    c.addEventListener('change',()=>{ state.corrected[graded.id] = c.checked; save(); renderCorrections() })
    l.append(c,document.createTextNode(' Korrektur erledigt')); card.append(l)
    box.append(card)
  }
}
function renderRatings() {
  const box = byId('ratings')
  for (const s of subjects) {
    const l = el('label',s.name+' · ')
    const select = el('select')
    for (const [value,label] of [['','Noch offen'],['unsicher','Unsicher'],['teilweise','Teilweise sicher'],['sicher','Sicher']]) {
      const o = el('option',label); o.value = value; select.append(o)
    }
    select.value = state.ratings[s.id] || ''
    select.addEventListener('change',()=>{ state.ratings[s.id] = select.value; save(); renderToday() })
    l.append(select); box.append(l)
  }
}
function renderDates() {
  const box = byId('dates')
  for (const s of subjects) {
    const l = el('label',s.name+' · Termin ')
    const input = el('input'); input.type = 'date'; input.value = state.dates[s.id] || ''
    input.addEventListener('change',()=>{ state.dates[s.id] = input.value; save(); renderSchedule(); renderToday() })
    l.append(input); box.append(l)
  }
}
function renderSchedule() {
  const box = byId('schedule'); box.replaceChildren()
  for (const s of subjects) {
    const date = state.dates[s.id]
    if (!date) continue
    const days = daysUntil(date,today)
    if (days < 0) continue
    const advice = days === 0 ? 'Prüfungstag' : days === 1 ? 'Leicht wiederholen und Hilfsmittel prüfen' : days <= 3 ? 'Fehlerfragen und kurze Aufgaben wiederholen' : days <= 7 ? 'Einen Bogen und die Korrektur planen' : 'Grundlagen üben'
    box.append(el('p',s.name+' · '+date+' · '+advice))
  }
}
function renderReviews() {
  const box = byId('reviews'); box.replaceChildren()
  for (const r of state.reviews) {
    const card = panel()
    card.append(el('h3',(subjects.find(s=>s.id===r.subject)?.name || '')+' · '+r.topic))
    for (const n of [1,3,7]) {
      const l = el('label')
      const c = el('input'); c.type = 'checkbox'; c.checked = Boolean(r.done[n])
      c.addEventListener('change',()=>{ r.done[n] = c.checked; save(); renderToday() })
      l.append(c,document.createTextNode(' '+plus(r.date,n)+' · '+n+' Tage'))
      card.append(l)
    }
    const del = el('button','Eintrag entfernen'); del.type = 'button'
    del.addEventListener('click',()=>{ state.reviews = state.reviews.filter(x=>x!==r); save(); renderReviews(); renderToday() })
    card.append(del); box.append(card)
  }
}
function renderPapers() {
  const box = byId('papers')
  const history = read(historyKey)
  for (const {s,graded,pending} of statuses(history)) {
    const card = panel()
    card.append(el('h3',s.name),el('p',s.topics),el('p',s.source))
    if (pending) card.append(el('p','Selbstprüfung offen'))
    else if (graded) {
      card.append(el('p','Letzter bewerteter Versuch: '+Math.round(100*graded.points/graded.maxPoints)+' %'))
      if (graded.topics?.length) card.append(el('p','Wiederholen: '+graded.topics.join(', ')))
    }
    const row = el('p')
    row.append(link('Übungsbogen',paper(s,'original')),document.createTextNode(' · '),link('Eigenes Training',paper(s,'training')))
    card.append(row)
    if (s.id === 'informatik') card.append(link('Weiterer Moodle-Bogen (viele Fragen wiederholen sich)','../informatik/klausuren/exams/exam-02-sose-2026/README.html'))
    const details = el('details')
    details.append(el('summary','Gezielt üben'),topics(s))
    card.append(details); box.append(card)
  }
}
for (const s of subjects) {
  const option = el('option',s.name); option.value = s.id
  byId('review-subject').append(option)
}
byId('review-form').addEventListener('submit',e=>{
  e.preventDefault()
  const topic = byId('review-topic').value.trim()
  if (!topic) return
  state.reviews.unshift({subject:byId('review-subject').value,topic,date:today,done:{}})
  save(); byId('review-topic').value = ''; renderReviews(); renderToday()
})
renderToday(); renderCorrections(); renderRatings(); renderDates(); renderSchedule(); renderReviews(); renderPapers()
window.addEventListener('storage',e=>{ if(e.key===historyKey) { byId('papers').replaceChildren(); renderPapers(); renderToday(); renderCorrections() } })
