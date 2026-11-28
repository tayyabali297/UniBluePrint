# Functionality audit, round 2

Branch base: `claude/website-build-ouh47r` at a49e8e4 (first agent's nine fixes already merged).
Scope: crashes, first render errors, dead buttons, broken core flows. No database was touched, no migration applied, nothing pushed.

## How it was checked

- Static: ESLint (rules-of-hooks, no-undef, no-dupe-keys, no-unreachable, no-redeclare, no-const-assign) over all of `app/src` plus `App.jsx` with the TypeScript parser, so every file parses. Result: 0 errors. The Metro bundle (`expo export --platform ios`) also resolves every import. Navigation targets: every string passed to `navigate`, `push`, `replace`, every `screen:` and every data driven `route:` in `exploreCatalog`, `pillars`, `adBoardContent`, `CampusConnectScreen` was compared with the registered screen names. Result: no unregistered target.
- Runtime on web: Expo web dev server plus Playwright (chromium, 390 by 844). Every registered screen was opened through the dev gallery (`/__cards?view=app&tab=...&screen=...&params=...`) with a mock signed in member, with and without route params, collecting page errors and console errors (network errors to the placeholder Supabase host are expected and ignored).
- Flow checks by reading code and, where possible, driving the UI in the browser.

## 1. Screen and route inventory

### Root

`App.jsx`: `GestureHandlerRootView > SafeAreaProvider > ThemeProvider > ErrorBoundary (render prop, reset key) > AuthProvider > ReportProvider > NavigationContainer(linking) > RootNavigator`, plus `OfflineBanner`. Dev only on web: `/__cards` gallery and `window.__nav`.

`RootNavigator` picks one of:

| State | Renders |
| --- | --- |
| auth loading | `LoadingScreen` |
| signed out | `AuthStack` |
| signed in, tour flag not read yet | `LoadingScreen` |
| signed in, tour not seen | `OnboardingScreen` (then `AppShell`) |
| signed in, tour seen | `AppShell` |

### AuthStack (native stack, fade)

Welcome, SignIn, SignUp, ForgotPassword, VerifyEmail. Deep links: `welcome`, `sign-in`, `sign-up`, `forgot-password`, `verify-email`.

### AppShell

`Drawer.Navigator` (one screen, `MainTabs`, content is `SidebarDrawer`: Foundation (hidden while the remote flag is off), Elevation, Lifestyle, Campus Connect, Course Connect, Course Compass, Budgeting, Ad Board, plus a search field). Above the tabs: `UnverifiedEmailBanner`. Over everything: `TabCoachMark` (once per member). Hooks: `usePushRegistration`, `useNotificationDeepLinking`.

`MainTabs` (bottom tabs): Home, Ad Board, Post (press opens the Composer on the Home stack, never becomes active), Messages, Directory (hidden from the bar, still routable), Profile.

### Home stack (native stack, no header)

HomeMain, Foundation*, Elevation, CampusConnect, BoardDetail, CampusPulseArchive, CourseConnect, ModuleQA, ResourceFinder, StudyResources, CampusBoards, BusySpots, StudyRooms, CommuteBuddy, CampusToolkit, CampusRanked, RoomyPartner, Lifestyle, LifestylePartners, LifestyleFeaturedDeals, PartnerProfile, LifestyleWellbeing, LifestyleBudgetingPreview, Budgeting, SplitBill, Notifications, Calendar, MyBlueprint, Search, Explore, ExploreList, ExploreBundle, GradeCalculator, ExamClash, GoalCountdown, TimeCapsule, Transport, Internships, Scholarships, KoboPartner, ScoutPartner, CoachProfile, CoachBooking, ChatRoom, Composer (modal), CommentThread, LiveCapture (full screen modal), LiveCompose, LiveViewer (modal), LiveArchive, SavedPosts, Compass, MyOutputs*, OutputDetail*, CareerReadiness*, Priorities, PriorityEvent, PriorityTickets.

Foundation builders, all modal and all wrapped by `foundationGated` (marked * above too): CvBuilder, LinkedinBuilder, CoverLetterBuilder, ApplicationFormBuilder, InterviewPrepBuilder, PersonalStatementBuilder, PortfolioPlanBuilder, JobSearchSupportBuilder, EvidenceBank, ApplicationTracker, GenerationSubmitted (no swipe back), FoundationSaved (no swipe back), plus pushed ExampleLibrary and IndustryGuide.

Role screens (same stack, reached only by role holders): StudioQueue, TicketDetail, PromptLibrary, Availability, Specialism, CoachStudio, FounderPortal, OperationsPortal, PartnerPortalApp, FinancePortal, WeeklyIssueEditor.

### Ad Board stack

AdBoardMain, AdBoardBasket, WeeklyBlueprint, AwardsVoting, Blog, Marketplace, BoardDetail, Article, ChatRoom.

### Messages stack

MessagesMain, ChatRoom.

### Directory stack

DirectoryMain, StudentProfile.

### Profile stack

ProfileMain, About, Pricing, FAQs, Help, PrivacyData, ParentInfo, Settings, BlockedMembers, BlueprintTour (replay, no swipe back).

### Sheets and modals that are not routes

ReportProvider report and block sheet (one for the whole app), ComingSoonSheet, EditHomeSheet, DestinationPickerModal, GoalsGrid modal, NotificationPrefsSheet, NewMessageSheet, PersonCardModal, DirectoryBrowser and DiscoverDeck modals, ProfileModals (directory profile, education, interests), InterestsModal, SocietySheet, ToolBits sheets, RedemptionCodeSheet, PartnerCards sheet, PartnerContactModal, PostAdModal, PostListingSheet, ListingDetailModal, BoardPickerModal, CourseBoardPickerModal, CampusGateModal, CampusRequired, PostFormModal, Campus Sheet, Calendar Parts sheets, FeedKit and PostGallery modals, ImageUploader picker, EnvelopeSheet (Foundation), and the three checkout modals (BoardListingCheckoutModal, CoachCheckoutModal, FoundationCheckoutModal, web only by the platform policy).

### Deep links (`navigation/linking.js`)

Prefixes: `Linking.createURL('/')`, `uniblueprint://`, `https://uniblueprint.ie`, `https://www.uniblueprint.ie`.

| Path | Target |
| --- | --- |
| welcome, sign-in, sign-up, forgot-password, verify-email | AuthStack (signed out only) |
| home, foundation, elevation, campus-connect, course-connect, campus-boards, busy-spots, study-rooms, commute-buddy, campus-ranked, campus-toolkit, campus-pulse-past, roomy, course-qa, resource-finder, study-resources, lifestyle, budgeting, split-the-bill, calendar, time-capsule | MainTabs > Home > screen |
| ad-board, weekly-blueprint, awards-voting, blog, marketplace | MainTabs > AdBoard > screen |
| messages | MainTabs > Messages > MessagesMain |
| directory | MainTabs > Directory > DirectoryMain |
| profile (aliases subscription, pro), about, pricing, privacy, for-parents, settings, tour | MainTabs > Profile > screen |

Every mapped screen name is registered. Notification taps route through `lib/notificationRouting.js` (`goToRelatedEntity`), and OS push taps through `useNotificationDeepLinking`.


## 2. Results of the static and runtime checks

| Check | Result |
| --- | --- |
| Parse and lint of every file in `app/src` and `App.jsx` (hooks order, undefined names, duplicate keys, unreachable code) | 0 errors |
| Unresolved imports, undeclared packages, `require` of undeclared packages | none (iOS export succeeds) |
| Navigation targets that no screen is registered for | none |
| Navigation targets registered only in another tab's stack (dead unless that tab happens to be mounted) | 4 found, all fixed (issue 1) |
| Handlers that are empty or only log | none (one `onPress={() => {}}` is a deliberate stop propagation wrapper in PersonCardModal) |
| Every registered screen opened on web, 128 loads including no param and with param variants | 0 page errors, 0 error boundary hits; 2 web only console warnings (issue 6) |
| iOS bundle (`expo export --platform ios`) | succeeds, before and after the fixes |

## 3. Issues

### High

1. FIXED, 974b7ad. The UBP card at the top of the Lifestyle wallet did nothing when tapped. It calls `navigation.navigate('Pricing')` from the Home stack, but `Pricing` was registered only in the Profile stack, which is not mounted until the member has opened the Profile tab, so React Navigation logged "NAVIGATE Pricing was not handled" and nothing happened. Reproduced in the browser, and after the fix the card opens Pricing and Back returns to Lifestyle. The same defect existed for three more links, found with a script that compares each screen's navigate targets with the stack the screen lives in:
   - Course Compass, "Parent or guardian? Read the For parents page" opened nothing (ParentInfo only in Profile stack).
   - Home, a suggested profile "View profile" opened nothing (StudentProfile only in the Directory stack).
   - Ad Board accommodation board, Roomy page link opened nothing (RoomyPartner only in the Home stack).
   Fix: register Pricing, ParentInfo and StudentProfile in the Home stack and RoomyPartner in the Ad Board stack. Deep link paths are unchanged.

### Medium

2. FIXED, aed38f0. Drawer search: results for Explore lists (Student discounts, Support services, Societies, Volunteering, Freshers guide) and for Marketplace baskets opened the Explore main page, not the list or basket. The drawer path now routes by `kind` and `adBoardBasket` like the in-screen search does.
3. FIXED, 503aedc. The Verify email screen, opened by the `verify-email` deep link with no email, showed an empty address and a Resend button that did nothing. It now says "your email address" and hides Resend.
4. FIXED, f48e865. Composer: a post that failed because the phone was offline showed the raw browser or fetch error ("TypeError: Failed to fetch"). It now says "Could not reach UniBlueprint. Check your connection and try again."

### Low

5. FIXED, f6a555e (dev tooling only). The dev gallery's signed in mock returned a function for any auth field it did not define, which made the shell log "Functions are not valid as a React child" on every screen and made Settings, Profile and Home render error states. The mock now carries real defaults. This was not an app bug (the real context always defines those fields), but it hid real console errors in every earlier web run.
6. OPEN (low, web only). On web the Lifestyle wallet and Featured Deals list log React's "button cannot be a descendant of button" warning, because a card (touchable) contains a favourite heart (touchable). It works, it is invalid HTML on web only, and iOS and Android are not affected. Fixing it means changing the card markup, which the brief says not to redesign, so it is left alone.

### Checked and fine (no change needed)

- Sign up: step 1 validates name, email, password length and match, a real calendar date, age 18 or over (under 18 shows "UniBlueprint is for people aged 18 and over."), and the Terms and Privacy tick, in that order. The age check and the terms check were exercised in the browser. Steps 2 and 3 (situation, interests) and the consent metadata (terms_version, privacy_version, discoverable, user_type) go through `signUp` metadata to the `handle_new_user` trigger, then to VerifyEmail. The "Step 2 of 11" label is copy, the 11 steps run across the sign up, verify and tour screens.
- Sign in, sign out, forgot password, delete account, export: handlers present and guarded. Sign out falls back to a local sign out. Delete account calls the `delete-account` function then signs out and the root navigator swaps to the auth stack. Export shares the JSON through the share sheet.
- Report and block: one `ReportProvider` sheet for the whole app, ignores a target with no content id, hides Block for your own content, handles a duplicate report (23505) as sent, and shows a failed state. Blocked members screen has loading, error, empty and unblock states.
- Composer: Take, Post, Clip and Live tiles all work. Live opens LiveCapture, which shows a plain note on web and an explainer before the camera prompt on a phone. Empty text and the swear filter both stop a post, and failures show a message.
- Awards voting: closed, open and not yet open states are all in the screen, results are never requested, and votes go through `cast_award_vote` which checks the window on the server.
- Time capsule, Split the bill, Calendar, Budgeting, Explore (every catalog row has either a `kind` listed in `EXPLORE_KINDS`, a registered route or an Ad Board basket), Weekly Blueprint, Course Connect, Campus Connect, Elevation, coach profile and Home all render with empty data and show designed empty or error states.
- Lifestyle wallet: card open, flip ("Front" and "Back" buttons), Get directions, Send to a friend, Report a problem and I used this deal all show on an opened card. Tilt and shake are off (`SENSOR_SECRETS_ON = false`). The UBP card tagline has no price on iOS and Android.
- Foundation gate: all Foundation screens are wrapped, send the member Home when the remote switch is off, and show a spinner while the flag loads.
- Push: permission is asked once per account and device, after a plain explainer (Not now is remembered), never on launch. Token registration is a quiet upsert, token removed on sign out, re-registered on foreground. Notification taps and OS push taps share one router. Web skips all of it.
- Deep links: the signed out paths (`/sign-in`, `/forgot-password`, `/sign-up`, `/verify-email`) were opened in the browser and resolve. Signed in paths all map to registered screens.
- No missing packages: every imported or required package is in `app/package.json`.

## 4. Open items

- OPEN, product decision. A deep link to a signed in page while signed out lands on Welcome and is not replayed after sign in (already documented in `linking.js`).
- OPEN, product. The `verify-email` path as a deep link has no email to show, so it now just says "your email address". If the website email link should open the app, the link would need to carry the address or the screen should read it from the session.
- No database change is needed for anything fixed in this round.

## 5. Cannot be verified without a real device or real services

- Camera, photo and video pickers, Live capture with both cameras, the photo permission flow on Android and iOS.
- Push permission prompt, push token registration, push delivery and tapping a push from a killed app (needs EAS credentials and a device; Expo Go has limits on push).
- Card scratch, flip animation feel, share a card as a picture, haptics.
- Maps, location prompts, Open Settings buttons.
- Real sign up through email confirmation, real sign in, sign out and account deletion (the web build here has no real Supabase key, so data screens run empty or in error states).
- Report, block and the swear filter writing to the real tables.
- Keyboard avoidance, safe areas, Dynamic Type, offline behaviour on a phone.

## 6. Commits in this round

| Commit | Change |
| --- | --- |
| f6a555e | Dev gallery mock has real defaults |
| f522b92 | Inventory |
| 974b7ad | Pricing, ParentInfo, StudentProfile in the Home stack, RoomyPartner in the Ad Board stack |
| aed38f0 | Drawer search routes list and basket rows correctly |
| 503aedc | Verify email without an address |
| f48e865 | Composer offline message |
