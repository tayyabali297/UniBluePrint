import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

// The placeholders below are only for local screenshots and tests with no .env.
// A production EAS build never gets here without real values: app.config.js
// stops that build if EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY
// is missing.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// False when the keys are missing. Every request then fails with a network error
// (the placeholder address does not exist) and the screens show their normal
// "could not load" states. The app never crashes on launch because of it.
export const SUPABASE_CONFIGURED = Boolean(
  process.env.EXPO_PUBLIC_SUPABASE_URL && process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
)
if (!SUPABASE_CONFIGURED && typeof __DEV__ !== 'undefined' && __DEV__) {
  // eslint-disable-next-line no-console
  console.warn('[UBP] EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY is not set. Using a placeholder, so nothing will load.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})

// A realtime channel with a name that is new every time. supabase.channel(name)
// hands back the SAME channel object while an older one with that name is still
// being removed, and adding listeners to an already subscribed channel throws.
// That crashed a screen when it was closed and reopened quickly. Use this
// instead of supabase.channel() in any screen or hook that can mount again.
let channelCounter = 0
export function uniqueChannel(name) {
  channelCounter += 1
  return supabase.channel(`${name}-${Date.now().toString(36)}-${channelCounter}`)
}
