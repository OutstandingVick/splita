# Splita

**Splita: cloud intelligence, zero-knowledge context.**

Ask a cloud model about a confidential document without ever sending it who the document is about. Splita splits identities off on your device (Gemini Nano + rules), lets Gemini in the cloud reason only on stand-ins, and restores the real names locally. A hash-chained receipt proves exactly what was sent.

Pitch + demo video: <YOUTUBE_LINK>

Built for the #BuildHybridAI hackathon on **Firebase AI Logic hybrid inference**.

---

## The problem

- **Lawyers can't paste confidential documents into cloud AI.** Client names, account numbers, salaries and addresses are privileged. Under Nigeria's Data Protection Act (NDPA 2023) and professional duties of confidentiality, sending them to a third-party model is a real risk.
- **On-device models alone are too weak for legal reasoning.** Gemini Nano runs privately in Chrome, but it can't reliably analyse a wrongful-termination claim, cite the Labour Act or plan next steps.

So lawyers either avoid AI or take the risk.

## The solution: identity-split inference

Use each model for what it is good at. The **device** handles identities and the **cloud** handles reasoning, and neither ever sees the other's half.

```mermaid
flowchart LR
  subgraph Device["On this device"]
    D["Detect<br/>rules + Gemini Nano<br/>(ONLY_ON_DEVICE)"] --> P["Pseudonymize<br/>Mr. Ogunleye → EMPLOYEE_1"]
    P --> V["Verify<br/>leak guard: no real value remains"]
    R["Restore<br/>EMPLOYEE_1 → Mr. Ogunleye"]
  end
  subgraph Cloud["Cloud"]
    C["Reason<br/>Gemini (ONLY_IN_CLOUD)<br/>stand-ins only"]
  end
  V -->|anonymized payload| C
  C -->|answer with stand-ins| R
  R --> K["Receipt<br/>sha256 of payload, hash-chained<br/>(Firestore, metadata only)"]
```

What the cloud actually receives:

```
I act for EMPLOYEE_1 (the Employee), who was employed by EMPLOYER_1 (the Employer) as a
relationship manager from March 2019. EMPLOYEE_1 was born on DOB_1 and earned a monthly
salary of AMOUNT_NGN_MID_1. ... Please advise on the prospects of a claim at the
National Industrial Court in CITY_NG_2.
```

Courts, agencies and statutes ("National Industrial Court", "CBN", "NDPA 2023") stay visible, because they are public context the model needs. Amounts keep their size bucket (`AMOUNT_NGN_SMALL`, `_MID`, `_LARGE`) so the reasoning stays meaningful.

## Screenshots

