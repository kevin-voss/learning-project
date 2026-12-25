// What Semi says. Jokes come between the questions, never next to one she is still working on.
import { between } from '../../core/dates.js'

const used = new Map()
// Goes through a whole list before anything repeats.
export function line(name, list = LINES[name]) {
  const old = used.get(name) ?? []
  const open = list.filter((text) => !old.includes(text))
  const from = open.length ? open : list
  const text = from[Math.floor(Math.random() * from.length)]
  used.set(name, open.length ? [...old, text] : [text])
  return text
}

export const LINES = {
  praise: ['Sitzt wie ein Semikolon.', 'Kompiliert beim ersten Mal.', 'Das war klausurreif.', 'Krabbelstark!', 'Semi nickt anerkennend.', 'Sauber. Weitermachen.', 'Genehmigt.', 'Das rahmen wir ein.', 'Erst gedacht, dann getippt. Vorbild!', 'Das kam wie aus der Folie.', 'Korrekt. Verdächtig korrekt.', 'Da klatschen sechs Beine.', 'Aktenzeichen: richtig.', 'Ein Krümel für die Kennerin.'],
  comfort: ['Knapp daneben.', 'Bug gefunden!', 'Passiert den besten Käfern.', 'Fast. Schau mal hier.', 'Besser hier als in der Klausur.', 'Genau dafür üben wir.', 'Der Fehler ist notiert, nicht du.', 'Falsch abgebogen, schöne Aussicht.', 'Das merkst du dir jetzt für immer.', 'Semi hätte das auch genommen.'],
  third: ['Drei daneben. Trink einen Schluck, dann weiter.', 'Schweres Pflaster heute. Lies die Erklärung in Ruhe.', 'Der Stoff wehrt sich. Du auch.'],
  second: ['Beim zweiten Mal sitzt es.', 'Ausgebessert!', 'Siehste.', 'Fehler im Papierkorb.'],
  tickle: ['Hey! Das kitzelt.', 'Ich bin kein Fehler. Ich bin ein Feature.', 'Mir fehlt nie ein Semikolon.', 'Sechs Beine, null Ausreden.', 'Ich habe Punkte. Du sammelst Krümel. Fair.', 'Vorsicht, frisch lackiert.', 'Bitte nur mit Termin antippen.', 'Ich zahle keine Miete, ich wohne im Dienst.', 'Noch einmal und ich schreibe einen Vermerk.', 'Das ist der Panzer, nicht der Startknopf.'],
  night: ['Es ist spät. Eine Runde noch, dann Licht aus.', 'Um diese Zeit arbeiten nur noch Käfer und Studierende.', 'Schlaf ist auch Lernen. Wirklich.'],
  morning: ['Schon wach? Ich habe erst drei Beine sortiert.', 'Morgen! Der Kaffee auf dem Tisch ist Java.', 'Früher Käfer fängt den Bug.'],
  day: ['Da bist du ja. Ich habe schon mal Akten gestapelt.', 'Der Schreibtisch war heute sehr still.', 'Ich habe nichts angefasst. Fast nichts.', 'Bereit? Ich bin seit Jahren bereit.', 'Heute lernen wir was. Ich habe Kekse gehört.'],
  lit: ['Die Lampe brennt. Alles Weitere ist Kür.', 'Schon erledigt und trotzdem hier. Respekt.', 'Du schon wieder! Schön.'],
  back: ['Du bist wieder da! Ich habe Staub gewischt. Ein bisschen.', 'Pause vorbei? Wir fangen klein an.'],
  cookie: ['Im Zettel steht: „Wer fragt, kennt die Rechtsgrundlage.“', 'Im Zettel steht: „Ein Semikolon rettet dir den Tag;“', 'Im Zettel steht: „Lies die Aufgabe. Dann lies sie noch mal.“', 'Im Zettel steht: „Null ist auch eine Zahl. Meistens.“', 'Im Zettel steht: „Anlage C liegt unter Anlage B.“', 'Im Zettel steht: „Du bist klüger als gestern. Aktenkundig.“', 'Im Zettel steht: „Bitte diesen Zettel nicht mitessen.“', 'Im Zettel steht: „Wer bis 1 zählt, kann schon binär.“', 'Im Zettel steht nichts. Er wurde fristgerecht vergessen.', 'Im Zettel steht: „Pausen stehen dir zu. § 1 Keksgesetz.“'],
  rest: ['Das war Runde %n heute. Semi beantragt eine Pause.', 'Runde %n! Der Kopf braucht jetzt Luft, kein Papier.', 'Runde %n. Ab hier lernt man im Schlaf weiter. Probier es aus.'],
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
// One sentence when the desk opens: the most useful thing first, otherwise a joke.
export function greeting({ lamp, due, subjects, week, today, hour }) {
  const soon = subjects.filter((subject) => subject.exam).map((subject) => ({ name: subject.name, days: between(today, subject.exam.date) })).filter((exam) => exam.days >= 0 && exam.days <= 3).sort((a, b) => a.days - b.days)[0]
  if (soon) return soon.days === 0 ? `Heute ist ${soon.name}. Du kannst das. Ich drücke sechs Daumen.` : `${soon.name} ist ${soon.days === 1 ? 'morgen' : `in ${soon.days} Tagen`}. Kurz auffrischen, dann ausruhen.`
  if (lamp.count === 0 && lamp.total > 0) return line('back')
  if (hour >= 23 || hour < 5) return line('night')
  if (!lamp.lit && [6, 13, 29, 49, 99].includes(lamp.count)) return `Noch eine Runde, dann sind es ${lamp.count + 1} Tage Licht!`
  if (!lamp.lit && due > 0 && Math.random() < 0.5) return `${plural(Math.min(due, 10), 'Bug klopft', 'Bugs klopfen')} von innen ans Glas.`
  if (week && Math.random() < 0.5) return week
  if (lamp.lit) return line('lit')
  return line(hour < 9 ? 'morning' : 'day')
}
