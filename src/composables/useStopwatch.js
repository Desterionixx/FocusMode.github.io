import { computed, onBeforeUnmount, ref } from 'vue'

export function useStopwatch() {
  const running = ref(false)
  const elapsed = ref(0)
  let startedAt = 0
  let timeout

  // Always derived from the start timestamp, so throttled tabs never drift.
  function tick() {
    clearTimeout(timeout)
    if (!running.value) return
    elapsed.value = Math.max(0, Date.now() - startedAt)
    // Wake up just after the next whole second.
    timeout = setTimeout(tick, 1000 - (elapsed.value % 1000) + 10)
  }

  function toggle() {
    if (running.value) {
      elapsed.value = Date.now() - startedAt // stays visible while fading out
      running.value = false
      clearTimeout(timeout)
    } else {
      startedAt = Date.now()
      running.value = true
      tick()
    }
  }

  const formatted = computed(() => {
    const s = Math.floor(elapsed.value / 1000)
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':')
  })

  document.addEventListener('visibilitychange', tick)
  onBeforeUnmount(() => {
    clearTimeout(timeout)
    document.removeEventListener('visibilitychange', tick)
  })

  return { running, formatted, toggle }
}
