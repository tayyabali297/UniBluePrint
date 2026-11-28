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

(Issues, fixes and open items follow below.)
