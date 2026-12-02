import { useEffect, useState } from 'react'

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

export function usePreferences() {
  const systemReduced = useMedia('(prefers-reduced-motion: reduce)')
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'dark')
  const [paused, setPaused] = useState(document.documentElement.dataset.paused === 'true')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.paused = String(paused)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101110' : '#f3f1e8')
    try {
      localStorage.setItem('yr-v2-theme', theme)
      localStorage.setItem('yr-v2-paused', String(paused))
    } catch { /* State still works when storage is unavailable. */ }
  }, [theme, paused])
  return { theme, setTheme, paused, setPaused, systemReduced, motionEnabled: !paused && !systemReduced }
}

export function trackPointer(event: React.PointerEvent<HTMLElement>, enabled: boolean) {
  if (!enabled || event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--mx', String((event.clientX - rect.left) / rect.width - 0.5))
  element.style.setProperty('--my', String((event.clientY - rect.top) / rect.height - 0.5))
}

export function resetPointer(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--mx')
  event.currentTarget.style.removeProperty('--my')
}
