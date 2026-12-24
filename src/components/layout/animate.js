// Waits for an animation to end. Browsers can pause animations
// in background tabs, so it never waits much longer than `ms`.
export const finish = (animation, ms) => Promise.race([
  animation.finished.catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, ms + 250)),
])
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
