# App Store and Google Play policy audit

Written 28 November 2026 against branch `claude/website-build-ouh47r` (starting commit `e6e3289`). Launch 26 December 2026, submit 8 to 12 December. This audit covers policy and store readiness only. Nothing was pushed, no database was touched, no migration was applied.

What I did: read `CLAUDE.md` and every file in `docs/release/`, ran `expo prebuild` for iOS and Android in a temp folder (nothing left in the repo), read the generated Info.plist, privacy manifest and AndroidManifest, searched all of `app/src` for prices, steering, "coming soon", trading, helplines, tracking SDKs and report coverage, read the legal pages against the app, and ran the iOS bundle export.

How to read the tables: **GO** checked and fine. **FIX** I changed it and it is committed. **OPEN** needs the founder, Legal, the database or a console. Rules I cite are from my knowledge of the guidelines up to my cutoff. I could not open the live pages. Where a rule may have been reworded I say so, and Legal or the founder should confirm it.

Counts: Apple 29 rows (13 GO, 9 FIX, 7 OPEN). Google 27 rows (12 GO, 5 FIX, 10 OPEN). A row with a fix and a follow up step counts as OPEN.

---

## Commits (all local, none pushed)

| Commit | What |
| --- | --- |
| `bfe9572` | Block `ACTIVITY_RECOGNITION` on Android and the motion permission on iOS (`expo-sensors` was adding both) |
| `6684ce2` | Native no longer says "Manage your plan on uniblueprint.ie" anywhere. Report added to coach and partner profiles |
| `0c87ea7` | `delete-account` now also deletes the member's stored files (needs a redeploy) |
| `a071774` | Terms, Privacy and Delete account pages match the app. New `/child-safety` page |
| `aa351e3` | Paid CourseCompass assessments and the bundle are no longer linked from iOS and Android |
| `c508e15` | Help, FAQ and tour text no longer mention coach or deal pricing |
| `dd6f910` | Android uses the system photo picker and no longer asks for a photo permission |
| `486aa88` | "Launching 26 December" wording removed from About and Ad Board placements |
| `2325b3a` | Store pack updated (`store-listing.md`) |
| (this audit commit) | `audit-compliance.md`, `store-readiness.md` |

---

## Apple App Store

