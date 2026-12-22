export const SESSION_KEY = 'monish-speedo-entrance-v1'
export const IGNITION_PHASES = { selfCheck: 0.15, peak: 0.95, reveal: 1.25, total: 1.65 }
export const START = -120
export const END = 120
export const CX = 150
export const CY = 123
export const R = 99
// Frame the actual dial tightly: its 208-unit energized diameter fills
// roughly 279 CSS pixels when the 224-unit viewBox is rendered at 300px.
export const GAUGE_VIEWBOX = { x: 38, y: 9, width: 224, height: 236 }
export const GAUGE_RENDER_WIDTH = 300
export const NEEDLE_PATH = `M ${CX - 2.4} ${CY + 9} L ${CX - .8} ${CY - 79} L ${CX} ${CY - 86} L ${CX + .8} ${CY - 79} L ${CX + 2.4} ${CY + 9} Z`
// Rotate in native SVG user coordinates, explicitly around the shared hub.
export const needleTransform = angle => `rotate(${angle} ${CX} ${CY})`
export const point = (angle, radius) => {
  const radians = angle * Math.PI / 180
  return [CX + radius * Math.sin(radians), CY - radius * Math.cos(radians)]
}
export const arc = (radius, start, end) => {
  const [x1, y1] = point(start, radius)
  const [x2, y2] = point(end, radius)
  return `M ${x1} ${y1} A ${radius} ${radius} 0 ${end-start > 180 ? 1 : 0} 1 ${x2} ${y2}`
}
export const TICKS = Array.from({ length: 41 }, (_, index) => {
  const angle = START + index * (END - START) / 40
  const major = index % 5 === 0
  const [x1, y1] = point(angle, major ? 86 : 91)
  const [x2, y2] = point(angle, 98)
  return { index, x1, y1, x2, y2, major, peak: index >= 34 }
})

export function shouldPlayIgnition() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return sessionStorage.getItem(SESSION_KEY) !== '1' } catch { return true }
}
export function markPlayed() {
  try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* session storage may be blocked */ }
}

