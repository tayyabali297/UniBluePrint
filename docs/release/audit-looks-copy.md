# Looks, copy and consistency audit

Date: 28 November 2026. Scope: `app/src` (screens, components, constants, data, lib), `supabase/seed`, `docs/release/weekly-issue-1`. Rendered on web with Playwright at 390 x 844 in light and dark (and 320, 360, 430 for Home), through the dev gallery.

Screenshots are in `/tmp/claude-0/-home-user-UniBluePrint/b72d8a0a-f185-5153-970d-3b70ac7a71e6/scratchpad/look-shots/`. Naming: `before-<screen>-<light|dark>.png` is the original code, `after-...` is after the fixes. Side by side sets (before light, after light, before dark, after dark): `pair-home.png`, `pair-adboard.png`, `pair-explore.png`, `pair-messages.png`, `pair-composer.png`, `pair-320-home.png` (320 and 360 wide, before then after). `pro-w320/360/390/430-home-light.png` check the Home title row at every width.

Honest limit: web has no backend here, so feeds and lists show their empty or error states. Lifestyle bank cards, the UBP card, Elevation swipe cards, profile layouts and card art were left alone.

## Counts

- High: 5 found, 5 fixed.
- Medium: 12 found, 10 fixed, 2 open.
- Low: 9 found, 6 fixed, 3 open.
- Commits: 11 on top of the base, listed at the end.
- iOS bundle check: `npx expo export --platform ios --output-dir /tmp/exp-ios-look` succeeded.

## High

| # | Issue | Fix | Where |
|---|---|---|---|
| H1 | Tab bar labels cut ("Ad Bo...", "Messa...") on a 390 phone. Cause: each slot is 78 wide and the inner pill had 28 of horizontal padding, leaving 50 for the label. Web hid it, a real iPhone did not. | Pill padding 14 to 4 with a 64 minimum width, `tabBarAllowFontScaling: false` so larger system text cannot push labels out, inactive label colour now AA. Names kept: Ad Board, Messages. | `navigation/index.jsx` |
| H2 | Header wordmark "UniBlueprint" clipped to "UniBlue..." at 320 wide. | Three size tiers for buttons and wordmark (40/22, 36/20, 34/17). | `components/ui/AppHeader.jsx` |
| H3 | Text contrast under WCAG AA on the cream page: secondary text 4.3:1, tertiary text and inactive tab labels 2.3:1, success green 3.0:1, destructive red 4.3:1, gold text 2.7:1. Dark tertiary text 3.4:1 on cards. | Tokens re-tuned: textSecondary and muted `#5B6270` (5.5), textTertiary `#686F7E` (4.5), success `#15803D`, destructive `#C81E1E`, goldText `#8A6A1F` (money only), dark tertiary `#B8AF99`. Auth error text `#DC2626` to `#B91C1C` on its pink banner. | `constants/theme.js`, `screens/auth/*` |
| H4 | Em dashes and en dashes in about 125 user facing lines (portals, studio, Campus Pulse, board taglines, Home digest, Weekly Blueprint bylines, blog, issue editor page ranges, placeholders). | Rewritten with a comma, colon or full stop. Empty value placeholders became "n/a" or "None yet". Only code comments still hold dashes. | 25 files |
| H5 | Welcome, tour and several screens assumed college and tied Course Connect to a course ("Your own college", "Your campus. Your community.", "Cross-Ireland student network", "get answers from your course", "browse other students by course"). Tour used off set icons (Compass for Elevation, Globe for Course Connect) and off palette colours. | Copy rewritten to nationwide Course Connect and "your own community" for Campus Connect. Tour and Welcome icons and colours now come from `PILLARS` (arrow, flag, building). Welcome slide order says Course Connect first. | `BlueprintTourScreen.jsx`, `auth/WelcomeScreen.jsx` |

## Medium