| # | Guideline | What I checked | Result | Commit or action |
| --- | --- | --- | --- | --- |
| A1 | 1.2 UGC: filter | Text check in composer, comments, chat, listings, profile. Database guard `user_text_guard` was live on 25 Nov | GO | |
| A2 | 1.2 UGC: report on every surface | Feed posts, clips, Takes, Live, comments, member profiles, Discover, message requests, chat, boards, listings, resources, Q and A, study rooms, busy spots, commute buddy. Coach profiles and partner profiles had no report line | FIX | `6684ce2` adds "Report this profile" to both. Partner cards already had "Report a problem" |
| A3 | 1.2 UGC: block | Block is in the shared report sheet, list under Profile, Settings, Blocked members | GO | |
| A4 | 1.2 UGC: timely action and contact | Contact is `desmond@uniblueprint.ie` (a named mailbox). No screen reads reports | OPEN | O6 below |
| A5 | 1.4 physical harm, health | Mental health helplines present (Samaritans 116 123, Pieta, emergency 999 or 112). Wellbeing says "Not medical advice. Speak to your doctor". No diagnosing language found. Investing tab has a risk warning and is 18 plus. No trading, forex, crypto, broker or copy trading content left in `app/src` | GO | |
| A6 | 2.1 completeness, demo account | Reviewer account exists, no password in the repo, seed migrations written but not applied. Production content was empty on 25 Nov | OPEN | O4 and O5 |
| A7 | 2.1 and 4.2 "coming soon" | Every coming soon tile, Kobo, shell partners and Live archive row sits behind `coming_soon_tiles` (default false). The "Contact details coming soon" line also checks the flag. Also reworded "Launching 26 December" in About | GO and FIX | `486aa88` |
| A8 | 2.3.1 hidden or dormant features | Six easter eggs (four live, tilt and shake off in code), Follow, Priority, Awards, Foundation visibility, coming soon tiles are all remote controlled. Now listed in the reviewer notes with what each does | FIX | `2325b3a` (store-listing sections 10 and 14) |
| A9 | 2.3 accurate metadata | Description and notes now cover the discount cards, coach cards and Verified ticks. No prices, plans or Pro in any store text | FIX | `2325b3a` |
| A10 | 3.1.1 no steering or in app purchase of digital goods | Searched all of `app/src`. Gates, Pricing, Profile, Weekly Blueprint, Compass, Foundation, Ad Board, Marketplace, Elevation. Found and removed "Manage your plan on uniblueprint.ie" (gate, Pricing x2 and footnote, Weekly Blueprint, Profile). Pricing screen on native shows plan names only, no price, no button | FIX | `6684ce2` |
| A11 | 3.1.1 links to buy elsewhere | CourseCompass screen listed six paid assessments and the Foundation Reference Desk linked "Pathway Bundle" and the assessments. Hidden on native. Free tools stay | FIX | `aa351e3` |
| A12 | 3.1.1 prices in data files | Euro amounts remain only for member and partner prices of real world goods and services (Marketplace, boards, partner ad text, budgeting, split the bill, SUSI). Partner cards use percentages. Welcome, tour, Help and FAQ no longer show coach pricing | GO and FIX | `c508e15` |
| A13 | 3.1.3(e) real world coaching | Book a session opens uniblueprint.ie only for clearly in person fitness coaches. No amount in the app. Explained in the notes | GO | |
| A14 | 3.1.3(a) and later Pro gating | Pro is free for everyone until 31 January 2027. After that, free members on native hit gates with no way forward and no explanation | OPEN | O13 |
| A15 | 4.2 minimum functionality | Rich native app, no web wrapper | GO | |
| A16 | 4.8 login services | Email and password only. No third party login code found | GO | |
| A17 | 4.5.4 push | Asked once after sign in with a pre prompt and "Not now". Reminder features ask only when the member turns one on. The `broadcast_foundation_open()` function would send an "order now" push, which must not be sent to native | OPEN | O14 |
| A18 | 5.1.1(i) data collection and privacy policy | Policy checked against the app. Fixed: Stripe is website only, follows, on phone only data, account data retention contradicted instant deletion, files on deletion | FIX | `a071774`. Legal to approve (O8) |
| A19 | 5.1.1(ii) permission strings | Generated Info.plist read: photo library, camera (Live only), calendar (both keys), location when in use. All plain and match the use. No microphone, motion, Bluetooth, tracking, contacts or Always location | GO | |
| A20 | 5.1.1(v) account deletion | In app: Profile, Privacy and Data, Delete. Web: `/delete-account`. Stripe plan is cancelled first. Storage files were NOT deleted with the account | FIX and OPEN | `0c87ea7`. Redeploy needed (O2 and O3) |
| A21 | 5.1.1(vi) age gate | 18 plus at sign up, date of birth checked in the app and the database | GO | |
| A22 | 5.1.2 data use and sharing, ATT | No ad SDK, no analytics SDK, no IDFA, no ATT prompt. Sentry only when a DSN is set. Expo push only. Privacy manifest: 12 data types, none for tracking, `NSPrivacyTracking` false, four required reason APIs | GO | |
| A23 | 5.1.2(i) third party AI (added November 2025, may have changed) | Native sends no personal data to an AI service. Foundation drafting is website only | GO | Legal to confirm the rule |
| A24 | 5.1.5 location | Foreground only, only on Find Near Me, read on the phone, not sent | GO | |
| A25 | 5.2 IP and partner marks | Written proof column in `brand-permissions.md` says "To add" for every partner. Wallet cards use partner logos and colours. Weekly Blueprint Ireland 2026 pages are sourced content | OPEN | O9 |
| A26 | 5.2 and 2.3.8 member code and QR | Code is `UBP` plus 8 numbers worked out on the phone. No 16 digit number, no "card number", "CVV", expiry, Visa or Mastercard text anywhere. No Apple Wallet or pass. The card carries a contactless wave mark for looks. Notes say it cannot pay | GO | Partners cannot verify the code (O11) |
| A27 | 2.5.2 and 3.3.2 over the air updates | `expo-updates` is on. Fixes by OTA are fine. Do not ship a new feature or any purchase change by OTA | OPEN | O15 |
| A28 | App Privacy label and age rating | Answers rewritten for follows, on device only data, and motion. Final rating 18 plus | FIX | `2325b3a`. Founder pastes (O16) |
| A29 | Export compliance, bundle id, version, build | `ITSAppUsesNonExemptEncryption` false. Bundle `com.uniblueprint.app`. Version 1.0.0. EAS remote build numbers with auto increment. The xmldom override in `app/package.json` is already 0.8.15 so the old build breaker is gone | GO | |

