import { describe, expect, it } from 'vitest'
import { defaultSiteSettings, hydrateSiteSettings, mergeSiteSettings, storageKey } from '../src/config/siteConfig.js'

describe('site theme settings', () => {
  it('merges nested overrides without dropping defaults', () => {
    const merged = mergeSiteSettings(defaultSiteSettings, {
      theme: { accent: '#123456' },
      home: { title: '新的站点标题' },
    })

    expect(merged.theme.accent).toBe('#123456')
    expect(merged.theme.paper).toBe(defaultSiteSettings.theme.paper)
    expect(merged.home.title).toBe('新的站点标题')
    expect(merged.home.kicker).toBe(defaultSiteSettings.home.kicker)
  })

  it('hydrates from local storage payload when available', () => {
    const stored = JSON.stringify({
      theme: { accent: '#654321' },
      home: { title: '本地标题' },
    })

    const hydrated = hydrateSiteSettings(stored)

    expect(storageKey).toBeTruthy()
    expect(hydrated.theme.accent).toBe('#654321')
    expect(hydrated.home.title).toBe('本地标题')
    expect(hydrated.typography.display).toBe(defaultSiteSettings.typography.display)
  })

  it('falls back to defaults when local storage payload is invalid', () => {
    const hydrated = hydrateSiteSettings('{not-json')

    expect(hydrated).toEqual(defaultSiteSettings)
  })
})
