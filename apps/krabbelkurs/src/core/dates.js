// Calendar days as 'YYYY-MM-DD' in the device's own time zone.
export function day(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
}
// Noon avoids the hour that daylight saving adds or removes.
const noon = (key) => new Date(`${key}T12:00:00`)
export function plus(key, days) {
  const date = noon(key)
  date.setDate(date.getDate() + days)
  return day(date)
}
export function between(from, to) {
  return Math.round((noon(to) - noon(from)) / 86400000)
}
export function longDate(key) {
  return noon(key).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
}