## Google Play

| # | Policy | What I checked | Result | Commit or action |
| --- | --- | --- | --- | --- |
| G1 | Permissions: declared set | Read the generated manifest. Now: coarse and fine location, camera, read calendar, post notifications, internet, vibrate, read storage up to Android 12, boot completed (from push). Removed: record audio, write storage, write calendar, alert window, ad ID, and now activity recognition | FIX | `bfe9572` |
| G2 | Permissions: foreground location only | No background location in code or manifest | GO | |
| G3 | Photo and video permissions policy | App now asks for no photo permission on Android. It uses the system picker. No READ_MEDIA permission | FIX | `dd6f910`. Test photo upload on an Android 13 plus phone |
| G4 | Target API level | React Native 0.88 sets target 36 and compile 37. Meets the August 2026 rule | GO | Check the pre launch report |
| G5 | User Data: Data safety form | Rewritten for follows and on device data (`store-listing.md` section 8). Must match the Privacy page | OPEN | O16 |
| G6 | User Data: privacy policy link and in app disclosure | Policy URL ready. Location and camera and calendar have explainer screens | GO | |
| G7 | Account deletion (in app and web) | Both exist. Files deleted too once the function is redeployed | FIX and OPEN | `0c87ea7`, O2 |
| G8 | Payments: Play Billing | Native sells nothing, shows no price, no buy button, no link to a purchase page. Pro is consumed only. Steering text removed | FIX | `6684ce2`, `aa351e3` |
| G9 | Payments: external real world services | In person coaching opens the website. Real world service, allowed | GO | |
| G10 | Financial features declaration | Budgeting tool, bill tracker (no money moves), grants guide. No loans, trading, crypto, payments or transfers. Kobo money transfer partner is hidden behind `coming_soon_tiles`. Declaration wording is in `store-listing.md` section 12 | OPEN | O16 (form wording may differ) |
| G11 | Health apps declaration and Health content | Helplines and wellbeing only, not medical, no health data. No `ACTIVITY_RECOGNITION` now | FIX and OPEN | `bfe9572`. Founder files the declaration |
| G12 | UGC policy | Filter, report, block, moderation contact all in app. Coach and partner profiles now reportable | FIX | `6684ce2` |
| G13 | Child safety standards (social apps) | No public standards page existed. Added `/child-safety`. Needs Legal to read it and the declaration filled in Play Console | FIX and OPEN | `a071774`, O12 |
| G14 | Families and target audience | 18 and over only. Not designed for children | GO | |
| G15 | Deceptive behaviour: claims | "Verified by UBP" ticks show on every live partner and coach. Needs a real vetting basis the founder can state | OPEN | O10 |
| G16 | Deceptive behaviour: hidden features | Easter eggs cosmetic with a hint each. No dormant code that changes behaviour after review except remote flags, which are disclosed | GO | |
| G17 | Deceptive behaviour: member code | Code cannot be checked by a partner today. Not a claim of payment, but a reviewer could ask what it does | OPEN | O11 |
| G18 | Ads declaration | UBP and partner placements. Answer Yes. Advertising ID No. Permission blocked | GO | |
| G19 | Metadata: title, descriptions, graphics | Name UniBlueprint. Short description 76 characters. No prices, no "best", no emoji, no promo words. Icon 512 and feature graphic made | GO | Screenshots missing (O17) |
| G20 | Metadata: no misleading screenshots | Shot list in `store-listing.md` says never show prices, plans, Foundation, euro amounts on cards | GO | |
| G21 | App access for reviewers | Demo account notes written. Needs the password | OPEN | O4 |
| G22 | Data deletion of uploaded files | See G7 | FIX | `0c87ea7` |
| G23 | Malware, device and network abuse (OTA updates) | `expo-updates` JS only. Same rule as A27 | OPEN | O15 |
| G24 | IP and impersonation | Same open item as A25 | OPEN | O9 |
| G25 | Alcohol, gambling, tobacco, drugs | None in the app. No alcohol or vape partner in the data | GO | |
| G26 | News, government, COVID | Not applicable | GO | |
| G27 | Play Console account and first upload | Organisation account, D-U-N-S verification. First `.aab` is uploaded by hand | GO (docs) | O1 |

