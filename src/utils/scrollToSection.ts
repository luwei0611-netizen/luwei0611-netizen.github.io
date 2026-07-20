/**
 * Smooth-scroll to a section by id and update the URL hash without reload.
 */
export function scrollToSection(
  target: string,
  options?: { reducedMotion?: boolean; focus?: boolean },
) {
  const id = target.replace(/^#/, '')
  const element = document.getElementById(id)
  if (!element) return

  const reducedMotion =
    options?.reducedMotion ??
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  element.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })

  const hash = `#${id}`
  if (window.location.hash !== hash) {
    window.history.replaceState(null, '', hash)
  }

  if (options?.focus !== false) {
    if (!element.hasAttribute('tabindex')) {
      element.setAttribute('tabindex', '-1')
    }
    window.requestAnimationFrame(() => {
      element.focus({ preventScroll: true })
    })
  }
}
