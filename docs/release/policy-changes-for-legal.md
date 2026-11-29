# Terms and Privacy changes for Legal to confirm (27 November 2026)

Files: `src/pages/legal/TermsPage.jsx` and `src/pages/legal/PrivacyPage.jsx`. Nothing here is a final legal opinion. Legal should read each change and approve or reword before the site goes live and before the store forms are submitted.

## Terms of Service

| Section | Change | Why |
| --- | --- | --- |
| 3 Eligibility | Removed the line limiting the audience to third level and recent graduates. Now says students, apprentices and workers, no one group | Matches the product. Course Connect is nationwide and not tied to college |
| 5.5 (new) | Pro is free for every account until 31 January 2027. No payment details taken. We tell people before it ends | Matches the live flag `pro_free_until` |
| 5.6 (new) | Paid plans and services are bought on uniblueprint.ie. The iOS and Android apps do not sell anything. Some services open on a later date | Matches native with no prices. Legal to confirm the wording is acceptable to Apple and Google |
| 8 intro | Campus Connect is your own community (campus, trade or industry). Course Connect is open to everyone across Ireland | Old text said "your institution or your course" |
| 8.4 (new) | Short rules for Live, UBP Awards, Time capsule, Split the bill, Calendar, Listings and boards, Weekly Blueprint | These features were not covered. Awards wording needs Legal's eye: free to vote, one vote per category, we may remove fake votes, our decision on results is final |
| 12 | Added Expo, Sentry and Mailchimp to the third party list. Added a paragraph that partners and coaches are independent and set their own offers | Matches Privacy section 5 and the Lifestyle and Elevation screens |

## Privacy Policy

| Section | Change | Why |
| --- | --- | --- |
| 2 Data we collect | Community data now includes listings, boards, questions and answers. New "Safety data" line: reports and blocks | Moderation records exist in `content_reports` and block tables |
| 3 How we use data | New line: review reports and enforce the Community Standards | Same |
| 6 Transfers | Names Stripe, Google, Expo, Sentry and Mailchimp as providers that may process data outside the EEA, under Standard Contractual Clauses | Matches the providers listed in section 5 |
| 2 Data we collect (29 Nov) | New line: Coach ratings, the star rating a member gives a coach, one per coach, linked to the account | The app already stores these in `coach_ratings`. They were missing from the policy and from the Data Safety form |
| 5 Third parties (29 Nov) | Android push now says it goes through Google's Firebase Cloud Messaging, not only "Apple or Google" | Firebase is in the Android build for push |

Already in the policy from the earlier update (no change needed): calendar, camera and Live, award votes, time capsule notes, Split the bill entries, push token, date of birth, location.

## Still for Legal to decide

1. **Retention for reports and blocks.** The retention table has no row for them. Legal to choose a period.
2. **Supabase region.** Section 5 says data is stored within the EU. Confirm the project region before submission.
3. **Awards rules.** If prizes or promotion are ever added, a separate promotion terms page will be needed.
4. **Placement policies and agreement** are not changed here.
5. After approval, change the "Last updated" line on both pages and align the store privacy answers.

## Added on 28 November 2026 (policy audit), for Legal to confirm

Files: `src/pages/legal/TermsPage.jsx`, `PrivacyPage.jsx`, `DeleteAccountPage.jsx` and the new `ChildSafetyPage.jsx`. These were made to match the app as built. They are not final legal wording.

| Where | Change | Why |
| --- | --- | --- |
| Terms 7 | Coach sessions are agreed with the coach. In the iOS and Android apps a member reads a profile and sends an enquiry. Booking for in person coaching opens uniblueprint.ie. Old text said "confirmed via in-app booking" | Native has no in app booking |
| Terms 8.4 | New line on Lifestyle discount cards: a UBP card is not a bank or payment card, the member code is a display code made on the phone, partners set their own offers, following a partner or coach is private | Store reviewers ask what the card is |
| Terms 15 | Deleting an account is immediate and cannot be undone, a paid plan is cancelled on deletion, refunds follow the Refund Policy. Old text said closing the account left the plan running to the end of the period | The app and edge function delete at once and cancel the plan first. Legal to confirm the refund position |
| Privacy 2 | Payments are website only. New lines for follows and for data saved only on the phone (favourite cards, deals used, hidden extras found, member codes, Foundation answers saved before ordering) | Matches the app and the Apple and Google forms |
| Privacy 7 | The Account data retention row said "plus 2 years after closure". It now says deleted when you delete your account. The paragraph says uploaded files are deleted straight away and leave backups within 30 days | The app deletes the account and files at once. The old row contradicted that. Legal to choose the period if some account data must be kept |
| Delete account page | Lists Live moments, calendar events, award votes, time capsule notes, bill splits, follows and uploaded files. Notes that some data stays on the phone only | Google reads this page |
| New page `/child-safety` | Zero tolerance statement, 18 plus gate, how to report in the app and by email, what we do with a report, 999 or 112 for immediate danger. Says we report child sexual abuse material to the relevant authorities where the law requires it | Google Play child safety standards declaration for social apps. Legal to read every line, especially the reporting sentence and who the named contact is |

Also for Legal: Ad Board placements say they are unpaid with a possible bonus. Confirm that is allowed for the roles listed.
