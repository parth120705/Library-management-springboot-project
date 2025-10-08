import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const themes = ['dim', 'business', 'dracula', 'light']

export const useThemeStore = create(persist((set, get) => ({
  theme: 'dim',
  setTheme: (t) => {
    set({ theme: t })
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', t)
    }
  },
  nextTheme: () => {
    const current = get().theme
    const idx = themes.indexOf(current)
    const next = themes[(idx + 1) % themes.length]
    get().setTheme(next)
  },
  themes,
}), { name: 'theme-store' }))

// Initialize from persisted store on import in the browser
if (typeof document !== 'undefined') {
  const { theme } = useThemeStore.getState()
  document.documentElement.setAttribute('data-theme', theme)
}