---

## Founder only checklist, in order

Each step says where. "SQL editor" means the Supabase dashboard.

1. **O1. Pay and verify.** Apple at 00:00 Friday 27 November, Google at the same time. Google organisation verification is the slow one. Follow `friday-evening-runbook.md`. Part 0 step 1 (the xmldom change) is already done, skip it.
2. **O2. Redeploy `delete-account`.** `supabase functions deploy delete-account`, from the repo root with the Supabase CLI signed in. Do this before the first TestFlight test of deletion.
3. **O3. Test deletion.** Make a throwaway account, add a profile picture and a Live photo, delete it in the app, then check Supabase Storage for a folder with that user id. It must be gone.
4. **O4. Reviewer account.** Supabase, Authentication, Users, find `appreview@uniblueprint.ie`, set a strong password. Put the same password in App Store Connect (App Review Information, Sign in required) and Play Console (App access). Never in the repo. Replace `REVIEWER_PASSWORD` in `store-listing.md` only in the consoles.
5. **O5. Seed and apply.** In the SQL editor, one file at a time, in this order: `20261121500100`, `20261124100000`, `20261124000000`, `20261125200000`, `20261125200100`, `20261125200200`. Then run the check queries in `seed-and-reviewer.md` section 4. Weekly Blueprint preview and issue 1 seeds (`20261125300000`, `20261125300100`) are separate. Only `...300000` shows before 26 December. Do not apply `20261127100000` (Follow) unless you switch Follow on.
6. **O5b. Flags.** In the SQL editor: `update public.app_flags set value = 'false'::jsonb, updated_at = now() where key = 'foundation_visible';` (hide Foundation for review). Check `coming_soon_tiles` is false and there is no `partner_follow_enabled` row or it is false. `priority_enabled` stays off.
7. **O6. Reports.** Decide who reads `content_reports` each day (Apple wants action in 24 hours) and put it in the calendar. Query: `select * from public.content_reports where status = 'open' order by created_at;` or use the `staff_list_content_reports` function. Also consider a shared mailbox such as `support@uniblueprint.ie` instead of `desmond@uniblueprint.ie` (change `SUPPORT_EMAIL` in `app/src/constants/site.js` and `src/lib/site.js` together, and the store forms).
8. **O7. Deploy the website** from this branch so `/terms`, `/privacy`, `/delete-account` and `/child-safety` are live. Open each in a browser. Apple and Google both open them.
9. **O8. Legal sign off.** Send Legal `policy-changes-for-legal.md` plus these new changes: Terms 7, 8.4 (discount cards and follows), 15 (deletion), Privacy 2 (payments, follows, on phone data), 7 (retention row for account data, files), the Delete account page lists, and the new `/child-safety` page. Update the "Last updated" date on Terms and Privacy when approved.
10. **O9. Partner proof.** For every partner and coach in the app, store the written permission (email or screenshot) and fill in the column in `brand-permissions.md`. Cover every logo on a wallet card. Cover the Weekly Blueprint Ireland 2026 sources.
11. **O10. What Verified means.** Write one sentence for what "Verified by UBP" means (for example: we checked who they are and that they run the business or service). Be able to show how each ticked partner and coach was checked. If you cannot, remove the tick (`verified` in `app/src/data/lifestylePartners.js` and `app/src/screens/ElevationScreen.jsx`).
12. **O11. Member code.** Tell each partner how to treat a card (accept it on screen). If a partner asks how to check a code, there is no check today. Decide before launch whether to add one.
13. **O12. Google child safety declaration.** Play Console, Policy and programmes, App content, Child safety standards. Enter `https://uniblueprint.ie/child-safety`, in app reporting yes, contact `desmond@uniblueprint.ie` (or the shared mailbox).
14. **O13. After 31 January 2027.** Decide what free members see on iPhone and Android once Pro is no longer free. At present Pro gated screens (Elevation, partner contact details, Foundation output storage) show a status line and no path. Options: keep those screens free on native, or add Apple and Google in app purchase before 31 January.
15. **O14. Push.** Never run `select public.broadcast_foundation_open();` for the whole member base. It tells native users to order. Email that announcement instead.
16. **O15. Over the air updates.** Use EAS Update only for bug fixes and copy. Do not use it to switch on a new feature, a price or a link to buy.
17. **O16. Fill the console forms.** App Store Connect: App Privacy (store-listing section 7), age rating (6), DSA trader, content rights, export compliance (13). Play Console: Data safety (8), content rating and target audience (6, 12), ads, financial features and health declarations (12), account deletion URL. Wording of Google forms and Apple's age rating changes often. Pick the nearest answer and keep the notes.
18. **O17. Screenshots.** Take them on a real phone with the demo account after steps 4 and 5. Use the shot list in `store-listing.md` section 11. Show a discount card with a percentage offer.
19. **O18. Android set up.** Maps key, Firebase `google-services.json` as `GOOGLE_SERVICES_JSON`, FCM key in Expo, first `.aab` upload by hand, Managed publishing on. Test photo upload and notifications on an Android 13 or newer phone.
20. **O19. TestFlight pass.** Test on a real iPhone: sign up under 18 (blocked), report and block from a post, a profile, a coach profile and a partner card, Delete account, the push question once, location, camera in Live, calendar. Then submit.

