/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { buildCssVariables, defaultSiteSettings, hydrateSiteSettings, mergeSiteSettings, storageKey } from '../config/siteConfig.js'

const SiteThemeContext = createContext(null)

function readStoredSettings() {
  if (typeof window === 'undefined') return defaultSiteSettings
  return hydrateSiteSettings(window.localStorage.getItem(storageKey))
}

export function SiteThemeProvider({ children }) {
  const [settings, setSettings] = useState(readStoredSettings)

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(storageKey, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    const variables = buildCssVariables(settings)
    for (const [name, value] of Object.entries(variables)) {
      root.style.setProperty(name, value)
    }
  }, [settings])

  const value = useMemo(
    () => ({
      settings,
      patchSettings: (patch) => setSettings((current) => mergeSiteSettings(current, patch)),
      resetSettings: () => setSettings(defaultSiteSettings),
    }),
    [settings],
  )

  return <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>
}

export function useSiteTheme() {
  const context = useContext(SiteThemeContext)
  if (!context) {
    throw new Error('useSiteTheme must be used inside SiteThemeProvider')
  }
  return context
}
