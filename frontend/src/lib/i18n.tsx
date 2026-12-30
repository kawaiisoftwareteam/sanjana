"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { API_URL } from "./api";
import jaDict from "./jaDict.json";

export type SiteLang = "en" | "jp";

const LANG_KEY = "sanjana-site-lang";
const CACHE_KEY = "sanjana-jp-cache-v2";

/** Instant curated Japanese dictionary for navigation, footer, CTAs, and common labels. */
const EN_TO_JP: Record<string, string> = {
  Home: "ホーム",
  "About Us": "会社概要",
  "About Us & Mission": "会社概要・ミッション",
  Services: "サービス",
  "Our Services": "サービス一覧",
  "Japan Programs": "日本プログラム",
  Industries: "産業分野",
  "Industries We Serve": "対応産業分野",
  Training: "教育・研修",
  "Training & Preparation": "教育・事前研修",
  "Ethical Recruitment": "倫理的採用",
  "Ethical Recruitment Principles": "倫理的採用方針",
  "Japanese Employers": "日本企業様向け",
  "For Japanese Employers · 日本企業様向け": "日本企業様向け採用支援",
  "Request Candidates Now": "人材を相談・依頼する",
  Opportunities: "採用・応募",
  "Contact Us": "お問い合わせ",
  "Contact & Offices": "お問い合わせ・拠点",
  Menu: "メニュー",
  "Japan Overview": "日本プログラム概要",
  "Bangladesh–Japan workforce mobility gateway": "バングラデシュ・日本 人材移動ゲートウェイ",
  "Bridge to Japan 2027": "日本への架け橋 2027",
  "Our plan for 200 arrivals in Japan": "日本への200名渡航計画",
  "Specified Skilled Worker (SSW)": "特定技能（SSW）",
  "SSW (i) & SSW (ii) across 19 industrial fields": "19の産業分野における特定技能1号・2号",
  "Technical Intern Training (TITP)": "技能実習制度（TITP）",
  "Skills training & 2027 ESD transition framework": "技能実習と2027年育成就労制度への移行",
  "IT & Engineering Talent": "IT・エンジニア人材",
  "IT & Engineering Recruitment": "IT・エンジニア採用",
  "Software, civil, electrical & CAD specialists": "ソフトウェア・土木・電気・CAD専門人材",
  "For Employers": "企業様向け",
  "Hire trained, visa-ready Bangladeshi workers": "研修済み・ビザ取得可能なバングラデシュ人材の採用",
  "For Candidates": "求職者向け",
  "Legitimate overseas career opportunities": "安心・正規の海外キャリア機会",
  "Find Jobs": "求人を探す",
  "Browse current openings in Japan & abroad": "日本・海外の最新求人を見る",
  "Generate CV": "履歴書作成",
  "Build your Japan-format CV & download PDF": "日本式履歴書の作成・提出",
  "Hire Talent": "人材を採用する",
  "Candidate Portal": "求職者ポータル",
  "Quick Links": "クイックリンク",
  "Global Offices": "グローバル拠点",
  "Dhaka Head Office (Bangladesh)": "ダッカ本社（バングラデシュ）",
  "SSW Training Center": "SSWトレーニングセンター",
  "Japan Coordination Office (Tokyo)": "東京連絡事務所（日本）",
  "Work in Japan.": "日本で働こう。",
  "Build Your Future in Japan": "日本で未来を築こう",
  "Explore Japan Corridors": "日本プログラムを見る",
  "Candidate Training Facility": "研修施設を見る",
  "Current Job Board": "現在の求人一覧",
  "Submit Manpower Needs": "人材募集を相談する",
  "For Job Candidates": "求職者の方へ",
  "Candidate Registration": "求職者登録",
  "Worker Rights & Standards": "労働者の権利と基準",
  "Bangladesh to Japan Gateway": "バングラデシュから日本への架け橋",
  "2027 ESD Program Transition": "2027年 育成就労制度への移行",
  "Apply Now": "今すぐ応募",
};

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "SVG", "TEXTAREA"]);

