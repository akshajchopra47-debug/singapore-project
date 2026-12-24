# The Climate Architects — Vercel + Supabase deploy package

New minimal black-and-white site (with snow/Christmas layer, free homepage
checker, gated dashboard with login/sign-up) + your existing Vercel API.

## Structure
- `public/index.html` — the whole new site + dashboard (hash routing, e.g. `/#/dashboard`, `/#/login`)
- `public/dashboard.html` etc. — redirects so old URLs keep working
- `api/` — your existing Vercel serverless functions (auth, audits, chat, calculate, extract-*, contact). One small fix: `api/auth.js` CORS now allows PATCH (settings update).
- `package.json`, `vercel.json` — unchanged from your project
- `supabase-schema.sql` — reference schema, only if tables do not exist yet

## How auth works
- Homepage interactive checker: results are shown free, no account needed.
- Dashboard (`/#/dashboard`): login/sign-up required.
- Frontend calls same-origin `/api/auth?action=register|login|me|update` and
  `/api/audits` with `Authorization: Bearer <token>`. No Supabase key is in the browser.
- Users are stored in Supabase `users` (bcrypt password hash), reports in `audits`.
- If the API is unreachable (e.g. preview), the site clearly shows Preview mode
  and uses a local demo account instead. Real API errors (wrong password etc.)
  are always shown, never silently replaced by demo mode.

## Environment variables (Vercel → Project → Settings → Environment Variables)
- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `SUPABASE_SECRET_KEY` — Supabase secret/service key (server-side only, never share)
- `JWT_SECRET` — long random string for signing login tokens
- `OPENROUTER_API_KEY` — for Aria chat / AI extraction (existing feature)
- `SITE_URL` (optional) — e.g. https://www.theclimatearchitects.com

## Deploy
Option A (Git): replace the files in your existing repo with this package
(keep your `.env` values in Vercel, they are not in this zip), commit, push.
Vercel redeploys automatically.

Option B (CLI):
```bash
npm install -g vercel
cd tca-vercel-deploy
vercel        # preview deploy, check login/sign-up + dashboard
vercel --prod # production
```

## After deploying, test this order
1. Open the homepage, run the interactive checker logged out — results show free.
2. Open `/#/dashboard` logged out — you should get the login/sign-up screen.
3. Sign up with a test email — you should land in the dashboard, and a row
   should appear in Supabase → Table Editor → `users`.
4. Run the ESG diagnostic — a row should appear in `audits`, and My Reports lists it.
5. Log out, log back in, try a wrong password (should show "Invalid email or password").

## Notes
- Book-a-call / waitlist forms in this build save on-device and show a success
  state; `api/contact.js` currently only logs submissions. Wire it to email/CRM
  before relying on it for real leads.
- Christmas sale countdown currently ends 25 Dec; ask Muse to move it to 31 Dec
  and set your exact offer when ready.
