"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  captureUtmParams,
  hasTrackingConsent,
  sanitizeParams,
  sendCapiEvent,
  trackEvent,
} from "@/lib/tracking";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);

  // Initial mount: capture UTMs and send server-side CAPI PageView with the exact same eventID as head fbq
  useEffect(() => {
    captureUtmParams();
    if (!hasTrackingConsent()) return;
    const initId = window.__sanjanaInitPageViewId || `PageView_${Date.now()}`;
    const safe = sanitizeParams({});
    sendCapiEvent("PageView", initId, safe);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "page_view", page_path: pathname, event_id: initId, ...safe });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Subsequent SPA route transitions: fire deduplicated PageView (never duplicate initial load)
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    trackEvent("PageView", {}, { isStandardMeta: true, gtmEvent: "page_view" });
  }, [pathname]);

  // Global delegated click tracking for Phone (tel:) & WhatsApp (wa.me / whatsapp) links
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent(
          "PhoneCallClick",
          { content_category: "phone_call", button_label: target.textContent?.trim() || "tel" },
          { isStandardMeta: false, gtmEvent: "phone_call_click" },
        );
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackEvent(
          "WhatsAppClick",
          { content_category: "whatsapp", button_label: target.textContent?.trim() || "whatsapp" },
          { isStandardMeta: false, gtmEvent: "whatsapp_click" },
        );
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
