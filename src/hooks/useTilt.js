const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const set = (el, x, y) => { el.style.setProperty('--x', x + 'deg'); el.style.setProperty('--y', y + 'deg') }
export default {
  onPointerMove(e) {
    if (still()) return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    set(el, (0.5 - (e.clientY - r.top) / r.height) * 14, ((e.clientX - r.left) / r.width - 0.5) * 14)
  },
  onPointerLeave(e) { set(e.currentTarget, 0, 0) }
}
