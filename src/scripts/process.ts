// Scroll progress for the process timeline.
// Sets --p (0 to 1) on the section and marks which stages have been reached.
// Without this script (or with reduced motion) the page shows the finished timeline.

const root = document.querySelector<HTMLElement>('[data-process]')
const track = root?.querySelector<HTMLElement>('[data-process-track]')
const stages = root
  ? Array.from(root.querySelectorAll<HTMLElement>('[data-process-stage]'))
  : []
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (root && track && stages.length > 0 && !calm) {
  // Marks that the script is running, which switches on the staged styles
  root.dataset.progress = 'on'

  let queued = false

  function update() {
    queued = false
    const vh = window.innerHeight
    const box = track!.getBoundingClientRect()

    // Progress starts when the timeline's top reaches 85% of the screen height
    // and ends when its bottom reaches 55%.
    const start = vh * 0.85
    const end = vh * 0.55
    const raw = (start - box.top) / (start - end + box.height)
    const p = Math.min(1, Math.max(0, raw))

    root!.style.setProperty('--p', p.toFixed(4))

    let active = 0
    stages.forEach((stage, i) => {
      const reached = p >= i * 0.25 - 0.0001
      stage.classList.toggle('is-passed', reached)
      if (reached) active = i
    })
    stages.forEach((stage, i) => stage.classList.toggle('is-active', i === active))
  }

  function onScroll() {
    if (!queued) {
      queued = true
      requestAnimationFrame(update)
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
}