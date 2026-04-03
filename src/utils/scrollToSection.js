/**
 * Smooth-scroll to a section by id, or to top when sectionId is 'top'.
 */
export function scrollToSection(sectionId, { offset = 100, onAfter } = {}) {
  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    onAfter?.()
    return
  }
  const element = document.getElementById(sectionId)
  if (element) {
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
  onAfter?.()
}
