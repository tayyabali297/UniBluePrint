// The UBP card in the Lifestyle wallet. It is not a partner. It sits at the top of the wallet
// and opens the in-app Pricing screen, which on iPhone and Android shows plan status only
// (no prices, no buying). It is shown while Pro is free, and goes away after 31 January 2027.

import { Platform } from 'react-native'

// The tagline. On the website it can say what Pro costs. On iPhone and Android no price may show,
// so there it says Pro is free for now. Yearly Pro is 49.99 euro, which is under 1 euro a week.
export const UBP_TAGLINE = Platform.OS === 'web'
  ? 'Under 1 euro a week on the yearly plan, or 6.99 euro a month.'
  : 'Pro is free for everyone for now.'

export const PRO_FREE_UNTIL = '2027-01-31'

export const UBP_CARD_PARTNER = {
  id: 'ubp',
  brand: 'UniBlueprint Pro',
  initials: 'UBP',
  initBg: '#1E3A5F',
  category: 'Your plan',
  tagline: UBP_TAGLINE,
  status: 'live',
  verified: true,
  logo: require('../../assets/partners/ubp/logo.png'),
}

export function ubpCardVisible(now = new Date()) {
  const end = new Date(`${PRO_FREE_UNTIL}T23:59:59`)
  return now.getTime() <= end.getTime()
}
