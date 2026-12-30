// Custom analytics events. Sends to Plausible when its script is loaded
// (see the analytics setup in the root layout); otherwise does nothing.

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string> },
    ) => void;
  }
}

export function trackEvent(name: string, props?: Record<string, string>) {
  window.plausible?.(name, props ? { props } : undefined);
}
