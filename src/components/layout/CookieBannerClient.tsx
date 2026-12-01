"use client";

import { useSyncExternalStore } from "react";
import Link from "@/i18n/link";

// The visitor's choice lives in localStorage under this key ("accepted" or
// "declined"). The Google tag bootstrap in the root layout reads the same key, so
// a declined choice also applies from the first moment of the next page load.
export const CONSENT_STORAGE_KEY = "tt_cookie_consent";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

function setConsent(value: "granted" | "denied") {
  (window as GtagWindow).gtag?.("consent", "update", {
    ad_storage: value,
    analytics_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

// Whether the visitor has already chosen. Read from localStorage on the client only
// (the server snapshot is "decided", so nothing is rendered until the page hydrates).
const listeners = new Set<() => void>();
let decidedThisPageView = false;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function hasDecided(): boolean {
  if (decidedThisPageView) return true;
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) !== null;
  } catch {
    // Storage blocked (private mode): the notice shows again on the next page.
    return false;
  }
}

type Props = {
  title: string;
  body: string;
  policyLabel: string;
  acceptLabel: string;
  declineLabel: string;
};

export function CookieBannerClient({ title, body, policyLabel, acceptLabel, declineLabel }: Props) {
  const decided = useSyncExternalStore(subscribe, hasDecided, () => true);

  function choose(choice: "accepted" | "declined") {
    decidedThisPageView = true;
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore: the choice still applies to this page view.
    }
    setConsent(choice === "accepted" ? "granted" : "denied");
    listeners.forEach((listener) => listener());
  }

  if (decided) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={title}
      className="fixed inset-x-3 bottom-3 z-50 rounded-xl border border-ink-200 bg-white p-4 shadow-card-hover sm:inset-x-auto sm:bottom-5 sm:start-5 sm:max-w-md"
    >
      <p className="text-sm font-bold text-ink-900">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-700">
        {body}{" "}
        <Link href="/privacy-policy" className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800">
          {policyLabel}
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {acceptLabel}
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="inline-flex h-10 items-center justify-center rounded-md border border-ink-300 bg-white px-5 text-sm font-semibold text-ink-900 hover:bg-ink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900"
        >
          {declineLabel}
        </button>
      </div>
    </div>
  );
}
