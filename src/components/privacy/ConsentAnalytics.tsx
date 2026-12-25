"use client";

import { Analytics } from "@vercel/analytics/next";
import { getConsent, useCookieConsent } from "@/lib/cookie-consent";

/** Loads visit statistics only after the person agreed to them. */
export function ConsentAnalytics() {
  const consent = useCookieConsent();
  if (!consent?.analytics) return null;
  // The script stays on the page once loaded, so this also stops it sending
  // anything after someone changes their mind.
  return (
    <Analytics
      beforeSend={(event) => (getConsent()?.analytics ? event : null)}
    />
  );
}
