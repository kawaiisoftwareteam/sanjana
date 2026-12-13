"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_KEY } from "@/lib/tracking";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- check consent cookie on mount
        setVisible(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const choose = (val: "accepted" | "declined") => {
    try {
      localStorage.setItem(CONSENT_KEY, val);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[780px] rounded-2xl border border-black/10 bg-[#151719] p-4 sm:p-5 text-white shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-['Inter',sans-serif]"
    >
      <p className="text-[13.5px] leading-relaxed text-white/85">
        We use cookies and privacy-safe analytics to measure job application performance. Sensitive candidate documents
        (Passport, NID, CV) are never shared with third-party ad networks. Read our{" "}
        <Link href="/privacy-policy" className="underline text-white font-semibold">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => choose("declined")}
          className="h-[38px] px-4 rounded-lg border border-white/20 text-[13px] font-semibold text-white/80 hover:text-white cursor-pointer"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="h-[38px] px-4 rounded-lg bg-[#cc0a2f] hover:bg-[#a60826] text-[13px] font-semibold text-white cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
