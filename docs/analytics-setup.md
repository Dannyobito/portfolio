# Portfolio Analytics Setup

The analytics API runs as Next.js Route Handlers on Vercel. Events are stored in Neon Postgres, and the private dashboard is available at `/analytics`. Tracking is disabled unless `NEXT_PUBLIC_ANALYTICS_ENABLED=true` is set, which keeps local and Preview traffic out of production analytics by default.

## 1. Create the Neon database

1. Sign in at [Neon](https://console.neon.tech/) and start with its Free plan if you want to keep the database cost at zero. Check the current plan limits in Neon before production use; upgrade only if your storage or compute usage outgrows them.
2. Choose a region near the Vercel Function region. This project uses Vercel's default `iad1` Function region unless you changed it; Neon recommends `aws-us-east-1` for that default.
3. Open the project, select **Connect**, choose the production branch, database, and role, and keep **Connection pooling** enabled. Copy the generated connection string. It is the value for `DATABASE_URL`; keep it private.
4. Open Neon **SQL Editor**, select the same branch and database, then execute the complete contents of [`database/analytics.sql`](../database/analytics.sql). Confirm that `analytics_events` and its indexes were created.

## 2. Generate the application secrets

Run this command in PowerShell from the project directory three times, keeping each output separate:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Use the first output for `ANALYTICS_SALT`, the second for `ANALYTICS_SESSION_SECRET`, and the third for `CRON_SECRET`. Generate a separate strong password for `ANALYTICS_ADMIN_PASSWORD`; a password manager is a good place to create and store it. Never paste these values into source files, commits, chat, or screenshots.

## 3. Add variables in Vercel

1. Open the portfolio project in the [Vercel dashboard](https://vercel.com/dashboard), then open **Settings → Environment Variables**.
2. Add these variables to the **Production** environment. Keep the four secret values marked sensitive where Vercel offers that choice.

   | Name                            | Value                                         |
   | ------------------------------- | --------------------------------------------- |
   | `DATABASE_URL`                  | The pooled Neon connection string from step 1 |
   | `ANALYTICS_SALT`                | First generated random value                  |
   | `ANALYTICS_SESSION_SECRET`      | Second generated random value                 |
   | `ANALYTICS_ADMIN_PASSWORD`      | Your dashboard password                       |
   | `CRON_SECRET`                   | Third generated random value                  |
   | `NEXT_PUBLIC_ANALYTICS_ENABLED` | `true`                                        |

3. Leave `NEXT_PUBLIC_ANALYTICS_ENABLED` unset or set it to `false` for **Preview** deployments unless you intentionally want preview traffic collected. If enabling Preview, use a separate Neon branch/database so test events cannot mix with production.
4. Save the variables and redeploy the Production deployment. Vercel applies environment changes to new deployments, not the deployment that is already running.

The `vercel.json` schedule calls `/api/analytics/cleanup` daily at 03:00 UTC. Vercel sends the configured `CRON_SECRET` as a bearer token; the endpoint deletes events older than 180 days. Cron jobs run for Production deployments, not Preview deployments. On Vercel Hobby, the once-daily job may run at any point during the scheduled hour.

## 4. Set up local development

1. Copy `.env.example` to `.env.local`.
2. Put the same Neon connection string and secret values into `.env.local`; set `NEXT_PUBLIC_ANALYTICS_ENABLED=true` only when you want local testing events to reach that database.
3. Start the app with `npm run dev`, open `http://localhost:3000/analytics`, and sign in with `ANALYTICS_ADMIN_PASSWORD`.
4. Test attribution with `http://localhost:3000/?s=wa` or `http://localhost:3000/?s=sc`. The tracker captures the source in tab-scoped `sessionStorage`, removes only `s` from the address bar, and keeps first/latest source attribution through refreshes in that tab. Local development has no Vercel geo headers or client IP estimate, so city and daily unique counts will be missing locally.

To sync Vercel Development variables instead of entering them manually, link the local folder with the Vercel CLI and run `vercel env pull .env.local`. Do not commit `.env.local`.

## 5. Open and use the dashboard

After Production redeploys, visit `https://dev.dannyobito.com/analytics` and sign in. The dashboard supports 7-, 30-, and 90-day reports for page views, daily estimated uniques, visible page time, popular and landing pages, first/latest sources, referrer domains, city/country/region, device/browser/OS categories, time zones, viewport buckets, scroll milestones, section dwell, and interactions. City is collected by default from Vercel's IP-derived `x-vercel-ip-city` header; city counts below three sessions are omitted from the report. The location is approximate and is not GPS.

The first-touch and latest-touch source codes are maintained in `src/lib/analytics-core.ts`. To add a tagged source, add its short code, display label, and known referrer hosts there. Current examples include `?s=wa` for WhatsApp, `?s=x` for X, and `?s=sc` for Snapchat. The collection switches and dashboard sections are in `src/lib/analytics-config.ts`; city collection is on by default. Change these settings deliberately and redeploy.

## Data and privacy notes

- The site does not store raw IP addresses or full User-Agent strings. A daily HMAC derived from the IP address and User-Agent is stored only to estimate distinct visitors for that UTC day; it rotates daily and cannot produce a cross-day unique-person count.
- City, country, region, and timezone are sourced from Vercel's request headers. No latitude, longitude, postal code, form values, email addresses, or complete outbound URLs are stored.
- The analytics tracker uses `sessionStorage` only for first/latest source attribution, not for visitor identity. The separate HTTP-only cookie on `/analytics` authenticates the dashboard administrator.
- Cookieless collection and hashing do not automatically make analytics legally exempt from consent or notice requirements. Review requirements for the jurisdictions where visitors live and update the site's privacy notice accordingly.
- Keep Preview tracking disabled unless intentionally testing it. For production database usage, review current [Neon plans and limits](https://neon.com/pricing) and [Vercel function/cron limits](https://vercel.com/docs/cron-jobs/usage-and-pricing); free-plan quotas can change.
