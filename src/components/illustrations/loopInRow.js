/**
 * Loop timing shared by the three illustrations of a card row ("AI demands a new playbook", "Built by experts…").
 * All three run at the same `period` and start at different times (ROW_DELAYS), so they never sit on their near-empty default
 * frame together: while one restarts, its neighbours are drawn. Give every card of a row the same period.
 */
// start of each card in the row, in seconds: the second soon after the first, the third well after the second
export const ROW_DELAYS = [0, 0.6, 1.8]
const FADE = 0.4
export const REPEAT_DELAY = 0.3

/** second at which a card fades back to its default frame, so that one whole loop lasts `period` */
export const fadeAt = (period) => period - FADE - REPEAT_DELAY

/** the start delay, only where the cards sit side by side (lg+); stacked cards start as soon as they are reached */
export const rowDelay = (delay) => (window.matchMedia?.('(min-width: 1024px)').matches ? delay : 0)

/** plays a paused timeline only while `root` is on screen and the tab is visible; returns the cleanup */
export function playInView(tl, root) {
  let inView = false
  const sync = () => {
    if (inView && !document.hidden) tl.play()
    else tl.pause()
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting
      sync()
    },
    { threshold: 0.35 },
  )
  io.observe(root)
  document.addEventListener('visibilitychange', sync)
  return () => {
    io.disconnect()
    document.removeEventListener('visibilitychange', sync)
  }
}
