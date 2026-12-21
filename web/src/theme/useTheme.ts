import { useCallback, useEffect, useState } from 'react'
import { resolveTheme, type Theme } from './theme'

const KEY = 'theme'

function readInitial(): Theme {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(KEY)
  } catch {
    // storage unavailable (private mode): fall back to the OS preference
  }
  return resolveTheme(stored, window.matchMedia('(prefers-color-scheme: dark)').matches)
}

export function useTheme(): { theme: Theme; toggle: () => void } {
  const [theme, setTheme] = useState<Theme>(readInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(KEY, next)
      } catch {
        // ignore: the choice just won't persist
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