interface LanguageContextValue {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
  translating: boolean;
  t: (en: string, jp: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  translating: false,
  t: (en) => en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<SiteLang>("en");
  const [translating, setTranslating] = useState(false);
  const originalsRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const cacheRef = useRef<Record<string, string>>({ ...(jaDict as Record<string, string>), ...EN_TO_JP });
  const isApplyingRef = useRef(false);

  useEffect(() => {
    try {
      const savedCache = localStorage.getItem(CACHE_KEY);
      if (savedCache) {
        cacheRef.current = { ...(jaDict as Record<string, string>), ...JSON.parse(savedCache), ...EN_TO_JP };
      }
      const savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "jp") {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync persisted site language
        setLangState(savedLang);
        return;
      }
    } catch {
      /* ignore storage errors */
    }

    // First visit: auto-switch to Japanese when opened from Japan (geo-IP + Asia/Tokyo timezone)
    let cancelled = false;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Asia/Tokyo") {
        setLangState("jp");
      }
    } catch {
      /* ignore */
    }
    fetch("https://api.country.is/")
      .then((r) => (r.ok ? r.json() : null))
      .then((geo) => {
        if (!cancelled && geo?.country === "JP") {
          setLangState("jp");
        }
      })
      .catch(() => {
        /* geo lookup optional */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const restoreEnglish = useCallback(() => {
    isApplyingRef.current = true;
    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const textNode = node as Text;
        const orig = originalsRef.current.get(textNode);
        if (orig !== undefined && textNode.nodeValue !== orig) {
          textNode.nodeValue = orig;
        }
      }
    } finally {
      isApplyingRef.current = false;
    }
  }, []);

  const translateDomToJp = useCallback(async () => {
    if (typeof document === "undefined") return;
    const nodes: { node: Text; orig: string; trimmed: string }[] = [];
    const missing = new Set<string>();

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const textNode = node as Text;
      const parent = textNode.parentElement;
      if (!parent) continue;
      if (SKIP_TAGS.has(parent.tagName)) continue;
      if (parent.closest("[data-no-translate='true']")) continue;

      let orig = originalsRef.current.get(textNode);
      if (orig === undefined) {
        orig = textNode.nodeValue ?? "";
        originalsRef.current.set(textNode, orig);
      }

      const trimmed = orig.replace(/\s+/g, " ").trim();
      if (!trimmed || trimmed.length > 900) continue;
      if (/^[\d\-./:+()%\s,·|•@]+$/.test(trimmed)) continue;
      if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(trimmed)) continue;

      nodes.push({ node: textNode, orig, trimmed });
      if (!cacheRef.current[trimmed] && !cacheRef.current[orig.trim()]) {
        missing.add(trimmed);
      }
    }

    const applyCached = () => {
      isApplyingRef.current = true;
      try {
        for (const { node: textNode, orig, trimmed } of nodes) {
          const translated = cacheRef.current[trimmed] ?? cacheRef.current[orig.trim()];
          if (translated) {
            const lead = orig.match(/^\s*/)?.[0] ?? "";
            const trail = orig.match(/\s*$/)?.[0] ?? "";
            const nextVal = `${lead}${translated}${trail}`;
            if (textNode.nodeValue !== nextVal) {
              textNode.nodeValue = nextVal;
            }
          }
        }
      } finally {
        isApplyingRef.current = false;
      }
    };

    applyCached();

    const missingList = Array.from(missing);
    if (missingList.length > 0) {
      setTranslating(true);
      try {
        for (let i = 0; i < missingList.length; i += 35) {
          const chunk = missingList.slice(i, i + 35);
          const res = await fetch(`${API_URL}/translate/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: chunk }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.translations && typeof data.translations === "object") {
              for (const [k, v] of Object.entries(data.translations)) {
                if (typeof v === "string" && v.trim() && v.trim() !== k) {
                  cacheRef.current[k] = v.trim();
                }
              }
              applyCached();
            }
          }
        }
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(cacheRef.current));
        } catch {
          /* quota */
        }
      } catch {
        /* network error: keep partial/cached translations */
      } finally {
        setTranslating(false);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "jp" ? "ja" : "en";
    if (lang === "en") {
      restoreEnglish();
      return;
    }

    void translateDomToJp();
    const raf = window.requestAnimationFrame(() => {
      void translateDomToJp();
    });

    let debounce: number | undefined;
    const observer = new MutationObserver(() => {
      if (isApplyingRef.current) return;
      window.clearTimeout(debounce);
      debounce = window.setTimeout(() => {
        void translateDomToJp();
      }, 50);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(debounce);
      observer.disconnect();
    };
  }, [lang, pathname, restoreEnglish, translateDomToJp]);

  const t = useCallback((en: string, jp: string) => (lang === "jp" ? jp : en), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, translating, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
