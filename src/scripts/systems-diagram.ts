// Scroll-driven stages for the "complexity to clarity" diagram.
// Without this script (or with reduced motion) the page shows the finished diagram.

type NodeState = {
  el: SVGGElement
  sx: number
  sy: number
  tx: number
  ty: number
  x: number
  y: number
  phase: number
}

const root = document.querySelector<HTMLElement>('[data-systems]')
const track = document.querySelector<HTMLElement>('[data-systems-track]')
const svg = document.querySelector<SVGSVGElement>('[data-systems-svg]')
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (root && track && svg && !calm) {
  init(root, track, svg)
}

function init(root: HTMLElement, track: HTMLElement, svg: SVGSVGElement) {
  const nodes = new Map<string, NodeState>()
  svg.querySelectorAll<SVGGElement>('[data-node]').forEach((el, i) => {
    const sx = Number(el.dataset.sx)
    const sy = Number(el.dataset.sy)
    const tx = Number(el.dataset.tx)
    const ty = Number(el.dataset.ty)
    nodes.set(el.dataset.node as string, { el, sx, sy, tx, ty, x: sx, y: sy, phase: i * 1.7 })
  })

  const edges = Array.from(svg.querySelectorAll<SVGLineElement>('[data-edge]')).map((el) => {
    const [a, b] = (el.dataset.edge as string).split('-')
    return { el, a: nodes.get(a) as NodeState, b: nodes.get(b) as NodeState }
  })

  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-stage-item]'))

  // How organised the nodes are at each stage (0 = scattered, 1 = structured)
  const TARGET = [0, 0, 0.45, 1, 1]
  const DURATION = 1000

  let stage = 0
  let t = 0
  let from = 0
  let to = 0
  let startedAt = 0
  let running = false
  let visible = false

  const easeOut = (x: number) => 1 - Math.pow(1 - x, 3)

  function render(time: number) {
    const k = easeOut(t)
    const drift = (1 - k) * 7
    for (const n of nodes.values()) {
      n.x = n.sx + (n.tx - n.sx) * k + Math.sin(time / 900 + n.phase) * drift
      n.y = n.sy + (n.ty - n.sy) * k + Math.cos(time / 1100 + n.phase * 1.3) * drift
      n.el.setAttribute('transform', `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`)
    }
    for (const e of edges) {
      e.el.setAttribute('x1', e.a.x.toFixed(1))
      e.el.setAttribute('y1', e.a.y.toFixed(1))
      e.el.setAttribute('x2', e.b.x.toFixed(1))
      e.el.setAttribute('y2', e.b.y.toFixed(1))
    }
  }

  function frame(now: number) {
    if (!visible) {
      running = false
      return
    }
    if (t !== to) {
      const p = Math.min(1, (now - startedAt) / DURATION)
      t = p >= 1 ? to : from + (to - from) * p
    }
    render(now)
    if (t === to && to >= 1) {
      running = false // fully organised: nothing left to animate
      return
    }
    requestAnimationFrame(frame)
  }

  function ensureRunning() {
    if (!running && visible) {
      running = true
      requestAnimationFrame(frame)
    }
  }

  function setStage(next: number) {
    stage = next
    root.dataset.stage = String(stage)
    items.forEach((li) => li.classList.toggle('is-active', li.dataset.stageItem === String(stage)))
    from = t
    to = TARGET[stage]
    startedAt = performance.now()
    ensureRunning()
  }

  function stageFor(progress: number) {
    if (progress < 0.15) return 1
    if (progress < 0.45) return 2
    if (progress < 0.75) return 3
    return 4
  }

  let queued = false
  function update() {
    queued = false
    const box = track.getBoundingClientRect()
    const span = box.height - window.innerHeight
    const progress = span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 1
    const next = stageFor(progress)
    if (next !== stage) setStage(next)
  }

  function onScroll() {
    if (!queued) {
      queued = true
      requestAnimationFrame(update)
    }
  }

  // Start from the scattered state
  render(0)
  setStage(1)

  new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      if (visible) ensureRunning()
    },
    { threshold: 0 },
  ).observe(root)

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
}