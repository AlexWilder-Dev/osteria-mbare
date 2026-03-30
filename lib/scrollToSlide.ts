/**
 * Programmatically navigate to a slide.
 * Dispatches a custom event that HorizontalScroll listens for,
 * so navigation always goes through the same goToSlide path as wheel/keyboard.
 */
export function scrollToSlide(index: number) {
  window.dispatchEvent(new CustomEvent('goto-slide', { detail: { index } }))
}
