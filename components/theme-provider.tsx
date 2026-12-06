'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

// Light or dark follows the device, as on the landing and the login (no
// switch on the page). next-themes sets .light or .dark on <html> before
// the first paint; the colours are tokens in app/globals.css. Its own
// storage key: nothing on the page writes it, so a "theme" saved by another
// app on the same origin (or the old toggle) cannot pin a mode.
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem storageKey="metigan-docs-theme" {...props}>
      <ThemeFade />
      {children}
    </NextThemesProvider>
  )
}

/** While the device switches light/dark, colours ease instead of jumping. */
function ThemeFade() {
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const root = document.documentElement
    let t: ReturnType<typeof setTimeout> | undefined
    const change = () => {
      root.classList.add('theming')
      clearTimeout(t)
      t = setTimeout(() => root.classList.remove('theming'), 800)
    }
    mq.addEventListener('change', change)
    return () => {
      mq.removeEventListener('change', change)
      clearTimeout(t)
    }
  }, [])
  return null
}
