// Client-side error monitoring with Sentry, enabled only when
// NEXT_PUBLIC_SENTRY_DSN is set. The value is inlined at build time, so
// without it the Sentry SDK isn't included in the bundle at all.
if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  void import("@sentry/nextjs").then((Sentry) => {
    Sentry.init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
      tracesSampleRate: 0.1,
    });
  });
}
