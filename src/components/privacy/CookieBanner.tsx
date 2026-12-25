"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  chooseCookies,
  closeCookieSettings,
  useCookieConsent,
  useCookieSettingsOpen,
} from "@/lib/cookie-consent";

const BUTTON =
  "border border-white px-5 py-2.5 font-mono text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const SOLID = `${BUTTON} bg-white text-black hover:bg-zinc-200`;
const PLAIN = `${BUTTON} text-white hover:bg-white hover:text-black`;

export function CookieBanner() {
  const consent = useCookieConsent();
  const isOpen = useCookieSettingsOpen();

  // Undefined on the server: showing nothing there avoids a flash for people
  // who already chose.
  if (consent === undefined || (consent && !isOpen)) return null;
  // The key starts the form from the saved choice each time it opens.
  return (
    <Banner
      key={String(isOpen)}
      analytics={consent?.analytics ?? false}
      reopened={isOpen}
    />
  );
}

function Banner({
  analytics,
  reopened,
}: {
  analytics: boolean;
  reopened: boolean;
}) {
  const [isChoosing, setIsChoosing] = useState(reopened);
  const [allowAnalytics, setAllowAnalytics] = useState(analytics);

  return (
    <section
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto border-t border-zinc-700 bg-zinc-950 text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl pr-10 lg:pr-0">
          <h2 className="font-sans text-base font-bold">Your cookie choices</h2>
          <p className="mt-1 font-mono text-sm leading-relaxed text-zinc-300">
            We store what this site needs to work. With your permission, we also
            count visits to improve this site.{" "}
            <Link
              href="/privacy"
              className="text-white underline underline-offset-4"
            >
              Privacy policy
            </Link>
          </p>

          {isChoosing && (
            <ul className="mt-4 divide-y divide-zinc-800 border-y border-zinc-800 font-mono text-sm">
              <li className="py-3">
                <p className="font-semibold">Essentials: always on</p>
                <p className="text-zinc-400">
                  What the site needs to work, such as this choice.
                </p>
              </li>
              <li className="py-3">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={allowAnalytics}
                    onChange={(event) =>
                      setAllowAnalytics(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 shrink-0 accent-white"
                  />
                  <span>
                    <span className="block font-semibold">
                      Visit statistics
                    </span>
                    <span className="text-zinc-400">
                      Which pages are opened, counted by Vercel. No names.
                    </span>
                  </span>
                </label>
              </li>
            </ul>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => chooseCookies(true)}
            className={SOLID}
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => chooseCookies(false)}
            className={SOLID}
          >
            Essentials only
          </button>
          {isChoosing ? (
            <button
              type="button"
              onClick={() => chooseCookies(allowAnalytics)}
              className={PLAIN}
            >
              Save my choice
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsChoosing(true)}
              className={PLAIN}
            >
              Choose
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        // Closing without choosing means essentials only. Closing the settings
        // again keeps the choice that was already made.
        onClick={() =>
          reopened ? closeCookieSettings() : chooseCookies(false)
        }
        aria-label={reopened ? "Close" : "Close and use essentials only"}
        className="absolute right-3 top-3 p-2 text-zinc-400 transition-colors hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </section>
  );
}
