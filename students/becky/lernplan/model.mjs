export const subjects = [
  { id: 'computer-science', name: 'Programmieren', original: 'exam-01-wise-2026', training: 'exam-02-transfertraining', minutes: 90, source: 'Moodle-Übung mit offiziellen Lösungen', topics: 'Methoden, Arrays, Schleifen und Rekursion', links: [
    ['Arrays', 'computer-science/exercises/exercise-06-arrays/README.html'], ['Methoden', 'computer-science/exercises/exercise-07-methods-i/README.html'], ['Rekursion', 'computer-science/exercises/exercise-10-recursion/README.html']] },
  { id: 'informatik', name: 'Informatik', original: 'exam-01-wise-2026-27', training: 'exam-03-transfertraining', minutes: 45, source: 'Moodle-Übung, eigene Musterantworten', topics: 'Schaltungen, Assembler, Bäume und Codes', links: [
    ['Schaltungen', 'informatik/exercises/exercise-04-switching-circuits/README.html'], ['Assembler', 'informatik/exercises/exercise-05-machine-language-and-assembler/README.html'], ['Suchen', 'informatik/exercises/exercise-08-searching/README.html'], ['Codes', 'informatik/exercises/exercise-10-fault-tolerant-codes-and-compression/README.html']] },
  { id: 'mathematical-foundations', name: 'Mathe', original: 'exam-01-wise-2026', training: 'exam-02-transfertraining', minutes: 90, source: 'Moodle-Übung mit offiziellen Lösungen', topics: 'Logik, Mengen, Relationen und Hasse-Diagramme', links: [
    ['Logik', 'mathematical-foundations/exercises/exercise-04-logic-ii/README.html'], ['Relationen', 'mathematical-foundations/exercises/exercise-09-sets-and-relations-iii/README.html'], ['Zahlentheorie', 'mathematical-foundations/exercises/exercise-11-elementary-number-theory-i/README.html']] },
  { id: 'staatsrecht', name: 'Staatsrecht', original: 'exam-01-wise-2026', training: 'exam-02-training', minutes: 90, source: 'Moodle-Übung, eigene Musterantworten', topics: 'Organe, Gesetzgebung und Grundrechte', links: [
    ['Klausurleitfaden und Gesetzbuch', 'staatsrecht/klausur-guide.html'], ['Grundrechte', 'staatsrecht/quizzes/quiz-12-grundrechte-anwenden/README.html']] },
  { id: 'verwaltungshandeln', name: 'Verwaltung', original: 'exam-01-altklausur-2025', training: 'exam-02-training', minutes: 90, source: 'Notion-Transkript 2025, unvollständig; eigene Bewertung', topics: 'Output und Outcome, Verwaltungsakt, Effizienz', links: [
    ['Lernübersicht', 'verwaltungshandeln/klausuren/exams/exam-02-training/Study.html']] }
]
export const paper = (s, kind) => '../' + s.id + '/klausuren/exams/' + s[kind] + '/README.html'
export const resource = path => '../' + path
export function dateString(d) {
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-')
}
export function plus(date, n) {
  const d = new Date(date + 'T12:00:00')
  d.setDate(d.getDate()+n)
  return dateString(d)
}
export function daysUntil(date, today) {
  return Math.round((new Date(date+'T12:00:00')-new Date(today+'T12:00:00'))/86400000)
}
export function recordsFor(history, subject) {
  return Object.entries(history || {}).filter(([key]) => key.startsWith('exam-becky-'+subject.id+'-'))
    .flatMap(([key, value]) => Array.isArray(value) ? value.map(r => ({ ...r, folder: key.slice(('exam-becky-'+subject.id+'-').length) })) : [])
    .filter(r => r && typeof r.completedAt === 'string')
    .sort((a,b) => b.completedAt.localeCompare(a.completedAt))
}
export function statusFor(history, subject) {
  const records = recordsFor(history, subject)
  const pending = records.find(r => Array.isArray(r.pendingIds) && r.pendingIds.length)
  const graded = records.find(r => !r.pendingIds?.length && Number.isFinite(r.points) && r.maxPoints > 0)
  return { records, pending, graded, ratio: graded ? graded.points/graded.maxPoints : null }
}
export function nextPaper(s, status) {
  const used = kind => status.records.some(r => r.examId && r.examId === s[kind])
  // Anchors contain folder names even when the JSON exam id differs.
  const seen = kind => used(kind) || status.records.some(r => r.folder === s[kind])
  return !seen('original') ? 'original' : !seen('training') ? 'training' : null
}
export function statuses(history) {
  return subjects.map(s => {
    const status = statusFor(history, s)
    return { s, ...status, next: nextPaper(s, status) }
  })
}
export function dailyPlan(today) {
  const tasks = {
    '2026-12-22': ['diagnose'], '2026-12-23': ['computer-science','practice',1], '2026-12-24': ['mathematical-foundations','practice',0],
    '2026-12-25': ['rest'], '2026-12-26': ['rest'],
    '2026-12-27': ['informatik','practice',0], '2026-12-28': ['informatik','practice',1],
    '2026-12-29': ['staatsrecht','practice',0], '2026-12-30': ['staatsrecht','practice',1],
    '2026-12-31': ['rest'], '2027-01-01': ['rest'],
    '2027-01-02': ['computer-science','practice',0], '2027-01-03': ['mathematical-foundations','practice',1],
    '2027-01-04': ['verwaltungshandeln','practice',0], '2027-01-05': ['computer-science','practice',2],
    '2027-01-06': ['computer-science','original'], '2027-01-07': ['mathematical-foundations','original'],
    '2027-01-08': ['informatik','original'], '2027-01-09': ['staatsrecht','original'],
    '2027-01-10': ['verwaltungshandeln','original'], '2027-01-11': ['presentation'],
    '2027-01-12': ['computer-science','training'], '2027-01-13': ['mathematical-foundations','training'],
    '2027-01-14': ['informatik','training'], '2027-01-15': ['verwaltungshandeln','training'],
    '2027-01-16': ['presentation'], '2027-01-17': ['staatsrecht','training'],
    '2027-01-18': ['staatsrecht','practice',0], '2027-01-19': ['staatsrecht','practice',1],
    '2027-01-20': ['staatsrecht','light'], '2027-01-21': ['staatsrecht','exam']
  }
  return tasks[today] || ['later']
}
export function chooseAction(today, dates, reviews, history, ratings) {
  const all = statuses(history)
  const pending = all.filter(x => x.pending).sort((a,b) => {
    const distance = x => dates[x.s.id] ? Math.max(0,daysUntil(dates[x.s.id],today)) : Infinity
    return distance(a)-distance(b)
  })[0]
  if (pending) return { type: 'pending', s: pending.s, record: pending.pending }
  const due = reviews.filter(r => [1,3,7].some(n => plus(r.date,n) <= today && !r.done?.[n]))
    .sort((a,b) => a.date.localeCompare(b.date))[0]
  if (due) return { type: 'review', s: subjects.find(s => s.id === due.subject), review: due }
  const near = all.filter(x => dates[x.s.id] && daysUntil(dates[x.s.id],today) >= 0)
    .sort((a,b) => daysUntil(dates[a.s.id],today)-daysUntil(dates[b.s.id],today))[0]
  const phase = dailyPlan(today)
  if (phase[0] === 'diagnose' && Object.values(ratings).some(Boolean)) {
    const weak = all.find(x => ratings[x.s.id] === 'unsicher') || all.find(x => ratings[x.s.id] === 'teilweise')
    return weak ? { type: 'practice', s: weak.s, index: 0 } : { type: 'diagnose' }
  }
  const eligible = x => !dates[x.s.id] || daysUntil(dates[x.s.id],today) >= 0
  if (near && daysUntil(dates[near.s.id],today) <= 3) {
    return { type: daysUntil(dates[near.s.id],today) <= 1 ? 'light' : 'practice', s: near.s, index: 0 }
  }
  if (phase[0] === 'later') {
    const weak = all.filter(x => eligible(x) && x.ratio !== null && x.ratio < 1).sort((a,b) => a.ratio-b.ratio)[0]
    if (weak) return { type: 'practice', s: weak.s, index: 0 }
    const next = all.find(x => eligible(x) && x.next && ratings[x.s.id] !== 'sicher') || all.find(x => eligible(x) && x.next)
    return next ? { type: next.next, s: next.s } : { type: 'diagnose' }
  }
  const s = subjects.find(x => x.id === phase[0])
  if (!s) return { type: phase[0] }
  const status = all.find(x => x.s === s)
  if (!eligible(status)) {
    const next = all.find(x => eligible(x) && x.next)
    return next ? { type: next.next, s: next.s } : { type: 'diagnose' }
  }
  const type = phase[1]
  if (type === 'original' || type === 'training') {
    return status.next ? { type: status.next, s } : { type: 'practice', s, index: 0 }
  }
  return { type, s, index: phase[2] || 0 }
}
