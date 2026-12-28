import { useEffect, useState } from 'react'

const saved = () => {
  try { return localStorage.getItem('mode') } catch { return null }
}

const ThemeToggle = () => {
  const [light, setLight] = useState(() => saved() === 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    try { localStorage.setItem('mode', light ? 'light' : 'dark') } catch { /* storage blocked */ }
  }, [light])

  return (
    <button onClick={() => setLight(!light)} aria-label="Toggle light and dark mode"
      className="w-10 h-10 rounded-full border border-neutral-700 text-white">
      {light ? '☾' : '☀'}
    </button>
  )
}

export default ThemeToggle
