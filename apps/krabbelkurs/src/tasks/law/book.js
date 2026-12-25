import { esc } from '../shared.js'

export const type = 'book'
export const title = 'Gesetzbuch'
export const hint = 'Erst den Abschnitt aufschlagen, dann die Vorschrift antippen.'

// The Basic Law has no official article headings, these are common short names.
// The headings of the VwVfG are official. Checked with gesetze-im-internet.de, December 2026.
const read = (text) => text.trim().split('\n').map((line) => {
  const [range, name, ...items] = line.trim().split(' | ')
  return { range, name, items: items.map((item) => [item.slice(0, item.indexOf(' ')), item.slice(item.indexOf(' ') + 1)]) }
})
export const BOOKS = {
  gg: { name: 'Grundgesetz', sign: 'Art.', chapters: read(`
1–19 | I. Die Grundrechte | 1 Menschenwürde | 2 Freie Entfaltung, Leben, Freiheit der Person | 3 Gleichheit vor dem Gesetz | 4 Glaubens- und Gewissensfreiheit | 5 Meinung, Presse, Kunst, Wissenschaft | 6 Ehe und Familie | 7 Schulwesen | 8 Versammlungsfreiheit | 9 Vereinigungs- und Koalitionsfreiheit | 10 Brief-, Post- und Fernmeldegeheimnis | 11 Freizügigkeit | 12 Berufsfreiheit | 12a Wehr- und Dienstpflicht | 13 Unverletzlichkeit der Wohnung | 14 Eigentum, Erbrecht, Enteignung | 15 Vergesellschaftung | 16 Staatsangehörigkeit, Auslieferung | 16a Asylrecht | 17 Petitionsrecht | 18 Verwirkung von Grundrechten | 19 Einschränkung von Grundrechten, Rechtsweg
20–37 | II. Der Bund und die Länder | 20 Staatsprinzipien, Widerstandsrecht | 20a Umwelt- und Tierschutz | 21 Politische Parteien | 22 Hauptstadt, Bundesflagge | 23 Europäische Union | 24 Zwischenstaatliche Einrichtungen | 25 Regeln des Völkerrechts | 28 Verfassung der Länder, kommunale Selbstverwaltung | 30 Zuständigkeit der Länder | 31 Vorrang des Bundesrechts | 32 Auswärtige Beziehungen | 33 Staatsbürgerliche Rechte, öffentlicher Dienst | 34 Haftung bei Amtspflichtverletzung | 35 Rechts- und Amtshilfe | 37 Bundeszwang
38–49 | III. Der Bundestag | 38 Wahl, freies Mandat | 39 Wahlperiode, Zusammentritt | 40 Präsident, Geschäftsordnung | 41 Wahlprüfung | 42 Öffentlichkeit, Mehrheit der Stimmen | 43 Anwesenheit der Regierung | 44 Untersuchungsausschüsse | 45 Ausschuss für die Europäische Union | 45b Wehrbeauftragter | 45c Petitionsausschuss | 46 Indemnität und Immunität | 47 Zeugnisverweigerungsrecht | 48 Ansprüche der Abgeordneten
50–53 | IV. Der Bundesrat | 50 Aufgaben | 51 Zusammensetzung, Stimmen der Länder | 52 Präsident, Beschlüsse | 53 Teilnahme der Bundesregierung
53a | IVa. Gemeinsamer Ausschuss | 53a Zusammensetzung, Verfahren
54–61 | V. Der Bundespräsident | 54 Wahl durch die Bundesversammlung | 55 Unvereinbare Ämter | 56 Amtseid | 57 Vertretung | 58 Gegenzeichnung | 59 Völkerrechtliche Vertretung | 60 Ernennungen, Begnadigung | 61 Anklage vor dem Bundesverfassungsgericht
62–69 | VI. Die Bundesregierung | 62 Zusammensetzung | 63 Wahl des Bundeskanzlers | 64 Ernennung der Bundesminister, Amtseid | 65 Richtlinien der Politik, Ressorts | 66 Unvereinbare Tätigkeiten | 67 Konstruktives Misstrauensvotum | 68 Vertrauensfrage | 69 Stellvertreter, Ende der Amtszeit
70–82 | VII. Die Gesetzgebung des Bundes | 70 Verteilung zwischen Bund und Ländern | 71 Ausschließliche Gesetzgebung: Begriff | 72 Konkurrierende Gesetzgebung: Begriff | 73 Ausschließliche Gesetzgebung: Gebiete | 74 Konkurrierende Gesetzgebung: Gebiete | 76 Gesetzesvorlagen | 77 Gesetzgebungsverfahren, Vermittlungsausschuss | 78 Zustandekommen der Gesetze | 79 Änderung des Grundgesetzes | 80 Rechtsverordnungen | 81 Gesetzgebungsnotstand | 82 Ausfertigung, Verkündung, Inkrafttreten
83–91 | VIII. Die Ausführung der Bundesgesetze und die Bundesverwaltung | 83 Ausführung durch die Länder | 84 Landeseigene Ausführung, Bundesaufsicht | 85 Ausführung im Auftrag des Bundes | 86 Bundeseigene Verwaltung | 87 Gebiete der bundeseigenen Verwaltung | 87a Streitkräfte | 88 Bundesbank
91a–91e | VIIIa. Gemeinschaftsaufgaben, Verwaltungszusammenarbeit | 91a Gemeinschaftsaufgaben | 91b Wissenschaft, Forschung, Bildung | 91c Informationstechnische Systeme | 91e Grundsicherung für Arbeitsuchende
92–104 | IX. Die Rechtsprechung | 92 Rechtsprechende Gewalt | 93 Bundesverfassungsgericht: Stellung und Besetzung | 94 Bundesverfassungsgericht: Zuständigkeiten | 95 Oberste Gerichtshöfe des Bundes | 96 Weitere Bundesgerichte | 97 Unabhängigkeit der Richter | 98 Rechtsstellung der Richter | 99 Streitigkeiten nach Landesrecht | 100 Konkrete Normenkontrolle | 101 Gesetzlicher Richter | 102 Abschaffung der Todesstrafe | 103 Rechtliches Gehör, keine Strafe ohne Gesetz | 104 Freiheitsentziehung
104a–115 | X. Das Finanzwesen | 104a Verteilung der Ausgaben | 105 Steuergesetzgebung | 106 Verteilung der Steuern | 107 Finanzausgleich | 108 Finanzverwaltung | 109 Haushaltswirtschaft, Schuldenbremse | 110 Haushaltsplan des Bundes | 114 Rechnungslegung, Bundesrechnungshof | 115 Kreditaufnahme des Bundes
115a–115l | Xa. Verteidigungsfall | 115a Feststellung des Verteidigungsfalls
116–146 | XI. Übergangs- und Schlussbestimmungen | 116 Deutsche Staatsangehörigkeit | 146 Geltungsdauer des Grundgesetzes`) },
  vwvfg: { name: 'Verwaltungsverfahrensgesetz', sign: '§', chapters: read(`
1–8e | I. Anwendungsbereich, örtliche Zuständigkeit, elektronische Kommunikation, Amtshilfe | 1 Anwendungsbereich | 2 Ausnahmen vom Anwendungsbereich | 3 Örtliche Zuständigkeit | 3a Elektronische Kommunikation | 4 Amtshilfepflicht
9–30 | II.1 Verfahrensgrundsätze | 9 Begriff des Verwaltungsverfahrens | 10 Nichtförmlichkeit des Verwaltungsverfahrens | 11 Beteiligungsfähigkeit | 12 Handlungsfähigkeit | 13 Beteiligte | 20 Ausgeschlossene Personen | 21 Besorgnis der Befangenheit | 22 Beginn des Verfahrens | 23 Amtssprache | 24 Untersuchungsgrundsatz | 25 Beratung, Auskunft, frühe Öffentlichkeitsbeteiligung | 26 Beweismittel | 28 Anhörung Beteiligter | 29 Akteneinsicht durch Beteiligte | 30 Geheimhaltung
31–32 | II.2 Fristen, Termine, Wiedereinsetzung | 31 Fristen und Termine | 32 Wiedereinsetzung in den vorigen Stand
35–42a | III.1 Zustandekommen des Verwaltungsaktes | 35 Begriff des Verwaltungsaktes | 35a Vollständig automatisierter Erlass eines Verwaltungsaktes | 36 Nebenbestimmungen zum Verwaltungsakt | 37 Bestimmtheit und Form des Verwaltungsaktes; Rechtsbehelfsbelehrung | 38 Zusicherung | 39 Begründung des Verwaltungsaktes | 40 Ermessen | 41 Bekanntgabe des Verwaltungsaktes | 42 Offenbare Unrichtigkeiten im Verwaltungsakt | 42a Genehmigungsfiktion
43–52 | III.2 Bestandskraft des Verwaltungsaktes | 43 Wirksamkeit des Verwaltungsaktes | 44 Nichtigkeit des Verwaltungsaktes | 45 Heilung von Verfahrens- und Formfehlern | 46 Folgen von Verfahrens- und Formfehlern | 47 Umdeutung eines fehlerhaften Verwaltungsaktes | 48 Rücknahme eines rechtswidrigen Verwaltungsaktes | 49 Widerruf eines rechtmäßigen Verwaltungsaktes | 49a Erstattung, Verzinsung | 50 Rücknahme und Widerruf im Rechtsbehelfsverfahren | 51 Wiederaufgreifen des Verfahrens
54–62 | IV. Öffentlich-rechtlicher Vertrag | 54 Zulässigkeit des öffentlich-rechtlichen Vertrags | 55 Vergleichsvertrag | 56 Austauschvertrag | 57 Schriftform | 59 Nichtigkeit des öffentlich-rechtlichen Vertrags`) },
}

