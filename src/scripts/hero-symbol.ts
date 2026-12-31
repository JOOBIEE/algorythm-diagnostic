// Subtle cursor tilt for the hero symbol. Desktop only, and not with reduced motion.

const symbol = document.querySelector<HTMLElement>('[data-hero-symbol]')
const zone = document.querySelector<HTMLElement>('[data-hero]')

const hasMouse = window.matchMedia('(pointer: fine)').matches
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (symbol && zone && hasMouse && !reducedMotion) {
  let frame = 0

  zone.addEventListener('pointermove', (event) => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const box = zone.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width) * 2 - 1
      const y = ((event.clientY - box.top) / box.height) * 2 - 1
      symbol.style.setProperty('--tilt-x', x.toFixed(3))
      symbol.style.setProperty('--tilt-y', y.toFixed(3))
    })
  })

  zone.addEventListener('pointerleave', () => {
    symbol.style.setProperty('--tilt-x', '0')
    symbol.style.setProperty('--tilt-y', '0')
  })
}