| # | Issue | Status |
|---|---|---|
| M1 | Blog said "Through the launch trial (26 November 2026), all services are 50% off", a stale date. | Fixed: "All services are half price during the free trial." |
| M2 | Pro free notice and Profile said "until 31 January" with no year. | Fixed: full "31 January 2027". |
| M3 | "Post an Ad" on Weekly Blueprint and the post sheet header, "Post a listing" on the Ad Board. | Fixed: "Post a listing" everywhere. |
| M4 | "students across Ireland" / "other students" in Marketplace, coach rating, Directory privacy sheet. | Fixed: "people", "members". |
| M5 | "People you may know from your course" in Messages requests (ties to a course, has a Course Connect dot). | Fixed: "People you may know". |
| M6 | Home buzz chips ("This Year") wrapped to a second row at 360 wide. | Fixed: tighter chips spread edge to edge, one line at 360 and up. |
| M7 | Budget ring pushed off screen at 320 and "Foundation" touched "Elevation". | Fixed: minimum ring 44 and smaller label below 50. |
| M8 | Exclamation marks in microcopy ("Thanks!", "Email sent!", "Tell your feed about it!"). | Fixed. |
| M9 | Pricing highlight cards used 3 point outlines. | Fixed: 1.5. |
| M10 | Home pillar rings used 2 point outlines. | Fixed: 1.5. |
| M11 | Post a listing sheet (`PostAdModal`) offers "Cross-Ireland", "Campus Connect", "Course Connect" and Marketplace as places for an ad. CLAUDE.md says Campus Connect features are never sold on the Ad Board, and "Cross-Ireland" duplicates Course Connect. | Open. Needs a product decision, not a string change. Suggest one "Course Connect" option listed first and no Campus Connect option. |
| M12 | Marketplace and a few older screens use their own navy header with a text back link, not the shared `AppHeader`. | Open. Structural, outside "small edits". |

## Low

| # | Issue | Status |
|---|---|---|
| L1 | Mixed hyphen "x - y" dashes: none found in strings. | Clean. |
| L2 | "Thread": only in code and comments (`post_type 'thread'`, a `Thread` component in ModuleQA). No UI string. | Clean. |
| L3 | "Mood Board" for the post type: none. It only names the mood picker (Composer section label). | Clean. |
| L4 | TODO, lorem, "undefined", "null", "NaN" in user text: none. One developer TODO in `data/institutions.js` comment. | Clean. |
| L5 | Team order Outreach, Marketing, Finance, Tech, Legal: correct in `adBoardContent.js`. | Clean. |
| L6 | Ad Board order (Weekly Blueprint, blogs, Post a listing, baskets): correct on screen. | Clean. |
| L7 | Seeded content labels: `UbpStamp`, `OriginTag`, "From UBP" and "Posted by UBP" are in place for Ad Board, Campus Pulse, calendar and Explore. `supabase/seed` SQL has `source = 'ubp'`, which the app shows as "From UBP". | Clean. |
| L8 | Welcome slide for Foundation said "verified writers", elsewhere it is a trained Campus Handler or "checked by a real person". | Fixed to "checked by a real person". |
| L9 | Welcome carousel card renders flat grey in light mode in the web capture. | Open, low. Check on device, may be a web only gradient. |
| L10 | Explore partner cards use large saturated brand blocks with a bright "Open" pill. | Open. Partner art, left alone. Recommend a calmer pill. |

Pricing statements checked: Pro 6.99 euro a month or 49.99 a year and "half price during the free trial" match `adBoardContent.js`, shown only on web (`TrialHero` is behind `NATIVE_NEUTRAL_BILLING`). Profile text on native says "Your plan is managed on uniblueprint.ie." with no price. Partner price lists come from partner data and are filtered by `plainCopy.noMoney` on native.

## Consistency