const keys = (task) => BOOKS[task.book].chapters.flatMap((chapter) => chapter.items.map(([key]) => key))
const shape = (task, key) => (typeof task.answer === 'number' && /^\d+$/.test(key) ? Number(key) : key)

export function validate(task) {
  if (!Object.hasOwn(BOOKS, task.book ?? '')) return ['book must be gg or vwvfg']
  return keys(task).includes(String(task.answer)) ? [] : [`${task.answer} is not in the table of contents`]
}
export const solution = (task) => task.answer
export function mistake(task) {
  const all = keys(task)
  const at = all.indexOf(String(task.answer))
  return shape(task, all[at + 1] ?? all[at - 1])
}
export const grade = (task, answer) => String(answer) === String(task.answer)

export function mount(task, el, { ready, play }) {
  const { name, sign, chapters } = BOOKS[task.book]
  const home = (key) => chapters.findIndex((chapter) => chapter.items.some((item) => item[0] === key))
  const signs = sign === '§' ? '§§' : sign
  let open = -1
  let pick = ''
  el.innerHTML = `<div class="codex"><nav class="toc" aria-label="Inhaltsverzeichnis">${chapters.map((chapter, i) => `<button data-c="${i}"><small>${/[–]/.test(chapter.range) ? signs : sign} ${chapter.range}</small>${esc(chapter.name)}</button>`).join('')}</nav><div class="leafpage"></div></div>`
  const toc = [...el.querySelectorAll('.toc button')]
  const page = el.querySelector('.leafpage')
  const show = (mark = () => ['', '']) => {
    toc.forEach((button, i) => { button.classList.toggle('open', i === open); button.setAttribute('aria-expanded', i === open) })
    page.innerHTML = open < 0
      ? `<h3>${name}</h3><p>Hier ist das Inhaltsverzeichnis, wie in deinem Buch. Schlag einen Abschnitt auf.</p>`
      : `<h3>${esc(chapters[open].name)}</h3>${chapters[open].items.map(([key, text]) => `<button class="${mark(key)[0]}" data-a="${key}" aria-pressed="${key === pick}"><b>${sign} ${key}</b> ${esc(text)}${mark(key)[1]}</button>`).join('')}`
    page.scrollTop = 0
  }
  const choose = (key) => {
    pick = key
    page.querySelectorAll('button').forEach((button) => { button.classList.toggle('sel', button.dataset.a === key); button.setAttribute('aria-pressed', button.dataset.a === key) })
    ready(pick !== '')
  }
  const turn = (i) => {
    open = i
    show()
    page.style.animation = 'none'
    void page.offsetWidth
    page.style.animation = ''
    choose('')
  }
  // Scrolls inside the book only, never the whole screen.
  const into = (box, item) => { if (item) box.scrollTop = item.offsetTop - box.clientHeight / 2 + item.offsetHeight / 2 }
  el.onclick = (event) => {
    const button = event.target.closest('button')
    if (!button) return
    play('tap')
    if (button.dataset.c) turn(Number(button.dataset.c))
    else choose(button.dataset.a)
  }
  show()
  return {
    answer: () => (pick ? shape(task, pick) : null),
    fill(answer) { turn(home(String(answer))); choose(String(answer)); into(page, page.querySelector('.sel')) },
    reveal(ok) {
      const goal = String(task.answer)
      open = home(goal)
      show((key) => (key === goal ? ['right', ' ✓'] : key === pick ? ['wrong', ' ✗'] : ['', '']))
      if (!ok && home(pick) !== open) page.querySelector('h3').insertAdjacentHTML('afterend', `<p class="mine">✗ Du warst bei ${sign} ${pick}.</p>`)
      into(page, page.querySelector('.right'))
      into(toc[0].parentNode, toc[open])
    },
  }
}
