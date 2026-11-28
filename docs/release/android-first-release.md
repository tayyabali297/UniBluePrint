# Android first release: step by step

For a first time publisher. Do the steps in order. Nothing goes public until you press the last button in step 14.

Work from the `app/` folder for every `npm` and `eas` command. Package name: `com.uniblueprint.app`. Version: `1.0.0`.

Read `friday-evening-runbook.md` for the iPhone side and `store-listing.md` for all the text to paste.

Words you will see:

* **Play Console**: Google's website where the app and its listing live. play.google.com/console
* **AAB**: the app file for Google Play. EAS makes it for you.
* **Internal testing**: a private test track. Up to 100 testers, no Google review needed for the first test.
* **Play App Signing**: Google keeps the key that signs the app you publish. EAS signs with an upload key. Both are normal.
* **SHA-1 fingerprint**: a long code that identifies a signing key. Google Maps uses it to know the app is yours.

---

## Before you start (10 minutes)

1. Check the tools:
   ```
   cd app
   npm install --legacy-peer-deps
   npx expo-doctor
   npm run smoke
   ```
   Expo Doctor says "20/20 checks passed". Smoke says "SMOKE PASSED".
2. Sign in to Expo: `npx eas-cli login`, then `npx eas-cli whoami`. The account must own the project `uniblueprint`.
3. Have these ready: the Supabase project URL, the Supabase anon key (public key, never the service role key), and the company card.

---

## Step 1. Google Play Console account (start first, it is slow)

1. Go to play.google.com/console and sign up as an **Organisation**.
2. Pay the one time 25 US dollars.
3. Enter the company details: UniBlueprint Limited, D-U-N-S 304929923, the website, and the contact email.
4. Verify your identity and your phone. This can take a few days. Do the other steps while you wait.

## Step 2. Create the app in Play Console

1. Create app.
2. App name: UniBlueprint. Language: English (United Kingdom). App, not Game. Free.
3. Tick the declarations (policies and US export laws) and Create app.
4. Do not worry about the Dashboard checklist yet. Step 11 covers it.

---

## Step 3. Google Maps key (for the partner map)

1. Go to console.cloud.google.com. Make or choose a project named UniBlueprint.
2. APIs and Services, Library. Search for **Maps SDK for Android**. Enable it.
3. APIs and Services, Credentials, Create credentials, API key. Name it `UniBlueprint Android Maps`.
4. Open the key and set the restrictions:
   * Application restrictions: **Android apps**.
   * Add an item: package name `com.uniblueprint.app` and the SHA-1 fingerprint of the signing key. You do not have the fingerprints yet. Add them in step 9 once the first build exists.
   * API restrictions: **Restrict key**, and tick only **Maps SDK for Android**.
5. Copy the key. You will store it in EAS in step 6. Never paste it into a file in the project.

If the map shows grey tiles on a real phone later, the fingerprint is missing or wrong on this key. Step 9 fixes it.

## Step 4. Firebase project and google-services.json (for push)

1. Go to console.firebase.google.com. Add project, name it UniBlueprint. Turn off Google Analytics if it asks (not needed).
2. Project overview, Add app, Android.
3. Package name: `com.uniblueprint.app`. Nickname: UniBlueprint. Register app.
4. Download `google-services.json`. Save it in `app/` for now. It is already ignored by git. **Never commit it.**
5. Skip the remaining Firebase screens (Next, Next, Continue to console).

## Step 5. FCM V1 key (so Expo can send push to Android)

1. Firebase, the gear icon, Project settings, **Service accounts**.
2. Press **Generate new private key**. A `.json` file downloads. This file is a secret. Keep it out of the project folder and out of chat.
3. Open expo.dev, the `uniblueprint` project, **Credentials**, Android, `com.uniblueprint.app`.
4. Find **FCM V1 service account key** and upload the file from step 2.
5. Later, delete the downloaded file from your Downloads folder, or keep it in a password manager.

---

## Step 6. EAS variables for Android

Run these one by one. Use your real values. The Supabase ones are the same as for iPhone, so skip them if you already set them.

```
cd app
npx eas-cli env:create --environment production --scope project --name EXPO_PUBLIC_SUPABASE_URL --value "https://YOUR-PROJECT.supabase.co" --visibility plaintext
npx eas-cli env:create --environment production --scope project --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "YOUR_ANON_KEY" --visibility plaintext
npx eas-cli env:create --environment production --scope project --name GOOGLE_MAPS_ANDROID_API_KEY --value "YOUR_MAPS_KEY" --visibility sensitive
npx eas-cli env:create --environment production --scope project --name GOOGLE_SERVICES_JSON --type file --value ./google-services.json --visibility sensitive
npx eas-cli env:list --environment production
```

The list should show all four names (values are hidden for the sensitive ones).

What happens if one is missing:

| Missing | Result |
| --- | --- |
| Supabase URL or anon key | The production build stops on purpose with a clear message. Set it and build again |
| `GOOGLE_MAPS_ANDROID_API_KEY` | The Android production build stops on purpose. The iPhone build does not need it |
| `GOOGLE_SERVICES_JSON` | The build still works. It prints a warning and the app gets no push notifications |

