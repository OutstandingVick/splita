# Deploy apps/clerk to Vercel

Production App Check uses **reCAPTCHA Enterprise** (Google Cloud's Fraud Defense), score-based, so
public visitors are attested invisibly. Debug tokens exist only in `next dev`
(`NODE_ENV === "development"` in [apps/clerk/lib/firebase.ts](../apps/clerk/lib/firebase.ts)); a
production build never sets one, and without `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` it refuses to start
App Check, so no cloud call is made.

Below, `splita.vercel.app` stands for your Vercel production domain. Use the real one everywhere.

## 1. Google Cloud: create the reCAPTCHA Enterprise key

In [Google Cloud console](https://console.cloud.google.com), with **your Firebase project** selected:

1. **APIs & Services → Library** → search **reCAPTCHA Enterprise API** → **Enable**.
2. **Security → reCAPTCHA** (Fraud Defense) → **Create key**.
3. Display name: `splita-web`. Application type: **Web**.
4. **Domains**: add `splita.vercel.app` and `localhost`. Add your custom domain too if you use one.
   Don't add plain `vercel.app`: that would accept every Vercel site. Preview deployments
   (`splita-git-…vercel.app`) won't pass App Check unless you add their domain.
5. Leave **Use checkbox challenge** off (score-based, no puzzle for visitors). Leave WAF off.
6. **Create**, then copy the **key ID**: that's `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`.

## 2. Firebase: register the key in App Check

In [Firebase console](https://console.firebase.google.com) → your project:

1. **App Check → Apps** → your web app → **reCAPTCHA Enterprise**.
2. Paste the key ID as the **site key**. Keep the default token TTL (1 hour). **Save**.
3. **App Check → APIs**: check that **Firebase AI Logic** and **Cloud Firestore** are **Enforced**.
   If either isn't yet, watch its metrics for a day after deploying (verified requests should
   dominate), then click **Enforce**.
4. **Manage debug tokens**: these are for local `next dev` only. Production never sends one, so
   nothing to add; you can delete tokens from machines you no longer use.

## 3. Firebase: authorize the Vercel domain for Auth

**Authentication → Settings → Authorized domains → Add domain**: `splita.vercel.app` (and the custom
domain, if any). Splita signs visitors in anonymously for receipts; check **Authentication → Sign-in
method → Anonymous** is enabled.

If your Firebase browser API key has **HTTP referrer** restrictions (**Google Cloud → APIs &
Services → Credentials** → the "Browser key"), add `https://splita.vercel.app/*` there as well.

## 4. Vercel project settings

**Add New → Project → Import** `OutstandingVick/splita`, then:

| Setting | Value |
|---|---|
| Framework Preset | Next.js |
| Root Directory | `apps/clerk` |
| Include files outside the Root Directory | Enabled (the default; core and web live there) |
| Install Command | leave the default (from [apps/clerk/vercel.json](../apps/clerk/vercel.json): `npx -y pnpm@12.6.0 install --frozen-lockfile`) |
| Build Command | leave the default (from `vercel.json`: `npx -y pnpm@12.6.0 --filter "@splita/clerk..." build`, which builds core, then web, then the app) |
| Output Directory | leave the default (`.next`) |
| Node.js Version | 24.x (Settings → General) |

`pnpm install` run inside `apps/clerk` installs the whole workspace from the repo root lockfile.
pnpm is pinned through `npx` so the build doesn't depend on which pnpm Vercel preinstalls.

**Environment Variables** (Settings → Environment Variables), for **Production** and **Preview**:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | from Firebase → Project settings → Your apps |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | same |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | same |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | same |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | same |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | same |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | the key ID from step 1 |
| `NEXT_PUBLIC_CLOUD_MODEL` | optional; empty uses the default in `packages/web/src/firebase-reasoner.ts` |
| `NEXT_PUBLIC_FALLBACK_CLOUD_MODEL` | optional; `none` disables the fallback |

These are inlined at build time: after changing one, **redeploy**. Don't add any App Check debug
token variable.

## 5. Check locally with a production build before deploying

With `localhost` on the key (step 1), put the site key in `apps/clerk/.env.local`:

```bash
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=<key ID>
```

Then, from the repo root, run exactly what Vercel runs:

```bash
npx -y pnpm@12.6.0 install --frozen-lockfile
```

```bash
npx -y pnpm@12.6.0 --filter "@splita/clerk..." build
```

```bash
pnpm --filter @splita/clerk start
```

Open http://localhost:3000 → **Open workspace** → **Ask privately**. It should answer, the DevTools
console should show **no** "App Check debug token" line, and **App Check → APIs → Firebase AI
Logic** metrics should count the request as verified.

Without the site key, the production build fails closed: the console shows
`FirebaseConfigError: NEXT_PUBLIC_RECAPTCHA_SITE_KEY is required outside development` and no cloud
call is made. That's what a deploy with the variable missing would do too.

## 6. Deploy

Push to `main` (or click **Deploy** in Vercel). Then repeat the step 5 check on
`https://splita.vercel.app`.
