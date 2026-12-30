"use client";

import { API_URL } from "./api";

export const META_PIXEL_ID = "1708388337297926";
const UTM_KEY = "sanjana-utm-params";
export const CONSENT_KEY = "sanjana-cookie-consent";

const SAFE_KEYS = new Set([
  "job_id",
  "job_title",
  "sector",
  "country",
  "content_name",
  "content_category",
  "role",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
  "button_label",
]);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    __sanjanaInitPageViewId?: string;
  }
}

export function hasTrackingConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CONSENT_KEY) !== "declined";
  } catch {
    return true;
  }
}

export function captureUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid", "gclid"];
  const search = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const k of keys) {
    const v = search.get(k);
    if (v) found[k] = v.slice(0, 150);
  }
  try {
    if (Object.keys(found).length > 0) {
      const prev = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}");
      const merged = { ...prev, ...found };
      sessionStorage.setItem(UTM_KEY, JSON.stringify(merged));
      return merged;
    }
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}");
  } catch {
    return found;
  }
}

export function sanitizeParams(params: Record<string, unknown> = {}): Record<string, string | number | boolean> {
  const utm = captureUtmParams();
  const safe: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries({ ...utm, ...params })) {
    if (SAFE_KEYS.has(k) && (typeof v === "string" || typeof v === "number" || typeof v === "boolean")) {
      safe[k] = typeof v === "string" ? v.slice(0, 200) : v;
    }
  }
  return safe;
}

export function safeSourceUrl(): string {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}${window.location.pathname}`;
}

export function makeEventId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function sendCapiEvent(eventName: string, eventId: string, safeParams: Record<string, unknown>) {
  if (!hasTrackingConsent()) return;
  try {
    void fetch(`${API_URL}/meta/capi/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: eventName,
        event_id: eventId,
        event_source_url: safeSourceUrl(),
        custom_data: safeParams,
      }),
      keepalive: true,
    }).catch(() => {
      /* non-blocking: the API may be offline or blocked */
    });
  } catch {
    /* non-blocking */
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {},
  options?: { isStandardMeta?: boolean; gtmEvent?: string },
) {
  if (typeof window === "undefined" || !hasTrackingConsent()) return;
  const safe = sanitizeParams(params);
  const eventId = makeEventId(eventName);

  // 1. Meta Pixel (Browser)
  if (typeof window.fbq === "function") {
    const method = options?.isStandardMeta ? "track" : "trackCustom";
    window.fbq(method, eventName, safe, { eventID: eventId });
  }

  // 2. Meta Conversions API (Server-side with matching event_id for deduplication)
  sendCapiEvent(eventName, eventId, safe);

  // 3. Google Tag Manager / GA4 dataLayer & gtag
  const gtmEventName = options?.gtmEvent || eventName;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: gtmEventName,
    event_id: eventId,
    page_path: window.location.pathname,
    ...safe,
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", gtmEventName, {
      event_id: eventId,
      page_path: window.location.pathname,
      ...safe,
    });
  }
}
