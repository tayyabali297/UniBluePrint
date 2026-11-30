// THE launch switch. On launch day, change the values in LAUNCH below and nothing else.
//
// stage
//   'waitlist'  The apps are not in the stores yet. Buttons say "Join the waitlist". This is today.
//   'live'      The apps are in the stores. Buttons say "Download the app" and link to them.
//
// The site never shows a broken button. If the stage is 'live' but no store link is filled in,
// it quietly stays on the waitlist. A phone with no link yet (iPhone before Apple enrolment, say)
// keeps its "coming soon" badge while the other one links to its store.
//
// Early access is private. There is no early access page or wording on the site. Invited people get
// a private link by email, see docs/release/early-access.md.

export const LAUNCH = {
  stage: 'waitlist',
  android: {
    store: '', // Play Store page, https://play.google.com/store/apps/details?id=...
  },
  ios: {
    store: '', // App Store page, https://apps.apple.com/ie/app/...
  },
}

const has = (v) => typeof v === 'string' && /^https:\/\//.test(v.trim())

export function launchState(cfg = LAUNCH) {
  const a = cfg.android || {}
  const i = cfg.ios || {}
  const live = cfg.stage === 'live' && (has(a.store) || has(i.store))
  const badge = (store) => (live && has(store) ? { href: store.trim(), external: true, mode: 'live' } : { href: null, external: false, mode: 'soon' })
  return { stage: live ? 'live' : 'waitlist', android: badge(a.store), ios: badge(i.store) }
}

// The main call to action, for the home page, banner and footer.
export function launchCta(cfg = LAUNCH) {
  return launchState(cfg).stage === 'live'
    ? { label: 'Download the app', href: '/download' }
    : { label: 'Join the waitlist', href: '/waitlist' }
}

export function bannerText(cfg = LAUNCH) {
  return launchState(cfg).stage === 'live'
    ? 'Free until 31 January. Download the app and try everything.'
    : 'Free until 31 January. Join now and try everything. Join the waitlist.'
}

// The small line under the store badges.
export function storeNote(cfg = LAUNCH) {
  return launchState(cfg).stage === 'live' ? 'Free to download' : 'Coming to iOS and Android'
}