- Names checked: Take, Post, Clip, Live (Composer tiles, tour, feed), Campus Connect, Course Connect, Weekly Blueprint, Ad Board, Foundation, Elevation, Lifestyle. Consistent after the fixes above.
- Pillar icons: Foundation file, Elevation arrow, Lifestyle heart, Campus Connect building, Course Connect flag. Welcome and tour now follow this.
- Tab bar: Home, Ad Board, Post, Messages, Profile. Same label style for all five.

## Premium finish

What changed, all at token or style level:

1. **One radius family.** `radius` tokens now card 16, button 12, badge 8, pill 20 (were 12, 8, 6, 20). About 300 uses follow automatically, and most screens already used 12 to 18 literals, so cards and buttons now look like one family. Visible in `pair-home`, `pair-adboard`, `pair-explore`.
2. **Hairlines instead of weight.** Dark mode divider 20 percent to 12 percent. Glow shadow 0.14 to 0.10. Pillar rings and Pricing highlights 3 or 2 points down to 1.5.
3. **Contrast without losing the brand.** Navy and cream untouched. Only greys, green, red and gold text were deepened (see H3). Light and dark both checked.
4. **Calmer microcopy.** No exclamation marks. Short sentences. No em or en dashes.
5. **Tab bar** that cannot truncate (H1), and a readable inactive state.
6. **Small phone care.** Header, pillar row and buzz chips fit from 320 up (`pair-320-home.png`).
7. **Tour and Welcome** now use the pillar icons and colours, so the first thing a new member sees matches the rest of the app. Tour taglines are quiet grey, not bright accent colours.

Home was checked at 320, 360, 390 and 430: the word Home is never truncated, and the Active Member badge sits on its own row under it.

Measured but not changed (too wide for small edits, recommended next):

- **Radii**: 14 (99 uses), 18 (64), 12 (63), 16 (59), 10 (43) remain as literals. Replace with `radius.card`, `radius.button` over time.
- **Icon weight and size**: stroke widths in use are 1.8 (202), 2 (157), 1.9, 2.2, 2.4, 3. Sizes are 12 to 28 with 14, 16, 18 most common. Pick 1.8 and sizes 16, 20, 24.
- **Type**: 680 uses of SemiBold, 94 of Bold, 92 uppercase labels. Keep serif for titles, SemiBold for one level of emphasis, cap uppercase to small section eyebrows.
- **Pills and badges**: many styles (filled, outlined, tinted). Reduce to two: tinted neutral and filled navy.
- **Headers**: bring Marketplace and the sheet style headers onto `AppHeader` or one sheet header.
- **Skeletons**: lists flash an empty state before data. Use a calm placeholder.
- **Dark mode**: surfaces are layered (page, card, raised). The raised level (`surface` `#2B4A74` against `#1E3A5F`) could use a hairline top highlight.
- Explore partner blocks and the Marketplace header are loud next to the rest.

## What is still open and why

- M11 Ad Board post sheet destinations: product decision.
- M12 and the shared header: structural.
- L9 Welcome card grey: needs a device check.
- L10 Explore partner pill: partner art.
- Radii, icon weight, pill styles and skeletons above: large mechanical passes, kept out to protect merges.
- Real feeds and lists were not rendered with live data.

## Dev tooling

`src/dev/CardGallery.jsx` (web dev only) gained `?view=app&tab=Home&screen=HomeMain` (the real navigator with a mock member, `&pro=1` for a Pro member) and `?view=auth&name=Welcome|SignIn|SignUp|Tour|Onboarding`.

## Commits (oldest first)

- Dev gallery: render the full app and signed out screens
- Raise secondary, tertiary, success, destructive and gold text to AA
- Tour and welcome copy: pillar icons, no college only wording
- Remove em and en dashes, drop stale trial date
- Small phones: header, Budget ring, Buzz chips, softer rings
- Copy: Post a listing, members and people, no exclamation marks
- Pro free notice shows 31 January 2027
- Dev gallery: fuller mock member
- Tab bar labels keep their width
- Premium finish tokens: one radius family, hairline dividers
- Auth error contrast, Home labels at 320, shorter tour tile text
