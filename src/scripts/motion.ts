// Shared scroll trigger for Reveal, DrawLine, SVG path drawing and animated scenes.
// Adds the class "is-visible" once an element enters the viewport.

const targets = document.querySelectorAll<HTMLElement | SVGElement>(
  '[data-reveal], [data-draw], [data-line], [data-scene]',
)

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )
  targets.forEach((el) => observer.observe(el))
} else {
  targets.forEach((el) => el.classList.add('is-visible'))
}

// Tells the failsafe in the page head that this script ran
document.documentElement.setAttribute('data-motion', 'ready')