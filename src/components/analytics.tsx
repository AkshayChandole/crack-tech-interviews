import Script from "next/script";

// Privacy-friendly page analytics (Plausible: no cookies, no personal data),
// loaded only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. Custom events go
// through trackEvent() in src/lib/analytics.ts.
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  const src =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ??
    "https://plausible.io/js/script.js";
  return (
    <>
      <Script
        defer
        data-domain={domain}
        src={src}
        strategy="afterInteractive"
      />
      {/* Queues events sent before the script finishes loading. */}
      <Script id="plausible-queue" strategy="afterInteractive">
        {
          "window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments) }"
        }
      </Script>
    </>
  );
}
