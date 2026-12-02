# Private early access

Early access is invite only. Nothing about it is on the website. You send the email addresses and each person gets a private link by email.

## How it works
1. You choose who gets in, and send the email addresses to Claude.
2. Each person is added to a private test list in Play Console (Android) or TestFlight (iPhone).
3. Claude drafts one email per person with their private link. You read it and say go before anything is sent.

The link only works for people on the list. If someone forwards it, it does nothing for them.

## Android (works today, no review needed)
1. Open [Play Console](https://play.google.com/console), the app, then Testing, then **Internal testing**.
2. **Testers** tab, create an email list, add the Google account email of each person. Save.
   * Up to 100 testers on Internal testing, and Google does not review it.
   * The person must use the same Google account as the email you added.
3. On the same tab, copy the **opt in link**. Send it to Claude with the email addresses.

More than 100 people: use **Closed testing** (the Alpha track) once Google has approved it. An email list holds up to 2,000 testers. A Google Group has no limit, so use a group if you go bigger.

## iPhone (after the Apple enrolment is active)
1. In [App Store Connect](https://appstoreconnect.apple.com), open the app, then **TestFlight**.
2. Add people one by one: **External testing**, create a group, add each email. Apple emails each person their own invite, and they install the free TestFlight app first. The first external build goes through a short Apple Beta App Review.
   * Your own team can use **Internal testing** straight away, up to 100 people, with no review.
3. Prefer one link? Turn on the group's **public link** and set a tester limit. Treat that link as private, and turn it off when you are done.

## The email
Subject: Your private early access to UniBlueprint

> Hi {first name},
>
> You are one of the first people to try UniBlueprint before launch. Thank you.
>
> Here is your private link: {link}
>
> On Android: open the link on your phone, tap Become a tester, then install the app from Google Play. Use the Google account {email}.
> On iPhone: install the free TestFlight app from the App Store, then open the link and tap Install.
>
> It is still being polished, so you may spot rough edges. Reply to this email with anything you find.
>
> Please keep the link to yourself. We launch on 26 December.
>
> Desmond, UniBlueprint

Check the launch date in that email before you send a batch.

## Keeping it private
* Tester emails are used only to invite them. Do not paste them anywhere public.
* Remove people from the test list when early access ends.

## Launch day: the website switch
The website has one switch, `src/config/launch.js`. Today it is on `waitlist`, so the site shows "Join the waitlist" and "coming soon" badges.

On launch day, change `stage` to `live` and fill in the store links:

```js
export const LAUNCH = {
  stage: 'live',
  android: { store: 'https://play.google.com/store/apps/details?id=...' },
  ios: { store: 'https://apps.apple.com/ie/app/...' },
}
```

Merge that change and the whole site updates:
* The home page button says **Download the app**.
* The top banner and the footer link switch over.
* The App Store and Google Play badges become real links.
* The line under the badges says **Free to download**.
* The waitlist boxes become download buttons, and `/waitlist` sends people to `/download`.

Safe to try:
* Android only: fill in just the Android link. iPhone keeps its "coming soon" badge until you add the App Store link.
* A broken link cannot go live: if the stage is `live` but no `https://` store link is filled in, the site stays on the waitlist.