---

## Rejection risks, ranked

1. **Empty or placeholder content.** Production had 0 Explore rows, 0 Weekly Blueprint issues, 0 listings on 25 November. Seeds are written but not applied. Guidelines 2.1 and 4.2. Do O5 first.
2. **Steering and paid things on native.** Fixed the steering text and the CourseCompass links. What remains: Pro gated screens, the Pricing screen listing plan names, Foundation if left visible, "Book a session" for in person coaches opening the website. The notes explain each. Apple 3.1.1 and Google Payments policy. Hide Foundation for review.
3. **IP and trust claims.** Partner logos and names with no proof on file, the Verified by UBP tick, and sourced Weekly Blueprint pages. Apple 5.2 and Google IP and Deceptive behaviour. Proof and a stated meaning of Verified fix it.
4. **UGC moderation is a person not a system.** Reports have no screen and the contact is one named mailbox. Apple 1.2 and Google UGC. A reviewer may submit a report and check the response time.
5. **Privacy paperwork out of step.** Policy changes need Legal and a website deploy. Data safety and the privacy label must match. Account deletion must delete files, which needs the redeploy.
6. **Google declarations.** Child safety standards, financial features and health are new or reworded often. A wrong answer here can block the release. Ask Google support if a form does not fit.
7. **Dormant features switched on after review.** Six remote flags can change the app. Guideline 2.3.1 forbids hidden ones. They are now disclosed in the notes. Do not turn on a flag that adds a payment.
8. **Pro gates after 31 January.** A free member on native sees a gate with no way forward. A re-review or an update review after that date may reject it.
9. **Calendar timing.** Apple review is slower in the weeks before Christmas. Submit by 8 December.

## Low priority notes for the build team

* The Profile line "Secrets found 0 of 6" can never reach 6 while tilt and shake are off (two of the six). Either count four, or switch tilt and shake on after testing on a phone.
* Ad Board placements say they are unpaid with a possible bonus. Legal to confirm this is allowed for the roles listed.
* `BudgetingScreen` links "Find more funding options on CourseCompass" to coursecompass.ie. It is an information link and was left.
* `expo-sensors` remains installed (for tilt and shake later). Remove it from `app/package.json` if you decide those effects will not return.
* The iOS Info.plist allows both portrait orientations. The app is portrait only on Android. Harmless.

## Not verified here

* Live Apple and Google policy pages. Wording and form fields may have changed since my knowledge. The rules marked "may have changed" are 5.1.2(i) (third party AI), the Apple age rating questions, and the Google child safety, financial features and health forms.
* Anything on a real phone: permission prompts, picker behaviour on Android 13 plus, push, Live camera, maps.
* The live website, the production database and flags, and whether the Supabase region is in the EU (Privacy says it is).
