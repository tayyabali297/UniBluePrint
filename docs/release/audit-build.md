# Build, config, assets and release readiness audit

Checked on 28 November 2026 on branch `claude/website-build-ouh47r` (Expo SDK 58, React Native 0.88). Nothing was pushed, built on EAS, submitted, or written to a database. Prebuild and export ran in temp folders and left nothing in the repo.

GO means checked and fine. FIXED means changed and committed. OPEN means it needs a person.

## 1. Checks

| # | Check | Result | Notes |
| --- | --- | --- | --- |
| 1 | `npx expo-doctor` | FIXED | Was failing on 7 package versions. Now 20 of 20 checks pass |
| 2 | `npx expo install --check` | FIXED | Aligned `expo` 58.1.0, `@sentry/react-native` 8.28.1, `expo-location`, `expo-notifications`, `expo-sharing`, `expo-splash-screen`, `expo-updates` to the SDK patch versions. Now "Dependencies are up to date". No major upgrades |
| 3 | `@xmldom/xmldom` override | GO | Still 0.8.15 |
| 4 | Unused dependencies | FIXED | `expo-blur` was never imported. Removed. `react-dom` and `react-native-web` are for the web build. `expo-updates` and `expo-system-ui` are config only, kept on purpose |
| 5 | Packages that fail in Expo Go | GO | Sentry is only `require`d outside Expo Go inside a try. Maps, sensors, sharing and view shot are required lazily inside try blocks |
| 6 | `npm audit --omit=dev` | OPEN | 6 moderate. All are `glob` and `minimatch` (denial of service on pattern matching) reached through the Sentry build plugin and `@expo/fingerprint`. They run on the build machine only and are not in the app bundle. The only offered fix downgrades Sentry and Expo, so it was not applied. Nothing high or critical |
| 7 | Bundle id and package | GO | `com.uniblueprint.app` on both. Version 1.0.0. Prebuild confirmed |
| 8 | Runtime version and updates | GO | Policy `appVersion`, so runtime is 1.0.0. Updates URL points at the project id. Channels: development, preview, production. Check on launch, no launch wait. See open item B |
| 9 | Scheme and deep links | GO | Scheme `uniblueprint` plus the bundle id on iOS. Android intent filter for `uniblueprint`. No universal links or app links |
| 10 | iOS Info.plist (real prebuild) | GO | Photos, camera, calendar (both keys) and location when in use only, all in plain words. No microphone, no Always location, no motion. Portrait only, iPhone only, `ITSAppUsesNonExemptEncryption` false |
| 11 | iOS privacy manifest | GO | 12 collected types, tracking false, 4 required reason API groups |
| 12 | Android manifest (real prebuild) | GO | Location, camera, read calendar, notifications, internet, vibrate, photo read up to Android 12. Microphone, write storage, write calendar, overlay and advertising ID are removed. Portrait only |
| 13 | Android notification icon | FIXED | None was set, so Android would show a grey square. Added `assets/notification-icon.png` (96 x 96, white UBP mark on clear) and set it in the notifications plugin |
| 14 | Web favicon | FIXED | None was set. Added `assets/favicon.png` and `web.favicon` |
| 15 | App icon | GO | 1024 x 1024 PNG, RGB, no alpha, square corners, full bleed navy. The smoke test now checks this |
| 16 | Adaptive icon | GO | Foreground 1024 x 1024 with a clear background, mark is 352 x 174, well inside the 66 percent safe zone. Background colour `#F5F0E8` |
| 17 | Splash | GO | 722 x 449 cream on navy `#1E3A5F`, contain. On Android 12 and above the generated logo fits inside the round mask |
| 18 | Sentry plugin | GO | No organisation or project set, so only the "missing config" notice shows. With no `EXPO_PUBLIC_SENTRY_DSN` crash reporting does nothing |
| 19 | Sentry upload would fail a build | FIXED | A build with no Sentry token would stop at the source map upload. `SENTRY_DISABLE_AUTO_UPLOAD=true` is now also in all three `eas.json` profiles. Remove it from `eas.json` when you start using Sentry |
| 20 | Maps key and `google-services.json` | GO | Both come from the environment. With no Maps key the config block is left out. With no `GOOGLE_SERVICES_JSON` the file is left out and a warning prints for Android production builds. Push registration is wrapped in try and returns false on any failure |
| 21 | Required production variables | GO | The production build stops with a clear message without `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. `GOOGLE_MAPS_ANDROID_API_KEY` is required for Android only. Tested with `EAS_BUILD_PLATFORM` ios and android |
| 22 | Secrets in `.gitignore` | FIXED | `google-services.json`, keystores, `.p8`, `.p12`, `.pem` and service account files were not ignored. They are now |
| 23 | Assets over 400 KB | FIXED | Three partner logos (556, 452, 433 KB) resized to 512 px: now 357, 241, 228 KB. One coach photo stays at 456 KB (already JPEG quality 82, shrinking it would show). The card art in `assets/cardart` was left alone |
| 24 | Fonts in the bundle | FIXED | Crimson Pro and Outfit were imported from the package root, which bundled every weight. Now only the 5 used faces load. About 1.7 MB less. Export folders went from 22 MB to 20 MB |
| 25 | File name case on every import and require | GO | `npm run smoke` checks all 2005 relative imports against the real file names, one path segment at a time |
| 26 | Missing files referenced by require | GO | None. Same smoke check |
| 27 | Unreachable screens | GO | Every file in `src/screens` is imported somewhere |
| 28 | Card art map matches the files | GO | 27 entries, 27 files, none missing |
| 29 | Dev only code in production | GO | `CardGallery` loads only when `__DEV__` and web, through `require` in `App.jsx`. The minified production web bundle has no match for `CardGallery` or `/__cards`. `src/dev/wrappedFixture.json` is required only behind `__DEV__` in `WeeklyBlueprintScreen.jsx`, and its text ("Month by month") is absent from the production bundle |
| 30 | `console.log` on hot paths | GO | No `console.log` anywhere in `app/src` or `App.jsx` |
| 31 | Hard coded keys and secrets | GO | Scanned for JWTs, Stripe, Google, AWS, GitHub, Slack, Sentry and private key patterns. Only hits: two migrations hold the Supabase anon (public) key, and function comments show `sk_live_xxx` placeholders. No service role key, no passwords, no secret files tracked. No rotation needed |
| 32 | Private data in the repo | OPEN | Partner and coach business contact emails (about 15 addresses, some Gmail) are in `app/src/data` and in migrations. They are there so members can contact them. Confirm each person agreed to be shown. See `brand-permissions.md` |
| 33 | Missing Supabase keys at runtime | FIXED | Falls back to a placeholder address, so requests fail with a network error and screens show their normal "could not load" states. No crash on launch. Now also prints a warning in development and exports `SUPABASE_CONFIGURED` |
| 34 | Crash reporting with no DSN | GO | `initSentry` and the `Sentry` wrapper do nothing. Everything is in try blocks |
| 35 | Remote flags when `app_flags` fails | GO | Read with a 5 second timeout inside try. On failure or a wrong value type the defaults apply: `coming_soon_tiles` false, `partner_follow_enabled` false, `foundation_ordering_enabled` false, `priority_enabled` false, `awards_results_visible` false, awards window null (closed), Pro free until 2027-01-31. Retry after one minute. `foundation_visible` defaults to true, see open item C |
| 36 | `eas.json` profiles | GO (by reading) | `appVersionSource` remote, production has `autoIncrement`, environment production, channel production, Android `app-bundle`. `eas-cli config` was not run because it needs a login |
| 37 | Smoke test | FIXED | Added `npm run smoke` (`app/scripts/smoke.mjs`). No dependencies, runs in under 1 second, passes. It also found one em dash in a regex in `src/lib/plainCopy.js`, now written as escapes with the same behaviour |
| 38 | Other tests | GO | The app had no other tests |

## 2. Bundle sizes (`npx expo export`, production, minified)

| Platform | Main bundle | Whole export folder | Warnings or errors |
| --- | --- | --- | --- |
| iOS | 12 MB Hermes bytecode | 20 MB | None |
| Android | 12 MB Hermes bytecode | 20 MB | None |
| Web | 8.2 MB JavaScript plus a 45 KB entry | 17 MB | None |

The only message is the Sentry notice about a missing organisation and project, which is harmless while uploads are off. A per module breakdown was not run (it needs an extra tool and the founder asked to skip heavy work). Before the font fix the same exports were 22 MB.

Real prebuild for iOS and Android passed on SDK 58.1.0 with the `0.8.15` xmldom override.

## 3. Founder only steps, in order

1. Pay Apple and Google. Follow `friday-evening-runbook.md`. Start the Google organisation check first, it is slow.
2. Set the EAS production variables: `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`. For Android also `GOOGLE_MAPS_ANDROID_API_KEY` and `GOOGLE_SERVICES_JSON` (file).
3. `cd app`, `npm install --legacy-peer-deps`, `npx expo-doctor`, `npm run smoke`.
4. Build iOS, test on TestFlight.
5. Follow `android-first-release.md`: Maps key restricted to the package and both signing fingerprints, Firebase, FCM V1 key in Expo, build, first manual upload to Internal testing.
6. Decide the Foundation flag before review (open item C).
7. Confirm partner and coach contact emails are used with permission (item 32).
8. Optional: set up Sentry (project, DSN as `EXPO_PUBLIC_SENTRY_DSN`, a token, and remove the upload switch from `eas.json`).

## 4. Open items

| Item | What and why | Suggested action |
| --- | --- | --- |
| A | `npm audit` shows 6 moderate issues in build tools only | Accept for launch. Revisit when Sentry or Expo release a clean version |
| B | `runtimeVersion` policy is `appVersion`. Two builds with the same version but different native code would both receive the same over the air update | Raise `version` in `app.config.js` whenever a native package is added or changed. Consider the `fingerprint` policy after launch |
| C | `foundation_visible` defaults to true. If the flag fetch fails on a phone, Foundation shows even if you switched it off | Same recommendation as `store-readiness.md` item 35. Low risk, 5 second timeout then retry |
| D | `store-readiness.md` item I1 (the xmldom override) is already fixed | Ignore that item |
| E | One 456 KB coach photo (`assets/coaches/nathan-yanzo/gallery-4.jpg`) | Leave, or replace with a smaller upload from the coach |
| F | The Android splash logo is small because Android 12 and above draw it inside a round mask | Looks acceptable. Check on a real Android phone |

## 5. Could not be verified without a device or EAS

* A real EAS build on either platform, signing, and upload to TestFlight or Play.
* `eas-cli config` (needs a login).
* Whether Maps tiles load with the restricted key, and whether push arrives on Android.
* How the splash and adaptive icon look on real devices and launchers.
* Over the air updates arriving on a production build.
* Per module bundle weight.
* Whether the Expo account, Firebase, Google Cloud and Sentry accounts exist.
