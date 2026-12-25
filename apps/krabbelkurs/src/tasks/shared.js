// Small helpers for all task types.
const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const esc = (text) => String(text ?? '').replace(/[&<>"']/g, (sign) => MAP[sign])

export const same = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, at) => item === b[at])
export const isText = (value) => typeof value === 'string' && value.trim() !== ''
export const isTexts = (value, min = 1, max = Infinity) => Array.isArray(value) && value.length >= min && value.length <= max && value.every(isText)
export const isBits = (value) => Array.isArray(value) && value.length > 0 && value.every((bit) => bit === 0 || bit === 1)

export function shuffled(list, random = Math.random) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Mouse or finger position in the coordinates of an SVG picture.
export const pointIn = (svg, event) => new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())

// Enter and Space for things that are not real buttons (SVG parts).
export const onPress = (run) => (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.tagName !== 'BUTTON' && event.target.tagName !== 'INPUT') {
    event.preventDefault()
    run(event)
  }
}