| | |
|---|---|
| ![Landing page](docs/screenshots/landing.jpg) | ![Workspace with the demo matter](docs/screenshots/workspace.jpg) |
| **Landing.** Manual redaction, automated. | **Workspace.** The demo matter, ready to ask. |
| ![Pipeline log mid-run](docs/screenshots/pipeline-running.jpg) | ![Split view: your view and the cloud's view](docs/screenshots/split-view.jpg) |
| **Pipeline log.** On-device stages done, the cloud call streaming. | **Split view.** Real names stay on the left; the cloud only sees stand-ins. |
| ![Fail-closed stop](docs/screenshots/fail-closed.jpg) | |
| **Fail-closed.** When the cloud fails, nothing is restored and no real value has left the device. | |

## Who it's for

- **Primary:** Nigerian lawyers and legal clerks reviewing letters, contracts and statements. They get cloud-quality legal analysis (legal basis, amounts, next steps, what to confirm with a lawyer) without disclosing client identities.
- **Applies equally to:** HR (disciplinary and termination files), health (patient letters), finance (KYC and loan files). It fits anywhere a document's meaning matters but its identities must stay private.
- **Why trust it:** fail-closed by design. A receipt for every answer, verifiable in the browser.

---

## How Splita uses Firebase AI Logic hybrid inference

Every model call goes through the Firebase JS SDK (`firebase/ai`, `getGenerativeModel` with an `InferenceMode`). On-device means **Gemini Nano in Chrome**. Cloud means **`gemini-3.5-flash`**, with `gemini-3.5-flash-lite` as the fallback, on the Gemini Developer API.

| Call site | InferenceMode | What it does | Sees real identities? |
|---|---|---|---|
| [`createNanoModel`](packages/web/src/nano-model.ts) → [`NanoDetector.detect`](packages/web/src/nano-detector.ts) | `ONLY_ON_DEVICE` | Finds PERSON/ORG names the rules missed. JSON-schema constrained. Never falls back to cloud. | Yes, and they never leave the device |
| [`NanoDetector.warmUp`](packages/web/src/nano-detector.ts) via [`warmUpNano`](packages/web/src/nano-model.ts) | `ONLY_ON_DEVICE` | One trivial call on page load so the model is loaded before the first run. | No |
| [`createCloudModel`](packages/web/src/firebase-reasoner.ts) → `FirebaseReasoner.reason` | `ONLY_IN_CLOUD` | Legal reasoning on the pseudonymized prompt. Retries 429/500/503, then falls back to a second cloud model, also `ONLY_IN_CLOUD`. | No: placeholders only, checked by the leak guard |
| [`createExplainModel`](packages/web/src/quick-explain.ts) → `QuickExplainer.explain` | `PREFER_ON_DEVICE` | **Quick explain** on the workspace answer (and `/pipeline-test`): defines a term or placeholder type. Nano when available, cloud otherwise. The UI shows the SDK's `response.inferenceSource` as a badge. | No: placeholders become their type, and terms containing a vault identity are refused |
| [`getHybridModel` / `runHybrid`](apps/clerk/lib/hybrid.ts) on `/spike` | all four modes | Phase 0 spike: runs one prompt in each mode, reports `inferenceSource`, and triggers the model download (`initializeDeviceModel`). | No |

- **On-device calls never overlap.** The SDK's Chrome adapter creates a new session per `generateContent()` and destroys the previous one. Every on-device-capable call therefore goes through one single-flight [`OnDeviceQueue`](packages/web/src/on-device-queue.ts), and a run waits for page-load warm-up to finish.
- **Nano stays fast.** Rules run first, in milliseconds. Nano is sent only the sentences containing a capitalized name that rules and the allowlist didn't cover, batched into one prompt with a size-bounded JSON schema ([`name-candidates.ts`](packages/web/src/name-candidates.ts)). If rules covered everything, the Nano pass is skipped.
- **Concise, streamed answers.** `maxOutputTokens: 800` with MINIMAL thinking. The answer streams via `generateContentStream` and falls back to a plain call if the stream fails.

**Other Firebase services**

| Service | Use |
|---|---|
| **App Check** | Enforced on AI Logic. Development uses the debug token ([`lib/firebase.ts`](apps/clerk/lib/firebase.ts)); production requires a reCAPTCHA Enterprise key and fails closed without it. |
| **Anonymous Auth** | Signs in on app load. Receipts live under `users/{uid}/receipts`. |
| **Firestore** | Hash-chained receipts written with Firestore Lite (one HTTPS request per write) ([`firestore-receipts.ts`](packages/web/src/firestore-receipts.ts)). Metadata only: hashes, counts, enums, timings. A client-side whitelist ([`receipt-safety.ts`](packages/web/src/receipt-safety.ts)) runs before every write. |
| **Security rules** | [`firebase/firestore.rules`](firebase/firestore.rules): owner-only read, create only with a full field whitelist, **update and delete always denied** (append-only), everything else closed. |

---

## Features

- **Split view:** *Your view* (real names, on device) beside *Cloud's view* (the exact payload). Placeholders are amber when rules found them and violet when Gemini Nano did. Hover shows type and detector, and highlights every real mention on the left.
- **Nano-caught chip:** "Gemini Nano caught N identities rules missed". Click it to jump to the first violet span.
- **Live pipeline strip:** Detect → Pseudonymize → Verify → Cloud → Restore → Receipt, with real timings, a live Cloud counter and retry/fallback status. Below it, a one-line summary of what ran on device and what ran in the cloud.
- **Streaming answer:** the cloud's raw reply streams in while the device restores complete placeholders as they arrive.
- **Receipts and Verify:** each answer gets a receipt card (payload hash, entity counts, detectors, model and attempts, timings, chain link). **Verify** recomputes sha256 of the payload shown in Cloud's view in the browser and shows ✓.
- **Chain integrity:** `/receipts` lists every receipt by matter and checks that every hash recomputes and every link is unbroken.
- **Extraction probe:** on the demo matter, "Try to extract names" asks the cloud outright for the real names through the normal pipeline. It can't reveal them, because it never received them.
- **Quick explain:** click a legal term in the answer. It uses `PREFER_ON_DEVICE`, with an on-device or cloud badge.
- **Offline preview:** with no connection, detection still runs and shows exactly what would be sent. Asking is paused and nothing leaves the device.
- **Fail-closed:** any failure before the cloud means nothing was sent. A missing receipt means no answer is shown. Errors are explained in plain language.
- **Retries and fallback:** a 35 s per-call timeout, retries on 429/500/503 with backoff and jitter, then a second cloud model with the same anonymized payload.
- **PDF on device:** `.pdf` text is extracted in the browser with pdf.js (never uploaded). The page count is shown, and scanned PDFs with no text layer get a warning. `.txt` works too.
- **Matters:** one vault per matter, stored only in this browser, plus a one-click demo matter (*Ogunleye v. Zenith Bank*).

---

## Architecture

- **Local-first.** Identity detection, the identity vault (IndexedDB, one store per matter), restoration and verification all run in the browser. Only anonymized text and metadata-only receipts leave it.
- **Fail-closed.** Any error before the cloud call stops the run before anything is sent. A leak guard rejects the payload if any known alias survives pseudonymization. Answers are shown only once a receipt is saved.
- **Pipes and filters in a hexagonal core.** `packages/core` is a pure TypeScript pipeline (`detect → resolve → pseudonymize → verify → reason → restore → receipt`). It talks to the outside world only through ports (`DetectorPort`, `VaultPort`, `ReasonerPort`, `ReceiptPort`, `HasherPort`). Browser and Firebase adapters live in `packages/web`.

```
packages/
  core/   pure TS pipeline: rules, resolver, pseudonymizer, leak guard, restorer,
          receipts + chain verification, public-term allowlist (no Firebase/browser imports)
  web/    adapters: NanoDetector (ONLY_ON_DEVICE), FirebaseReasoner (ONLY_IN_CLOUD),
          QuickExplainer (PREFER_ON_DEVICE), IndexedDBVault, FirestoreReceipts, OnDeviceQueue
  sdk/    reserved for the public SDK
apps/
  clerk/  Next.js app: / (landing), /workspace, /receipts; dev tools /spike, /pipeline-test
firebase/ firestore.rules, indexes, project config
docs/     PHASE0–3 build notes
```

---

## Setup

### Prerequisites

- Node 20+, pnpm 10+, git.
- **Chrome desktop** (latest stable) on macOS 13+, Windows 10/11 or Linux. You need at least 22 GB free disk, plus either a GPU with more than 4 GB VRAM or 16 GB RAM with 4+ CPU cores.

### 1. Enable Gemini Nano in Chrome

1. Open `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input`, set it to **Enabled**, and relaunch.
2. Open `chrome://on-device-internals` and check the model state.
3. In DevTools, run `await LanguageModel.availability()`. If it returns `downloadable`, open `/spike` and click **Download model**. Without Nano, Splita runs in **rules-only mode**.

### 2. Firebase project

1. Create a Firebase project and register a **Web app**.
2. **AI Logic** → Get started → **Gemini Developer API**.
3. **Authentication** → Sign-in method → enable **Anonymous**.
4. **Firestore** → create a database in production mode.
5. **App Check**: confirm enforcement for AI Logic. You'll add the debug token in step 4.

### 3. Configure and run

```bash
git clone https://github.com/OutstandingVick/splita.git
```

```bash
cd splita && pnpm install
```

```bash
cp apps/clerk/.env.example apps/clerk/.env.local
```

Fill in `NEXT_PUBLIC_FIREBASE_*` from Project settings → Your apps. The `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and model variables can stay empty in development.

```bash
pnpm --filter @splita/clerk dev
```

This builds `core` and `web`, keeps them rebuilding on save, and starts Next on http://localhost:3000.

### 4. App Check debug token

Open the app in Chrome and look in DevTools for `App Check debug token: <uuid>`. Add that token in **App Check → Apps → ⋮ → Manage debug tokens**.

### 5. Deploy Firestore rules and indexes

```bash
cd firebase && npx firebase-tools login
```

```bash
npx firebase-tools deploy --only firestore
```

Then open **/** → **Open workspace** → **Ask privately**.

### 6. Deploy to Vercel

See [docs/deploy-vercel.md](docs/deploy-vercel.md): Vercel settings for the monorepo, the
environment variables, and the console steps for App Check with reCAPTCHA Enterprise.

---

## Testing

**330 tests**: 231 in `core`, 77 in `web` with Firebase mocked, and 22 in the app. They cover the rules, resolver, leak guard, restorer (including injection attempts and streaming partial tokens), receipts and chain verification, retries and fallback, the on-device queue, Nano parsing, receipt safety, and the app's pure logic.

```bash
pnpm test
```

```bash
pnpm build
```

---

## Known limits

- **Pronouns and gender:** names are replaced, but pronouns ("his", "her") are not, so the cloud can infer a party's gender.
- **Nano accuracy:** Gemini Nano is best-effort. It can miss unusual names, and its suggestions are mapped back only to exact whole-word matches. Rules run regardless, and the leak guard checks every known alias, but a name neither detector finds would be sent.
- **The vault is per-browser:** each matter's identity mapping lives in this browser's IndexedDB. Clearing site data, or switching browser or device, loses the mapping for earlier answers.
- **Nigeria-first rules:** the phone, NUBAN, naira, state and city rules and the name dictionary are Nigerian.
- **Scanned PDFs** need OCR first. Splita only reads PDFs that have a text layer.
- **AI assistance, not legal advice.** Confirm with a qualified lawyer.

---

## License

[Apache-2.0](LICENSE)
