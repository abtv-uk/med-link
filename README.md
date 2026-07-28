# Med-Link

An offline-first tool for first responders to record a patient's A-E primary survey assessment and hand it off to the next clinician via a QR code — no network connection required at the point of care.

**Live demo:** https://abtv-uk.github.io/med-link/ (deploys automatically from `main` via GitHub Actions — see [Deployment](#deployment) below; the URL goes live after the first successful workflow run and Pages being enabled in repo settings).

## The problem

First responders (paramedics, triage staff, volunteers in disaster/field settings) often assess a patient with no reliable internet or mobile signal, then need to hand that patient off — to another responder, a receiving hospital, or a second unit — without losing what was recorded. Med-Link lets a responder fill out a structured A-E (Airway, Breathing, Circulation, Disability, Exposure) assessment on their phone and transfer it to the next person by having them scan a QR code, rather than relying on radio, verbal handoff, or a connected backend.

## How the QR record/transfer flow works

1. A responder fills in patient info and the A-E assessment fields in the app (`app/page.tsx`).
2. On generating a QR code, the assessment is serialized to JSON, encrypted client-side with `crypto-js` (AES), and encoded into a QR code image with the `qrcode` library (`generateQRCode` in `app/page.tsx`).
3. Another responder scans that QR code using the device camera (`components/qr-scanner.tsx`, built on `jsqr`), which decrypts the payload back into the assessment data — restoring the full record on the new device without needing a live connection between the two.
4. Each assessment carries a version number, a device ID, and a change log, so if the record is later synced to the backend and edited on multiple devices, updates can be reconciled rather than blindly overwritten.
5. When connectivity is available, patient records can also be persisted to and fetched from Supabase (`lib/patientService.ts`, `lib/supabase.ts`), and looked up by ID at `/patient/[id]`. The QR flow itself does not depend on this — it works fully offline, device-to-device.

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router) + React 18 + TypeScript
- Tailwind CSS, Radix UI primitives, shadcn/ui-style components (`components/ui`)
- `qrcode` (generate) and `jsqr` (scan) for the QR transfer
- `crypto-js` for client-side AES encryption of QR payloads
- [Supabase](https://supabase.com/) (`@supabase/supabase-js`) as the optional backend for persisting and looking up patient records when online

## Running locally

Requires Node.js and one of npm/pnpm/yarn (lockfiles for all three are present; pick one).

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

Other scripts (from `package.json`):

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint the project
```

If you want the Supabase-backed features (saving/looking up patients online) to work, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in a `.env.local` file. The QR generate/scan flow itself does not require these.

## Deployment

The app is statically exported (`output: "export"` in `next.config.mjs`) and deployed to GitHub Pages by [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) on every push to `main`.

One-time setup, in the repo's GitHub settings:

1. **Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
2. Optionally, **Settings → Secrets and variables → Actions**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` if you want the deployed build to talk to a real Supabase project. Without them the build still succeeds and the offline QR record/transfer flow works fully — only the optional online save/lookup features are inert.

Notes on the static export:

- The build sets `basePath`/`assetPrefix` to `/med-link` when `GITHUB_PAGES=true` (set by the workflow), so assets resolve correctly under `https://abtv-uk.github.io/med-link/`.
- `/patient/[id]` is a dynamic route, but static export can only pre-render known paths, so it pre-renders a single placeholder shell. A custom 404 page (`scripts/gh-pages-404.html`, copied over Next's generated `out/404.html` by the `postbuild` script) redirects any unmatched `/patient/<id>` URL to that shell with the real ID passed as `?id=...`, which the page reads client-side.
- QR codes generated from a saved patient (`generateQRFromPatient` in `app/page.tsx`) are built from `window.location.origin` plus `NEXT_PUBLIC_BASE_PATH` (set to `/med-link` on GitHub Pages), so they point at wherever the app is actually running rather than a hardcoded URL.

## License

MIT — see [LICENSE](LICENSE).