`SENTRY_DISABLE_AUTO_UPLOAD` is already set to `true` in `app/eas.json`. You do not need to add it.

---

## Step 7. Build the AAB

```
cd app
npx eas-cli build --profile production --platform android
```

* First time: it asks "Generate a new Android Keystore?" Say **Yes**.
* It uploads the project and gives you a link to the build page on expo.dev. The build takes 15 to 25 minutes plus the queue.
* When it says Finished, the page has a **Download** button for the `.aab` file. Download it.

If it fails, read the last red lines:

| You see | Do this |
| --- | --- |
| `Production build stopped. These environment variables are missing` | Step 6 was not finished. Set the one it names |
| A Gradle or Maps error that mentions the API key | Check `GOOGLE_MAPS_ANDROID_API_KEY` has no spaces and no quotes around it |
| Anything else | Copy the first red error and send it to the tech team |

## Step 8. Back up the upload key

```
cd app
npx eas-cli credentials
```

Choose Android, production, then **Download existing credentials** (or "Keystore", then download). Save the file and its passwords in a password manager. If you lose the upload key, Google can reset it, but it takes days.

## Step 9. Add the signing fingerprints to the Maps key

1. In the Play Console, open the app, then **Test and release**, **App integrity**, **App signing**. Copy the **SHA-1** under "App signing key certificate". Copy the one under "Upload key certificate" too. (These appear after step 11. Come back to this step then if they are not there yet.)
2. Run `npx eas-cli credentials`, Android, and read the **SHA-1** of the upload keystore.
3. In Google Cloud, open the Maps key. Under Android apps, add one item per fingerprint, each with the package `com.uniblueprint.app`. You should end with at least two items: the Play app signing key and the upload key.
4. Save. It can take about 5 minutes to work.

---

## Step 10. First upload by hand to Internal testing

Google does not allow a script to make the very first release. You upload once by hand. After that `eas submit` can do it.

1. Play Console, the app, **Testing**, **Internal testing**.
2. **Testers** tab, Create email list. Name it Team. Add your tester email addresses, Save.
3. **Releases** tab, **Create new release**.
4. If it asks about Play App Signing, choose **Use Play App Signing** and continue.
5. Upload the `.aab` file from step 7.
6. Release name: `1.0.0`. Release notes: `First test build.`
7. Next, then **Save and publish** (or Start rollout to Internal testing).
8. Go back to the Testers tab. Copy the **opt in link**. Open it on an Android phone signed in with a tester email. Accept, then install from the Play Store link.
9. Run the test pass in `release-checklist.md` section G. Also check the partner map shows tiles (not grey) and that a push arrives (send one from expo.dev, Project, Push notifications).

## Step 11. Set up the app (the Dashboard checklist)

Copy the text from `store-listing.md`.

1. Privacy policy: `https://uniblueprint.ie/privacy`
2. App access: login needed. Enter the demo account and notes (section 10, Google block).
3. Ads: Yes. Advertising ID: No.
4. Content rating questionnaire (section 6). Target audience: 18 and over only.
5. Data safety (section 8). Account deletion URL: `https://uniblueprint.ie/delete-account`.
6. Financial features: None. Health apps: wellbeing content only. Government: No. News: No.
7. Store listing: short and full description, icon `docs/release/store-assets/play-icon-512.png`, feature graphic `docs/release/store-assets/feature-graphic-1024x500.png`, and 2 to 8 phone screenshots.

## Step 12. Turn on Managed publishing

Publishing overview, Managed publishing, turn on. Approval then waits until you press **Publish changes**. Nothing goes live by surprise.

## Step 13. Later builds with eas submit (optional)

For build 2 and later you can skip the manual upload.

1. Play Console, **Users and permissions** (or Setup, API access), create a **service account** in Google Cloud, give it the Release manager role for this app, and download its JSON key.
2. Upload that key to EAS: `npx eas-cli credentials`, Android, Google Service Account Key for Play Store Submissions.
3. Then:
   ```
   cd app
   npx eas-cli build --profile production --platform android --auto-submit
   ```
   or, for the latest finished build:
   ```
   npx eas-cli submit --platform android --profile production --latest
   ```
   By default `eas submit` sends the build to the Internal track as a draft. You promote it in the Play Console.

You do not need this for version 1.0.0.

## Step 14. Production release

1. Production, **Create new release**. Choose the tested build from the library (Add from library).
2. Next, Save, then **Send changes for review**. Google review takes a few hours to a few days. The first one for a new account is often slower.
3. When approved, it waits (Managed publishing). On 26 December press **Publish changes**.

---

## Things that catch first time publishers

* The package name `com.uniblueprint.app` can never change after the first upload.
* Each upload needs a higher version code. EAS does this for you (`autoIncrement`). Do not set it by hand.
* Over the air updates (expo-updates) follow the app version. If you add a new native package, raise `version` in `app/app.config.js` before the next build, so an old build never gets an update it cannot run.
* Never commit `google-services.json`, the FCM key, the keystore or the Maps key.
* Never use the Supabase service role key in EAS or the app.
