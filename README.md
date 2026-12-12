# AfterCall

Post-call sales assistant: marketing site and application. Next.js 16, TypeScript, Tailwind 4, Supabase, Gemini, Stripe payment links.

## Local setup
1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) once in the SQL editor.
2. Supabase → Authentication → URL configuration: set the Site URL, and add `https://your-domain/auth/callback` and `http://localhost:3000/auth/callback` to the redirect URLs.
3. Copy `.env.example` to `.env.local` and fill it in.
4. `npm install`, then `npm run dev`.

`npm test` checks the business logic and runs the schema, including workspace isolation, on an in-process Postgres. `npm run typecheck` and `npm run build` check the app.

## Deploying to Hostinger
1. hPanel → Websites → Create site → **Web App** → Import Git repository → this repo, branch `main`.
2. Framework preset **Next.js**, Node **22.x**, install `npm install`, build `npm run build`, start `npm start`.
3. Add every variable from `.env.example` **before the first build**. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.
4. Connect the domain to the web app in hPanel and enable SSL. Set `NEXT_PUBLIC_SITE_URL` to `https://your-domain` and redeploy.
5. Update the Supabase Site URL and redirect URLs to the domain.

## Payments
The three payment links are matched to plans by amount: $47 Starter, $57 Pro, $97 Business. Nothing is unlocked by returning from checkout.

In Stripe, add a webhook to `https://your-domain/api/stripe/webhook` with events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`. Confirm the links are recurring monthly prices. The supplied links are **test mode**; swap in live links and a live secret to charge real money.

Manual activation, if needed (SQL editor):

```sql
update subscriptions set plan = 'pro', status = 'active' where org_id = '<workspace id>';
```

Form submissions (contact, demo and similar) are stored in the `lead_requests` table. No email is sent.

## Before launch
- Have the legal pages reviewed and add your company details.
- Re-check the competitor descriptions in `src/content/compare.ts`.
- The pricing page promises priority support and data import help on Business; keep or remove.
- Turn on email confirmation in Supabase and configure your own SMTP.
- Add rate limiting on the public forms if they attract spam.

See [`docs/AUDIT.md`](docs/AUDIT.md) for the reference audit and the deliberate differences from it.
