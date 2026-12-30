# Deployment

> Status: **Ready to deploy** · Last updated: 2026-12-30
>
> How to put CrackTechInterviews on Vercel. The code needs no changes; these steps happen in the Vercel, domain registrar, Plausible, and Sentry dashboards.

## 1. Create the Vercel project

1. In Vercel, choose **Add New → Project** and import `AkshayChandole/crack-tech-interviews` from GitHub.
2. Keep the detected settings: framework **Next.js**, install command `pnpm install`, build command `pnpm build`, output directory default. Node.js 24 comes from `engines` in `package.json`.
3. Deploy. Vercel now builds a **preview** for every pull request and a **production** deployment for every merge to `main`.

## 2. Environment variables

In **Project → Settings → Environment Variables** (see [`.env.example`](../.env.example) for descriptions):

| Variable | Production | Preview |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://<your-domain>` | leave unset |
| `SHOW_DRAFTS` | leave unset | `true` (reviewers see drafts on previews) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | `<your-domain>` | leave unset |
| `NEXT_PUBLIC_SENTRY_DSN` | your Sentry DSN | optional |

Redeploy after changing variables; `NEXT_PUBLIC_*` values are baked in at build time.

Without `NEXT_PUBLIC_SITE_URL`, canonical links and the sitemap use Vercel's production URL (`*.vercel.app`) until a custom domain is set.

## 3. Domain

1. Register the domain at any registrar.
2. In **Project → Settings → Domains**, add it and follow Vercel's DNS instructions (an `A` record for the apex domain, a `CNAME` for `www`). Vercel issues TLS certificates automatically.
3. Set `NEXT_PUBLIC_SITE_URL` to `https://<your-domain>` and redeploy.

## 4. Analytics and error monitoring

- **Plausible:** create a site for the domain and set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`. Page views are tracked automatically; "Was this helpful?" answers appear as the `Feedback` custom event (add it under **Goals**).
- **Sentry:** create a Next.js project and set `NEXT_PUBLIC_SENTRY_DSN`. Source map upload isn't configured yet; stack traces show minified code until it is.

## 5. GitHub settings

- On the `main` branch rule, require the **CI** status check (it now includes Playwright smoke tests).
- Optionally require the **Vercel** deployment check too, so broken builds can't merge.

## 6. Publishing content

Production only shows items with `status: published` and a `review` block. To publish a lesson or problem:

```yaml
status: published
review:
  by: akshay
  date: 2026-12-30
```

The build fails if a published item has no review, or links to an unpublished prerequisite or related item. Review drafts on the pull request's Vercel preview (with `SHOW_DRAFTS=true`) before publishing.

## Checklist before launch

- [ ] Vercel project imported and deploying
- [ ] Preview environment has `SHOW_DRAFTS=true`
- [ ] Domain connected, `NEXT_PUBLIC_SITE_URL` set
- [ ] Plausible and Sentry configured (optional for launch)
- [ ] CI required on `main`
- [ ] MVP content published and reviewed (30 lessons, 10 problems, at least one path)
- [ ] `/sitemap.xml` and `/robots.txt` load on the production domain
- [ ] Sitemap submitted in Google Search Console
