// Permanently deletes the calling user's own account and all associated
// personal data, immediately and self-service — required by Apple Guideline
// 5.1.1(v) (an app with account creation must let a user delete their
// account from within the app) and satisfies GDPR Article 17 (right to
// erasure). Called from PrivacyDataScreen.jsx and the website's
// PrivacyPage.jsx via supabase.functions.invoke('delete-account').
//
// Deploy: supabase functions deploy delete-account
//
// Required Edge Function secrets:
//   SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY — the first
//   two are auto-injected by Supabase; SERVICE_ROLE_KEY normally is too, but
//   confirm it's present (Project Settings -> Edge Functions -> Secrets) —
//   auth.admin.deleteUser is only callable with it.
//   STRIPE_SECRET_KEY — the same secret create-checkout-session already
//   uses, needed here to cancel a departing Pro subscriber's subscription
//   before their account (and the subscriptions row that names it) is gone.
//
// Deleting the auth.users row cascades to every personal-data table via
// their existing `user_id ... references auth.users(id) on delete cascade`
// constraints (see supabase/migrations/20260410140346 and every migration
// since) — this function does not need to delete those rows itself. Stripe,
// however, knows nothing about any of that: the subscriptions row (and its
// stripe_subscription_id) disappears the moment deleteUser succeeds, so the
// Stripe subscription is looked up and canceled FIRST, while it can still be
// found — otherwise Stripe keeps billing a card with no account left to log
// into and cancel from.
//
// Files are different. Storage objects (profile pictures, post photos, clips and
// the private Live camera photos) are not rows with a foreign key, so deleting
// the auth user does NOT remove them. purgeUserFiles below removes everything
// stored under the member's own folder (`<user id>/...`, the layout every
// bucket policy in this project uses) in every bucket, before the user is
// deleted. It is best effort and never blocks the deletion.
//
// A gdpr_deletion_log row is written BEFORE deletion, with deliberately no
// foreign key to auth.users(id): gdpr_requests' own user_id FK is also
// on-delete-cascade, so a record written there would be deleted along with
// everything else the moment the user is removed, leaving no trace deletion
// ever happened. See migration 20260922090000_gdpr_self_service.sql, and
// 20260927180100_gdpr_deletion_log_stripe_cancellation.sql for the column
// that records the Stripe outcome below.

import Stripe from 'https://esm.sh/stripe@14?target=deno'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, { apiVersion: '2024-06-20' })

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Removes every file under `<userId>/` in every storage bucket. Quiet on
// failure: the account deletion the member asked for must not wait on it. The
// number removed is returned so it can be written to the function log.
async function purgeUserFiles(admin: ReturnType<typeof createClient>, userId: string): Promise<number> {
  let removed = 0
  const { data: buckets, error: bucketError } = await admin.storage.listBuckets()
  if (bucketError || !buckets) {
    console.error('delete-account: could not list storage buckets:', bucketError)
    return 0
  }
  async function walk(bucket: string, prefix: string, depth: number): Promise<string[]> {
    const paths: string[] = []
    for (let offset = 0; offset < 10000; offset += 100) {
      const { data, error } = await admin.storage.from(bucket).list(prefix, { limit: 100, offset })
      if (error || !data || data.length === 0) break
      for (const entry of data) {
        const full = `${prefix}/${entry.name}`
        // Folders come back with no id.
        if (entry.id) paths.push(full)
        else if (depth < 4) paths.push(...await walk(bucket, full, depth + 1))
      }
      if (data.length < 100) break
    }
    return paths
  }
  for (const bucket of buckets) {
    try {
      const files = await walk(bucket.name, userId, 0)
      for (let i = 0; i < files.length; i += 100) {
        const chunk = files.slice(i, i + 100)
        const { error } = await admin.storage.from(bucket.name).remove(chunk)
        if (error) console.error(`delete-account: could not remove files from ${bucket.name}:`, error)
        else removed += chunk.length
      }
    } catch (err) {
      console.error(`delete-account: file clean up failed for ${bucket.name}:`, err)
    }
  }
  return removed
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS })
  }

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing Authorization header' }), {
        status: 401, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      })
    }

    // Verified against the caller's own JWT — identifies who is asking,
    // never who they claim to be deleting.
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } },
    )

    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Not authenticated' }), {
        status: 401, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      })
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Cancel any live Stripe subscription BEFORE deleting the user — once
    // deleteUser succeeds, the subscriptions row (and the
    // stripe_subscription_id it carries) is gone along with it, and there is
    // no way back to Stripe to stop billing. A user with no subscriptions
    // row, or a complimentary Active Member Pro Access grant with no Stripe
    // subscription attached, is skipped rather than treated as an error.
    let stripeCancellation = 'none'
    try {
      const { data: subscription } = await admin
        .from('subscriptions')
        .select('stripe_subscription_id')
        .eq('user_id', user.id)
        .maybeSingle()

      if (subscription?.stripe_subscription_id) {
        await stripe.subscriptions.cancel(subscription.stripe_subscription_id)
        stripeCancellation = `canceled:${subscription.stripe_subscription_id}`
      }
    } catch (stripeError) {
      // Don't let a Stripe-side failure (already canceled, network blip, bad
      // key) block the account deletion the user asked for — record what
      // happened so Operations can notice and cancel it by hand if Stripe is
      // still charging this card.
      console.error('delete-account: failed to cancel Stripe subscription:', stripeError)
      stripeCancellation = `error:${stripeError instanceof Error ? stripeError.message : 'unknown'}`
    }

    const { error: logError } = await admin.from('gdpr_deletion_log').insert({
      deleted_user_id: user.id,
      email: user.email,
      method: 'self_service',
      stripe_cancellation: stripeCancellation,
    })
    if (logError) {
      // Don't let a logging failure block the actual erasure the user asked
      // for — Article 17 doesn't wait on our own bookkeeping. Surfaced in
      // function logs for Operations to notice separately.
      console.error('delete-account: failed to write gdpr_deletion_log:', logError)
    }

    try {
      const removedFiles = await purgeUserFiles(admin, user.id)
      console.log(`delete-account: removed ${removedFiles} stored files`)
    } catch (purgeError) {
      console.error('delete-account: file clean up failed:', purgeError)
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id)
    if (deleteError) {
      return new Response(JSON.stringify({ error: deleteError.message }), {
        status: 502, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ deleted: true }), {
      status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('delete-account error:', err)
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), {
      status: 502, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  }
})
