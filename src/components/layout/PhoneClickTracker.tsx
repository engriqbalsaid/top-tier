"use client";

import { useEffect } from "react";

// Pushes a `phone_click` event to the GTM dataLayer whenever a tel: link on the
// site is tapped, and a `whatsapp_click` event for any WhatsApp click-to-chat link
// (floating button, footer, contact page), and `email_click` for mailto: links, so
// each can be tracked as a GA4 key event.
// One delegated listener covers every link, including server-rendered ones.
const TRACKED_LINKS = 'a[href^="tel:"], a[href^="mailto:"], a[href^="https://api.whatsapp.com/send"], a[href^="https://wa.me/"]';

export function PhoneClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.(TRACKED_LINKS);
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: href.startsWith("tel:") ? "phone_click" : href.startsWith("mailto:") ? "email_click" : "whatsapp_click",
        link_url: href,
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
