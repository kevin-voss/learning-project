// Every sentence a reminder can say. The server picks by kind and tone; the app shows the same text as a preview.
export const TONES = { nett: 'Nett', frech: 'Frech', amt: 'Behördendeutsch' }
export const KINDS = ['goal', 'away', 'lamp', 'back', 'test']

const questions = (n) => (n === 1 ? 'eine Frage' : `${n} Fragen`)
const TEXTS = {
  nett: {
    goal: (n) => [`Zeit für ${questions(n)}?`, 'Dauert ein paar Minuten. Danach hast du wieder Ruhe.'],
    away: (n) => ['Semi hat dich länger nicht gesehen', `Magst du kurz reinschauen? ${n === 1 ? 'Eine Frage reicht' : `${n} Fragen reichen`} schon.`],
    lamp: () => ['Deine Lampe ist noch aus', 'Eine Runde reicht, dann brennt sie wieder.'],
    back: () => ['Dein Schreibtisch wartet', 'Alles liegt noch da, wo du es gelassen hast. Eine kleine Runde zum Wiedereinstieg?'],
    test: () => ['Die Erinnerung funktioniert', 'So meldet sich Semi ab jetzt bei dir.'],
  },
  frech: {
    goal: (n) => [n === 1 ? 'Eine Frage. Jetzt.' : `${n} Fragen. Jetzt.`, 'Ich zähle bis Semikolon.'],
    away: (n) => ['Hallo? Ist da noch wer?', `Die Bugs im Glas reden schon über dich. ${n === 1 ? 'Eine Frage' : `${n} Fragen`}, dann sind sie still.`],
    lamp: () => ['Ich sitze hier im Dunkeln', 'Mit den Bugs. Mach eine Runde und damit das Licht an.'],
    back: () => ['Auf deinem Schreibtisch liegt Staub', 'Ich habe ein Herz reingemalt. Kommst du mal gucken?'],
    test: () => ['Test, Test, eins, zwei', 'Ich kann dich jetzt überall erreichen. Selbst schuld.'],
  },
  amt: {
    goal: (n) => [`Betreff: ${n === 1 ? 'Offene Frage' : `${n} offene Fragen`}`, 'Um fristgerechte Beantwortung wird gebeten. Dieses Schreiben ist ohne Unterschrift gültig.'],
    away: (n) => ['Anhörung wegen Abwesenheit', `Ihnen wird Gelegenheit gegeben, sich durch ${n === 1 ? 'eine Antwort' : `${n} Antworten`} zu äußern.`],
    lamp: () => ['Lampe nicht in Betrieb', 'Die Inbetriebnahme wurde heute bislang nicht nachgewiesen. Eine Runde genügt der Form.'],
    back: () => ['Letzte Mahnung, dann ist Ruhe', 'Danach stellt das Amt für Licht und Lernen die Zustellung vorerst ein.'],
    test: () => ['Zustellung erfolgreich', 'Dieser Bescheid diente der Prüfung der Leitung.'],
  },
}

export function message(kind, tone, left = 5) {
  const [title, body] = (TEXTS[tone] ?? TEXTS.nett)[kind](left)
  return { title, body }
}
