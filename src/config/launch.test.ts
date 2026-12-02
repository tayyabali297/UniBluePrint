import { describe, it, expect } from 'vitest'
import { launchState, launchCta, bannerText, storeNote } from './launch'

const base = { stage: 'waitlist', android: { store: '' }, ios: { store: '' } }
const AS = 'https://play.google.com/store/apps/details?id=ie.uniblueprint.app'
const IS = 'https://apps.apple.com/ie/app/uniblueprint/id1'

describe('launch switch', () => {
  it('today: waitlist, no links, coming soon', () => {
    const s = launchState(base)
    expect(s.stage).toBe('waitlist')
    expect(s.android.href).toBeNull()
    expect(s.ios.href).toBeNull()
    expect(launchCta(base)).toEqual({ label: 'Join the waitlist', href: '/waitlist' })
    expect(bannerText(base)).toContain('Join the waitlist')
    expect(storeNote(base)).toBe('Coming to iOS and Android')
  })

  it('never shows a broken button: live with no store links stays on the waitlist', () => {
    expect(launchState({ ...base, stage: 'live' }).stage).toBe('waitlist')
  })

  it('ignores links that are not https', () => {
    expect(launchState({ stage: 'live', android: { store: 'play.google.com/x' }, ios: { store: '' } }).stage).toBe('waitlist')
  })

  it('live: badges link straight to the stores', () => {
    const cfg = { stage: 'live', android: { store: AS }, ios: { store: IS } }
    const s = launchState(cfg)
    expect(s.stage).toBe('live')
    expect(s.android).toMatchObject({ mode: 'live', href: AS, external: true })
    expect(s.ios).toMatchObject({ mode: 'live', href: IS, external: true })
    expect(launchCta(cfg)).toEqual({ label: 'Download the app', href: '/download' })
    expect(storeNote(cfg)).toBe('Free to download')
  })

  it('live with only Android: iPhone keeps its coming soon badge', () => {
    const s = launchState({ stage: 'live', android: { store: AS }, ios: { store: '' } })
    expect(s.android.mode).toBe('live')
    expect(s.ios.mode).toBe('soon')
  })

  it('an unknown stage is treated as waitlist', () => {
    expect(launchState({ ...base, stage: 'early_access' }).stage).toBe('waitlist')
  })
})
