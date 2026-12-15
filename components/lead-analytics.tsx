"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export const eventTypes = [
  ["wedding", "חתונה בטבע"],
  ["private_event", "אירוע פרטי"],
  ["corporate_event", "אירוע עסקי / כנס"],
  ["field_event", "הפקת שטח / פסטיבל"],
  ["other", "אחר"],
] as const;

export function trackConfirmedLead(eventType: FormDataEntryValue | null) {
  const category = eventTypes.find(([value]) => value === eventType)?.[0] ?? "unspecified";
  // Never pass form fields, names, phone numbers, locations or message text to GA.
  sendGAEvent("event", "generate_lead", { event_type: category });
}

export default function LeadAnalytics() {
  useEffect(() => {
    // One listener covers existing and future contact links across all routes.
    const handleClick = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href") ?? "";
      if (href.toLowerCase().startsWith("tel:")) {
        sendGAEvent("event", "phone_click");
        return;
      }
      try {
        const url = new URL(href, window.location.href);
        if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) {
          sendGAEvent("event", "whatsapp_click");
        }
      } catch {
        // Ignore invalid URLs; never interfere with navigation.
      }
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);
  return null;
}
