"use client";

import { useEffect } from "react";

// Pushes a `phone_click` event to the GTM dataLayer whenever any tel: link on
// the site is tapped, so calls can be tracked as a GA4 key event.
export function PhoneClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (!link) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "phone_click",
        link_url: link.getAttribute("href"),
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
